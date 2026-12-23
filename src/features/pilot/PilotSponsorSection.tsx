import { useTranslation } from "react-i18next";
import { PilotMedia } from "@/components/shared/PilotMedia";
import { PilotCtaButton } from "./PilotCtaButton";
import { PilotSection } from "./PilotSection";

const TIERS = [
  { nameKey: "pilot.sponsor.tier1Name", amountKey: "pilot.sponsor.tier1Amount", slotsKey: "pilot.sponsor.tier1Slots" },
  { nameKey: "pilot.sponsor.tier2Name", amountKey: "pilot.sponsor.tier2Amount", slotsKey: "pilot.sponsor.tier2Slots" },
  { nameKey: "pilot.sponsor.tier3Name", amountKey: "pilot.sponsor.tier3Amount", slotsKey: "pilot.sponsor.tier3Slots" },
] as const;

/** Sponsorship section — benefits, non-interference pledge, and the three funding tiers. */
export const PilotSponsorSection = () => {
  const { t } = useTranslation();

  return (
    <PilotSection id="sponsor" title={t("pilot.sponsor.title")} subtitle={t("pilot.sponsor.subtitle")}>
      <div className="space-y-10">
        <p className="mx-auto max-w-3xl text-center leading-relaxed text-foreground/90">
          {t("pilot.sponsor.body")}
        </p>

        <p className="rounded-2xl border-l-4 border-brand-pink bg-secondary p-5 text-center text-sm font-medium leading-relaxed text-foreground">
          {t("pilot.sponsor.integrity")}
        </p>

        <div className="space-y-4">
          <h3 className="text-center text-lg font-bold tracking-tight text-foreground">
            {t("pilot.sponsor.tiersTitle")}
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {TIERS.map(({ nameKey, amountKey, slotsKey }) => (
              <div
                key={nameKey}
                className="rounded-2xl border border-foreground/10 bg-secondary p-6 text-center"
              >
                <p className="text-sm font-medium text-muted-foreground">{t(nameKey)}</p>
                <p className="mt-2 text-3xl font-bold text-foreground">{t(amountKey)}</p>
                <p className="mt-2 text-xs uppercase tracking-widest text-brand-pink">
                  {t(slotsKey)}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground">{t("pilot.sponsor.tiersNote")}</p>
        </div>

        <div className="grid items-center gap-8 md:grid-cols-2">
          <PilotMedia kind="video" src="/medworkshopvid.mp4" className="aspect-video" />
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("pilot.sponsor.benefits")}
            </p>
            <PilotCtaButton label={t("pilot.sponsor.cta")} />
          </div>
        </div>
      </div>
    </PilotSection>
  );
};
