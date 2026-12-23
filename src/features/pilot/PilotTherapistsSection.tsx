import { useTranslation } from "react-i18next";
import { PilotBulletList } from "./PilotBulletList";
import { PilotCtaButton } from "./PilotCtaButton";
import { PilotMedia } from "@/components/shared/PilotMedia";
import { PilotSection } from "./PilotSection";

const REQUIREMENT_KEYS = [
  "pilot.therapists.bullet1",
  "pilot.therapists.bullet2",
  "pilot.therapists.bullet3",
] as const;

const VIDEO_BRIEF_KEYS = [
  "pilot.therapists.briefDuration",
  "pilot.therapists.briefFocus",
  "pilot.therapists.briefFormats",
  "pilot.therapists.briefConsent",
] as const;

/** Audience section — the therapist role, requirements, and the video content brief. */
export const PilotTherapistsSection = () => {
  const { t } = useTranslation();

  return (
    <PilotSection
      id="therapists"
      title={t("pilot.therapists.title")}
      subtitle={t("pilot.therapists.subtitle")}
      className="bg-secondary/30"
    >
      <div className="space-y-8">
        <div className="grid items-start gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <p className="leading-relaxed text-foreground/90">{t("pilot.therapists.body")}</p>
            <PilotBulletList items={REQUIREMENT_KEYS.map((key) => t(key))} />
            <PilotCtaButton label={t("pilot.therapists.cta")} />
          </div>
          <PilotMedia
            kind="video"
            src="/ex_standing.mp4"
            className="aspect-video md:sticky md:top-32"
          />
        </div>

        <div className="rounded-2xl border border-foreground/10 bg-secondary p-6 space-y-4">
          <h3 className="text-lg font-bold tracking-tight text-foreground">
            {t("pilot.therapists.briefTitle")}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t("pilot.therapists.briefIntro")}
          </p>
          <PilotBulletList items={VIDEO_BRIEF_KEYS.map((key) => t(key))} />
        </div>
      </div>
    </PilotSection>
  );
};
