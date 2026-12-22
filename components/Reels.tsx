import Image from "next/image";
import { reels } from "@/lib/films";

/** Short-form pieces as tall cards. Each opens on Instagram. */
export function Reels() {
  return (
    <ul className="reels">
      {reels.map(({ id, title, client }) => (
        <li key={id}>
          <a className="tile reel" href={`https://www.instagram.com/p/${id}/`} target="_blank" rel="noopener noreferrer">
            <span className="media">
              <Image src={`/reels/${id}.jpg`} alt="" fill sizes="(max-width: 760px) 50vw, 14vw" quality={85} />
            </span>
            <span className="caption">
              <span>{title}</span>
              <span className="mute">{client}</span>
              <span className="sr">Opens Instagram</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
