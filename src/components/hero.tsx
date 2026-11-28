import Link from "next/link";
import { photographs, site } from "@/data/content";
import { Botanical, BotanicalMark } from "./botanical";
import { Photo } from "./photo";

export function Hero() {
  return <section id="home" className="hero section-shell" aria-labelledby="hero-heading">
    <div className="journal-masthead annotation"><span>A personal research journal</span><span>Rooted in Baku. Open to the world.</span></div>
    <div className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><span className="short-rule"/>{site.label}</div>
        <h1 id="hero-heading">{site.hero.titleStart}<br/><em>{site.hero.titleMiddle}</em><br/>{site.hero.titleEnd}</h1>
        <p className="hero-introduction">{site.hero.introduction}</p>
        <div className="hero-actions"><Link className="button button-primary" href="#projects">Explore my work</Link><Link className="text-link" href="#about">Get to know me</Link></div>
        <div className="hero-footnote"><BotanicalMark/><p>{site.hero.note}</p></div>
      </div>
      <div className="hero-archive">
        <div className="archive-paper">
          <div className="paper-topline annotation"><span>Notes on a curious life</span><span>Est. in Azerbaijan</span></div>
          <div className="archive-cross cross-top"/><div className="archive-cross cross-bottom"/>
          <figure className="portrait-print"><span className="tape tape-one"/><Photo photo={photographs.portrait} eager sizes="(max-width: 700px) 75vw, 35vw"/><figcaption><span>Nihal Alakbarova</span><span className="annotation">Student · Researcher · Creator</span></figcaption></figure>
          <Botanical className="hero-botanical"/>
          <div className="handwritten-note">Always observing.<br/>Always asking why.</div>
          <div className="portrait-coordinate annotation">40.4093° N<br/>49.8671° E</div>
          <div className="journal-stamp"><span>Science, nature</span><BotanicalMark/><span>& the people around us</span></div>
          <div className="archive-bottom annotation"><span>Field notes / {site.location}</span><span>In progress, always.</span></div>
        </div>
        <div className="archive-side-label annotation">Observations · Connections · Possibilities</div>
      </div>
    </div>
    <div className="hero-bottom annotation"><a href="#about" className="scroll-link">Continue the journal <span className="scroll-line"/></a><span>Botanical science & a world of questions</span></div>
  </section>;
}
