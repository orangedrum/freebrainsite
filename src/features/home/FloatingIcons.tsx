import { Accessibility, BicepsFlexed, Brain, BrainCircuit, CircuitBoard, Dumbbell } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface FloatingIcon {
  icon: LucideIcon;
  /** Absolute position + size inside the hero, edge-hugging so copy stays clear. */
  className: string;
  /** Negative delays stagger the shared drift so icons never move in lockstep. */
  delay: string;
}

const FLOATING_ICONS: FloatingIcon[] = [
  { icon: Brain, className: "left-[3%] top-[14%] h-[67px] w-[67px] md:h-24 md:w-24", delay: "0s" },
  { icon: Dumbbell, className: "right-[5%] top-[8%] h-[58px] w-[58px] md:h-[77px] md:w-[77px]", delay: "-0.8s" },
  { icon: CircuitBoard, className: "left-[7%] bottom-[16%] h-[58px] w-[58px] md:h-[77px] md:w-[77px]", delay: "-1.6s" },
  { icon: BrainCircuit, className: "right-[3%] bottom-[20%] h-[67px] w-[67px] md:h-24 md:w-24", delay: "-2.4s" },
  { icon: BicepsFlexed, className: "left-[16%] top-[48%] hidden h-[53px] w-[53px] md:block", delay: "-3.2s" },
  { icon: Accessibility, className: "right-[14%] top-[52%] hidden h-[53px] w-[53px] md:block", delay: "-4s" },
];

/** Decorative brand-pink icons drifting behind the home hero — pure polish,
 *  never interactive, never affecting layout (absolute + pointer-events-none). */
export const FloatingIcons = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
    {FLOATING_ICONS.map(({ icon: Icon, className, delay }) => (
      <Icon
        key={delay}
        className={`absolute animate-organic-float text-brand-pink opacity-[0.48] ${className}`}
        style={{ animationDelay: delay }}
        strokeWidth={1.5}
      />
    ))}
  </div>
);
