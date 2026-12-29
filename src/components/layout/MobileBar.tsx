import Link from "next/link";
import { business, telHref } from "@/data/business";
import { CallLink } from "@/components/layout/CallLink";

const Icon = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={d} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Persistent bottom conversion bar on small screens: Menu | Call | Directions. */
export function MobileBar() {
  const item = "touch-manipulation select-none flex flex-1 flex-col items-center justify-center gap-1 text-[0.7rem] font-semibold min-h-[var(--bottom-bar-h)]";
  return (
    <nav
      aria-label="Quick actions"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-charcoal text-cream border-t border-cream/10"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex">
        <Link href="/menu" className={item}>
          <Icon d="M4 5h16M4 12h16M4 19h10" />
          Menu
        </Link>
        <CallLink href={telHref} className={`${item} text-charcoal bg-yellow`}>
          <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          Call
        </CallLink>
        <a href={business.links.directions} target="_blank" rel="noopener noreferrer" className={item}>
          <Icon d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
          Directions
        </a>
      </div>
    </nav>
  );
}
