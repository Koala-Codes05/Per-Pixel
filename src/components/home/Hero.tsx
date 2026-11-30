import Link from "next/link";
import type { CSSProperties } from "react";
import HeroPhrase from "@/components/home/HeroPhrase";
import { ArrowUpRight } from "@/components/home/Bento";

const CAPABILITIES = ["Brand identity", "Web design", "Editorial systems", "Motion & interaction"];

// Final positions in the strip above the hero lettering, in percentages.
const CONFETTI = [
  [2, 52], [7, 27], [12, 72], [18, 37], [23, 60], [29, 19],
  [35, 56], [41, 32], [46, 77], [53, 42], [59, 23], [64, 66],
  [70, 40], [76, 78], [81, 22], [87, 58], [92, 30], [97, 68],
];

export default function Hero() {
  return (
    <section className="home-hero mx-auto max-w-350 px-5 md:px-8" aria-labelledby="hero-heading">
      <div className="hero-meta">
        <div className="hero-confetti" aria-hidden="true">
          {CONFETTI.map(([left, top], index) => (
            <i key={left} style={{
              left: `${left}%`, top: `${top}%`,
              "--tilt": `${(index * 37) % 100 - 50}deg`,
              "--delay": `${(index * 173) % 650}ms`,
            } as CSSProperties} />
          ))}
        </div>
        <span>PerPixel® — Independent design studio</span>
        <span className="hero-edition-default">Brand &amp; digital experiences</span>
        <span className="hero-edition-christmas">Christmas at PerPixel</span>
      </div>
      <h1 id="hero-heading" className="hero-title">
        <span>Creative</span>{" "}
        <span className="hero-title-last">Studio<sup>®</sup></span>
      </h1>
      <div className="hero-support">
        <p className="hero-signature">We make digital experiences.</p>
        <HeroPhrase />
      </div>
      <div className="hero-bottom">
        <div className="hero-intro">
          <p>
            Brand identities and websites for founders and teams,
            from first idea to launch.
          </p>
          <div className="hero-links">
            <Link href="/contact#form" className="hero-project-link group">
              Start a project <ArrowUpRight />
            </Link>
            <Link href="/projects" className="hero-work-link group">
              Explore our work <ArrowUpRight />
            </Link>
          </div>
        </div>
        <ul className="hero-capabilities" aria-label="Studio capabilities">
          {CAPABILITIES.map((capability) => <li key={capability}>{capability}</li>)}
        </ul>
      </div>
    </section>
  );
}
