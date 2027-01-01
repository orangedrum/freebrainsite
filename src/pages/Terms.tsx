import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TermsDocument } from "@/features/terms/TermsDocument";

/** FreeBrain Terms & Services — stable short URL linked from checkboxes and the footer. */
const Terms = () => {
  const { t } = useTranslation("terms");

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Helmet>
        <title>{t("meta.title")}</title>
        <meta name="description" content={t("meta.description")} />
        <link rel="canonical" href="https://www.freethebrains.com/terms" />
        <meta property="og:title" content={t("meta.title")} />
        <meta property="og:description" content={t("meta.description")} />
        <meta property="og:url" content="https://www.freethebrains.com/terms" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t("meta.title")} />
        <meta name="twitter:description" content={t("meta.description")} />
        <meta name="twitter:image" content="https://vibe.filesafe.space/1782179753705442134/assets/de6cc338-aff0-4728-a0d5-b16baa753da7.png" />
      </Helmet>
      <Header />
      <main className="flex-1">
        <section className="container mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-20">
          <TermsDocument />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
