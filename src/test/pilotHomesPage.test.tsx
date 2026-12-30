// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import english from "@/locales/en/common.json";
import { EXTERNAL_LINKS } from "@/lib/constants";
import PilotHomes from "@/pages/PilotHomes";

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

const renderPilotHomes = async () => {
  const view = render(
    <HelmetProvider>
      <I18nextProvider i18n={testI18n}>
        <MemoryRouter initialEntries={["/pilot-homes"]}>
          <PilotHomes />
        </MemoryRouter>
      </I18nextProvider>
    </HelmetProvider>,
  );
  await nextFrame();
  return view;
};

const getMainText = (): string => document.querySelector("main")?.textContent ?? "";

describe("care home pilot page", () => {
  it("leads with the discount and offers both conversion paths", async () => {
    await renderPilotHomes();

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "FREE Movement Therapy",
    );
    // The accent word is its own pink span, exactly like the home hero.
    expect(document.querySelector("h1 .text-brand-pink")?.textContent).toBe("FREE");
    expect(screen.getByRole("heading", { level: 1 }).parentElement).toHaveTextContent(
      "Free in-person movement therapy session for every week your facility participates in the FreeBrain pilot.",
    );
    expect(getMainText()).toMatch(/Deeply discounted/i);
    expect(getMainText()).toMatch(/lifetime discount/i);
    expect(getMainText()).toMatch(/lifetime discount after completing the full 12-week pilot/i);
    expect(getMainText()).toMatch(/cancel anytime/i);

    // Sign-up form, the no-obligation call in the signup card, and the
    // hero's route into /pilot for investors and academic partners.
    expect(
      screen.getByRole("button", { name: /submit pilot signup/i }),
    ).toBeTruthy();
    const callLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("main a"),
    ).filter((link) => link.getAttribute("href") === EXTERNAL_LINKS.calendly);
    expect(callLinks).toHaveLength(1);
    callLinks.forEach((link) => {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.textContent).toMatch(/no-obligation call/i);
    });
    const partnerLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("main a"),
    ).filter((link) => link.getAttribute("href") === "/pilot");
    expect(partnerLinks).toHaveLength(1);
    expect(partnerLinks[0].textContent).toBe("Information for Investors & Academic Partners");
  });

  it("sells the free weekly session without claiming the pilot itself is free", async () => {
    await renderPilotHomes();

    // The hook: a free 1-hour in-person session every week.
    expect(getMainText()).toMatch(/free 1-hour in-person/i);
    // But the pilot/platform is never billed as free.
    expect(getMainText()).not.toMatch(/free (pilot|access|platform)\b|pilot is free/i);
  });

  it("exposes WebPage and FAQPage JSON-LD with the canonical URL", async () => {
    await renderPilotHomes();

    const scripts = Array.from(
      document.querySelectorAll('script[type="application/ld+json"]'),
    ).map((script) => {
      try {
        return JSON.parse(script.textContent ?? "null") as Record<string, unknown>;
      } catch {
        return null;
      }
    });

    const webpage = scripts.find((entry) => entry?.["@type"] === "WebPage");
    expect(webpage?.url).toBe("https://www.freethebrains.com/pilot-homes");

    const faq = scripts.find((entry) => entry?.["@type"] === "FAQPage");
    const questions = faq?.mainEntity as Array<Record<string, unknown>>;
    expect(questions).toHaveLength(4);
    expect(questions.map((entry) => entry.name)).toContain("What does it cost?");

    expect(
      document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    ).toBe("https://www.freethebrains.com/pilot-homes");
  });

  it("stays clear of the Lisbon pilot", async () => {
    await renderPilotHomes();

    const mainLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>("main a"),
    );
    expect(mainLinks.length).toBeGreaterThan(0);
    expect(
      mainLinks.filter((link) => link.getAttribute("href") === "/lisbon-pilot"),
    ).toHaveLength(0);
    expect(getMainText()).not.toMatch(/tango|Lisbon/i);
  });
});
