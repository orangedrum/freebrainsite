interface PillProps {
  children: React.ReactNode;
}

/** Section badge/pill with a high-contrast outline, matching the hero's "presented by" badge. */
export const Pill = ({ children }: PillProps) => (
  <div className="inline-flex items-center rounded-full border border-foreground bg-foreground/10 px-3 py-1 text-sm font-medium text-foreground">
    {children}
  </div>
);
