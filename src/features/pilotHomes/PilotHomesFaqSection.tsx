import { useTranslation } from "react-i18next";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { PILOT_HOMES_FAQ_ITEMS } from "./pilotHomesFaqItems";

/** FAQ — accordion for readers; the page renders the same items as FAQPage JSON-LD. */
export const PilotHomesFaqSection = () => {
  const { t } = useTranslation();

  return (
    <section className="container mx-auto max-w-4xl px-4 pb-16 md:px-6">
      <h2 className="text-2xl font-bold tracking-tight text-foreground">
        {t("pilotHomes.faq.title")}
      </h2>
      <FaqAccordion
        items={PILOT_HOMES_FAQ_ITEMS.map(({ id, questionKey, answerKey }) => ({
          id,
          question: t(questionKey),
          answer: t(answerKey),
        }))}
      />
    </section>
  );
};
