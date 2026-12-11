import type { ReactNode } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface PilotSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

/** Anchored section shell for the pilot page — heading + container, content as children. */
export const PilotSection = ({ id, title, subtitle, children, className = "" }: PilotSectionProps) => (
  <section id={id} className={`scroll-mt-32 py-16 md:py-24 ${className}`}>
    <div className="container mx-auto max-w-5xl px-4 md:px-6">
      <SectionHeading title={title} subtitle={subtitle} className="!mb-10 md:!mb-14" />
      {children}
    </div>
  </section>
);
