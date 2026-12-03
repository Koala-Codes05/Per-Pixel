import { CONTACT_EMAIL } from "@/lib/contact";
import type { Offer } from "@/lib/offers";

/** Fixed-fee redesign of a deck the founder already has. Not one of the three studio floors. */
export const PITCH_DECK_EMAIL = CONTACT_EMAIL;

export const PITCH_DECK_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Pitch deck rescue")}`;

/** Concept work. Not a client project. */
export const PITCH_DECK_SAMPLE = "https://www.figma.com/design/8fK0xVVkizhpZoA8q0ZbyP";

export const PITCH_DECK_TIERS: readonly Offer[] = [
  {
    id: "pitch-starter",
    index: "01",
    name: "Starter",
    duration: "72 hours",
    price: "$399",
    summary: "Up to 10 slides, redesigned in 72 hours.",
    detail:
      "Up to ten slides, redesigned in 72 hours. Send the deck as it is. The words stay yours. We remake the sequence, type, and layout, then hand back a file you can edit.",
    includes: [
      "Design only, on the content you already have",
      "Up to 10 slides",
      "Editable files, handed over",
    ],
    surface: "paper",
  },
  {
    id: "pitch-standard",
    index: "02",
    name: "Standard",
    duration: "72 hours",
    price: "$599",
    summary: "Up to 15 slides, redesigned in 72 hours.",
    detail:
      "The same redesign, with room for up to fifteen slides, still in 72 hours. You bring the content. We do not write a new story or research the company.",
    includes: [
      "Design only, on the content you already have",
      "Up to 15 slides",
      "Editable files, handed over",
    ],
    surface: "blush",
  },
] as const;

export const PITCH_DECK_ADJUSTMENTS = [
  { id: "rush", label: "48-hour rush", price: "+$200" },
  { id: "extra", label: "Extra slides", price: "$35 each" },
  { id: "files", label: "Editable files", price: "Handed over" },
] as const;
