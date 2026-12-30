/**
 * Peer-reviewed sources behind every claim on the Learn guides and the
 * Evidence page. Single source of truth: the evidence page, the guide
 * articles, and their JSON-LD all read from here — proper nouns stay in
 * the code, never in translation files.
 */

export type ResearchSourceId =
  | "sherrington2019"
  | "sherrington2008"
  | "sharpHewitt2014"
  | "danceMeta2026"
  | "ye2022RAS"
  | "rutz2020"
  | "northey2018"
  | "kaufman2024";

export interface ResearchSource {
  id: ResearchSourceId;
  authors: string;
  year: number;
  title: string;
  publisher: string;
  url: string;
}

export const RESEARCH_SOURCES: Record<ResearchSourceId, ResearchSource> = {
  sherrington2019: {
    id: "sherrington2019",
    authors: "Sherrington C, Fairhall NJ, Wallbank GK, et al.",
    year: 2019,
    title: "Exercise for preventing falls in older people living in the community",
    publisher: "Cochrane Database of Systematic Reviews",
    url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD012424.pub2/full",
  },
  sherrington2008: {
    id: "sherrington2008",
    authors: "Sherrington C, Whitney JC, Lord SR, et al.",
    year: 2008,
    title: "Effective Exercise for the Prevention of Falls: A Systematic Review and Meta-Analysis",
    publisher: "Journal of the American Geriatrics Society",
    url: "https://agsjournals.onlinelibrary.wiley.com/doi/10.1111/j.1532-5415.2008.02014.x",
  },
  sharpHewitt2014: {
    id: "sharpHewitt2014",
    authors: "Sharp K, Hewitt A",
    year: 2014,
    title:
      "Dance as an intervention for people with Parkinson's disease: A systematic review and meta-analysis",
    publisher: "Neuroscience & Biobehavioral Reviews",
    url: "https://www.sciencedirect.com/science/article/pii/S014976341400236X",
  },
  danceMeta2026: {
    id: "danceMeta2026",
    authors: "Mehta R, et al.",
    year: 2026,
    title:
      "Dance as Complementary Therapy for Parkinson's Disease: Systematic Review and Meta-Analysis",
    publisher: "Parkinson's Disease (Wiley)",
    url: "https://onlinelibrary.wiley.com/doi/10.1155/padi/1246727",
  },
  ye2022RAS: {
    id: "ye2022RAS",
    authors: "Ye G, Li L, He Q, Jia M, Poon P",
    year: 2022,
    title:
      "Rhythmic auditory stimulation promotes gait recovery in Parkinson's patients: A systematic review and meta-analysis",
    publisher: "Frontiers in Neurology",
    url: "https://www.frontiersin.org/journals/neurology/articles/10.3389/fneur.2022.940419/full",
  },
  rutz2020: {
    id: "rutz2020",
    authors: "Rutz DG, et al.",
    year: 2020,
    title:
      "Physical Therapy for Freezing of Gait and Gait Impairments in Parkinson Disease: A Systematic Review",
    publisher: "PM&R (Wiley)",
    url: "https://onlinelibrary.wiley.com/doi/10.1002/pmrj.12337",
  },
  northey2018: {
    id: "northey2018",
    authors: "Northey JM, Cherbuin N, Pumpa KL, Smee DF, Rattray B",
    year: 2018,
    title:
      "Exercise interventions for cognitive function in adults older than 50: a systematic review with meta-analysis",
    publisher: "British Journal of Sports Medicine",
    url: "https://bjsm.bmj.com/content/52/3/154",
  },
  kaufman2024: {
    id: "kaufman2024",
    authors: "Kaufman M, Dyrek P, Fredericson M, et al.",
    year: 2024,
    title: "The Role of Physical Exercise in Cognitive Preservation: A Systematic Review",
    publisher: "American Journal of Lifestyle Medicine",
    url: "https://journals.sagepub.com/doi/full/10.1177/15598276231201555",
  },
};

/** All sources in a stable display order (deduplicated). */
export const ALL_RESEARCH_SOURCES: ResearchSource[] = Object.values(RESEARCH_SOURCES);
