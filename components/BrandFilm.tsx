"use client";

import { useState } from "react";
import { brandFilm } from "@/lib/films";
import { Loop } from "./Loop";
import { Player, type Playing } from "./Player";

/** A tile like any other in the work grid, except that it opens a film. */
export function BrandFilm() {
  const [film, setFilm] = useState<Playing | null>(null);

  return (
    <div>
      <button
        type="button"
        className="tile"
        onClick={() => setFilm({ title: brandFilm.title, src: brandFilm.embed })}
        aria-label={`Play ${brandFilm.title}. ${brandFilm.line}, ${brandFilm.length}`}
      >
        <span className="media">
          <Loop src="happening-film.mp4" poster="/media/happening-film.jpg" label="" />
        </span>
        <span className="caption">
          <span>{brandFilm.title}</span>
          <span className="mute">
            {brandFilm.line}, {brandFilm.length}
          </span>
        </span>
      </button>
      <Player film={film} onClose={() => setFilm(null)} />
    </div>
  );
}
