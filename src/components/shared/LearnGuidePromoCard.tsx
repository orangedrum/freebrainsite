import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/** Full-width promo card on /movement-planner linking to the caregiver safety
 *  guide — laid out horizontally (image left, copy right) like the page's
 *  explainer sections, sitting directly beneath them. */
export const LearnGuidePromoCard = () => {
  const { t } = useTranslation();

  return (
    <Link
      to="/learn/help-a-parent-exercise-safely"
      className="group flex flex-col gap-4 rounded-2xl border border-foreground/10 bg-surface p-4 transition-colors hover:border-foreground/40 md:flex-row md:items-center md:gap-6 md:p-6"
    >
      <img
        src="/medworkshopimg.jpeg"
        alt=""
        aria-hidden="true"
        className="h-44 w-full rounded-xl object-cover object-[50%_35%] md:h-40 md:w-72 md:shrink-0"
      />
      <div className="space-y-2">
        <h2 className="text-xl font-bold leading-snug text-foreground">
          {t("learn.cards.safelyExercise.title")}
        </h2>
        <p className="text-sm text-muted-foreground md:text-base">
          {t("learn.cards.safelyExercise.description")}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
          {t("learn.cards.safelyExercise.cta")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
};
