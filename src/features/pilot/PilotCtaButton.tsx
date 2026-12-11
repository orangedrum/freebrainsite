import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EXTERNAL_LINKS } from "@/lib/constants";

interface PilotCtaButtonProps {
  label: string;
}

/** Shared "get involved" CTA — opens the participation form in a new tab. */
export const PilotCtaButton = ({ label }: PilotCtaButtonProps) => (
  <Button
    asChild
    size="lg"
    className="h-11 border-0 bg-primary px-6 text-primary-foreground shadow-md hover:bg-primary/90"
  >
    <a href={EXTERNAL_LINKS.calendly} target="_blank" rel="noopener noreferrer">
      {label}
      <ArrowRight className="h-4 w-4" />
    </a>
  </Button>
);
