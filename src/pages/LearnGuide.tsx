import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Navigate, useParams } from "react-router-dom";
import { ArticleJsonLd } from "@/components/shared/ArticleJsonLd";
import { FaqJsonLd } from "@/components/shared/FaqJsonLd";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LearnGuideArticle } from "@/features/learn/LearnGuideArticle";
import { LearnGuideFaqSection } from "@/features/learn/LearnGuideFaqSection";
import { buildLearnFaqJsonLdItems } from "@/features/learn/learnGuideFaqItems";
import { findLearnGuide } from "@/features/learn/learnGuides";

/** Single guide page — /learn/<slug>; unknown slugs redirect to the hub. */
const LearnGuide = () => {
  const { t } = useTranslation();
  const { slug } = useParams();
  const guide = findLearnGuide(slug);

  if (!guide) {
    return <Navigate to="/learn" replace />;
  }

  const canonical = `https://www.freethebrains.com/learn/${guide.slug}`;

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Helmet>
        <title>{t(`${guide.articleKey}.seoTitle`)}</title>
        <meta name="description" content={t(`${guide.articleKey}.seoDescription`)} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={t(`${guide.articleKey}.seoTitle`)} />
        <meta property="og:description" content={t(`${guide.articleKey}.seoDescription`)} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:title" content={t(`${guide.articleKey}.seoTitle`)} />
        <meta name="twitter:description" content={t(`${guide.articleKey}.seoDescription`)} />
      </Helmet>
      <ArticleJsonLd
        headline={t(`${guide.articleKey}.title`)}
        description={t(`${guide.articleKey}.seoDescription`)}
        url={canonical}
      />
      <FaqJsonLd items={buildLearnFaqJsonLdItems(guide)} />
      <Header />
      <main className="flex-1">
        <div className="pt-10 md:pt-16">
          <LearnGuideArticle guide={guide} />
        </div>
        <LearnGuideFaqSection guide={guide} />
      </main>
      <Footer />
    </div>
  );
};

export default LearnGuide;
