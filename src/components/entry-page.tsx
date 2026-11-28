import Link from "next/link";
import { projects, research, type Entry } from "@/data/content";
import { Botanical } from "./botanical";
import { Footer } from "./footer";
import { Gallery } from "./gallery";
import { Photo } from "./photo";
import { ProjectArtwork } from "./projects";
import { ReadingProgress } from "./reading-progress";
import { Reveal } from "./reveal";

export function EntryPage({ entry, isResearch = false }: { entry: Entry; isResearch?: boolean }) {
  const collection=isResearch?research:projects;
  const next=collection[(collection.findIndex(p=>p.slug===entry.slug)+1)%collection.length];
  const related=[...projects,...research].find(p=>p.slug===entry.related);
  const nextHref=`/${isResearch?"research":"projects"}/${next.slug}/`;
  return <><ReadingProgress/><main id="main-content" className={`entry-page entry-${entry.theme}`}>
    <div className="section-shell"><nav className="entry-breadcrumb annotation" aria-label="Breadcrumb"><Link href="/">Journal</Link><span>/</span><Link href={`/#${isResearch?"research":"projects"}`}>{isResearch?"Research":"Projects"}</Link><span>/</span><span>{entry.title}</span></nav>
      <header className="entry-header"><span className="eyebrow">{entry.number} · {entry.category}</span><h1>{entry.title}</h1><p className="entry-deck">{entry.description}</p><div className="entry-facts"><div><span className="annotation">My contribution</span><p>{entry.role}</p></div><div><span className="annotation">Period</span><p>{entry.period}</p></div><div><span className="annotation">Based in</span><p>Baku, Azerbaijan</p></div></div></header>
      <div className={`entry-hero ${isResearch?"research-cover":""}`}>{isResearch && entry.cover ? <Photo photo={entry.cover} eager sizes="100vw"/>:<ProjectArtwork project={entry} detail/>}<span className="annotation entry-hero-label">{entry.cover?"From the original archive":"Project identity"}</span></div>
      <div className="entry-content-layout"><aside className="entry-contents"><span className="annotation">In this entry</span><nav aria-label="On this page">{entry.sections.map((section,i)=><a href={`#note-${i+1}`} key={section.title}>{section.title}</a>)}{entry.gallery.length>0 && <a href="#photographic-archive">Photographic archive</a>}{entry.links.length>0 && <a href="#project-links">Project links</a>}</nav><Botanical/></aside><div className="entry-prose">{entry.sections.map((section,i)=><Reveal key={section.title}><section id={`note-${i+1}`}><span className="annotation">Field note {String(i+1).padStart(2,"0")}</span><h2>{section.title}</h2>{section.text.map(p=><p key={p}>{p}</p>)}</section></Reveal>)}{entry.links.length>0 && <section id="project-links" className="entry-links"><span className="annotation">Continue exploring</span><h2>From the project.</h2>{entry.links.map(link=><a key={link.url} className="button button-outline" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</section>}{related && <div className="related-entry"><span className="annotation">A connected enquiry</span><h3><Link href={`/${research.some(p=>p.slug===related.slug)?"research":"projects"}/${related.slug}/`}>{related.title}</Link></h3><p>{related.description}</p></div>}</div></div>
      {entry.gallery.length>0 && <section id="photographic-archive" className="detail-gallery-section"><span className="annotation">Original photographs & project materials</span><h2>The photographic <em>archive.</em></h2><p className="gallery-instruction">Select an image to look closer.</p><Gallery photos={entry.gallery} className={entry.slug==="botanicals"?"cover-gallery":"detail-gallery"}/></section>}
      <nav className="next-entry" aria-label="More entries"><div><span className="annotation">Next {isResearch?"research entry":"project"}</span><h2><Link href={nextHref}>{next.title}</Link></h2></div><Link href={`/#${isResearch?"research":"projects"}`} className="text-link">Back to all {isResearch?"research":"projects"}</Link></nav>
    </div>
  </main><Footer/></>;
}
