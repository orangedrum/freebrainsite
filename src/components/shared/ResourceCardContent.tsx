import { useTranslation } from "react-i18next";
import type { ResourceLink } from "@/lib/resources";

interface ResourceCardContentProps {
  resource: ResourceLink;
}

/** Icon + title + description block — shared by the header submenu and hero cards. */
export const ResourceCardContent = ({ resource }: ResourceCardContentProps) => {
  const { t } = useTranslation();
  const Icon = resource.icon;

  return (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card">
        <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
      </span>
      <span className="min-w-0 text-left">
        <span className="block text-foreground">{t(resource.titleKey)}</span>
        <span className="mt-1 block text-xs leading-snug text-muted-foreground">
          {t(resource.descriptionKey)}
        </span>
      </span>
    </>
  );
};
