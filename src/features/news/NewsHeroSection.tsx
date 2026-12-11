import { useTranslation } from "react-i18next";

/** News page intro — H1 and one-line promise, centred above the announcements. */
export const NewsHeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="container mx-auto max-w-4xl px-4 pb-10 pt-16 text-center md:px-6 md:pt-24">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {t("news.title")}
        </h1>
        <p className="text-lg text-foreground/90 md:text-xl">{t("news.subtitle")}</p>
      </div>
    </section>
  );
};
