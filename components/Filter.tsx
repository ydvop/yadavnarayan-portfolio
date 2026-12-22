"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { type ReactNode, Suspense, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { motionPaused } from "@/lib/motion";

const tabs = [
  { id: "all", label: "All" },
  { id: "video", label: "Video work" },
  { id: "product", label: "Websites & products" },
] as const;

type Show = (typeof tabs)[number]["id"];

/** Follows the address. Apart from the tabs, so that the page itself stays static. */
function Follow({ onChange }: { onChange: (show: Show) => void }) {
  const asked = useSearchParams().get("show");
  useLayoutEffect(() => onChange(tabs.find((tab) => tab.id === asked)?.id ?? "all"), [asked, onChange]);
  return null;
}

/**
 * Tabs over the work. Everything inside with a `data-kind` is shown or hidden by
 * CSS. The choice lives in the address (?show=video), so it survives the back
 * button and can be sent to someone.
 */
export function Filter({ heading, children }: { heading?: string; children: ReactNode }) {
  const [show, setShow] = useState<Show>("all");
  const root = useRef<HTMLDivElement>(null);

  const choose = (id: Show) => {
    if (id === show) return;
    const apply = () => {
      flushSync(() => setShow(id));
      const url = new URL(window.location.href);
      if (id === "all") url.searchParams.delete("show");
      else url.searchParams.set("show", id);
      window.history.replaceState(null, "", url);
    };
    if (!document.startViewTransition || motionPaused()) return apply();

    // Tiles that stay glide to their new place. The rest fade.
    const tiles = Array.from(root.current?.querySelectorAll<HTMLElement>(".work > *") ?? []);
    tiles.forEach((tile, i) => {
      tile.style.viewTransitionName = `tile-${i}`;
    });
    const transition = document.startViewTransition(apply);
    // Rejects if the screen changes size midway. The tab has still switched.
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      tiles.forEach((tile) => {
        tile.style.viewTransitionName = "";
      });
    });
  };

  const more = show === "all" ? "/work" : `/work?show=${show}`;

  const bar = (
    <div className="inset">
      {heading && (
        <div className="section-head">
          <h2 id="work-title">{heading}</h2>
          <Link className="quiet" href={more} aria-label="View more work">
            View more
          </Link>
        </div>
      )}
      <div className="tabs" role="group" aria-label="Filter work">
        {tabs.map((tab) => (
          <button key={tab.id} type="button" aria-pressed={show === tab.id} onClick={() => choose(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div ref={root} className="filter" data-show={show}>
      <Suspense>
        <Follow onChange={setShow} />
      </Suspense>
      {heading ? bar : <div className="shell">{bar}</div>}
      {children}
      {heading && (
        <div className="more">
          <Link className="button plain" href={more} aria-label="View more work">
            View more
          </Link>
        </div>
      )}
    </div>
  );
}
