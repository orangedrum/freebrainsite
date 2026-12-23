import { useTranslation } from "react-i18next";
import { PilotMedia } from "@/components/shared/PilotMedia";
import { PilotBulletList } from "./PilotBulletList";
import { PilotCtaButton } from "./PilotCtaButton";
import { PilotSection } from "./PilotSection";

const BULLET_KEYS = [
  "pilot.academics.bullet1",
  "pilot.academics.bullet2",
  "pilot.academics.bullet3",
] as const;

/** Audience section — strategic partnerships with academic programs. */
export const PilotAcademicsSection = () => {
  const { t } = useTranslation();

  return (
    <PilotSection
      id="academics"
      title={t("pilot.academics.title")}
      subtitle={t("pilot.academics.subtitle")}
      className="bg-secondary/30"
    >
      <div className="grid items-center gap-8 md:grid-cols-2">
        <PilotMedia
          kind="image"
          src="/academicpartnership.jpg"
          alt={t("pilot.media.academicsAlt")}
          className="aspect-[4/3]"
        />
        <div className="space-y-6">
          <p className="leading-relaxed text-foreground/90">{t("pilot.academics.body")}</p>
          <PilotBulletList items={BULLET_KEYS.map((key) => t(key))} />
          <PilotCtaButton label={t("pilot.academics.cta")} />
        </div>
      </div>
    </PilotSection>
  );
};
