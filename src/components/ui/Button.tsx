import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "dark";

interface BaseProps {
  variant?: Variant;
  size?: "md" | "sm";
  arrow?: boolean;
  onLight?: boolean;
  className?: string;
  children: ReactNode;
}

type LinkProps = BaseProps & { href: string } & Omit<ComponentProps<"a">, "href" | "children">;
type ButtonProps = BaseProps & { href?: undefined } & Omit<ComponentProps<"button">, "children">;

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Button(props: LinkProps | ButtonProps) {
  const { variant = "primary", size = "md", arrow = false, onLight = false, className = "", children } = props;
  const cls = ["btn", `btn-${variant}`, size === "sm" ? "btn-sm" : "", onLight ? "on-light" : "", className].filter(Boolean).join(" ");

  const rest = Object.fromEntries(Object.entries(props).filter(([k]) => !["href", "variant", "size", "arrow", "onLight", "className", "children"].includes(k)));

  if ("href" in props && typeof props.href === "string") {
    const { href } = props;
    const external = /^https?:/.test(href);
    const anchor = href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external || anchor) {
      return (
        <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
          {children}
          {arrow && <Arrow />}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
        {arrow && <Arrow />}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
