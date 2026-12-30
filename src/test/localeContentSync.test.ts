import { describe, expect, it } from "vitest";
import deCommon from "@/locales/de/common.json";
import enCommon from "@/locales/en/common.json";
import esCommon from "@/locales/es/common.json";
import ptCommon from "@/locales/pt/common.json";
import deTerms from "@/locales/de/terms.json";
import enTerms from "@/locales/en/terms.json";
import esTerms from "@/locales/es/terms.json";
import ptTerms from "@/locales/pt/terms.json";
import dePilotSignupEmail from "@/locales/de/pilotSignupEmail.json";
import enPilotSignupEmail from "@/locales/en/pilotSignupEmail.json";
import esPilotSignupEmail from "@/locales/es/pilotSignupEmail.json";
import ptPilotSignupEmail from "@/locales/pt/pilotSignupEmail.json";

const common = { en: enCommon, es: esCommon, de: deCommon, pt: ptCommon };
const terms = { en: enTerms, es: esTerms, de: deTerms, pt: ptTerms };
const pilotSignupEmail = {
  en: enPilotSignupEmail,
  es: esPilotSignupEmail,
  de: dePilotSignupEmail,
  pt: ptPilotSignupEmail,
};
type CommonLocale = (typeof common)[keyof typeof common];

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
const expectInSync = <T extends Record<string, unknown>>(
  locales: Record<string, T>,
  pick: (locale: T) => unknown,
  label: string,
) => {
  const english = locales.en;
  const expected = leafPaths(pick(english)).sort();
  Object.entries(locales).forEach(([name, locale]) => {
    expect(leafPaths(pick(locale)).sort(), `${name} ${label} keys`).toEqual(expected);
    leafPaths(pick(locale)).forEach((path) => {
      const leaf = path
        .split(".")
        .filter(Boolean)
        .reduce<unknown>(
          (node, key) =>
            node && typeof node === "object" ? (node as Record<string, unknown>)[key] : undefined,
          pick(locale),
        );
      expect(String(leaf ?? "").trim().length, `${name} ${label}${path}`).toBeGreaterThan(0);
    });
  });
};

describe("learn and evidence locale content", () => {
  it("keeps the whole learn tree translated and in sync across locales", () => {
    expectInSync(common, (locale) => locale.learn, "learn");
  });

  it("keeps the shared health disclaimer in sync across locales", () => {
    expectInSync(common, (locale) => locale.healthDisclaimer, "healthDisclaimer");
  });

  it("keeps the evidence page content in sync across locales", () => {
    expectInSync(
      common,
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
      common,
      (locale) => ({ learn: locale.footer.links.learn, evidence: locale.footer.links.evidence }),
      "footer links",
    );
  });
});

describe("whole translation namespaces", () => {
  // Regression guard: the movement planner results body shipped with two keys
  // missing in German, so English fallback text leaked mid-sentence. Every
  // namespace must stay structurally identical across all four locales.
  it("keeps the entire common namespace in sync across locales", () => {
    expectInSync(common, (locale: CommonLocale) => locale, "common");
  });

  it("keeps the entire terms namespace in sync across locales", () => {
    expectInSync(terms, (locale) => locale, "terms");
  });

  it("keeps the entire pilotSignupEmail namespace in sync across locales", () => {
    expectInSync(pilotSignupEmail, (locale) => locale, "pilotSignupEmail");
  });
});
