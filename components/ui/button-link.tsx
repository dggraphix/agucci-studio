import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-[0.02em] transition duration-300",
        variant === "primary" &&
          "bg-champagne text-obsidian shadow-[0_14px_30px_rgba(244,231,220,0.18)] hover:-translate-y-0.5 hover:bg-white",
        variant === "secondary" &&
          "border border-white/15 bg-white/[0.06] text-champagne backdrop-blur-xl hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10",
        variant === "ghost" &&
          "text-champagne/80 hover:text-champagne",
        className
      )}
    >
      <span>{children}</span>
      {variant !== "ghost" ? <ArrowUpRight className="h-4 w-4" /> : null}
    </a>
  );
}
