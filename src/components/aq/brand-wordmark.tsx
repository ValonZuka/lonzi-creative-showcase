import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

type BrandWordmarkProps = {
  className?: string;
  suffix?: string;
  text?: string;
  variant?: "default" | "nav" | "pixel" | "stone";
  animateLetters?: boolean;
};

export function BrandWordmark({
  className,
  suffix = "",
  text,
  variant = "default",
  animateLetters = false,
}: BrandWordmarkProps) {
  const label = text ?? `${brand.name}${suffix}`;
  const brandIndex = label.indexOf(brand.name);
  const yIndex = brandIndex < 0 ? -1 : brandIndex + brand.name.indexOf("Y");

  return (
    <span
      className={cn(
        "aq-wordmark",
        text !== undefined && "aq-wordmark-text",
        `aq-wordmark-${variant}`,
        className,
      )}
    >
      {animateLetters ? (
        Array.from(label).map((character, index) => (
          <span
            key={`${character}-${index}`}
            className="aq-wordmark-letter"
            style={{ animationDelay: `${index * 45}ms` }}
          >
            {index === yIndex ? <span className="aq-wordmark-y">{character}</span> : character}
          </span>
        ))
      ) : yIndex < 0 ? (
        label
      ) : (
        <>
          {label.slice(0, yIndex)}
          <span className="aq-wordmark-y">{label.slice(yIndex, yIndex + 1)}</span>
          {label.slice(yIndex + 1)}
        </>
      )}
    </span>
  );
}
