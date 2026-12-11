import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Home pilot banner — gradient wash of the site's own blue (no photo),
 * placement copy for the Lisbon pilot, CTA into the pilot page.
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
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {t("pilotBanner.title")}
          </h2>
          <p className="text-lg text-foreground/90">{t("pilotBanner.description")}</p>
          <Link
            to="/pilot"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-primary/90"
          >
            {t("pilotBanner.cta")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
