import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant =
  | "primary"
  | "secondary"
  | "light"
  | "glass"
  | "quiet"
  | "shimmer";

// Every button on the site: 48px tall, 14px corners. Variants carry the colour
// and the shadow, so a button reads the same wherever it sits and a quiet one
// can sit flat.
const base =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-control px-6 text-[0.9375rem] font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-[var(--ease-editorial)] active:translate-y-px";

const variants: Record<Variant, string> = {
  primary: "shadow-card bg-navy text-cream hover:bg-navy-700",
  secondary:
    "shadow-card bg-cream text-navy ring-1 ring-navy/15 ring-inset hover:bg-white",
  // On photographs and navy bands.
  light: "shadow-card bg-cream text-navy hover:bg-white",
  glass:
    "shadow-card bg-navy/80 text-cream ring-1 ring-white/25 ring-inset backdrop-blur-[2px] hover:bg-navy",
  // The second action beside a filled one, on a photograph: an outline with no
  // fill and no shadow, so only one button on the screen reads as the main one.
  quiet:
    "text-white ring-1 ring-white/45 ring-inset backdrop-blur-[2px] hover:bg-white/12",
  // The month's highlight only: lime pill with a spark round the rim and a
  // glint across the face (see .shimmer in globals.css).
  shimmer: "shadow-card shimmer rounded-full bg-[#86c43a]",
};

type Props = {
  variant?: Variant;
  href?: string;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">;

export function Button({
  variant = "primary",
  href,
  children,
  className = "",
  ...rest
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    const external = href.startsWith("http");
    return (
      <Link
        href={href}
        className={cls}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
