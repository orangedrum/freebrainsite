import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { HealthDisclaimer } from "@/components/shared/HealthDisclaimer";
import { SourceList } from "@/components/shared/SourceList";
import type { LearnGuideDefinition } from "./learnGuides";

interface LearnGuideArticleProps {
  guide: LearnGuideDefinition;
}

/**
 * Generic guide article — every string and section comes from the guide's
 * translation keys, so both guides share one renderer (no duplication).
 */
export const LearnGuideArticle = ({ guide }: LearnGuideArticleProps) => {
  const { t } = useTranslation();
  const { articleKey } = guide;

  return (
    <article className="container mx-auto max-w-4xl px-4 pb-16 md:px-6">
      <Link
        to="/learn"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("learn.shared.backToLearn")}
      </Link>

      <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {t(`${articleKey}.title`)}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        {t(`${articleKey}.intro`)}
      </p>

      <div className="mt-10 space-y-10">
        {guide.sectionIds.map((sectionId) => {
          const sectionPrefix = `${articleKey}.sections.${sectionId}`;
          const paragraphValue = t(`${sectionPrefix}.paragraphs`, { returnObjects: true });
          const bulletValue = t(`${sectionPrefix}.bullets`, { returnObjects: true });
          const paragraphs = Array.isArray(paragraphValue) ? paragraphValue : [];
          const bullets = Array.isArray(bulletValue) ? bulletValue : [];

          return (
            <section key={sectionId}>
              <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {t(`${sectionPrefix}.heading`)}
              </h2>
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="mt-3 leading-relaxed text-foreground/90">
                  {paragraph}
                </p>
              ))}
              {bullets.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/90">
                  {bullets.map((bullet, index) => (
                    <li key={index} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      <div className="mt-10 rounded-lg border border-border bg-secondary p-6">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {t(`${articleKey}.cta.title`)}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {t(`${articleKey}.cta.description`)}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/movement-planner"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t(`${articleKey}.cta.primary`)}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/evidence"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            {t(`${articleKey}.cta.secondary`)}
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <SourceList sourceIds={[...guide.sourceIds]} heading={t(`${articleKey}.sourcesTitle`)} />
      </div>

      <div className="mt-8">
        <HealthDisclaimer />
      </div>
    </article>
  );
};
