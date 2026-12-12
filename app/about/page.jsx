// app/about/page.jsx  ->  the ABOUT page (address: /about)
// Top: photo + intro + quick numbers. Then "How I work", the education timeline
// and a closing call to action. All text comes from lib/data.js
// ("about", "principles", "education"). The photo is public/profile.jpg.
import Link from "next/link";
import { site, about, principles, education, projects, skills } from "@/lib/data";
export const metadata = { title: `About | ${site.name}` };

export default function About() {
  const [intro, ...rest] = about;
  const tools = new Set(skills.flatMap((s) => s.tools)).size;
  const stats = [
    [projects.length, "Projects built"],
    [skills.length, "Skill areas"],
    [tools, "Tools and languages"],
  ];

  return (
    <section className="hero">
      <div className="aboutTop">
        <div className="photoWrap">
          <img className="aboutPhoto" src="/profile.jpg" alt={`Photo of ${site.name}`} />
          <span className="photoChip">{site.university}</span>
        </div>
        <div>
          <div className="eyebrow">About me</div>
          <h1>Hi, I'm Bhaskar.</h1>
          <p className="lead big">{intro}</p>
          {rest.map((t, i) => <p key={i} className="aboutP">{t}</p>)}
          <div className="aStats">
            {stats.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}
          </div>
          <div className="row">
            <Link className="btn primary" href="/projects">See my projects</Link>
            <Link className="btn" href="/contact">Get in touch</Link>
          </div>
        </div>
      </div>

      <h2>How I work</h2>
      <div className="valueGrid">
        {principles.map((p, i) => (
          <div className="panel value" key={p.title}>
            <span className="num">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </div>

      <h2>Education</h2>
      <div className="edu">
        {education.map((e) => (
          <div className="eduItem" key={e.title}>
            <span className="dot" aria-hidden="true" />
            <div className="panel">
              <small>{e.note}</small>
              <h3>{e.title}</h3>
              <p>{e.school}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="panel aboutCta">
        <div>
          <h3>Have an idea or a project in mind?</h3>
          <p>I'd love to hear about it.</p>
        </div>
        <Link className="btn primary" href="/contact">Say hello</Link>
      </div>
    </section>
  );
}
