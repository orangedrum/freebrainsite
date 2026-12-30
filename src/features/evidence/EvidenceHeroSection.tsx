import { useTranslation } from "react-i18next";
import { Pill } from "@/components/shared/Pill";

/** Evidence page hero — states the promise: every claim linked to its study. */
export const EvidenceHeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 text-center md:px-6">
        <div className="mb-4 flex justify-center">
          <Pill>{t("evidence.hero.pill")}</Pill>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {t("evidence.hero.title")}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          {t("evidence.hero.description")}
        </p>
      </div>
    </section>
  );
};
