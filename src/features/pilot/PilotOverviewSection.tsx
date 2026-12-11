import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { scrollToSection } from "@/lib/navigation";
import { PilotSection } from "./PilotSection";

const MANDATE_ROWS = [
  { labelKey: "pilot.overview.objectiveLabel", valueKey: "pilot.overview.objective" },
  { labelKey: "pilot.overview.whereLabel", valueKey: "pilot.overview.where" },
  { labelKey: "pilot.overview.whoLabel", valueKey: "pilot.overview.who" },
  { labelKey: "pilot.overview.budgetLabel", valueKey: "pilot.overview.budget" },
  { labelKey: "pilot.overview.timelineLabel", valueKey: "pilot.overview.timeline" },
  { labelKey: "pilot.overview.stakeholdersLabel", valueKey: "pilot.overview.stakeholders" },
  { labelKey: "pilot.overview.outcomesLabel", valueKey: "pilot.overview.outcomes" },
] as const;

const PARTNER_CARDS = [
  { titleKey: "pilot.overview.partner1Title", bodyKey: "pilot.overview.partner1Body", target: "facilities" },
  { titleKey: "pilot.overview.partner2Title", bodyKey: "pilot.overview.partner2Body", target: "therapists" },
  { titleKey: "pilot.overview.partner3Title", bodyKey: "pilot.overview.partner3Body", target: "sponsor" },
] as const;

const PLAN_CARDS = [
  { labelKey: "pilot.overview.rolesLabel", valueKey: "pilot.overview.roles" },
  { labelKey: "pilot.overview.milestonesLabel", valueKey: "pilot.overview.milestones" },
  { labelKey: "pilot.overview.indicatorsLabel", valueKey: "pilot.overview.indicators" },
  { labelKey: "pilot.overview.safeguardsLabel", valueKey: "pilot.overview.safeguards" },
] as const;

const PROSE_BLOCKS = [
  { titleKey: "pilot.overview.deliveryTitle", bodyKey: "pilot.overview.delivery" },
  { titleKey: "pilot.overview.monitorTitle", bodyKey: "pilot.overview.monitor" },
  { titleKey: "pilot.overview.reportTitle", bodyKey: "pilot.overview.report" },
] as const;

const SUB_HEADING = "text-lg font-bold tracking-tight text-foreground";
const CARD = "rounded-2xl border border-foreground/10 bg-secondary p-6";

/** The Pilot — mandate, partners, plan, delivery, monitoring and reporting for the Q1 2027 pilot. */
export const PilotOverviewSection = () => {
  const { t } = useTranslation();

  return (
    <PilotSection id="overview" title={t("pilot.overview.title")} subtitle={t("pilot.overview.subtitle")}>
      <div className="space-y-12">
        <div className="space-y-4">
          <h3 className={SUB_HEADING}>{t("pilot.overview.mandateTitle")}</h3>
          <dl className="divide-y divide-foreground/10 rounded-2xl border border-foreground/10 bg-secondary">
            {MANDATE_ROWS.map(({ labelKey, valueKey }) => (
              <div key={labelKey} className="grid gap-1 p-4 sm:grid-cols-[190px_1fr] sm:gap-6 sm:p-5">
                <dt className="text-sm font-semibold text-foreground">{t(labelKey)}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{t(valueKey)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-4">
          <h3 className={SUB_HEADING}>{t("pilot.overview.partnersTitle")}</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {PARTNER_CARDS.map(({ titleKey, bodyKey, target }) => (
              <button
                key={titleKey}
                type="button"
                onClick={() => scrollToSection(target)}
                className={`${CARD} group flex flex-col items-start gap-2 text-left transition-colors hover:bg-secondary/80`}
              >
                <h4 className="text-base font-semibold text-foreground">{t(titleKey)}</h4>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{t(bodyKey)}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-pink">
                  {t("pilot.overview.partnerJump")}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className={SUB_HEADING}>{t("pilot.overview.planTitle")}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {PLAN_CARDS.map(({ labelKey, valueKey }) => (
              <div key={labelKey} className={CARD}>
                <h4 className="text-sm font-semibold uppercase tracking-wide text-brand-pink">
                  {t(labelKey)}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(valueKey)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {PROSE_BLOCKS.map(({ titleKey, bodyKey }) => (
            <div key={titleKey} className={CARD}>
              <h3 className="text-base font-semibold text-foreground">{t(titleKey)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(bodyKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </PilotSection>
  );
};
