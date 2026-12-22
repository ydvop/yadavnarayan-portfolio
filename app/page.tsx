import type { CSSProperties } from "react";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hello } from "@/components/Hello";
import { Jump } from "@/components/Jump";
import { Stack } from "@/components/Stack";
import { Story } from "@/components/Story";
import { Work } from "@/components/Work";
import { site } from "@/lib/site";

/** An engraved object on a scrap of colour, sitting in a line of text. */
function Scrap({ name, paper }: { name: string; paper: string }) {
  return (
    <span className="scrap" style={{ "--paper": paper } as CSSProperties} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/objects/${name}.webp`} alt="" />
    </span>
  );
}

export default function Home() {
  return (
    <>
      <section className="shell hero">
        <p className="lead rise">
          <Hello />
        </p>
        <h1 className="huge rise" style={{ "--i": 1 } as CSSProperties}>
          {/* Set by hand: longest line first, and no object at the edge of a line. */}
          <span className="line">
            I make <Scrap name="clapper" paper="#ffc6b0" /> films, <Scrap name="spotlight" paper="#ffdc85" /> stages
          </span>{" "}
          <span className="line">
            and <Scrap name="laptop" paper="#cbd7ff" /> products, often
          </span>{" "}
          <span className="line">for the same event.</span>
        </h1>
        <div className="hero-actions rise" style={{ "--i": 2 } as CSSProperties}>
          <Jump className="button" to="work">
            See the work
          </Jump>
          <a className="button plain" href={site.resume} target="_blank" rel="noopener">
            Resume
          </a>
        </div>
        <a className="hero-cue quiet rise" href="#story" style={{ "--i": 4 } as CSSProperties}>
          How I got here
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M6 1v10M1.5 6.5 6 11l4.5-4.5" />
          </svg>
        </a>
      </section>

      <Story />

      <Work />

      <Stack />
      <About />
      <Contact />
    </>
  );
}
