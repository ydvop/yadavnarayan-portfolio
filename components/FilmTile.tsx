"use client";

import Image from "next/image";
import { useState } from "react";
import { Loop } from "./Loop";
import { Player } from "./Player";

type Props = {
  title: string;
  line: string;
  /** Address of the embedded player. */
  src: string;
  poster: string;
  /** Silent preview, as a file name in the R2 bucket. */
  loop?: string;
};

/** A tile like any other in the work grid, except that it opens a film. */
export function FilmTile({ title, line, src, poster, loop }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="tile" onClick={() => setOpen(true)} aria-label={`Play ${title}. ${line}`}>
        <span className="media">
          {loop ? (
            <Loop src={loop} poster={poster} label="" />
          ) : (
            <Image className="film-still" src={poster} alt="" fill sizes="(max-width: 640px) 100vw, 36vw" quality={85} />
          )}
        </span>
        <span className="caption">
          <span>{title}</span>
          <span className="mute">{line}</span>
        </span>
      </button>
      <Player film={open ? { title, src } : null} onClose={() => setOpen(false)} />
    </>
  );
}
