import { useTranslation } from "react-i18next";

const OFFER_KEYS = ["offer1", "offer2", "offer3", "offer4", "offer5"] as const;
const ASK_KEYS = ["ask1", "ask2", "ask3", "ask4", "ask5"] as const;

/** Deal sheet — what the care home gets from the pilot, and what we ask in return. */
export const PilotHomesOfferSection = () => {
  const { t } = useTranslation();

  const renderList = (title: string, prefix: string, keys: readonly string[]) => (
    <div className="space-y-3">
      <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
      <div className="rounded-2xl border border-foreground/10 bg-secondary p-6">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-brand-accent">
          {keys.map((key) => (
            <li key={key}>{t(`${prefix}.${key}`)}</li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <section className="py-10 md:py-12">
      <div className="container mx-auto grid max-w-4xl gap-8 px-4 md:grid-cols-2 md:items-start md:px-6">
        {renderList(t("pilotHomes.offer.title"), "pilotHomes.offer", OFFER_KEYS)}
        {renderList(t("pilotHomes.ask.title"), "pilotHomes.ask", ASK_KEYS)}
      </div>
    </section>
  );
};
