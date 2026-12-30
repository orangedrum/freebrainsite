import { useTranslation } from "react-i18next";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import type { LearnGuideDefinition } from "./learnGuides";

interface LearnGuideFaqSectionProps {
  guide: LearnGuideDefinition;
}

/** FAQ accordion for a guide — the page renders the same items as FAQPage JSON-LD. */
export const LearnGuideFaqSection = ({ guide }: LearnGuideFaqSectionProps) => {
  const { t } = useTranslation();
  const { articleKey } = guide;

  return (
    <section className="container mx-auto max-w-4xl px-4 pb-16 md:px-6">
      <h2 className="text-2xl font-bold tracking-tight text-foreground">
        {t(`${articleKey}.faqTitle`)}
      </h2>
      <FaqAccordion
        items={guide.faqIds.map((faqId) => ({
          id: faqId,
          question: t(`${articleKey}.faq.${faqId}.question`),
          answer: t(`${articleKey}.faq.${faqId}.answer`),
        }))}
      />
    </section>
  );
};
