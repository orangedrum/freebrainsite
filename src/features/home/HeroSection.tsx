import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GridBackground } from "@/components/shared/GridBackground";
import { FloatingIcons } from "@/features/home/FloatingIcons";
import { ResourceCardContent } from "@/components/shared/ResourceCardContent";
import { RESOURCES } from "@/lib/resources";
import { EXTERNAL_LINKS } from "@/lib/constants";
import { scrollToSection } from "@/lib/navigation";
import type { OpenModalFn } from "@/types";

interface HeroSectionProps {
  onOpenModal: OpenModalFn;
}

/** Hero — headline, subheadline, resource pill links, and waitlist CTA. */
export const HeroSection = ({ onOpenModal }: HeroSectionProps) => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden py-20 md:py-32 lg:py-40 z-0">
      <GridBackground />
      <FloatingIcons />
      <div className="container relative mx-auto px-4 md:px-6 text-center z-10">
        <div className="inline-flex items-center rounded-full border border-foreground bg-foreground/5 px-3 py-1 text-sm font-medium mb-8 text-foreground">
          {t("hero.presentedBy")}
        </div>
        {/* Single, keyword-bearing H1. The second line is part of the H1 so search
            engines and AI crawlers see "movement therapy" + condition keywords in
            the page's primary heading, not just the brand phrase. */}
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground">
          <span className="block">
            {t("hero.headlinePre")}{" "}
            <span className="text-brand-pink">{t("hero.headlineHighlight")}</span>
          </span>
          <span className="mt-4 block text-lg font-semibold text-muted-foreground sm:text-xl md:text-2xl">
            {t("hero.headlineDescriptor")}
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          {t("hero.subheadline")}
        </p>
        {/* Resource cards — same four entries (and same markup) as the header
            Resources submenu: icon left, title + description as one block right. */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RESOURCES.map((resource) => (
            <Link
              key={resource.href}
              to={resource.href}
              className="flex gap-3 rounded-xl border border-foreground/20 bg-surface p-4 text-left transition-colors hover:border-foreground/70"
            >
              <ResourceCardContent resource={resource} />
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <Button
            asChild
            variant="outline"
            className="border-foreground/20 bg-background text-foreground hover:bg-foreground/10"
          >
            <Link to="/bunny-challenge#bunny-escape-challenge">
              {t("header.tryBunnyDemo")}
            </Link>
          </Button>
          <Button
            onClick={() =>
              onOpenModal(
                t("modal.joinPilot.title"),
                t("modal.joinPilot.description"),
                Rocket,
                t("modal.joinPilot.cta"),
                EXTERNAL_LINKS.pilotForm,
              )
            }
          >
            {t("hero.joinWaitlist")}
          </Button>
        </div>
        <a
          href="#platform"
          onClick={(event) => {
            event.preventDefault();
            scrollToSection("platform");
          }}
          className="mt-5 inline-block text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
        >
          {t("hero.learnMore")}
        </a>
      </div>
    </section>
  );
};
