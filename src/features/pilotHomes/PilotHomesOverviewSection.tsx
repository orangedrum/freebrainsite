import { useTranslation } from "react-i18next";
import { PilotMedia } from "@/components/shared/PilotMedia";

/** Overview — what the pilot is and why care homes join, next to an ambient video. */
export const PilotHomesOverviewSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-10 md:py-12">
      <div className="container mx-auto max-w-4xl space-y-8 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div className="space-y-6 text-left">
            <div className="space-y-2">
              <h2 className="text-lg font-bold tracking-tight text-foreground md:text-xl">
                {t("pilotHomes.intro.title")}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {t("pilotHomes.intro.body")}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold tracking-tight text-foreground md:text-xl">
                {t("pilotHomes.why.title")}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t("pilotHomes.why.body")}
              </p>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <PilotMedia kind="video" src="/ex_standing.mp4" className="aspect-video w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};
