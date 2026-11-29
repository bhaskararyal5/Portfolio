// app/projects/page.jsx  ->  the PROJECTS page (address: /projects)
// Shows ALL projects with filter buttons (the home page shows only featured ones).
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { site } from "@/lib/data";
export const metadata = { title: `Projects | ${site.name}` };

export default function Projects() {
  return (
    <section className="hero">
      <div className="eyebrow">Selected work</div>
      <h1>Projects</h1>
      <p className="lead">Machine learning apps and electronics builds. Hover a card to preview it, or open it for the full case study.</p>
      <ProjectsExplorer />
    </section>
  );
}
