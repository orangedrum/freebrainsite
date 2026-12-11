import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EXTERNAL_LINKS } from "@/lib/constants";
import { scrollToSection } from "@/lib/navigation";

/** Pilot page hero — gradient wash of the site's blue with placement copy and both CTAs. */
export const PilotHeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="pilot-wash relative overflow-hidden">
      <div className="container relative mx-auto flex min-h-[440px] md:min-h-[520px] flex-col items-center justify-center px-4 py-16 text-center md:px-6">
        <div className="max-w-3xl space-y-5">
          <span className="inline-flex items-center rounded-full border border-primary bg-primary px-4 py-1 text-sm font-medium text-brand">
            {t("pilot.hero.pill")}
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {t("pilot.hero.title")}
          </h1>
          <p className="text-lg text-foreground/90 md:text-xl">{t("pilot.hero.subtitle")}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              asChild
              size="lg"
              className="h-12 border-0 bg-primary px-8 text-primary-foreground shadow-md hover:bg-primary/90"
            >
              <a href={EXTERNAL_LINKS.calendly} target="_blank" rel="noopener noreferrer">
                {t("pilot.hero.primaryCta")}
              </a>
            </Button>
            <button
              type="button"
              onClick={() => scrollToSection("overview")}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-primary px-6 text-sm font-semibold text-foreground transition-colors hover:bg-primary/10"
            >
              {t("pilot.hero.secondaryCta")}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
