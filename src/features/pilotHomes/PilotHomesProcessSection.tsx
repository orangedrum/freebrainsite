import { useTranslation } from "react-i18next";
import { SectionHeading } from "@/components/shared/SectionHeading";

const STEP_KEYS = ["step1", "step2", "step3"] as const;

/** Process — the three steps to join, plus the safety and consent card. */
export const PilotHomesProcessSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-10 md:py-12">
      <div className="container mx-auto max-w-4xl space-y-8 px-4 md:px-6">
        <div className="space-y-3 pb-4">
          <SectionHeading title={t("pilotHomes.how.title")} className="!mb-6" />
          <ol className="space-y-3">
            {STEP_KEYS.map((key, index) => (
              <li
                key={key}
                className="relative rounded-2xl border border-foreground/10 bg-secondary p-6 pl-16"
              >
                <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent text-sm font-bold text-foreground">
                  {index + 1}
                </span>
                <span className="text-sm text-muted-foreground">{t(`pilotHomes.how.${key}`)}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            {t("pilotHomes.safety.title")}
          </h2>
          <div className="space-y-3 rounded-2xl border border-foreground/10 bg-secondary p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("pilotHomes.safety.body")}
            </p>
            <p className="text-sm text-muted-foreground">{t("pilotHomes.safety.note")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
