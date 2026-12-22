import Image from "next/image";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import type { Media } from "@/lib/work";
import { Loop } from "./Loop";

export function MediaFrame({ media, sizes, priority }: { media: Media; sizes: string; priority?: boolean }) {
  return (
    <div className="media" style={{ "--ratio": media.ratio } as CSSProperties}>
      {media.video && media.player ? (
        <video src={`${site.videos}/${media.video}`} poster={media.image} aria-label={media.alt} controls playsInline preload="none" />
      ) : media.video ? (
        <Loop src={media.video} poster={media.image} label={media.alt} />
      ) : (
        <Image src={media.image} alt={media.alt} fill sizes={sizes} priority={priority} quality={85} />
      )}
    </div>
  );
}
