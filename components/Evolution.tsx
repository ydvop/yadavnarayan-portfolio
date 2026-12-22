"use client";

import { type CSSProperties, type RefObject, useEffect, useRef, useState } from "react";
import { ART, evolution, polygon } from "@/lib/evolution";
import { motionPaused } from "@/lib/motion";

const pct = (n: number, of: number) => `${(n / of) * 100}%`;

type Props = {
  /** Measured by the story, whose canvas draws the figures here. */
  art: RefObject<HTMLDivElement | null>;
  /** The figures are in place, so colour can be added. */
  done: boolean;
};

/**
 * The colour over the finished line-up. It passes down the line once, naming
 * each age, then settles. Pointing at a figure brings his back.
 */
export function Evolution({ art, done }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    if (!done || motionPaused()) return;
    timers.current = [...evolution.keys(), null].map((i, n) => setTimeout(() => setActive(i), 600 + n * 420));
    return () => {
      stop();
      setActive(null);
    };
  }, [done]);

  const pick = (i: number | null) => {
    stop();
    setActive(i);
  };

  return (
    <div className="evo" data-done={done} onPointerLeave={(e) => e.pointerType === "mouse" && pick(null)}>
      <div ref={art} className="evo-art">
        {evolution.map((stage, i) => (
          <div key={stage.when} className="evo-figure" style={{ "--i": i } as CSSProperties}>
            <div
              className="evo-block"
              style={{ background: stage.paper, clipPath: polygon(active === i ? stage.full : stage.tool) }}
            />
            <span
              className="evo-tag"
              data-on={active === i}
              style={{
                left: pct(stage.full[0][0], ART.width),
                bottom: pct(ART.height - Math.min(stage.full[0][1], stage.full[1][1]), ART.height),
                background: stage.ink,
                color: stage.paper,
              }}
            >
              {stage.when}
            </span>
          </div>
        ))}
        <div className="evo-hits">
          {evolution.map((stage, i) => (
            <button
              key={stage.when}
              type="button"
              tabIndex={done ? 0 : -1}
              aria-label={stage.when}
              aria-pressed={active === i}
              onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
