import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JournalList from "@/components/journal/JournalList";
import { JOURNAL_FEATURE } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "PerPixel studio notes on design process, typography, and motion.",
};

export default function JournalPage() {
  return (
    <main className="mx-auto max-w-350 px-5 pt-32 pb-20 md:px-8 md:pt-40">
      <header className="mb-8 border-b border-line pb-6 md:flex md:items-end md:justify-between">
        <h1 className="font-serif text-[clamp(4rem,10vw,9rem)] leading-[0.9] tracking-[-0.045em]">Journal.</h1>
        <p className="mt-5 max-w-[32ch] leading-snug text-ink/75">Notes on process, typography, and motion, written between projects.</p>
      </header>
      <article id={JOURNAL_FEATURE.slug} className="grid scroll-mt-28 items-center gap-7 lg:grid-cols-[1.2fr_1fr] lg:gap-16" aria-labelledby="lead-note">
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-blush">
            <Image src="/works/auriel/courtyard.webp" alt="A shaded limewashed courtyard opens onto the Aravalli hills" fill sizes="(min-width: 1400px) 690px, (min-width: 1024px) 51vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-sm text-ink/70">Courtyard study, Auriel concept.</figcaption>
        </figure>
        <div className="max-w-[51ch]">
          <p className="text-xs font-semibold uppercase tracking-[0.13em]">Design process · {JOURNAL_FEATURE.date}</p>
          <h2 id="lead-note" className="my-5 font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[0.98] tracking-[-0.035em]">{JOURNAL_FEATURE.title}</h2>
          <p className="leading-relaxed">Look at the patch of shade in the Auriel courtyard. It gives the eye somewhere cool to rest before it travels out to the hills. That relationship is worth keeping through a dozen variations of the same image.</p>
          <p className="mt-4 leading-relaxed">An AI sketchbook makes it easy to change everything at once. Try holding the viewpoint still and changing just the light. Which version makes the courtyard feel like a place to sit? That question gives the next sketch a purpose.</p>
          <Link href="/projects/auriel" className="mt-6 inline-block underline underline-offset-4">Explore the Auriel concept</Link>
        </div>
      </article>
      <section aria-labelledby="more-notes" className="mt-16 md:mt-24">
        <h2 id="more-notes" className="mb-5 font-serif text-4xl">More studio notes</h2>
        <JournalList />
      </section>
    </main>
  );
}
