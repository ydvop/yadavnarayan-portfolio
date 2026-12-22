import Link from "next/link";
import { ViewTransition } from "react";
import { projects } from "@/lib/work";
import { BrandFilm } from "./BrandFilm";
import { MediaFrame } from "./MediaFrame";

/** The brand film and the projects. `all` adds the ones kept off the homepage. */
export function Tiles({ all }: { all?: boolean }) {
  return (
    <div className="work">
      <BrandFilm />
      {projects
        .filter((project) => all || !project.archive)
        .map((project) => (
          <Link key={project.slug} href={`/work/${project.slug}`} className="tile">
            <ViewTransition name={`media-${project.slug}`} share="morph" default="none">
              <MediaFrame media={project.tile ?? project.cover} sizes="(max-width: 640px) 100vw, 36vw" />
            </ViewTransition>
            <div className="caption">
              <h3>{project.title}</h3>
              <p className="mute">{project.line}</p>
            </div>
          </Link>
        ))}
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="shell" aria-labelledby="work-title">
      <div className="inset">
        <div className="section-head">
          <h2 id="work-title">Work</h2>
          <Link className="quiet" href="/work" aria-label="View more work">
            View more
          </Link>
        </div>
        <Tiles />
      </div>
    </section>
  );
}
