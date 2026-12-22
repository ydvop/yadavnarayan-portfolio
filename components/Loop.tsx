"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";
import { motionPaused } from "@/lib/motion";

/** Silent looping clip. Plays only while on screen and while motion is allowed. */
export function Loop({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;

    const sync = () => {
      if (visible && !motionPaused()) video.play().catch(() => {});
      else video.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "120px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={ref} src={`${site.videos}/${src}`} poster={poster} aria-label={label} muted loop playsInline preload="none" />
  );
}
