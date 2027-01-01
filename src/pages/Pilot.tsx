import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PilotAcademicsSection } from "@/features/pilot/PilotAcademicsSection";
import { PilotClosingSection } from "@/features/pilot/PilotClosingSection";
import { PilotFacilitiesSection } from "@/features/pilot/PilotFacilitiesSection";
import { PilotHeroSection } from "@/features/pilot/PilotHeroSection";
import { PilotOverviewSection } from "@/features/pilot/PilotOverviewSection";
import { PilotSponsorSection } from "@/features/pilot/PilotSponsorSection";
import { PilotSubnav } from "@/features/pilot/PilotSubnav";
import { PilotTherapistsSection } from "@/features/pilot/PilotTherapistsSection";

/** Pilot prospectus page — hero, sticky in-page subnav, one section per audience. */
const Pilot = () => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Helmet>
        <title>{t("pilot.seoTitle")}</title>
        <meta name="description" content={t("pilot.seoDescription")} />
        <link rel="canonical" href="https://www.freethebrains.com/pilot" />
        <meta property="og:title" content={t("pilot.seoTitle")} />
        <meta property="og:description" content={t("pilot.seoDescription")} />
        <meta property="og:url" content="https://www.freethebrains.com/pilot" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:title" content={t("pilot.seoTitle")} />
        <meta name="twitter:description" content={t("pilot.seoDescription")} />
      </Helmet>
      <Header />
      <main className="flex-1">
        <PilotHeroSection />
        <PilotSubnav />
        <PilotOverviewSection />
        <PilotTherapistsSection />
        <PilotFacilitiesSection />
        <PilotAcademicsSection />
        <PilotSponsorSection />
        <PilotClosingSection />
      </main>
      <Footer />
    </div>
  );
};

export default Pilot;
