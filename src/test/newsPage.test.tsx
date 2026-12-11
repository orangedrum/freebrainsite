// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import english from "@/locales/en/common.json";
import News from "@/pages/News";

const testI18n = createInstance();

beforeAll(async () => {
  await testI18n.init({
    lng: "en",
    resources: { en: { translation: english } },
    interpolation: { escapeValue: false },
  });
});

const nextFrame = (): Promise<void> =>
  new Promise((resolve) => window.requestAnimationFrame(() => resolve()));

const renderNews = async () => {
  const view = render(
    <HelmetProvider>
      <I18nextProvider i18n={testI18n}>
        <MemoryRouter initialEntries={["/news"]}>
          <News />
        </MemoryRouter>
      </I18nextProvider>
    </HelmetProvider>,
  );
  await nextFrame();
  return view;
};

describe("news page", () => {
  it("ships every announcement as a permanent block — no dialogs", async () => {
    await renderNews();

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("News");

    // All three announcements, in the page body (the footer shares the
    // Web Summit headline, so that one matches twice).
    expect(
      screen.getAllByText("Invited as an alpha startup at Web Summit Lisbon").length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByText(
        /Jean is personally volunteering with Santa Casa/i,
      ),
    ).toBeTruthy();
    expect(
      screen.getByText(
        /Centro de Fisioterapia de Lisboa becomes FreeBrain's first clinic/i,
      ),
    ).toBeTruthy();

    // Their media: two announcement loops, one still image.
    expect(document.querySelector('video[src*="announce_santacasa"]')).not.toBeNull();
    expect(document.querySelector('video[src*="announce_centrofisioterapialisboa"]')).not.toBeNull();
    expect(document.querySelector('img[src*="websummitfreebrainbooth"]')).not.toBeNull();

    // Nothing pops up any more.
    expect(document.querySelector('[role="dialog"]')).toBeNull();
    expect(document.querySelector('[aria-haspopup="dialog"]')).toBeNull();
  });

  it("keeps the cards free of the never-run Lisbon pilot links", async () => {
    await renderNews();

    const mainLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("main a"),
    );
    expect(mainLinks.length).toBeGreaterThan(0);
    expect(mainLinks.filter((link) => link.getAttribute("href") === "/lisbon-pilot")).toHaveLength(0);
  });

  it("exposes CollectionPage JSON-LD listing the three announcements", async () => {
    await renderNews();

    const jsonLd = Array.from(
      document.querySelectorAll('script[type="application/ld+json"]'),
    )
      .map((script) => {
        try {
          return JSON.parse(script.textContent ?? "null") as Record<string, unknown>;
        } catch {
          return null;
        }
      })
      .find((entry) => entry?.["@type"] === "CollectionPage");

    expect(jsonLd).toBeTruthy();
    expect(jsonLd?.url).toBe("https://www.freethebrains.com/news");

    const list = jsonLd?.mainEntity as { itemListElement?: Array<Record<string, unknown>> };
    expect(list.itemListElement).toHaveLength(3);
    list.itemListElement?.forEach((entry) => {
      expect(entry.item).toMatchObject({ "@type": "NewsArticle" });
    });
  });

  it("is reachable from the site nav and footer", async () => {
    await renderNews();

    const navLinks = screen.getAllByRole("link", { name: "News" });
    expect(navLinks.length).toBeGreaterThanOrEqual(2);
    navLinks.forEach((link) => expect(link.getAttribute("href")).toBe("/news"));
  });
});
