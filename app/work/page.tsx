import type { Metadata } from "next";
import { Filter } from "@/components/Filter";
import { FilmList } from "@/components/FilmList";
import { Tiles } from "@/components/Work";
import { filmGroups, films, reels } from "@/lib/films";

export const metadata: Metadata = {
  title: "All work — Yadav Narayan",
  description:
    "Every project by Yadav Narayan: stage visuals, websites and products, then event films, talks, podcasts, explainers and reels.",
  alternates: { canonical: "/work" },
};

export default function AllWork() {
  return (
    <>
      <section className="shell archive-head">
        <div className="inset">
          <h1 className="display rise">All work</h1>
        </div>
      </section>
      <Filter>
        <section className="shell" aria-label="Projects">
          <div className="inset">
            <Tiles all />
          </div>
        </section>

        <section id="films" data-kind="video" className="shell section" aria-labelledby="films-title">
          <div className="inset archive-films">
            <h2 id="films-title" className="display">
              Films
            </h2>
            {filmGroups.map((group) => (
              <div key={group}>
                <h3 className="mute">{group}</h3>
                <FilmList films={films.filter((f) => f.group === group)} />
              </div>
            ))}
            <div>
              <h3 className="mute">Short-form, on Instagram</h3>
              <ul className="films">
                {reels.map((reel) => (
                  <li key={reel.href}>
                    <a className="film" data-plain href={reel.href} target="_blank" rel="noopener noreferrer">
                      <span className="film-title">{reel.title}</span>
                      <span className="film-client mute">{reel.client}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Filter>
    </>
  );
}
