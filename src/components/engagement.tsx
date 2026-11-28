import Link from "next/link";
import { photographs, recognition, site } from "@/data/content";
import { SectionLabel } from "./about";
import { Gallery } from "./gallery";
import { Reveal } from "./reveal";

export function Engagement() {
  return <section id="engagement" className="engagement-section section-shell section-spacing" aria-labelledby="engagement-heading">
    <SectionLabel number="04">In the wider world</SectionLabel>
    <div className="section-heading-row"><h2 id="engagement-heading">Science in conversation<br/><em>with society.</em></h2><p>Ideas grow through the people we meet,<br className="desktop-break"/> the spaces we enter and the work we share.</p></div>
    <div className="engagement-grid"><Gallery photos={[photographs.conference,photographs.conferenceFlags]} className="engagement-gallery" captions={false}/><Reveal className="engagement-copy"><span className="annotation">{site.engagement.date} · {site.location}</span><h3>{site.engagement.title}</h3>{site.engagement.paragraphs.map(p=><p key={p}>{p}</p>)}<div className="engagement-note annotation">{site.engagement.caption}<span>Volunteering & event support</span></div><div className="related-engagement"><Link href="/projects/the-youth-collective/">Community education</Link><Link href="/projects/there-is-only-room-for-heart/">Public health awareness</Link></div></Reveal></div>
  </section>;
}

export function Recognition() {
  return <section id="recognition" className="recognition-section section-shell section-spacing" aria-labelledby="recognition-heading"><SectionLabel number="05">Along the way</SectionLabel><div className="section-heading-row"><h2 id="recognition-heading">Recognition<br/><em>& milestones.</em></h2><p>A few moments of acknowledgement,<br className="desktop-break"/> and the work behind them.</p></div><div className="recognition-list">{recognition.map(item=><article className="recognition-entry" key={item.title}><div><span className="annotation">{item.date}</span><span className="recognition-type">{item.label}</span></div><div><h3><Link href={item.href} target={item.external?"_blank":undefined} rel={item.external?"noopener noreferrer":undefined}>{item.title}</Link></h3><p>{item.body}</p></div><Link href={item.href} className="text-link" target={item.external?"_blank":undefined} rel={item.external?"noopener noreferrer":undefined} aria-label={`${item.external?"Read coverage":"Explore"}: ${item.title}`}>{item.external?"Read coverage":"Explore"}</Link></article>)}</div></section>;
}
