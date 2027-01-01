import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LearnGuideListSection } from "@/features/learn/LearnGuideListSection";
import { LearnHeroSection } from "@/features/learn/LearnHeroSection";
import { LearnGuidePromoCard } from "@/components/shared/LearnGuidePromoCard";

/** Learn hub — hero plus the guide card grid (one card per guide). */
const Learn = () => {
  const { t } = useTranslation();
  const canonical = "https://www.freethebrains.com/learn";

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Helmet>
        <title>{t("learn.seoTitle")}</title>
        <meta name="description" content={t("learn.seoDescription")} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={t("learn.seoTitle")} />
        <meta property="og:description" content={t("learn.seoDescription")} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:title" content={t("learn.seoTitle")} />
        <meta name="twitter:description" content={t("learn.seoDescription")} />
      </Helmet>
      <Header />
      <main className="flex-1">
        <LearnHeroSection />
        <div className="container mx-auto max-w-4xl px-4 pb-12 md:px-6">
          <LearnGuidePromoCard />
        </div>
        <LearnGuideListSection />
      </main>
      <Footer />
    </div>
  );
};

export default Learn;
