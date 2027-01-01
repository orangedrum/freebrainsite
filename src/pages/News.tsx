import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NewsHeroSection } from "@/features/news/NewsHeroSection";
import { NewsListSection } from "@/features/news/NewsListSection";
import { buildNewsJsonLd } from "@/features/news/newsStructuredData";

const PAGE_URL = "https://www.freethebrains.com/news";

/** Announcements & press index — the permanent home for every partnership story. */
const News = () => {
  const { t } = useTranslation();
  const jsonLd = buildNewsJsonLd(t);

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Helmet>
        <title>{t("news.seoTitle")}</title>
        <meta name="description" content={t("news.seoDescription")} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={t("news.seoTitle")} />
        <meta property="og:description" content={t("news.seoDescription")} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:title" content={t("news.seoTitle")} />
        <meta name="twitter:description" content={t("news.seoDescription")} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Header />
      <main className="flex-1">
        <NewsHeroSection />
        <NewsListSection />
      </main>
      <Footer />
    </div>
  );
};

export default News;
