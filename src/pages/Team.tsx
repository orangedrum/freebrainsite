import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Modal } from "@/components/shared/Modal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GridBackground } from "@/components/shared/GridBackground";
import { AdvisorsSection } from "@/components/shared/AdvisorsSection";
import { FounderSection } from "@/features/team/FounderSection";
import { TeamStatsSection } from "@/features/team/TeamStatsSection";
import { GetInvolvedSection } from "@/features/home/GetInvolvedSection";
import { useModalState } from "@/hooks/useModalState";

/** Team page — slim composition layer: founder spotlight + advisors. */
const Team = () => {
  const { t } = useTranslation();
  const { modalConfig, openModal, closeModal } = useModalState();

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Helmet>
        <title>FreeBrain Research Team & Advisors | FreeBrain</title>
        <meta name="description" content="Meet the FreeBrain research team and advisors — experts in neurology, movement therapy, and neuroscience driving our mission to make movement medicine accessible." />
        <link rel="canonical" href="https://www.freethebrains.com/team" />
        <meta property="og:title" content="FreeBrain Research Team & Advisors | FreeBrain" />
        <meta property="og:description" content="Meet the FreeBrain research team and advisors — experts in neurology, movement therapy, and neuroscience." />
        <meta property="og:url" content="https://www.freethebrains.com/team" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:title" content="FreeBrain Research Team & Advisors | FreeBrain" />
        <meta name="twitter:description" content="Meet the FreeBrain research team and advisors." />
      </Helmet>
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-32 z-0">
          <img
            src="/disneydesignsprint.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-bottom md:object-[50%_75%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-background/85" />
          <GridBackground />
          <div className="container relative mx-auto px-4 md:px-6 z-10">
            <SectionHeading title={t("team.title")} subtitle={t("team.subtitle")} headingLevel={1} />
          </div>
        </section>

        <AdvisorsSection onOpenModal={openModal} />
        <FounderSection />
        <TeamStatsSection />
        <GetInvolvedSection onOpenModal={openModal} />
      </main>

      <Footer />

      <Modal
        config={modalConfig}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
      />
    </div>
  );
};

export default Team;
