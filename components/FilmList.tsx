"use client";

import { useReducedMotion, useSpring, motion } from "framer-motion";
import { type PointerEvent, useState } from "react";
import type { Film } from "@/lib/films";
import { Player } from "./Player";

const SPRING = { stiffness: 260, damping: 32, mass: 0.7 };

/** Rows of films. A preview trails the cursor; choosing a row opens the player. */
export function FilmList({ films }: { films: Film[] }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [playing, setPlaying] = useState<Film | null>(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  const track = (e: PointerEvent, jump = false) => {
    const width = Math.min(440, Math.max(260, window.innerWidth * 0.25));
    const height = (width * 9) / 16;
    const left = Math.min(e.clientX + 28, window.innerWidth - width - 20);
    const top = Math.min(Math.max(e.clientY - height / 2, 16), window.innerHeight - height - 16);
    if (jump || reduced) {
      x.jump(left);
      y.jump(top);
    } else {
      x.set(left);
      y.set(top);
    }
  };

  const open = (film: Film) => {
    setHovered(null);
    setPlaying(film);
  };

  return (
    <>
      <ul
        className="films"
        onPointerEnter={(e) => track(e, true)}
        onPointerMove={(e) => track(e)}
        onPointerLeave={() => setHovered(null)}
      >
        {films.map((film) => (
          <li key={film.id}>
            <button
              type="button"
              className="film"
              onPointerEnter={() => setHovered(film.id)}
              onClick={() => open(film)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="film-thumb" src={`/films/${film.id}.jpg`} alt="" loading="lazy" />
              <span className="film-title">{film.title}</span>
              <span className="film-client mute">{film.client}</span>
              <span className="film-role mute">{film.role}</span>
              <span className="film-year mute">{film.year}</span>
            </button>
          </li>
        ))}
      </ul>

      <motion.div className="preview" style={{ x, y }} aria-hidden>
        <div className="preview-inner" data-on={hovered !== null}>
          {films.map((film) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={film.id} src={`/films/${film.id}.jpg`} alt="" loading="lazy" data-on={hovered === film.id} />
          ))}
        </div>
      </motion.div>

      <Player
        film={
          playing && {
            title: playing.title,
            src: `https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0&playsinline=1`,
          }
        }
        onClose={() => setPlaying(null)}
      />
    </>
  );
}
