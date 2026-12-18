import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("aq-container", className)} {...props} />;
}

type SectionProps = HTMLAttributes<HTMLElement> & {
  as?: "section" | "footer";
  children: ReactNode;
};

export function Section({ as: Element = "section", children, className, ...props }: SectionProps) {
  return (
    <Element className={cn("aq-section", className)} {...props}>
      {children}
    </Element>
  );
}
