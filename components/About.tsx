import Image from "next/image";
import { site } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="shell section" aria-label="About">
      <div className="about inset">
        <div className="about-photo">
          <Image
            src="/images/creator-portrait.jpg"
            alt="Yadav Narayan"
            fill
            sizes="(max-width: 760px) 100vw, 22vw"
            quality={85}
          />
        </div>
        <div className="about-copy">
          <p className="mute">
            <span>Most creative teams need three people:</span> <span>one for the film, one for the page it lives on,</span>{" "}
            <span>and one to fix the pipeline in between.</span>
          </p>
          <p>
            <span>I&rsquo;m usually all three.</span> <span>I&rsquo;d rather ship than wait for a handoff.</span>
          </p>
          <a className="button" href={site.resume} download="Yadav Narayan Resume.pdf">
            Download resume
          </a>
        </div>
      </div>
    </section>
  );
}
