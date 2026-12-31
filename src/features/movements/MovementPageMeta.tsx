import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { MedicalDisclaimerBanner } from "@/components/shared/MedicalDisclaimerBanner";
import { ResearchCitation } from "@/components/shared/ResearchCitation";

interface MovementPageMetaProps {
  /** Current-page breadcrumb label; defaults to the movements title. */
  breadcrumbTitle?: string;
  /** Destination of the research byline's team link. */
  researchHref?: string;
}

export const MovementPageMeta = ({
  breadcrumbTitle,
  researchHref = "#movement-research",
}: MovementPageMetaProps) => {
  const { t } = useTranslation();
  const [isAlertDismissed, setIsAlertDismissed] = useState(false);

  return (
    <div className="space-y-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/">{t("breadcrumb.home")}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>
              {breadcrumbTitle ?? t("movements.title")}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {!isAlertDismissed && (
        <MedicalDisclaimerBanner onDismiss={() => setIsAlertDismissed(true)} />
      )}

      <ResearchCitation href={researchHref} />
    </div>
  );
};
