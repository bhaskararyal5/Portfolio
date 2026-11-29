"use client";
// components/ProjectsExplorer.jsx
// The filter buttons + grid on the PROJECTS page. Categories come from the
// "category" field of each project in lib/data.js.
import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

const cats = ["All", ...new Set(projects.map((p) => p.category))];

export default function ProjectsExplorer() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <>
      <div className="pfilters" role="tablist" aria-label="Filter projects">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={c === cat} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>
            {c}<span>{c === "All" ? projects.length : projects.filter((p) => p.category === c).length}</span>
          </button>
        ))}
      </div>
      <div className="cards" key={cat}>
        {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
      </div>
    </>
  );
}
