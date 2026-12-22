import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type CSSProperties, ViewTransition } from "react";
import { MediaFrame } from "@/components/MediaFrame";
import { getProject, projects } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} — Yadav Narayan`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title, description: project.summary, images: [project.cover.image] },
  };
}

export default async function Case({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="case">
      <header className="shell case-head">
        <div className="case-title rise">
          <h1 className="display">{project.title}</h1>
          <p className="lead mute">{project.summary}</p>
        </div>
        <div className="case-meta rise" style={{ "--i": 1 } as CSSProperties}>
          {project.meta.map((m) => (
            <div key={m.label}>
              <span className="mute">{m.label}</span>
              <span>{m.value}</span>
            </div>
          ))}
          {project.links.length > 0 && (
            <div>
              <span className="mute">Links</span>
              <span className="case-links">
                {project.links.map((l) => (
                  <a key={l.href} className="link" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                ))}
              </span>
            </div>
          )}
        </div>
      </header>

      <div className="shell">
        <ViewTransition name={`media-${project.slug}`} share="morph" default="none">
          <MediaFrame media={project.cover} sizes="(max-width: 1100px) 100vw, 74vw" priority />
        </ViewTransition>
      </div>

      {project.blocks.map((block, i) =>
        block.type === "text" ? (
          <section key={i} className="shell grid12 case-text">
            <h2>{block.heading}</h2>
            <div>
              {block.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ) : (
          <div key={i} className="shell case-media" data-pair={block.items.length > 1 && block.items[0].ratio < 2}>
            {block.items.map((m) => (
              <figure key={m.image}>
                <MediaFrame media={m} sizes={block.items.length > 1 ? "(max-width: 760px) 100vw, 36vw" : "(max-width: 1100px) 100vw, 74vw"} />
                {m.caption && (
                  <figcaption>
                    {m.href ? (
                      <Link className="link" href={m.href}>
                        {m.caption}
                      </Link>
                    ) : (
                      m.caption
                    )}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        ),
      )}

      <div className="shell">
        <Link href={`/work/${next.slug}`} className="next">
          <span className="mute">Next</span>
          <span className="next-title">{next.title}</span>
        </Link>
      </div>
    </article>
  );
}
