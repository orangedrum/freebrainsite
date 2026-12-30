import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Pill } from "@/components/shared/Pill";

/** Learn hub hero — introduces the guide collection and links to the Evidence page. */
export const LearnHeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 text-center md:px-6">
        <div className="mb-4 flex justify-center">
          <Pill>{t("learn.hero.pill")}</Pill>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {t("learn.hero.title")}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          {t("learn.hero.description")}
        </p>
        <Link
          to="/evidence"
          className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
        >
          {t("learn.shared.viewEvidence")}
        </Link>
      </div>
    </section>
  );
};
