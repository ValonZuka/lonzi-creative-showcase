import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { themeForMood, type SectionTheme } from "@/components/aq/mood-provider";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("aq-container", className)} {...props} />;
}

type SectionProps = HTMLAttributes<HTMLElement> & {
  as?: "section" | "footer";
  "data-theme"?: SectionTheme;
  "data-mood"?: string;
  children: ReactNode;
};

export function Section({ as: Element = "section", children, className, ...props }: SectionProps) {
  return (
    <Element className={cn("aq-section", className)} data-theme={themeForMood(props["data-mood"])} {...props}>
      {children}
    </Element>
  );
}
