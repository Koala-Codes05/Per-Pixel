"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ACQUISITION_CHANNELS,
  CASE_STUDY_ANATOMY,
  CASE_STUDY_BLUEPRINTS,
  DELIVERABLE_PRICING,
  AS_OF,
  COLD_STATS,
  DECK_STATS,
  DIAGNOSIS,
  NEXT_PLAN_PHASES,
  PARTNERS,
  PILOT_OFFERS,
  PIPELINE_STAGES,
  PUBLISHED_FLOORS,
  SITE_CRITIQUES,
  STRATEGIES,
  STUDIOS,
  SUBCONTRACT_COUNTS,
  THREE_GOALS,
} from "./playbook-data";

const CHAPTERS = [
  { num: "01", label: "3 Dec strategy", id: "now" },
  { num: "02", label: "Studios we study", id: "comps" },
  { num: "03", label: "Site notes", id: "critique" },
  { num: "04", label: "Price research", id: "pricing" },
  { num: "05", label: "Case studies", id: "anatomy" },
  { num: "06", label: "How studios get work", id: "pipeline" },
  { num: "07", label: "Work we can show", id: "proof" },
  { num: "08", label: "What's next", id: "next" },
] as const;

const STUDIO_FILTERS = [
  "All",
  "Global",
  "India",
  "Founder-Led",
  "Motion/Tech",
  "Editorial/Small Prestige",
] as const;

function AmbientVideo({ src, className = "" }: { src: string; className?: string }) {
  return (
    <video
      src={src}
      className={`h-full w-full object-cover ${className}`}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      onCanPlay={(e) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          e.currentTarget.pause();
        }
      }}
    />
  );
}

