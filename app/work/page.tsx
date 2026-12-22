import type { Metadata } from "next";
import { Filter } from "@/components/Filter";
import { Reels } from "@/components/Reels";
import { Tiles } from "@/components/Work";

export const metadata: Metadata = {
  title: "All work — Yadav Narayan",
  description:
    "Every project by Yadav Narayan: stage visuals, websites and products, then event films, talks, podcasts, explainers and reels.",
  alternates: { canonical: "/work" },
};

export default function AllWork() {
  return (
    <>
      <section className="shell archive-head">
        <div className="inset">
          <h1 className="display rise">All work</h1>
        </div>
      </section>
      <Filter>
        <section className="shell" aria-label="Projects">
          <div className="inset">
            <Tiles all />
          </div>
        </section>

        <section data-kind="video" className="shell section short-form" aria-labelledby="short-title">
          <div className="inset">
            <div className="section-head">
              <h2 id="short-title">Short-form</h2>
            </div>
            <Reels />
          </div>
        </section>
      </Filter>
    </>
  );
}
