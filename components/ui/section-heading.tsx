import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-4 sm:space-y-5",
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="headline-balance max-w-4xl font-display text-4xl leading-[0.96] text-champagne sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      <p
        className={cn(
          "copy-balance max-w-2xl text-base leading-7 text-champagne/70 sm:text-lg",
          align === "center" && "mx-auto"
        )}
      >
        {description}
      </p>
    </div>
  );
}
