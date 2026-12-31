import type { Metadata } from "next";
import Link from "next/link";
import { business, telHref } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How the ${business.name} website handles visitor data.`,
  alternates: { canonical: "/privacy" },
};

/** Plain-language privacy note. The site has no forms or logins; the only tracking is Google Analytics. */
export default function PrivacyPage() {
  return (
    <div className="bg-cream text-charcoal on-cream pt-28 lg:pt-32">
      <article className="container section measure space-y-5 text-base leading-relaxed">
        <h1 className="font-display font-extrabold tracking-tight text-[clamp(2rem,1.3rem+2.6vw,3rem)]">Privacy</h1>
        <p>
          This website shows the menu, photos, hours and directions for {business.name}. It has no forms, no
          accounts and no online payments, so we do not ask for your name, phone number or any other personal details here.
        </p>
        <h2 className="font-display font-bold text-xl pt-2">Visit statistics</h2>
        <p>
          We use Google Analytics to count visits and see which pages are useful. It sets cookies in your browser and
          collects information such as pages viewed, the device and browser used, and an approximate location. This data
          is processed by Google under the{" "}
          <a className="underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.
          You can block it with your browser&apos;s cookie settings or the{" "}
          <a className="underline" href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a>.
        </p>
        <h2 className="font-display font-bold text-xl pt-2">Calls, maps and links</h2>
        <p>
          The Call button opens your phone&apos;s dialer; we do not see your number unless you call. Directions, the map
          and Instagram open Google or Instagram, which have their own privacy policies.
        </p>
        <h2 className="font-display font-bold text-xl pt-2">Questions</h2>
        <p>
          Call us on <a className="underline" href={telHref}>{business.phone.value.display}</a>.{" "}
          <Link className="underline" href="/">Back to home</Link>
        </p>
      </article>
    </div>
  );
}
