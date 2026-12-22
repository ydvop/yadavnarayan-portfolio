"use client";

import { type RefObject, useEffect, useRef } from "react";

export type Playing = { title: string; src: string };

/** Full-screen film player. Opens whenever `film` is set. */
export function Player({ film, onClose }: { film: Playing | null; onClose: () => void }) {
  const dialog: RefObject<HTMLDialogElement | null> = useRef(null);

  useEffect(() => {
    if (film) dialog.current?.showModal();
  }, [film]);

  return (
    <dialog
      ref={dialog}
      className="player"
      aria-label={film?.title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
    >
      <div className="player-bar">
        <span>{film?.title}</span>
        <button type="button" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </div>
      {film && (
        <iframe
          src={film.src}
          title={film.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )}
    </dialog>
  );
}
