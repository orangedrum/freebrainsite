import type { ResearchSourceId } from "@/lib/researchSources";

/** One guide in the /learn hub — drives cards, article sections, FAQ and sources. */
export interface LearnGuideDefinition {
  /** URL segment under /learn/ */
  slug: string;
  /** Translation key prefix for the hub card, e.g. learn.cards.safelyExercise */
  cardKey: string;
  /** Translation key prefix for the article, e.g. learn.articles.safelyExercise */
  articleKey: string;
  /** Ordered section ids — must match the keys in learn.articles.<x>.sections */
  sectionIds: readonly string[];
  /** Ordered FAQ ids — must match the keys in learn.articles.<x>.faq */
  faqIds: readonly string[];
  /** Citations shown at the foot of the article */
  sourceIds: readonly ResearchSourceId[];
}

export const LEARN_GUIDES: readonly LearnGuideDefinition[] = [
  {
    slug: "help-a-parent-exercise-safely",
    cardKey: "learn.cards.safelyExercise",
    articleKey: "learn.articles.safelyExercise",
    sectionIds: ["clearance", "timing", "seatedFirst", "warningSigns", "rhythm", "routine"],
    faqIds: ["clearance", "frequency", "freezing"],
    sourceIds: ["ye2022RAS", "rutz2020", "northey2018"],
  },
  {
    slug: "safe-balance-exercises-at-home",
    cardKey: "learn.cards.balanceExercises",
    articleKey: "learn.articles.balanceExercises",
    sectionIds: [
      "whyBalance",
      "setup",
      "seatedExercises",
      "standingExercises",
      "dose",
      "stopSigns",
    ],
    faqIds: ["falls", "tooHard", "equipment"],
    sourceIds: ["sherrington2019", "sherrington2008"],
  },
  {
    slug: "seated-exercises-for-parkinsons",
    cardKey: "learn.cards.seatedExercises",
    articleKey: "learn.articles.seatedExercises",
    sectionIds: ["whySeated", "setup", "warmup", "routine", "progression", "makeItStick"],
    faqIds: ["wheelchair", "frequency", "pain"],
    sourceIds: ["northey2018", "kaufman2024", "sherrington2019"],
  },
  {
    slug: "stop-freezing-of-gait-at-home",
    cardKey: "learn.cards.freezingOfGait",
    articleKey: "learn.articles.freezingOfGait",
    sectionIds: ["whatIsFreezing", "cueing", "inTheMoment", "environment", "timing", "practice"],
    faqIds: ["cause", "worse", "bestCue"],
    sourceIds: ["ye2022RAS", "rutz2020", "danceMeta2026"],
  },
];

/** Looks up a guide by its URL slug; undefined for unknown slugs. */
export const findLearnGuide = (slug: string | undefined): LearnGuideDefinition | undefined =>
  LEARN_GUIDES.find((guide) => guide.slug === slug);
