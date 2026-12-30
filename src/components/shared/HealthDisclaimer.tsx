import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

/**
 * Standard "not medical advice" notice for the Learn guides and Evidence
 * page. Wording mirrors terms/master-terms.md §3 (not a healthcare
 * provider, clearance and supervision stay with the responsible party).
 */
export const HealthDisclaimer = () => {
  const { t } = useTranslation();

  return (
    <div
      role="note"
      aria-label={t("healthDisclaimer.title")}
      className="rounded-lg border border-border bg-secondary p-4 md:p-5"
    >
      <p className="text-sm font-semibold text-foreground">{t("healthDisclaimer.title")}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        {t("healthDisclaimer.body")}{" "}
        <Link to="/terms" className="underline underline-offset-4 hover:text-foreground">
          {t("healthDisclaimer.link")}
        </Link>
      </p>
    </div>
  );
};
