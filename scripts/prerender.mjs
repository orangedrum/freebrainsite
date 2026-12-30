/**
 * Build-time prerendering for crawlers and AI agents.
 *
 * Runs after `vite build`. Loads every SEO route in headless Chrome and
 * saves the fully rendered HTML, so a crawler sees each page's real
 * <title>, meta tags, canonical link, JSON-LD and body text instead of
 * the shared SPA index.html shell.
 *
 * Output layout (Vercel serves these files before the catch-all rewrite):
 *   /           → dist/index.html
 *   /about      → dist/about/index.html
 *   /learn/slug → dist/learn/slug/index.html
 *
 * Determinism: localStorage is seeded with `i18nextLng=en` before any page
 * script runs (disables the geo-language fetch and gives crawlers English),
 * and every cross-origin request is aborted so snapshots never depend on
 * third-party services (Cookiebot, fonts, geolocation API).
 */
import { createServer } from "node:http";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";

const SITE_ORIGIN = "https://www.freethebrains.com";
const READY_TIMEOUT_MS = 30_000;
/** Helmet commits head tags on requestAnimationFrame — let frames settle. */
const SETTLE_MS = 300;

/** Every route in public/sitemap.xml. Keep the two in sync. */
const ROUTES = [
  "/",
  "/movement-planner",
  "/movements",
  "/bunny-challenge",
  "/pilot",
  "/pilot-homes",
  "/news",
  "/about",
  "/team",
  "/lisbon-pilot",
  "/learn",
  "/learn/help-a-parent-exercise-safely",
  "/learn/safe-balance-exercises-at-home",
  "/evidence",
  "/learn/seated-exercises-for-parkinsons",
  "/learn/stop-freezing-of-gait-at-home",
  "/terms",
];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};

const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");

/** Resolves a request path to a file inside dist, or null when absent. */
const resolveFile = async (pathname) => {
  const requested = path.join(distDir, pathname);
  if (!requested.startsWith(distDir)) return null;
  try {
    const details = await stat(requested);
    if (details.isFile()) return requested;
    if (details.isDirectory()) {
      const index = path.join(requested, "index.html");
      await stat(index);
      return index;
    }
  } catch {
    // Fall through to the SPA fallback for extension-less client routes.
  }
  if (!path.extname(pathname)) return path.join(distDir, "index.html");
  return null;
};

/** Minimal static server so the snapshot browser can load the built site. */
const startStaticServer = () =>
  new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      void (async () => {
        const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
        const file = await resolveFile(pathname);
        if (!file) {
          res.writeHead(404).end("Not found");
          return;
        }
        const body = await readFile(file);
        res.writeHead(200, {
          "Content-Type": MIME_TYPES[path.extname(file)] ?? "application/octet-stream",
        });
        res.end(body);
      })().catch(() => res.writeHead(500).end("Server error"));
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({
        origin: `http://127.0.0.1:${port}`,
        close: () => new Promise((done) => server.close(done)),
      });
    });
  });

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

/** Snapshots one route and writes the HTML where Vercel will serve it. */
const snapshotRoute = async (page, origin, route) => {
  await page.goto(origin + route, { waitUntil: "networkidle0", timeout: READY_TIMEOUT_MS });

  // Ready means this route's own Helmet output has committed — the stale
  // shell from a previous snapshot may already contain a canonical link.
  const expectedCanonical = SITE_ORIGIN + route;
  await page.waitForFunction(
    (href) => document.querySelector('link[rel="canonical"]')?.getAttribute("href") === href,
    { timeout: READY_TIMEOUT_MS },
    expectedCanonical,
  );
  await sleep(SETTLE_MS);

  const html = await page.content();
  const outputPath =
    route === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route, "index.html");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html);
};

const main = async () => {
  const { origin, close } = await startStaticServer();
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    // Force English before any page script runs: skips the IP-geolocation
    // language fetch and keeps crawler snapshots language-stable.
    await page.evaluateOnNewDocument(() => {
      try {
        window.localStorage.setItem("i18nextLng", "en");
      } catch {
        // localStorage unavailable — the page falls back to browser language.
      }
    });
    await page.setRequestInterception(true);
    page.on("request", (request) => {
      const url = request.url();
      const isAllowed = url.startsWith(origin) || url.startsWith("data:") || url.startsWith("blob:");
      void (isAllowed ? request.continue() : request.abort());
    });

    const failures = [];
    for (const route of ROUTES) {
      try {
        await snapshotRoute(page, origin, route);
        process.stdout.write(`prerendered ${route}\n`);
      } catch (error) {
        failures.push(route);
        process.stderr.write(`prerender FAILED for ${route}: ${error.message}\n`);
      }
    }
    if (failures.length > 0) {
      throw new Error(`${failures.length} route(s) failed to prerender: ${failures.join(", ")}`);
    }
  } finally {
    await browser.close();
    await close();
  }
};

main().catch((error) => {
  process.stderr.write(`${error.stack ?? error}\n`);
  process.exit(1);
});
