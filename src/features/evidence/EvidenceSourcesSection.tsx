import { useTranslation } from "react-i18next";
import { SourceList } from "@/components/shared/SourceList";
import { ALL_RESEARCH_SOURCES } from "@/lib/researchSources";

/** Single deduped reference list of every study cited on the page. */
export const EvidenceSourcesSection = () => {
  const { t } = useTranslation();

  return (
    <section className="container mx-auto max-w-4xl px-4 pb-16 md:px-6">
      <SourceList
        sourceIds={ALL_RESEARCH_SOURCES.map((source) => source.id)}
        heading={t("evidence.sourcesTitle")}
      />
    </section>
  );
};
