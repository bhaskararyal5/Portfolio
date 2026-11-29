"use client";
// components/ProjectCard.jsx
// One project card (used on Home and Projects). The whole card opens the
// case study; the Live demo / GitHub buttons sit on top of it.
// If the project has a video, hovering or touching the card plays the first
// few seconds. Change PREVIEW_SECONDS to make the preview longer or shorter.
import Link from "next/link";
import { useRef, useState } from "react";
import { GitHub } from "@/components/icons";

const PREVIEW_SECONDS = 3;

export default function ProjectCard({ p }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };
  const stop = () => {
    const v = ref.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setPlaying(false);
  };
  const isGit = p.repo.includes("github.com");

  return (
    <article className="pcard" onPointerEnter={start} onPointerLeave={stop} onPointerCancel={stop}>
      <div className="media">
        {p.video ? (
          <>
            <video
              ref={ref} src={p.video} poster={p.image} muted playsInline preload="metadata"
              aria-label={`${p.title} preview`}
              onTimeUpdate={(e) => { if (e.currentTarget.currentTime >= PREVIEW_SECONDS) e.currentTarget.currentTime = 0; }}
            />
            <span className={`playchip${playing ? " on" : ""}`}>▶ Preview</span>
          </>
        ) : (
          <img src={p.image} alt={`${p.title} cover`} loading="lazy" />
        )}
        <span className="catBadge">{p.category}</span>
      </div>
      <div className="pbody">
        <h3><Link href={`/projects/${p.slug}`} className="pstretch">{p.title}</Link></h3>
        <p>{p.summary}</p>
        <ul className="ptags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="pfoot">
          <span className="more">View case study →</span>
          <span className="pact">
            {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</a>}
            <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={isGit ? "GitHub repository" : "Circuit reference"}>
              {isGit ? <GitHub /> : "Reference ↗"}
            </a>
          </span>
        </div>
      </div>
    </article>
  );
}
