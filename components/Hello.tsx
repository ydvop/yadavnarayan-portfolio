"use client";

import { useEffect, useState } from "react";
import { motionPaused } from "@/lib/motion";

const greetings = [
  ["Hello", "en"],
  ["नमस्ते", "hi"],
  ["வணக்கம்", "ta"],
  ["నమస్కారం", "te"],
  ["നമസ്കാരം", "ml"],
  ["Hello", "en"],
];

/** Says hello in all five languages once, then settles. */
export function Hello() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (motionPaused() || i === greetings.length - 1) return;
    const timer = setTimeout(() => setI(i + 1), i === 0 ? 1800 : 1100);
    return () => clearTimeout(timer);
  }, [i]);

  return (
    <span className="hello">
      {/* "Hello" holds the space, so the name never moves. Longer words grow to the left. */}
      <span className="hello-word" aria-hidden="true">
        <span>Hello</span>
        <span key={i} lang={greetings[i][1]}>
          {greetings[i][0]}
        </span>
      </span>
      <span className="sr">Hello</span>, I&rsquo;m Yadav
    </span>
  );
}
