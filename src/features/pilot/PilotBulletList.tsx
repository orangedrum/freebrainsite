import { Check } from "lucide-react";

interface PilotBulletListProps {
  items: string[];
}

/** Check-marked bullet list used by the audience sections of the pilot page. */
export const PilotBulletList = ({ items }: PilotBulletListProps) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-pink" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
