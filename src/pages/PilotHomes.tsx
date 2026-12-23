import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FaqJsonLd } from "@/components/shared/FaqJsonLd";
import { PilotSignupForm } from "@/features/pilotSignup/PilotSignupForm";
import { PilotHomesFaqSection } from "@/features/pilotHomes/PilotHomesFaqSection";
import { PILOT_HOMES_FAQ_ITEMS } from "@/features/pilotHomes/pilotHomesFaqItems";
import { PilotHomesHeroSection } from "@/features/pilotHomes/PilotHomesHeroSection";
import { PilotHomesOfferSection } from "@/features/pilotHomes/PilotHomesOfferSection";
import { PilotHomesOverviewSection } from "@/features/pilotHomes/PilotHomesOverviewSection";
import { PilotHomesProcessSection } from "@/features/pilotHomes/PilotHomesProcessSection";
import { PilotHomesSignupSection } from "@/features/pilotHomes/PilotHomesSignupSection";

const SITE_URL = "https://www.freethebrains.com";
const PAGE_URL = `${SITE_URL}/pilot-homes`;
const PAGE_IMAGE = `${SITE_URL}/whatis_nursingstaff.png`;

/** Generic care-home pilot page — sign up, or book a no-obligation call. */
const PilotHomes = () => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Helmet>
        <title>{t("pilotHomes.seoTitle")}</title>
        <meta name="description" content={t("pilotHomes.seoDescription")} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={t("pilotHomes.seoTitle")} />
        <meta property="og:description" content={t("pilotHomes.seoDescription")} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={PAGE_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t("pilotHomes.seoTitle")} />
        <meta name="twitter:description" content={t("pilotHomes.seoDescription")} />
        <meta name="twitter:image" content={PAGE_IMAGE} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: t("pilotHomes.seoTitle"),
            description: t("pilotHomes.seoDescription"),
            url: PAGE_URL,
            primaryImageOfPage: { "@type": "ImageObject", url: PAGE_IMAGE },
            publisher: {
              "@type": "Organization",
              name: "FreeBrain",
              url: `${SITE_URL}/`,
            },
          })}
        </script>
      </Helmet>
      <FaqJsonLd items={PILOT_HOMES_FAQ_ITEMS} />
      <Header />
      <main className="flex-1">
        <PilotHomesHeroSection />
        <PilotHomesOverviewSection />
        <PilotHomesOfferSection />
        <PilotHomesProcessSection />
        <PilotHomesSignupSection>
          <PilotSignupForm isTangoProgram={false} />
        </PilotHomesSignupSection>
        <PilotHomesFaqSection />
      </main>
      <Footer />
    </div>
  );
};

export default PilotHomes;
