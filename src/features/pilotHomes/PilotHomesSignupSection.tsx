import { type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EXTERNAL_LINKS } from "@/lib/constants";

interface PilotHomesSignupSectionProps {
  /** The signup form, composed by the page so this feature stays import-clean. */
  children: ReactNode;
}

/** Next step — the signup form plus a no-obligation call for facilities that prefer to talk. */
export const PilotHomesSignupSection = ({ children }: PilotHomesSignupSectionProps) => {
  const { t } = useTranslation();

  return (
    <section className="py-10 md:py-12">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div
          id="next-step"
          className="space-y-4 rounded-2xl border border-foreground/10 bg-secondary p-8"
        >
          <h2 className="text-xl font-bold text-foreground">{t("pilotHomes.signup.title")}</h2>
          <p className="leading-relaxed text-muted-foreground">{t("pilotHomes.signup.body")}</p>
          {children}
          <div className="space-y-2 border-t border-foreground/10 pt-4">
            <p className="text-sm font-semibold text-foreground">
              {t("pilotHomes.signup.callTitle")}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t("pilotHomes.signup.callBody")}
            </p>
            <Button asChild variant="outline" className="mt-1">
              <a href={EXTERNAL_LINKS.calendly} target="_blank" rel="noopener noreferrer">
                {t("pilotHomes.signup.callCta")}
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
