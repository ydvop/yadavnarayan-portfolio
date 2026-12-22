"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

/**
 * A link to a section of the homepage. On the homepage it cross-fades straight
 * there, because scrolling would race through the whole story on the way.
 */
export function Jump({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  const home = usePathname() === "/";

  const jump = (e: MouseEvent) => {
    const target = document.getElementById(to);
    if (!home || !target || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const go = () => {
      target.scrollIntoView({ behavior: "instant" });
      history.pushState(null, "", `#${to}`);
    };
    if (document.startViewTransition) document.startViewTransition(go).ready.catch(() => {});
    else go();
  };

  return (
    <Link href={`/#${to}`} className={className} onClick={jump}>
      {children}
    </Link>
  );
}
