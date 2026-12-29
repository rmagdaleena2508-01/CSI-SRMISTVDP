import Link from "next/link";
import { Img as Image } from "@/components/ui/Img";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";

type FooterLink = { label: string; href: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Chapter",
    links: [
      { label: "About", href: "/about" },
      { label: "Events", href: "/events" },
      { label: "Team", href: "/team" },
      { label: "Insights", href: "/insights" },
      { label: "Photo library", href: "/gallery" },
    ],
  },
  {
    title: "Follow",
    links: [
      { label: "LinkedIn", href: site.socials.linkedin },
      { label: "Instagram", href: site.socials.instagram },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "DM on LinkedIn", href: site.socials.linkedin },
      { label: "FAQ", href: "/about#faq" },
    ],
  },
];

/**
 * The closing band of every page: the chapter's seal and name over a meadow
 * under an open sky, with the links set in the clear air at the top so the
 * cloud and the hill stay unobstructed below them.
 *
 * Two crops of the same photograph, swapped by width rather than scaled: a
 * tall one for phones and a wide one from tablets up. A single file would
 * either show a sliver of sky on a phone or waste a phone's bandwidth on a
 * laptop-sized frame.
 */
export function Footer() {
  return (
    <footer
      className="theme-fixed relative isolate overflow-hidden text-white"
      style={
        {
          "--meadow-tall": `url(${asset("/images/brand/meadow-tall.webp")})`,
          "--meadow-wide": `url(${asset("/images/brand/meadow-wide.webp")})`,
          "--meadow-tall-night": `url(${asset("/images/brand/meadow-tall-night.webp")})`,
          "--meadow-wide-night": `url(${asset("/images/brand/meadow-wide-night.webp")})`,
        } as React.CSSProperties
      }
    >
      {/* The photograph, as a background rather than an <img>, so the crops
          swap on a media query with no second request, and the night sky
          swaps with the theme. The rules live in globals.css; this element
          only chooses the crop. */}
      <div aria-hidden className="meadow meadow-tall absolute inset-0 -z-20 md:hidden" />
      <div aria-hidden className="meadow meadow-wide absolute inset-0 -z-20 hidden md:block" />

      {/* The navy band above ends on a hard line against the sky. A short
          wash of that same navy at the very top turns the seam into a
          gradient, and it darkens the sky just enough to hold white text. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 bg-gradient-to-b from-navy/70 via-navy/25 to-transparent dark:from-navy/30 dark:via-navy/10"
      />

      <div className="container-editorial relative min-h-[194.6vw] pt-12 pb-12 md:min-h-[clamp(42rem,56.3vw,52rem)] md:pt-20">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/images/brand/csi-emblem-metal.webp"
                alt=""
                width={56}
                height={56}
                className="size-12 rounded-full bg-white/80 p-[3px] ring-1 ring-white/70 drop-shadow-[0_4px_16px_rgba(18,38,92,0.45)] md:size-16"
              />
              <div>
                <p className="text-[1.0625rem] leading-tight font-semibold tracking-[-0.02em] text-white [text-shadow:0_1px_12px_rgba(18,38,92,0.5)] md:text-[1.25rem]">
                  {site.name}
                </p>
                <p className="text-[0.8125rem] text-white/75 [text-shadow:0_1px_10px_rgba(18,38,92,0.5)]">
                  {site.institution}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-[26ch] md:max-w-[34ch] text-[0.9375rem] leading-relaxed text-white/90 text-pretty [text-shadow:0_1px_12px_rgba(18,38,92,0.5)] md:mt-6 md:text-[1.0625rem]">
              {site.tagline}
            </p>
            <p className="mt-6 hidden text-[0.8125rem] text-white/80 [text-shadow:0_1px_10px_rgba(18,38,92,0.5)] md:mt-8 md:block">
              &copy; {new Date().getFullYear()} Computer Society of India,
              SRMIST Vadapalani Student Chapter.
            </p>
            <p className="mt-1 hidden text-[0.8125rem] text-white/80 [text-shadow:0_1px_10px_rgba(18,38,92,0.5)] md:block">
              {site.address}
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="-mt-3 flex flex-wrap gap-x-4 md:hidden"
          >
            {columns
              .flatMap((column) => column.links)
              .map((link) => {
                const external = link.href.startsWith("http");
                const cls =
                  "link-underline inline-flex min-h-11 items-center text-[0.875rem] text-white/85 [text-shadow:0_1px_10px_rgba(18,38,92,0.5)]";
                return external ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cls}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link key={link.label} href={link.href} className={cls}>
                    {link.label}
                  </Link>
                );
              })}
          </nav>

          <div className="hidden gap-x-5 gap-y-10 sm:gap-x-8 md:col-span-7 md:grid md:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="text-[0.875rem] font-semibold tracking-[-0.01em] text-white [text-shadow:0_1px_10px_rgba(18,38,92,0.5)]">
                  {column.title}
                </p>
                <ul className="mt-2 flex flex-col">
                  {column.links.map((link) => {
                    const external = link.href.startsWith("http");
                    const cls =
                      "link-underline inline-flex min-h-11 items-center text-[0.875rem] text-white/85 transition-colors hover:text-white [text-shadow:0_1px_10px_rgba(18,38,92,0.5)] md:text-[0.9375rem]";
                    return (
                      <li key={link.label}>
                        {external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cls}
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link href={link.href} className={cls}>
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </div>

          <div className="md:hidden">
            <p className="text-[0.8125rem] text-white/75 [text-shadow:0_1px_10px_rgba(18,38,92,0.5)]">
              &copy; {new Date().getFullYear()} CSI Student Chapter, SRMIST
              Vadapalani.
            </p>
            <p className="mt-1 text-[0.8125rem] text-white/75 [text-shadow:0_1px_10px_rgba(18,38,92,0.5)]">
              {site.address}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
