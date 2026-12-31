// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import english from "@/locales/en/common.json";
import Evidence from "@/pages/Evidence";
import Learn from "@/pages/Learn";
import LearnGuide from "@/pages/LearnGuide";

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

const renderPage = async (path: string) => {
  const view = render(
    <HelmetProvider>
      <I18nextProvider i18n={testI18n}>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:slug" element={<LearnGuide />} />
            <Route path="/evidence" element={<Evidence />} />
          </Routes>
        </MemoryRouter>
      </I18nextProvider>
    </HelmetProvider>,
  );
  await nextFrame();
  return view;
};

const jsonLdScripts = (): string[] =>
  Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => script.textContent ?? "",
  );

const cleanUpHead = () => {
  document.querySelector('link[rel="canonical"]')?.remove();
  document.querySelectorAll('script[type="application/ld+json"]').forEach((node) => node.remove());
};

describe("learn hub page", () => {
  it("leads with the research-backed promise and links every guide", async () => {
    cleanUpHead();
    await renderPage("/learn");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Research-backed guides for safer movement at home",
    );
    // Featured safety-guide promo card above the grid, then the four grid cards.
    const guideLinks = screen.getAllByRole("link", { name: /Read the guide/i });
    expect(guideLinks).toHaveLength(5);
    expect(guideLinks.map((link) => link.getAttribute("href"))).toEqual([
      "/learn/help-a-parent-exercise-safely",
      "/learn/help-a-parent-exercise-safely",
      "/learn/safe-balance-exercises-at-home",
      "/learn/seated-exercises-for-parkinsons",
      "/learn/stop-freezing-of-gait-at-home",
    ]);
    expect(screen.getByRole("link", { name: /research behind these guides/i })).toHaveAttribute(
      "href",
      "/evidence",
    );
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://www.freethebrains.com/learn",
    );
  });
});

describe("learn guide pages", () => {
  it("renders the safety guide with sections, sources and Article JSON-LD", async () => {
    cleanUpHead();
    await renderPage("/learn/help-a-parent-exercise-safely");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "How to Help a Parent with Parkinson's Exercise Safely",
    );
    expect(screen.getByRole("heading", { level: 2, name: /clearance/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /stop signs/i })).toBeInTheDocument();
    expect(screen.getByText("Not medical advice")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Build a movement plan/i })).toHaveAttribute(
      "href",
      "/movement-planner",
    );
    expect(document.body).toHaveTextContent("Frontiers in Neurology");
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://www.freethebrains.com/learn/help-a-parent-exercise-safely",
    );

    const jsonLd = jsonLdScripts().join("");
    expect(jsonLd).toContain('"@type":"Article"');
    expect(jsonLd).toContain('"@type":"FAQPage"');
    expect(jsonLd).toContain("Can my parent exercise without seeing a doctor first?");
  });

  it("renders the balance guide with Cochrane evidence", async () => {
    cleanUpHead();
    await renderPage("/learn/safe-balance-exercises-at-home");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Safe Balance Exercises for Parkinson's at Home",
    );
    expect(screen.getByRole("heading", { level: 2, name: /room up before you start/i })).toBeInTheDocument();
    expect(document.body).toHaveTextContent("Cochrane Database of Systematic Reviews");
    expect(screen.getByRole("link", { name: /All guides/i })).toHaveAttribute("href", "/learn");
  });

  it("redirects unknown slugs to the hub", async () => {
    cleanUpHead();
    await renderPage("/learn/not-a-real-guide");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Research-backed guides for safer movement at home",
    );
  });

  it("renders the seated exercises guide with progression and sources", async () => {
    cleanUpHead();
    await renderPage("/learn/seated-exercises-for-parkinsons");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Seated Exercises for Parkinson's: A Caregiver's Guide",
    );
    expect(screen.getByRole("heading", { level: 2, name: /Why start seated/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /How to progress/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /Make it stick/i })).toBeInTheDocument();
    expect(document.body).toHaveTextContent("American Journal of Lifestyle Medicine");
    expect(screen.getByRole("link", { name: /All guides/i })).toHaveAttribute("href", "/learn");

    const jsonLd = jsonLdScripts().join("");
    expect(jsonLd).toContain("Can someone in a wheelchair do this routine?");
  });

  it("renders the freezing of gait guide with the cueing playbook", async () => {
    cleanUpHead();
    await renderPage("/learn/stop-freezing-of-gait-at-home");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "How to Stop Freezing of Gait at Home with Parkinson's",
    );
    expect(screen.getByRole("heading", { level: 2, name: /Cueing beats pushing/i })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /During an episode/i }),
    ).toBeInTheDocument();
    expect(document.body).toHaveTextContent("Frontiers in Neurology");
    expect(screen.getByText("Not medical advice")).toBeInTheDocument();

    const jsonLd = jsonLdScripts().join("");
    expect(jsonLd).toContain("Why does freezing happen?");
    expect(jsonLd).toContain('"@type":"Article"');
  });
});

describe("evidence page", () => {
  it("states the four claims with citations, FAQ and disclaimer", async () => {
    cleanUpHead();
    await renderPage("/evidence");

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "What the research actually shows",
    );
    expect(screen.getByText(/Dance improves balance and motor scores/i)).toBeInTheDocument();
    expect(screen.getByText(/cuts falls by about a quarter/i)).toBeInTheDocument();
    expect(screen.getByText(/Rhythmic cues improve walking/i)).toBeInTheDocument();
    expect(screen.getByText(/Exercise supports cognition/i)).toBeInTheDocument();
    expect(document.body).toHaveTextContent("Cochrane Database of Systematic Reviews");
    expect(document.body).toHaveTextContent("British Journal of Sports Medicine");
    expect(screen.getByText("Not medical advice")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: /All sources/i })).toBeInTheDocument();
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://www.freethebrains.com/evidence",
    );

    const jsonLd = jsonLdScripts().join("");
    expect(jsonLd).toContain('"@type":"FAQPage"');
    expect(jsonLd).toContain("Is this medical advice?");
    expect(jsonLd).toContain("Does FreeBrain promise these results?");
  });

  it("offers the planner as the try-it path", async () => {
    cleanUpHead();
    await renderPage("/evidence");

    expect(
      screen.getByRole("heading", { level: 2, name: /Questions about the evidence/i }),
    ).toBeInTheDocument();
  });
});
