import { useTranslation } from "react-i18next";
import { SourceList } from "@/components/shared/SourceList";
import { EVIDENCE_CLAIM_IDS, EVIDENCE_CLAIM_SOURCES } from "./evidenceClaims";

/** The four evidence claims — each with its plain-language summary and citations. */
export const EvidenceClaimsSection = () => {
  const { t } = useTranslation();

  return (
    <section className="pb-12">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          {t("evidence.claimsTitle")}
        </h2>
        <div className="mt-6 space-y-8">
          {EVIDENCE_CLAIM_IDS.map((claimId) => (
            <div
              key={claimId}
              className="rounded-lg border border-border bg-secondary p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {t(`evidence.claims.${claimId}.claim`)}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t(`evidence.claims.${claimId}.summary`)}
              </p>
              <div className="mt-4 border-t border-border pt-4">
                <SourceList sourceIds={EVIDENCE_CLAIM_SOURCES[claimId]} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
