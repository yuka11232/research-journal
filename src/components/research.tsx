import Link from "next/link";
import { photographs, research, site } from "@/data/content";
import { Botanical } from "./botanical";
import { Gallery } from "./gallery";
import { SectionLabel } from "./about";
import { Reveal } from "./reveal";

export function Research() {
  return <section id="research" className="research-section section-spacing" aria-labelledby="research-heading"><div className="section-shell">
    <SectionLabel number="03">From the research journal</SectionLabel>
    <div className="research-grid"><Reveal><h2 id="research-heading">Understanding<br/>the <em>living world.</em></h2><p className="research-introduction">{site.research.introduction}</p><div className="research-annotation"><Botanical/><span className="annotation">Observation is where<br/>understanding begins.</span></div></Reveal>
      <div className="research-entries">{research.map(entry=><article key={entry.slug} className="research-entry"><div className="annotation research-meta"><span>{entry.category}</span><span>{entry.period}</span></div><h3><Link href={`/research/${entry.slug}/`}>{entry.title}</Link></h3><p>{entry.description}</p><Link className="text-link" href={`/research/${entry.slug}/`}>Read the research notes</Link></article>)}<article className="research-entry"><div className="annotation research-meta"><span>Botanical documentation</span><span>Ongoing</span></div><h3><Link href="/projects/the-living-herbarium/">The Living Herbarium</Link></h3><p>A botanical collection translated into objects that invite people to notice native flora.</p><Link className="text-link" href="/projects/the-living-herbarium/">Explore the collection</Link></article></div>
    </div>
    <div className="publication-archive"><div className="publication-label"><span className="annotation">From the editorial archive</span><p>Botanicals<span>Science, made visible.</span></p><Link href="/research/botanicals/" className="text-link">Inside the magazine</Link></div><Gallery photos={[photographs.flora,photographs.aquatic]} className="publication-gallery" captions={false}/></div>
    <p className="research-note">{site.research.note}</p>
  </div></section>;
}
