import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { GridBackground } from "@/components/shared/GridBackground";
import { Pill } from "@/components/shared/Pill";
import { EXTERNAL_LINKS } from "@/lib/constants";
import { scrollToSection } from "@/lib/navigation";

/** Hero — discount-led offer for care homes with sign-up and call actions. */
export const PilotHomesHeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative z-0 overflow-hidden py-20 md:py-32">
      <img
        src="/whatis_nursingstaff.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-background/85" />
      <GridBackground />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="mb-4 flex justify-center">
          <Pill>{t("pilotHomes.hero.pill")}</Pill>
        </div>
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            <span className="text-brand-pink">{t("pilotHomes.hero.titleLead")}</span>{" "}
            {t("pilotHomes.hero.titleRest")}
          </h1>
          <p className="mt-4 block text-lg font-semibold text-muted-foreground sm:text-xl md:text-2xl">
            {t("pilotHomes.hero.subtitle")}
          </p>
        </div>
        <div className="-mt-2 flex flex-wrap items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="h-12 border-0 bg-primary px-8 text-primary-foreground shadow-md hover:bg-primary/90"
          >
            <a
              href="#next-step"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("next-step");
              }}
            >
              {t("pilotHomes.hero.primaryCta")}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-12 bg-background/80 px-8">
            <a href={EXTERNAL_LINKS.calendly} target="_blank" rel="noopener noreferrer">
              {t("pilotHomes.hero.secondaryCta")}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
