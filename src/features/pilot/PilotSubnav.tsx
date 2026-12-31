import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { scrollToSection } from "@/lib/navigation";

const SECTIONS = [
  { id: "overview", labelKey: "pilot.subnav.overview" },
  { id: "therapists", labelKey: "pilot.subnav.therapists" },
  { id: "facilities", labelKey: "pilot.subnav.facilities" },
  { id: "academics", labelKey: "pilot.subnav.academics" },
  { id: "sponsor", labelKey: "pilot.subnav.sponsor" },
] as const;

/**
 * Sticky in-page submenu that guides visitors through the pilot page.
 * Highlights the section currently in view; falls back to plain links
 * where IntersectionObserver is unavailable (e.g. older jsdom).
 */
export const PilotSubnav = () => {
  const { t } = useTranslation();
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );

    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label={t("pilot.subnav.ariaLabel")}
      className="sticky top-16 z-40 border-b border-foreground/10 bg-background/95 backdrop-blur"
    >
      <div className="container mx-auto max-w-5xl px-4 md:px-6">
        <ul className="flex flex-wrap justify-center gap-2 py-3">
          {SECTIONS.map(({ id, labelKey }) => {
            const isActive = activeId === id;
            return (
              <li key={id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToSection(id)}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-brand"
                      : "border-foreground/25 text-foreground/80 hover:bg-foreground/10"
                  }`}
                >
                  {t(labelKey)}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};
