import {
  RESEARCH_SOURCES,
  type ResearchSourceId,
} from "@/lib/researchSources";

interface SourceListProps {
  sourceIds: ResearchSourceId[];
  /** Optional section heading; omit when the list sits under an existing heading. */
  heading?: string;
}

/**
 * Numbered citation list — authors, year, linked title, publisher.
 * Citations are proper nouns kept in code, so no translation keys here.
 */
export const SourceList = ({ sourceIds, heading }: SourceListProps) => (
  <div>
    {heading && (
      <h2 className="text-xl font-bold tracking-tight text-foreground">{heading}</h2>
    )}
    <ol className="mt-3 space-y-2">
      {sourceIds.map((id) => {
        const source = RESEARCH_SOURCES[id];
        return (
          <li key={id} className="text-sm leading-relaxed text-muted-foreground">
            {source.authors} ({source.year}).{" "}
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 hover:text-primary"
            >
              {source.title}
            </a>
            . {source.publisher}.
          </li>
        );
      })}
    </ol>
  </div>
);
