import Link from "next/link";
import { ArrowUpRight } from "@/components/home/Bento";

/** Quiet entry from the offers area. Sits outside the pinned offer scene. */
export default function PitchDeckCue() {
  return (
    <aside className="pitch-cue">
      <p className="home-offers-kicker">This week</p>
      <Link href="/pitch-deck" className="pitch-cue-link">
        <span>
          A deck you can send <em>this week.</em>
        </span>
        <ArrowUpRight />
      </Link>
    </aside>
  );
}