export default function PlaybookShowcase() {
  const [studioFilter, setStudioFilter] = useState<(typeof STUDIO_FILTERS)[number]>("All");
  const [search, setSearch] = useState("");
  const [critiqueIndex, setCritiqueIndex] = useState(0);
  const [shotView, setShotView] = useState<"both" | "1" | "2">("both");
  const [market, setMarket] = useState<"INR" | "USD">("INR");
  const [selectedDeliverableId, setSelectedDeliverableId] = useState("identity");
  const [clientStage, setClientStage] = useState<"early" | "growth" | "enterprise">("growth");
  const [anatomyStep, setAnatomyStep] = useState(0);
  const [activePipeStage, setActivePipeStage] = useState(0);
  const [revenueTarget, setRevenueTarget] = useState(1000000);
  const [closeRatePct, setCloseRatePct] = useState(25);
  const [activePhaseId, setActivePhaseId] = useState<string>(NEXT_PLAN_PHASES[0].id);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);

  const filteredStudios = useMemo(() => {
    return STUDIOS.filter((s) => {
      const matchesFilter =
        studioFilter === "All" ||
        s.region === studioFilter ||
        s.tags.includes(studioFilter as "Founder-Led" | "Motion/Tech" | "Editorial/Small Prestige");
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q) ||
        s.clients.toLowerCase().includes(q) ||
        s.positioning.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [studioFilter, search]);

  const activeCritique = SITE_CRITIQUES[critiqueIndex] ?? SITE_CRITIQUES[0];
  const activeDeliverable =
    DELIVERABLE_PRICING.find((d) => d.id === selectedDeliverableId) ?? DELIVERABLE_PRICING[0];
  const priceBand =
    market === "INR"
      ? activeDeliverable.indiaBands[clientStage]
      : activeDeliverable.globalBands[clientStage];

  const formatMoney = (val: number, cur: "INR" | "USD" = market) =>
    cur === "INR"
      ? `₹${Math.round(val).toLocaleString("en-IN")}`
      : `$${Math.round(val).toLocaleString("en-US")}`;

  const activeAnatomy = CASE_STUDY_ANATOMY[anatomyStep] ?? CASE_STUDY_ANATOMY[0];
  const activePipeline = PIPELINE_STAGES[activePipeStage] ?? PIPELINE_STAGES[0];
  const requiredPipeline = Math.round(revenueTarget / Math.max(closeRatePct / 100, 0.05));
  const activePhase =
    NEXT_PLAN_PHASES.find((p) => p.id === activePhaseId) ?? NEXT_PLAN_PHASES[0];

  const allTaskIds = NEXT_PLAN_PHASES.flatMap((p) => p.tasks.map((t) => t.id));
  const progressPct = Math.round((completedTasks.length / allTaskIds.length) * 100);

  const toggleTask = (id: string) => {
    setCompletedTasks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="pb-24">
      {/* Sticky Chapter Bar */}
      <nav
        aria-label="Playbook chapters"
        className="sticky top-18 z-20 border-y border-line bg-paper/90 px-5 py-3 backdrop-blur-md md:px-8"
      >
        <div className="mx-auto flex max-w-350 items-center justify-between gap-4 overflow-x-auto">
            <span className="shrink-0 rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-paper">
            Internal · 3 Dec 2026
          </span>
          <div className="flex items-center gap-5 text-xs font-medium">
            {CHAPTERS.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="shrink-0 text-ink/65 transition-colors hover:text-ink"
              >
                <span className="font-semibold text-ink/40">{ch.num}</span> {ch.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section id="now" className="scroll-mt-32 px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-350">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
                01 / Where things stand · 3 Dec 2026
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.03em]">
                Every experiment, and what has been done.
              </h2>
            </div>
            <p className="max-w-[48ch] text-sm leading-relaxed text-ink/70">
              {AS_OF} The studio studies later in the page are research. They are not these
              results.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {THREE_GOALS.map((goal) => (
              <article key={goal.n} className="rounded-card bg-blush p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                  Goal {goal.n}
                </p>
                <h3 className="mt-3 font-serif text-3xl leading-none">{goal.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{goal.detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-ink/70">
            This is the filter for everything below. Each strategy is tagged with the goal it
            serves. Anything that serves none of the three should be dropped.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {STRATEGIES.map((item) => (
              <article key={item.num} className="rounded-card border border-line bg-white/80 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                    {item.num}
                  </p>
                  <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold text-ink">
                    {item.goal}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl leading-none tracking-[-0.02em]">
                  {item.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink/80">
                  <strong>Status. </strong>
                  {item.status}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  <strong>Done so far. </strong>
                  {item.done}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 border-t border-line pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
              Goal 01 · A paying client
            </p>
            <h3 className="mt-3 font-serif text-4xl leading-none">Finding paid work.</h3>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-ink/70">
              Cold email, Upwork, and offers that are easy to say yes to.
            </p>

            <article className="mt-8 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">The 300-contact cold outreach</h4>
                <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold">
                  Paying client · Queue empty
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                Three batches of 100 personalised first-touch emails went out from
                create@perpixel.agency, weekday mornings, from 23 November to 2 December 2026. The
                queue is now empty. An earlier count of three bounces was incomplete. Gmail and the
                Outreach tab both show 13 permanent failures from this 300.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                {COLD_STATS.map((item) => (
                  <div key={item.label} className="rounded-xl bg-word-pale/70 p-4">
                    <p className="font-serif text-3xl leading-none">{item.figure}</p>
                    <p className="mt-2 text-xs text-ink/70">{item.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-ink/75">
                The Outreach tab lists 10 rows marked as a reply (7 in conversation, 2 forwarded, 1
                replied) and 3 marked not pursuing, including a polite no from Leezu&apos;s on 23
                Nov. Several of those conversations began before this 300. Auto-replies and support
                tickets are not counted as interest.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                The 10:30 weekday run had nothing left to send on 3 Dec, and today&apos;s volume
                report was not produced. Watching the inbox for late replies and bounces continues.
                Volume alone has not produced a paying client.
              </p>
            </article>

            <article className="mt-5 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">Upwork and the daily shortlist</h4>
                <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold">
                  Paying client · Running
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                Chief Hand scans new Upwork jobs each weekday and sends a shortlist of the ones
                that fit. A freelancer account is connected. As of the 2 December scan, that
                connected account had 0 Connects, so applications have to go out from the second
                account, which has Connects. Those scans recorded no proposals submitted and no
                Connects spent. The Project Catalog listing “72-Hour Pitch Deck Redesign” is
                published: Starter $399, Standard $599, Premium $799 (2 days). Add-ons are an extra
                slide at $35 and a rush at $200. Existing listings should be rechecked as live
                before any new application goes out.
              </p>
            </article>

            <article className="mt-5 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">Pitch deck rescue, in 72 hours</h4>
                <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold">
                  Paying client · 18 of 18 sent
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                A productised emergency offer for recently funded startups: one sample slide first,
                then a full redesign in 72 hours, two revision rounds, and editable files. The
                founder supplies the content. We do not invent claims. Starter is $399 (up to 10
                slides). Standard is $599 (up to 15). A 48-hour rush is +$200, and extra slides are
                +$35 each.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                {DECK_STATS.map((item) => (
                  <div key={item.label} className="rounded-xl bg-sage/70 p-4">
                    <p className="font-serif text-3xl leading-none">{item.figure}</p>
                    <p className="mt-2 text-xs text-ink/70">{item.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-ink/75">
                All 18 emails are sent: 3 on 2 Dec, and 15 on 3 Dec between 2:29 and 2:49 PM IST.
                The 2 Dec sends were Folsom AI, Derive and HEAT. The 3 Dec sends include Veridox,
                Vuon, Hardshell, Caelus Space, Now Vision, BugBiome and Puralink. No bounces or
                replies yet.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                The /pitch-deck page is live on perpixel.agency. The Upwork catalog listing is
                published.
              </p>
            </article>

            <article className="mt-5 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">
                  Store fix in 5 days, and a launch page in 72 hours
                </h4>
                <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold">
                  Paying client · Drafted, not public
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                Both offers are drafted and not public. The store fix is $849 for design only,
                $1,399 with the Shopify build, and $349 per extra page. The launch page in 72 hours
                is $699 for design, $1,149 for design and build, and +$200 for a rush. No one has
                been sold these yet.
              </p>
            </article>
          </div>

          <div className="mt-16 border-t border-line pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
              Goal 02 · A repeatable partner
            </p>
            <h3 className="mt-3 font-serif text-4xl leading-none">Partners, starting with a pilot.</h3>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-ink/70">
              Agencies and studios are offered a paid pilot first. White-label or overflow work
              comes after that goes well.
            </p>
            <article className="mt-8 rounded-card bg-ink p-6 text-paper md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">The pilot-first rule</h4>
                <span className="rounded-full bg-coral px-3 py-1 text-[11px] font-semibold text-ink">
                  Partner · Prices set
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-paper/80">
                We no longer open with a long-term white-label deal. The first ask is one paid
                pilot, with scope, deadline and payment agreed in writing. Each pilot includes
                clearly defined deliverables, two revision rounds and editable Figma or source
                files. Development, copywriting and extra requests are charged separately. The
                prices position PerPixel as a professional boutique studio, not a low-cost
                freelancer. Both one-pagers, for agencies and for larger studios, now carry these
                final prices.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {PILOT_OFFERS.map((offer) => (
                  <div key={offer.name} className="rounded-xl bg-paper/10 p-4">
                    <p className="text-sm font-medium">{offer.name}</p>
                    <p className="mt-2 font-serif text-3xl leading-none">{offer.price}</p>
                    <p className="mt-2 text-xs text-paper/70">
                      {offer.alt}
                      {offer.note ? ` · ${offer.note}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            <div className="mt-5 grid gap-5">
              {PARTNERS.map((partner) => (
                <article key={partner.name} className="rounded-card border border-line bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-serif text-3xl leading-none">{partner.name}</h4>
                    <span className="rounded-full bg-sage px-3 py-1 text-[11px] font-semibold">
                      {partner.status}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink/75">{partner.detail}</p>
                </article>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              CarryUp had an earlier conversation. A follow-up went out on 2 Dec. Rishi Jain replied
              on 28 Nov to a referral outline. Leezu&apos;s sent a polite no on 23 Nov. Auto-replies
              are not treated as interest.
            </p>

            <article className="mt-8 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">
                  Subcontracting for larger studios
                </h4>
                <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold">
                  Partner · For review
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                The list and plan are finished. Every row is still marked &ldquo;not
                contacted.&rdquo; The plan sets out a pilot-led pitch and terms. The top five to
                approach first are Output, Tactik, Airborne Studio, Charís Creative and Chapter
                Plus. Nobody on this list will be contacted until both files have been reviewed.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
                {SUBCONTRACT_COUNTS.map((item) => (
                  <div key={item.label} className="rounded-xl bg-word-pale/70 p-4">
                    <p className="font-serif text-3xl leading-none">{item.figure}</p>
                    <p className="mt-2 text-xs text-ink/70">{item.label}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="mt-16 border-t border-line pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
              Goal 03, and tighter lead sources
            </p>
            <h3 className="mt-3 font-serif text-4xl leading-none">Proof, and who we target next.</h3>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-ink/70">
              More credited work, and leads with a clear reason to buy.
            </p>

            <article className="mt-8 rounded-card bg-sage p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">What we can show today</h4>
                <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold">
                  Proof · Clear rule
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/80">
                PixieKat, a gaming top-up store at{" "}
                <a
                  href="https://www.pixiekat.store"
                  className="font-medium underline decoration-ink/30 underline-offset-2"
                >
                  pixiekat.store
                </a>
                , is the only live client work. The Studio Showcase in Figma is concept work, not a
                client project, and must always be labelled that way. The lead tracker&apos;s won
                count is 0. This is why some prospects hesitate, and why Ceptrix asked for projects
                they could actually look at. We do not invent clients, metrics or testimonials to
                fill the gap.
              </p>
            </article>

            <article className="mt-5 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">NGO free-website offer</h4>
                <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold">
                  Proof · 11 sent
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                A path to real, credited work. The NGO pays only for domain and hosting. In return,
                the site carries a &ldquo;Designed and built by PerPixel&rdquo; credit, and we get a
                case study. The 11 emails — 8 in India and 3 in the UK — went out at 3:02 PM IST.
                No bounces. Nothing back yet.
              </p>
            </article>

            <article className="mt-5 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">Ad-spend leads</h4>
                <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold">
                  Paying client · Starts 3 Dec
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                From 3 December, Chief Hand is to find brands that are already spending on
                advertising — through the Meta Ad Library, Google Ads Transparency Center, LinkedIn
                and similar — whose landing page, store or brand is weak enough that the spend is
                being wasted. These sit in their own &ldquo;Ad-spend leads&rdquo; section of the
                daily digest. No one from this source is contacted until the picks have been
                reviewed. A 3 December digest in this new format has not been seen yet, so
                today&apos;s count is in progress.
              </p>
            </article>

            <article className="mt-5 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">New marketing-hire leads</h4>
                <span className="rounded-full bg-butter px-3 py-1 text-[11px] font-semibold">
                  Paying client · Starts 3 Dec
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                Also starting 3 December: startups that hired a Head of Marketing, Growth, Brand or
                Content 2 to 6 weeks ago, at companies with no in-house design team. The pitch is a
                fixed three-week creative execution sprint, to help that person clear a backlog.
                These go in a separate &ldquo;New marketing hire leads&rdquo; section of the daily
                digest. Chief Hand confirmed the setup on the evening of 2 December. Same rule:
                review first, and contact no one from the digest alone. Today&apos;s first section
                has not been seen yet.
              </p>
            </article>

            <article className="mt-5 rounded-card border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-serif text-3xl leading-none">
                  Also on the desk, not a growth experiment
                </h4>
                <span className="rounded-full bg-word-pale px-3 py-1 text-[11px] font-semibold">
                  Paying client · Tracked separately
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">
                Formal bids and named conversations continue alongside the experiments in this note.
                CORDEX has been submitted and is awaiting a reply. HAC is on hold, with a 15
                December deadline. A CODESRIA proposal is due 4 December. SNP and Himal drafts are
                waiting to be sent. These are real opportunities, but they are not a repeatable
                acquisition channel on their own, so they stay off the strategy list above.
              </p>
            </article>
          </div>

          <div className="mt-16 border-t border-line pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
              What was going wrong, and the fix
            </p>
            <h3 className="mt-3 font-serif text-4xl leading-none">Diagnosis.</h3>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-ink/70">
              The work was real. It was aimed too wide, asked for too much too soon, and had too
              little finished work behind it.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {DIAGNOSIS.map((item) => (
                <article key={item.n} className="rounded-card border border-line bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/45">
                    {item.n}
                  </p>
                  <h4 className="mt-3 font-serif text-2xl leading-tight">{item.title}</h4>
                  <p className="mt-3 text-xs leading-relaxed text-ink/75">{item.body}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {[
                ["Pilot-first, with set prices", "Four scoped pilots, boutique pricing, two revisions and editable files. Development and copy are extra."],
                ["Productised emergency work", "A deck in 72 hours, a store fix in 5 days, and a launch page in 72 hours, so the yes is small and clear."],
                ["Tighter lead sources", "Ad-spend brands with a weak site, and new marketing hires who need a three-week sprint."],
                ["A path to more proof", "The NGO offer is designed to produce credited, real sites. Concept work stays labelled as concept work."],
              ].map(([title, body]) => (
                <article key={title} className="rounded-card bg-butter/70 p-5">
                  <h4 className="font-serif text-2xl leading-tight">{title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink/75">{body}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-ink/55">
              Figures come from the Outreach tab of the lead tracker, the create@ Gmail sent and
              inbox folders, the 300-contact send logs, the 18-name deck list, the 42-row studio
              list, the 11 NGO emails, and the deck send log. {AS_OF}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: COMP MATRIX */}
      <section id="comps" className="scroll-mt-32 border-t border-line px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-350">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
                02 / Studios we study (9 global, 9 in India)
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.03em]">
                Other studios, for context.
              </h2>
            </div>
            <p className="max-w-[48ch] text-sm leading-relaxed text-ink/70">
              Research from October 2026, not a list of our clients. A small following can sit
              next to famous work. Studio Yukiko and OK-RM are the examples in these notes.
              Use this to see patterns. Do not copy their claims onto PerPixel.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter studios">
              {STUDIO_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setStudioFilter(f)}
                  aria-pressed={studioFilter === f}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    studioFilter === f
                      ? "border-ink bg-ink text-paper"
                      : "border-line bg-white/60 text-ink/75 hover:border-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs">
              <span className="text-ink/50">Search</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Studio, city, client..."
                className="w-44 bg-transparent text-ink outline-none placeholder:text-ink/35"
              />
            </label>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredStudios.map((studio) => (
              <article
                key={studio.name}
                className="flex flex-col justify-between rounded-card border border-line bg-white/80 p-6 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/50">
                    <span>
                      {studio.region} · {studio.location}
                    </span>
                    <span>Est. {studio.founded}</span>
                  </div>

                  {studio.slug && (
                    <div className="relative mt-4 aspect-video overflow-hidden rounded-lg border border-line bg-word-pale">
                      <Image
                        src={`/research/shots/${studio.slug}-1.png`}
                        alt={`${studio.name} live homepage capture`}
                        fill
                        sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  )}

                  <div className="mt-5 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-3xl leading-none tracking-[-0.02em]">
                      {studio.name}
                    </h3>
                    <span className="text-xs text-ink/55">
                      {studio.size} staff · {studio.linkedin} LI
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-ink/55">Founders: {studio.founders}</p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-ink">
                    {studio.positioning}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink/65">
                    <strong className="text-ink">Notable work:</strong> {studio.clients}
                  </p>
                </div>

                <div className="mt-5 space-y-2 border-t border-line pt-4 text-xs leading-relaxed">
                  <p className="rounded-lg bg-sage/60 p-3 text-ink/85">
                    <strong>Culture / Pricing / Rating:</strong> {studio.ratingSignal}{" "}
                    {studio.culturePricingSignal}
                  </p>
                  <p className="rounded-lg bg-butter/60 p-3 text-ink/85">
                    <strong>How they get work:</strong> {studio.playbook}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 02: LIVE WEBSITE CRITIQUE INSPECTOR */}
      <section
        id="critique"
        className="mt-24 scroll-mt-32 border-t border-line bg-ink px-5 py-20 text-paper md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-350">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-paper/15 pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-paper/55">
                03 / Notes on their websites
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.03em]">
                What their sites do well, and what to skip.
              </h2>
            </div>
            <div className="flex gap-2" role="group" aria-label="Screenshot view mode">
              {(
                [
                  ["both", "Side-by-Side (Shot 01 + 02)"],
                  ["1", "Shot 01: Above Fold"],
                  ["2", "Shot 02: Mid-Scroll"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setShotView(mode)}
                  aria-pressed={shotView === mode}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    shotView === mode
                      ? "border-coral bg-coral text-ink"
                      : "border-paper/20 text-paper/75 hover:border-paper"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Studio Selector Strip */}
          <div
            role="tablist"
            aria-label="Select studio website to critique"
            className="mt-8 flex gap-2 overflow-x-auto pb-2"
          >
            {SITE_CRITIQUES.map((item, idx) => (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={critiqueIndex === idx}
                onClick={() => setCritiqueIndex(idx)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  critiqueIndex === idx
                    ? "border-paper bg-paper text-ink"
                    : "border-paper/20 text-paper/70 hover:border-paper/60"
                }`}
              >
                {item.name} <span className="opacity-50">({item.region})</span>
              </button>
            ))}
          </div>

          {/* Active Studio Critique Stage */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div
                className={`grid gap-4 ${
                  shotView === "both" ? "md:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {(shotView === "both" || shotView === "1") && (
                  <figure className="overflow-hidden rounded-card border border-paper/15 bg-paper/5">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={`/research/shots/${activeCritique.slug}-1.png`}
                        alt={`${activeCritique.name} above the fold screenshot`}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between px-4 py-2.5 text-[11px] text-paper/65">
                      <span>SHOT 01 · FIRST VIEWPORT (HERO)</span>
                      <span>{activeCritique.name}</span>
                    </figcaption>
                  </figure>
                )}
                {(shotView === "both" || shotView === "2") && (
                  <figure className="overflow-hidden rounded-card border border-paper/15 bg-paper/5">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={`/research/shots/${activeCritique.slug}-2.png`}
                        alt={`${activeCritique.name} mid-scroll screenshot`}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between px-4 py-2.5 text-[11px] text-paper/65">
                      <span>SHOT 02 · MID-SCROLL / WORK INDEX</span>
                      <span>{activeCritique.name}</span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-card border border-paper/15 bg-paper/5 p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-4xl leading-none">{activeCritique.name}</h3>
                  <a
                    href={activeCritique.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-paper/25 px-3 py-1 text-xs text-paper/80 hover:border-paper"
                  >
                    Visit site ↗
                  </a>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-paper/75">
                  {activeCritique.verdict}
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-xl bg-sage p-4 text-ink">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                      WHY IT IS GOOD (STEAL THIS)
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed">
                      {activeCritique.good.map((g) => (
                        <li key={g}>+ {g}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-blush p-4 text-ink">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                      WHY IT IS BAD (AVOID THIS)
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed">
                      {activeCritique.bad.map((b) => (
                        <li key={b}>− {b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <p className="mt-5 rounded-xl border border-coral/40 bg-coral/15 p-4 text-xs leading-relaxed text-paper">
                <strong className="text-coral">PerPixel Takeaway:</strong>{" "}
                {activeCritique.perpixelLesson}
              </p>
            </div>
          </div>

          {/* 4 Synthesis Laws */}
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {[
              [
                "01 / Real work in viewport #1",
                "Dumbar, &Walsh, and Eeksaurus lead with visceral work in context — no slow manifesto gate.",
              ],
              [
                "02 / Persistent orientation",
                "Porto Rocha's fixed column and Koto's collapsing HOME pill keep navigation effortless at any scroll depth.",
              ],
              [
                "03 / Zero lazy-load holes",
                "Yukiko's mid-scroll blank viewports look broken; PerPixel's reserved media containers prevent this.",
              ],
              [
                "04 / One ownable device",
                "darkroom's pixel darkroom, Otherway's pink ticket, PerPixel's BrandX + oversized editorial wordplay.",
              ],
            ].map(([title, body]) => (
              <div key={title} className="rounded-card border border-paper/15 bg-paper/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-coral">
                  {title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-paper/75">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: PRICING & DUAL-MARKET CALCULATOR */}
      <section id="pricing" className="scroll-mt-32 border-t border-line px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-350">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
                04 / Price research, not our rate card
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.03em]">
                What the market charges.
              </h2>
            </div>
            <p className="max-w-[48ch] text-sm leading-relaxed text-ink/70">
              {PUBLISHED_FLOORS} The bands below are October 2026 market research. A common market
              habit is to charge less in India than in the US or Europe. That gap is not a second
              PerPixel price list.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Interactive Estimator */}
            <div className="rounded-card bg-ink p-6 text-paper md:p-8 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">
                  Market band estimator
                </span>
                <div className="flex rounded-full border border-paper/20 p-1 text-xs">
                  {(["INR", "USD"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMarket(m)}
                      aria-pressed={market === m}
                      className={`rounded-full px-3 py-1 font-medium transition-colors ${
                        market === m ? "bg-coral text-ink" : "text-paper/70"
                      }`}
                    >
                      {m === "INR" ? "INR (India Domestic)" : "USD (Global Client)"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {DELIVERABLE_PRICING.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDeliverableId(d.id)}
                    aria-pressed={selectedDeliverableId === d.id}
                    className={`rounded-xl border p-3.5 text-left text-xs transition-colors ${
                      selectedDeliverableId === d.id
                        ? "border-coral bg-paper text-ink"
                        : "border-paper/15 bg-paper/5 text-paper/80 hover:border-paper/40"
                    }`}
                  >
                    <p className="font-semibold">{d.label}</p>
                    <p className="mt-1 opacity-70">{d.timeline}</p>
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.12em] text-paper/60">Client Stage</p>
                <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                  {(
                    [
                      ["early", "Seed / Early"],
                      ["growth", "Funded / Growth"],
                      ["enterprise", "Enterprise / Scale"],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setClientStage(key)}
                      aria-pressed={clientStage === key}
                      className={`rounded-lg border py-2.5 font-medium ${
                        clientStage === key
                          ? "border-paper bg-paper text-ink"
                          : "border-paper/20 text-paper/75"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-paper/15 bg-paper/5 p-5">
                <p className="text-xs uppercase tracking-[0.12em] text-paper/60">
                  Research band ({activeDeliverable.timeline})
                </p>
                <p className="mt-2 font-serif text-4xl md:text-5xl">
                  {formatMoney(priceBand[0])} – {formatMoney(priceBand[1])}
                </p>
                <p className="mt-2 text-xs text-paper/70">
                  A common market schedule is half at the start and half before the files go out
                  ({formatMoney(priceBand[0] / 2)}–{formatMoney(priceBand[1] / 2)} on the low and
                  high ends). That is not our contract.
                </p>
                <ul className="mt-4 grid gap-1.5 border-t border-paper/15 pt-4 text-xs text-paper/85 sm:grid-cols-2">
                  {activeDeliverable.included.map((inc) => (
                    <li key={inc}>✓ {inc}</li>
                  ))}
                </ul>
                <p className="mt-4 rounded-lg bg-coral/20 p-3 text-xs leading-relaxed text-paper">
                  <strong className="text-coral">Read this as research:</strong>{" "}
                  {activeDeliverable.strategicNote}
                </p>
              </div>
            </div>

            {/* Full Deliverable Comparison Table */}
            <div className="overflow-x-auto rounded-card border border-line bg-white p-6 lg:col-span-6">
              <h3 className="font-serif text-3xl">Market ranges by deliverable</h3>
              <p className="mt-1 text-xs text-ink/60">
                Global agency ranges beside Indian studio packages. Research only. Our floors are
                the three published offers.
              </p>
              <table className="mt-5 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-ink text-[11px] uppercase tracking-[0.12em] text-ink/60">
                    <th className="py-3 pr-3">Deliverable</th>
                    <th className="py-3 pr-3">Global Studio (USD)</th>
                    <th className="py-3">India Studio (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  {DELIVERABLE_PRICING.map((row) => (
                    <tr key={row.id} className="border-b border-line">
                      <td className="py-3.5 pr-3 font-medium">
                        {row.label}
                        <span className="block text-[11px] font-normal text-ink/55">
                          {row.timeline}
                        </span>
                      </td>
                      <td className="py-3.5 pr-3">
                        {formatMoney(row.globalBands.early[0], "USD")} –{" "}
                        {formatMoney(row.globalBands.enterprise[1], "USD")}
                      </td>
                      <td className="py-3.5">
                        {formatMoney(row.indiaBands.early[0], "INR")} –{" "}
                        {formatMoney(row.indiaBands.enterprise[1], "INR")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-butter/70 p-4 text-xs leading-relaxed">
                  <strong>Snask’s Pricing Psychology:</strong> Quote a high senior rate to anchor
                  perceived value, then negotiate by narrowing scope or hours — never by slashing
                  the rate itself.
                </div>
                <div className="rounded-xl bg-blush/70 p-4 text-xs leading-relaxed">
                  <strong>Studio Freight’s Floor Anchor:</strong> Publishing &ldquo;Engagements start
                  at $80k&rdquo; on the contact form filters out low-budget inquiries automatically.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: CASE STUDY ANATOMY DECONSTRUCTOR */}
      <section id="anatomy" className="scroll-mt-32 border-t border-line px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-350">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
                05 / How to write a case study
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.03em]">
                Six parts, in this order.
              </h2>
            </div>
            <p className="max-w-[48ch] text-sm leading-relaxed text-ink/70">
              A case study is not a gallery. Koto&apos;s Uniqode page is the reference for the six
              parts. The Moove lines are a writing example for concept work. PixieKat is the live
              client project. Do not invent a result, a metric, or a quote. Awards and press
              pitches are not the current plan.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="Case study sections">
              {CASE_STUDY_ANATOMY.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={anatomyStep === idx}
                  onClick={() => setAnatomyStep(idx)}
                  className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${
                    anatomyStep === idx
                      ? "border-ink bg-ink text-paper"
                      : "border-line bg-white hover:border-ink"
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-60">
                      SECTION {item.step}
                    </span>
                    <p className="mt-1 font-serif text-2xl leading-none">{item.name}</p>
                    <p className="mt-2 text-xs leading-relaxed opacity-80">{item.job}</p>
                  </div>
                  <span className="text-lg">→</span>
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-card border border-line bg-white p-6 md:p-8 lg:col-span-7">
              <div>
                <div className="aspect-video overflow-hidden rounded-xl border border-line bg-ink">
                  <AmbientVideo src={activeAnatomy.video} />
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <span className="rounded-full bg-coral px-3 py-1 text-xs font-semibold text-ink">
                    STEP {activeAnatomy.step} · {activeAnatomy.name.toUpperCase()}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl bg-word-pale p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/55">
                      KOTO / UNIQODE BENCHMARK
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {activeAnatomy.kotoExample}
                    </p>
                  </div>
                  <div className="rounded-xl bg-sage p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/55">
                      Writing example
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {activeAnatomy.perpixelApplication}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 border-t border-line pt-5 text-xs md:grid-cols-4">
                {[
                  ["Part 01", "The page a prospect can read"],
                  ["Part 02", "Optional later: a short post"],
                  ["Part 03", "Not the current plan: awards"],
                  ["Part 04", "Not the current plan: press"],
                ].map(([num, label]) => (
                  <div key={num} className="rounded-lg bg-butter/65 p-3">
                    <p className="font-semibold text-ink/55">{num}</p>
                    <p className="mt-1 font-medium text-ink">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: CLIENT ACQUISITION CHANNELS & 6-STAGE PIPELINE */}
      <section id="pipeline" className="scroll-mt-32 border-t border-line px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-350">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
                06 / How other studios find clients
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.03em]">
                Industry research, not our numbers.
              </h2>
            </div>
            <p className="max-w-[48ch] text-sm leading-relaxed text-ink/70">
              These shares and close rates come from agency surveys. Referrals and search are the
              largest slices in that research. They are not PerPixel&apos;s results. Our counts
              are in &ldquo;What we&apos;re doing.&rdquo; We do not ask for or offer a call.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Channel Bars */}
            <div className="space-y-3 rounded-card border border-line bg-white p-6 lg:col-span-7">
              <h3 className="font-serif text-3xl">Where surveyed studios say clients come from</h3>
              <div className="mt-4 space-y-3.5">
                {ACQUISITION_CHANNELS.map((ch) => (
                  <div key={ch.name} className="rounded-xl border border-line/70 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold">{ch.name}</span>
                      <span className="text-ink/60">
                        Close rate: <strong className="text-ink">{ch.closeRate}</strong> · Share:{" "}
                        <strong className="text-ink">{ch.share}%</strong>
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-word-pale">
                      <div
                        className="h-full rounded-full bg-coral"
                        style={{ width: `${Math.min(100, (ch.share / 34.2) * 100)}%` }}
                      />
                    </div>
                    <p className="mt-2 text-[11px] text-ink/65">
                      <strong>Timing:</strong> {ch.leadTime} — {ch.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pipeline Coverage Calculator & Real Studio Teardown */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-card bg-sage p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/60">
                  PIPELINE COVERAGE CALCULATOR
                </p>
                <h3 className="mt-2 font-serif text-3xl">A planning sketch</h3>
                <label className="mt-5 block text-xs font-medium">
                  Quarterly Revenue Goal ({market})
                  <input
                    type="number"
                    value={revenueTarget}
                    step={50000}
                    onChange={(e) => setRevenueTarget(Math.max(0, Number(e.target.value)))}
                    className="mt-1.5 w-full rounded-lg border border-ink/20 bg-white px-3 py-2 text-lg font-semibold outline-none"
                  />
                </label>
                <label className="mt-4 block text-xs font-medium">
                  Expected Close Rate ({closeRatePct}%)
                  <input
                    type="range"
                    min={10}
                    max={45}
                    value={closeRatePct}
                    onChange={(e) => setCloseRatePct(Number(e.target.value))}
                    className="mt-2 w-full accent-ink"
                  />
                </label>
                <div className="mt-5 rounded-xl bg-white p-4">
                  <p className="text-xs text-ink/60">Required Qualified Pipeline</p>
                  <p className="mt-1 font-serif text-4xl">{formatMoney(requiredPipeline)}</p>
                  <p className="mt-1 text-xs text-ink/65">
                    This is arithmetic on a goal you type in. It is not our pipeline. We have not
                    won a project yet, and we do not book a first call.
                  </p>
                </div>
              </div>

              <div className="rounded-card bg-ink p-6 text-paper md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">
                  Someone else&apos;s published year
                </p>
                <p className="mt-2 text-xs leading-relaxed text-paper/75">
                  A referral-led studio&apos;s published outbound year. Not PerPixel. Do not use
                  these figures as our target or our result.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-lg bg-paper/10 p-3">
                    <p className="font-serif text-3xl text-coral">6,450</p>
                    <p className="text-[11px] text-paper/70">Contacts Engaged</p>
                  </div>
                  <div className="rounded-lg bg-paper/10 p-3">
                    <p className="font-serif text-3xl text-coral">61 → 33</p>
                    <p className="text-[11px] text-paper/70">Meetings → SQL Opps</p>
                  </div>
                  <div className="rounded-lg bg-paper/10 p-3">
                    <p className="font-serif text-3xl text-coral">14</p>
                    <p className="text-[11px] text-paper/70">New Clients Won (42%)</p>
                  </div>
                  <div className="rounded-lg bg-paper/10 p-3">
                    <p className="font-serif text-3xl text-coral">$252k</p>
                    <p className="text-[11px] text-paper/70">Closed ($660k Pipeline)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6-Stage Interactive Funnel */}
          <div className="mt-10 rounded-card border border-line bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-3xl">Six stages other studios describe</h3>
              <span className="text-xs text-ink/60">
                Survey ranges. Our rule on every stage: email or chat, never a call.
              </span>
            </div>

            <div className="mt-6 grid gap-2 md:grid-cols-6">
              {PIPELINE_STAGES.map((st, idx) => (
                <button
                  key={st.stage}
                  type="button"
                  onClick={() => setActivePipeStage(idx)}
                  aria-pressed={activePipeStage === idx}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    activePipeStage === idx
                      ? "border-ink bg-ink text-paper"
                      : "border-line bg-word-pale/50 hover:border-ink"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-60">
                    {st.stage} · {st.duration}
                  </p>
                  <p className="mt-3 font-serif text-2xl leading-none">{st.name}</p>
                  <p className="mt-3 text-[11px] opacity-75">{st.conversion}</p>
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-4 rounded-xl bg-butter/60 p-5 md:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/55">
                  EXIT CRITERION ({activePipeline.name.toUpperCase()})
                </p>
                <p className="mt-1 text-sm font-medium text-ink">{activePipeline.exitCriterion}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/55">
                  Our rule at this stage
                </p>
                <p className="mt-1 text-sm text-ink/85">{activePipeline.ownerAction}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="proof" className="scroll-mt-32 border-t border-line px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-350">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/50">
                07 / Work we can show
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.03em]">
                Live work, offline work, and concept work.
              </h2>
            </div>
            <p className="max-w-[48ch] text-sm leading-relaxed text-ink/70">
              PixieKat is the only live client project. The Studio Showcase in Figma is concept
              work and must be labelled that way. The tracker’s won count is 0.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CASE_STUDY_BLUEPRINTS.map((bp) => (
              <article
                key={bp.title}
                className="flex flex-col justify-between overflow-hidden rounded-card border border-line bg-white"
              >
                <div>
                  <div
                    className={`grid aspect-16/10 overflow-hidden border-b border-line bg-ink ${
                      bp.image && bp.video ? "grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {bp.image ? (
                      <div className="relative h-full w-full">
                        <Image
                          src={bp.image}
                          alt={bp.title}
                          fill
                          sizes="(min-width: 768px) 25vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                    {bp.video ? <AmbientVideo src={bp.video} /> : null}
                    {!bp.image && !bp.video && "mediaNote" in bp ? (
                      <div className="flex h-full items-end p-6 text-sm leading-relaxed text-paper">
                        {bp.mediaNote}
                      </div>
                    ) : null}
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-blush px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">
                        {bp.tag}
                      </span>
                      <span className="text-xs text-ink/55">{bp.label}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl leading-tight">{bp.title}</h3>

                    <dl className="mt-4 space-y-2.5 text-xs leading-relaxed">
                      <div>
                        <dt className="font-semibold text-ink">The situation:</dt>
                        <dd className="text-ink/75">{bp.problem}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">How we talk about it:</dt>
                        <dd className="text-ink/75">{bp.strategy}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">What exists:</dt>
                        <dd className="text-ink/75">{bp.deliverables}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="border-t border-line bg-word-pale/50 p-6">
                  <p className="text-xs leading-relaxed text-ink/80">
                    <strong>Why it is in this list:</strong> {bp.whyItSells}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {bp.href ? (
                      <Link
                        href={bp.href}
                        className="rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-coral hover:text-ink"
                      >
                        {bp.linkLabel}
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="next"
        className="mt-24 scroll-mt-32 border-t border-line bg-butter/45 px-5 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-350">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">
                08 / What&apos;s next
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[0.9] tracking-[-0.03em]">
                The short list.
              </h2>
            </div>
            <div className="rounded-card border border-ink/15 bg-white px-5 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/55">
                Checked on this screen
              </p>
              <p className="mt-1 font-serif text-3xl">
                {completedTasks.length} / {allTaskIds.length} steps ({progressPct}%)
              </p>
              <p className="mt-1 max-w-[22ch] text-[11px] leading-relaxed text-ink/55">
                Refreshing the page clears these checks.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Execution phases">
            {NEXT_PLAN_PHASES.map((phase) => (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={activePhaseId === phase.id}
                onClick={() => setActivePhaseId(phase.id)}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors ${
                  activePhaseId === phase.id
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 bg-white text-ink hover:border-ink"
                }`}
              >
                {phase.badge} · {phase.title}
              </button>
            ))}
          </div>

          <div className="mt-8 rounded-card border border-line bg-white p-6 md:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">
                  {activePhase.badge}
                </span>
                <h3 className="mt-2 font-serif text-4xl">{activePhase.title}</h3>
                <p className="mt-2 max-w-2xl text-sm text-ink/70">{activePhase.objective}</p>
              </div>
              <div className="rounded-xl bg-sage px-4 py-3 text-xs font-medium text-ink">
                <strong>Status:</strong> {activePhase.kpi}
              </div>
            </div>

            <ul className="mt-6 divide-y divide-line">
              {activePhase.tasks.map((task) => {
                const isDone = completedTasks.includes(task.id);
                return (
                  <li key={task.id} className="py-5">
                    <label className="flex cursor-pointer items-start gap-4">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleTask(task.id)}
                        className="mt-1 h-5 w-5 shrink-0 accent-ink"
                      />
                      <div>
                        <p
                          className={`text-base font-semibold ${
                            isDone ? "text-ink/40 line-through" : "text-ink"
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink/65">{task.detail}</p>
                      </div>
                    </label>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <p className="max-w-[46ch] text-xs leading-relaxed text-ink/60">
                Checks stay in this browser tab. Refreshing clears them. Do not invent clients,
                metrics, or testimonials. The Studio Showcase stays labelled concept work. PixieKat
                is the only live client project.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/projects/pixiekat"
                  className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-paper transition-colors hover:bg-coral hover:text-ink"
                >
                  Open the PixieKat case study
                </Link>
                <Link
                  href="/projects"
                  className="rounded-full border border-ink px-5 py-2.5 text-xs font-semibold text-ink hover:bg-ink hover:text-paper"
                >
                  Open all projects
                </Link>
                <a
                  href="https://www.pixiekat.store"
                  className="rounded-full border border-ink px-5 py-2.5 text-xs font-semibold text-ink hover:bg-ink hover:text-paper"
                >
                  Open the live store
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
