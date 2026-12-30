import type { LearnGuideDefinition } from "./learnGuides";

/** FAQPage JSON-LD items for a guide, shaped for the shared FaqJsonLd component. */
export const buildLearnFaqJsonLdItems = (guide: LearnGuideDefinition) =>
  guide.faqIds.map((faqId) => ({
    id: faqId,
    questionKey: `${guide.articleKey}.faq.${faqId}.question`,
    answerKey: `${guide.articleKey}.faq.${faqId}.answer`,
  }));
