import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { EXTERNAL_LINKS } from "@/lib/constants";

interface PilotCtaButtonProps {
  label: string;
  /** Internal route to navigate to; omit to open the Calendly sign-up link. */
  to?: string;
}

const BUTTON_CLASSES =
  "h-11 border-0 bg-primary px-6 text-primary-foreground shadow-md hover:bg-primary/90";

/** Shared pilot CTA — links internally when given a route, otherwise opens Calendly. */
export const PilotCtaButton = ({ label, to }: PilotCtaButtonProps) =>
  to ? (
    <Button asChild size="lg" className={BUTTON_CLASSES}>
      <Link to={to}>
        {label}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </Button>
  ) : (
    <Button asChild size="lg" className={BUTTON_CLASSES}>
      <a href={EXTERNAL_LINKS.calendly} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowRight className="h-4 w-4" />
      </a>
    </Button>
  );
