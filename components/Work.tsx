import Link from "next/link";
import { ViewTransition } from "react";
import { brandFilm, films, youtube } from "@/lib/films";
import { projects } from "@/lib/work";
import { FilmTile } from "./FilmTile";
import { Filter } from "./Filter";
import { MediaFrame } from "./MediaFrame";

/**
 * The brand film and the projects. On the homepage, `data-extra` tiles stay out of
 * "All" and fill up their own tab, so every tab there has six. The all-work page
 * (`all`) shows every project, and lists the films below instead.
 */
export function Tiles({ all }: { all?: boolean }) {
  return (
    <div className="work">
      <div data-kind="video">
        <FilmTile
          title={brandFilm.title}
          line={`${brandFilm.line}, ${brandFilm.length}`}
          src={brandFilm.embed}
          poster="/media/happening-film.jpg"
          loop="happening-film.mp4"
        />
      </div>
      {projects.map((project) => (
        <div key={project.slug} data-kind={project.kind} data-extra={(project.archive && !all) || undefined}>
          <Link href={`/work/${project.slug}`} className="tile">
            <ViewTransition name={`media-${project.slug}`} share="morph" default="none">
              <MediaFrame media={project.tile ?? project.cover} sizes="(max-width: 640px) 100vw, 36vw" />
            </ViewTransition>
            <div className="caption">
              <h3>{project.title}</h3>
              <p className="mute">{project.line}</p>
            </div>
          </Link>
        </div>
      ))}
      {!all &&
        films.slice(0, 4).map((film) => (
          <div key={film.id} data-kind="video" data-extra>
            <FilmTile
              title={film.title}
              line={`${film.role} for ${film.client}`}
              src={youtube(film.id)}
              poster={`/films/${film.id}.jpg`}
            />
          </div>
        ))}
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="shell" aria-labelledby="work-title">
      <Filter heading="Work">
        <div className="inset">
          <Tiles />
        </div>
      </Filter>
    </section>
  );
}
