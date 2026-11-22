import type { ReactNode } from "react";

interface Props {
  title: ReactNode;
  lede?: ReactNode;
  /** Short wayfinding line shown above the title, sentence case. */
  kicker?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  size?: "lg" | "md";
  className?: string;
  id?: string;
}

export function SectionHeading({ title, lede, kicker, align = "left", tone = "light", size = "lg", className = "", id }: Props) {
  const kickerColor = tone === "dark" ? "text-yellow" : "text-terracotta";
  const ledeColor = tone === "dark" ? "text-cream/75" : "text-charcoal/70";
  return (
    <div className={`${align === "center" ? "text-center mx-auto" : ""} max-w-4xl ${className}`}>
      {kicker && <p className={`font-semibold ${kickerColor} mb-4 reveal`}>{kicker}</p>}
      <h2 id={id} className={`display ${size === "lg" ? "display-lg" : "display-md"} reveal`}>
        {title}
      </h2>
      {lede && <p className={`lede mt-6 ${ledeColor} reveal ${align === "center" ? "mx-auto" : ""}`}>{lede}</p>}
    </div>
  );
}
