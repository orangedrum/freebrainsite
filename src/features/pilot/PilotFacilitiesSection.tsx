import { useTranslation } from "react-i18next";
import { PilotMedia } from "@/components/shared/PilotMedia";
import { PilotBulletList } from "./PilotBulletList";
import { PilotCtaButton } from "./PilotCtaButton";
import { PilotSection } from "./PilotSection";

const BULLET_KEYS = [
  "pilot.facilities.bullet1",
  "pilot.facilities.bullet2",
  "pilot.facilities.bullet3",
  "pilot.facilities.bullet4",
] as const;

/** Audience section — what care facilities contribute and get from the pilot. */
export const PilotFacilitiesSection = () => {
  const { t } = useTranslation();

  return (
    <PilotSection
      id="facilities"
      title={t("pilot.facilities.title")}
      subtitle={t("pilot.facilities.subtitle")}
    >
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <p className="leading-relaxed text-foreground/90">{t("pilot.facilities.body")}</p>
          <PilotBulletList items={BULLET_KEYS.map((key) => t(key))} />
          <PilotCtaButton label={t("pilot.facilities.cta")} to="/pilot-homes" />
        </div>
        <PilotMedia
          kind="image"
          src="/whatis_nursingstaff.png"
          alt={t("pilot.media.facilitiesAlt")}
          className="aspect-[4/3]"
        />
      </div>
    </PilotSection>
  );
};
