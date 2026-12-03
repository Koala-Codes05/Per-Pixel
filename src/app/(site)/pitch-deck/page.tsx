import type { Metadata } from "next";
import { ArrowUpRight } from "@/components/home/Bento";
import OfferScene from "@/components/home/OfferScene";
import ConceptMark from "@/components/ConceptMark";
import Reveal from "@/components/Reveal";
import {
  PITCH_DECK_ADJUSTMENTS,
  PITCH_DECK_EMAIL,
  PITCH_DECK_MAILTO,
  PITCH_DECK_SAMPLE,
  PITCH_DECK_TIERS,
} from "@/lib/pitch-deck";

export const metadata: Metadata = {
  title: "Pitch deck rescue",
  description:
    "A design-only redesign of a deck you already have. Starter, up to 10 slides in 72 hours, $399. Standard, up to 15 slides in 72 hours, $599. A 48-hour rush is $200 more. Extra slides are $35 each. Editable files are handed over.",
};

export default function PitchDeckPage() {
  return (
    <main className="offers-page" suppressHydrationWarning>
      <header className="offers-intro">
        <Reveal>
          <p className="home-offers-kicker">Pitch deck rescue</p>
          <h1 className="offers-title pitch-deck-title">
            A deck you can send <em>this week.</em>
          </h1>
        </Reveal>
        <Reveal delay={60} className="offers-intro-copy">
          <p>
            A design-only redesign of the deck you already have. You bring the content. We rebuild the layout, type, and pacing so the same story can leave this week.
          </p>
          <p>
            Two fixed fees, both in 72 hours. We do not write a new narrative, and we do not research the company. The words stay yours.
          </p>
        </Reveal>
      </header>

      <OfferScene id="pitch-deck-tiers" count={PITCH_DECK_TIERS.length} labelId="pitch-deck-tiers-label" className="page-offer-scene">
        <h2 id="pitch-deck-tiers-label" className="sr-only">Starter and Standard</h2>
        {PITCH_DECK_TIERS.map((tier, index) => (
          <article
            key={tier.id}
            id={tier.id}
            className={`offer-frame offer-frame--page offer-frame--${tier.surface}`}
            data-index={index}
          >
            <div className="offer-frame-body">
              <p className="offer-band-index" aria-hidden="true">{tier.index}</p>
              <div className="offer-frame-content offer-band">
                <div className="offer-band-copy">
                  <p className="offer-duration">{tier.duration}</p>
                  <h3 id={`offer-${tier.id}`}>{tier.name}</h3>
                  <p className="offer-detail">{tier.detail}</p>
                  <ul className="offer-includes">
                    {tier.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="offer-band-aside">
                  <p className="offer-price offer-price--display">
                    <span>Fixed</span>
                    {tier.price}
                  </p>
                  <a href={PITCH_DECK_MAILTO} className="pitch-frame-mail group">
                    {PITCH_DECK_EMAIL}
                    <ArrowUpRight />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </OfferScene>

      <section className="pitch-ledger" aria-labelledby="pitch-ledger-title">
        <Reveal>
          <h2 id="pitch-ledger-title">If the brief moves</h2>
          <dl className="pitch-ledger-list">
            {PITCH_DECK_ADJUSTMENTS.map((row) => (
              <div key={row.id}>
                <dt>{row.label}</dt>
                <dd>{row.price}</dd>
              </div>
            ))}
          </dl>
          <p className="pitch-ledger-note">
            The rush is added to either tier. Extra slides are counted past the ten or fifteen included. Editable files are part of the handoff, not a separate fee.
          </p>
        </Reveal>
      </section>

      <section className="pitch-sample" aria-labelledby="pitch-sample-title">
        <Reveal>
          <p className="pitch-sample-kicker">
            <span className="home-offers-kicker">Sample</span>
            <ConceptMark />
          </p>
          <h2 id="pitch-sample-title">A deck, made as concept work.</h2>
          <p>
            One sample file, to show the kind of redesign this is. It is not a client project.
          </p>
          <a className="offer-scene-more pitch-sample-link group" href={PITCH_DECK_SAMPLE} target="_blank" rel="noreferrer">
            View the sample deck
            <ArrowUpRight />
          </a>
        </Reveal>
      </section>

      <section className="offers-close" aria-labelledby="pitch-close-title">
        <Reveal>
          <h2 id="pitch-close-title">
            Send the deck
            <br />
            <em>you have.</em>
          </h2>
          <p>Email the file, the tier, and when it has to leave.</p>
          <a href={PITCH_DECK_MAILTO} className="home-contact-link offer-band-cta">
            {PITCH_DECK_EMAIL}
            <span className="home-contact-icon"><ArrowUpRight /></span>
          </a>
        </Reveal>
      </section>
    </main>
  );
}
