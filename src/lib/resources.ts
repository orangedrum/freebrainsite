import { Activity, BookOpen, ClipboardList, FileSearch } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ResourceLink {
  href: string;
  icon: LucideIcon;
  titleKey: string;
  descriptionKey: string;
}

/** The four resources shown in the header submenu and the home hero pills. */
export const RESOURCES: ResourceLink[] = [
  {
    href: "/movement-planner",
    icon: ClipboardList,
    titleKey: "header.movementPlanner",
    descriptionKey: "header.movementPlannerDescription",
  },
  {
    href: "/movements",
    icon: Activity,
    titleKey: "header.exerciseFinder",
    descriptionKey: "header.exerciseFinderDescription",
  },
  {
    href: "/learn",
    icon: BookOpen,
    titleKey: "header.learn",
    descriptionKey: "header.learnDescription",
  },
  {
    href: "/evidence",
    icon: FileSearch,
    titleKey: "header.evidence",
    descriptionKey: "header.evidenceDescription",
  },
];
