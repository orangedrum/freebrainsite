import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EXTERNAL_LINKS } from "@/lib/constants";

/** Closing band — one last push into the participation form for every audience. */
export const PilotClosingSection = () => {
  const { t } = useTranslation();

  return (
    <section className="container mx-auto max-w-5xl px-4 pb-20 md:px-6 md:pb-28">
      <div className="rounded-2xl border border-foreground/10 bg-secondary p-8 text-center space-y-4 md:p-12">
        <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          {t("pilot.closing.title")}
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">{t("pilot.closing.body")}</p>
        <Button
          asChild
          size="lg"
          className="h-12 border-0 bg-primary px-8 text-primary-foreground shadow-md hover:bg-primary/90"
        >
          <a href={EXTERNAL_LINKS.calendly} target="_blank" rel="noopener noreferrer">
            {t("pilot.closing.cta")}
            <ArrowRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  );
};
