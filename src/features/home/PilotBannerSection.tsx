import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Home pilot banner — gradient wash of the site's own blue (no photo),
 * carries the care-home pilot pitch (shared with the pilot-homes hero),
 * primary CTA into /pilot-homes with a sub-link to the general /pilot page.
 */
export const PilotBannerSection = () => {
  const { t } = useTranslation();

  return (
    <section className="pilot-wash relative overflow-hidden">
      <div className="container relative mx-auto flex min-h-[440px] md:min-h-[520px] flex-col items-start justify-end px-4 md:px-6 pb-12 md:pb-16">
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center rounded-full border border-primary bg-primary px-3 py-1 text-sm font-medium text-brand">
            {t("pilotBanner.pill")}
          </span>
          {/* Headline/sub shared with the pilot-homes hero so both stay word-for-word identical. */}
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            <span className="text-brand-pink">{t("pilotHomes.hero.titleLead")}</span>{" "}
            {t("pilotHomes.hero.titleRest")}
          </h2>
          <p className="mt-4 block text-lg font-semibold text-muted-foreground sm:text-xl md:text-2xl">
            {t("pilotHomes.hero.subtitle")}
          </p>
          <Link
            to="/pilot-homes"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-primary/90"
          >
            {t("pilotBanner.cta")}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/pilot"
            className="block w-fit text-sm text-foreground/70 underline underline-offset-4 transition-colors hover:text-foreground"
          >
            {t("pilotBanner.subLink")}
          </Link>
        </div>
      </div>
    </section>
  );
};
