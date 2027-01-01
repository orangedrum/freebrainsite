import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { FaqJsonLd } from "@/components/shared/FaqJsonLd";
import { HealthDisclaimer } from "@/components/shared/HealthDisclaimer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { EvidenceClaimsSection } from "@/features/evidence/EvidenceClaimsSection";
import { EvidenceFaqSection } from "@/features/evidence/EvidenceFaqSection";
import { EvidenceHeroSection } from "@/features/evidence/EvidenceHeroSection";
import { EvidenceSourcesSection } from "@/features/evidence/EvidenceSourcesSection";
import { EVIDENCE_FAQ_ITEMS } from "@/features/evidence/evidenceFaqItems";

/** Evidence page — every movement-therapy claim linked to its published source. */
const Evidence = () => {
  const { t } = useTranslation();
  const canonical = "https://www.freethebrains.com/evidence";

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Helmet>
        <title>{t("evidence.seoTitle")}</title>
        <meta name="description" content={t("evidence.seoDescription")} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={t("evidence.seoTitle")} />
        <meta property="og:description" content={t("evidence.seoDescription")} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:title" content={t("evidence.seoTitle")} />
        <meta name="twitter:description" content={t("evidence.seoDescription")} />
      </Helmet>
      <FaqJsonLd items={EVIDENCE_FAQ_ITEMS} />
      <Header />
      <main className="flex-1">
        <EvidenceHeroSection />
        <EvidenceClaimsSection />
        <div className="container mx-auto max-w-4xl px-4 pb-12 md:px-6">
          <HealthDisclaimer />
        </div>
        <EvidenceFaqSection />
        <EvidenceSourcesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Evidence;
