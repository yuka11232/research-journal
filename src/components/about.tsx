import { site } from "@/data/content";
import { Reveal } from "./reveal";

export function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label annotation"><span>{number}</span><span className="short-rule"/><span>{children}</span></div>;
}

export function About() {
  return <section id="about" className="about-section section-shell section-spacing" aria-labelledby="about-heading">
    <SectionLabel number="01">A little about me</SectionLabel>
    <div className="about-grid"><Reveal><h2 id="about-heading">A curiosity that extends <em>beyond the classroom.</em></h2><p className="about-signature">Nihal Alakbarova</p><p className="annotation">Student, {site.school}</p></Reveal>
      <Reveal delay={.1}><div className="body-copy">{site.about.paragraphs.map(p=><p key={p}>{p}</p>)}</div></Reveal>
    </div>
    <div className="about-bottom"><div className="interests"><span className="annotation">An ever-growing set of interests</span><div>{site.about.interests.map(item=><span key={item} className="interest-tag">{item}</span>)}</div></div><div className="stats">{site.about.stats.map(stat=><div key={stat.value} className="stat"><span className="stat-value">{stat.value}</span><span>{stat.label}</span><small>{stat.detail}</small></div>)}</div></div>
  </section>;
}
