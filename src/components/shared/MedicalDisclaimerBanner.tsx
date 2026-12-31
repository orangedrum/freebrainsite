import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface MedicalDisclaimerBannerProps {
  onDismiss: () => void;
}

/** Compact "not medical advice" banner shown above planner/movement content. */
export const MedicalDisclaimerBanner = ({ onDismiss }: MedicalDisclaimerBannerProps) => {
  const { t } = useTranslation();

  return (
    <div className="relative">
      <Alert className="border-warning bg-background py-2 pl-3 pr-8 shadow-md">
        <AlertDescription className="text-[10px] leading-snug text-foreground/90">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <p>{t("movementPlanner.disclaimer")}</p>
            <Link
              to="/terms"
              className="relative z-10 ml-auto font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              {t("movementPlanner.disclaimerFull")}
            </Link>
          </div>
        </AlertDescription>
      </Alert>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={t("movementPlanner.alert.close")}
        className="absolute right-1.5 top-1.5 rounded-full p-0.5 text-foreground transition-colors hover:bg-foreground/10"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
};
