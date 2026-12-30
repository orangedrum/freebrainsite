import { describe, expect, it } from "vitest";
import de from "@/locales/de/common.json";
import en from "@/locales/en/common.json";
import es from "@/locales/es/common.json";
import pt from "@/locales/pt/common.json";

const locales = { en, es, de, pt };
type Locale = (typeof locales)[keyof typeof locales];

/** Collects every leaf path (arrays contribute indexed paths) below a value. */
const leafPaths = (value: unknown, prefix = ""): string[] => {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return Object.entries(value).flatMap(([key, child]) => leafPaths(child, `${prefix}${key}.`));
  }
  if (Array.isArray(value)) {
    return value.flatMap((child, index) => leafPaths(child, `${prefix}${index}.`));
  }
  return [prefix];
};

/** Asserts every locale has exactly the same non-empty leaf paths as English. */
const expectInSync = (pick: (locale: Locale) => unknown, label: string) => {
  const expected = leafPaths(pick(en)).sort();
  Object.entries(locales).forEach(([name, locale]) => {
    expect(leafPaths(pick(locale)).sort(), `${name} ${label} keys`).toEqual(expected);
  });
  Object.entries(locales).forEach(([name, locale]) => {
    leafPaths(pick(locale)).forEach((path) => {
      const leaf = path
        .split(".")
        .filter(Boolean)
        .reduce<unknown>(
          (node, key) => (node && typeof node === "object" ? (node as Record<string, unknown>)[key] : undefined),
          pick(locale),
        );
      expect(String(leaf ?? "").trim().length, `${name} ${label}${path}`).toBeGreaterThan(0);
    });
  });
};

describe("learn and evidence locale content", () => {
  it("keeps the whole learn tree translated and in sync across locales", () => {
    expectInSync((locale) => locale.learn, "learn");
  });

  it("keeps the shared health disclaimer in sync across locales", () => {
    expectInSync((locale) => locale.healthDisclaimer, "healthDisclaimer");
  });

  it("keeps the evidence page content in sync across locales", () => {
    expectInSync(
      (locale) => ({
        seoTitle: locale.evidence.seoTitle,
        seoDescription: locale.evidence.seoDescription,
        hero: locale.evidence.hero,
        claimsTitle: locale.evidence.claimsTitle,
        claims: locale.evidence.claims,
        faqTitle: locale.evidence.faqTitle,
        faq: locale.evidence.faq,
        sourcesTitle: locale.evidence.sourcesTitle,
        viewPage: locale.evidence.viewPage,
      }),
      "evidence page",
    );
  });

  it("keeps the footer learn and evidence links in sync across locales", () => {
    expectInSync(
      (locale) => ({ learn: locale.footer.links.learn, evidence: locale.footer.links.evidence }),
      "footer links",
    );
  });
});
