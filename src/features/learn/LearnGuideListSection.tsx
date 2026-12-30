import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { LEARN_GUIDES } from "./learnGuides";

/** Guide cards — one per guide in the hub, linking to /learn/<slug>. */
export const LearnGuideListSection = () => {
  const { t } = useTranslation();

  return (
    <section className="pb-20 md:pb-28">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          {t("learn.guidesTitle")}
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {LEARN_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              to={`/learn/${guide.slug}`}
              className="group flex flex-col rounded-lg border border-border bg-secondary p-6 shadow-sm transition-colors hover:border-primary/40"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {t(`${guide.cardKey}.title`)}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {t(`${guide.cardKey}.description`)}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
                {t(`${guide.cardKey}.cta`)}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
