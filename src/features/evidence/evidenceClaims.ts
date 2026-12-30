import type { ResearchSourceId } from "@/lib/researchSources";

/** Claim ids — must match evidence.claims keys in all four locales. */
export const EVIDENCE_CLAIM_IDS = ["dance", "balance", "cueing", "brain"] as const;

export type EvidenceClaimId = (typeof EVIDENCE_CLAIM_IDS)[number];

/** Which citations back each claim (single source of truth with the sources section). */
export const EVIDENCE_CLAIM_SOURCES: Record<EvidenceClaimId, ResearchSourceId[]> = {
  dance: ["sharpHewitt2014", "danceMeta2026"],
  balance: ["sherrington2019", "sherrington2008"],
  cueing: ["ye2022RAS", "rutz2020"],
  brain: ["northey2018", "kaufman2024"],
};
