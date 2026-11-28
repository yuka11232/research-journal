import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/data/content";
import { Botanical } from "./botanical";
import { SectionLabel } from "./about";

export function Contact() {
  return <section id="contact" className="contact-section section-spacing" aria-labelledby="contact-heading"><div className="section-shell contact-inner"><SectionLabel number="06">An open invitation</SectionLabel><Botanical className="contact-botanical" light/><h2 id="contact-heading">Good questions are<br/>the beginning of<br/><em>good conversations.</em></h2><div className="contact-bottom"><p>{site.contact.introduction}</p><a className="contact-email" href={`mailto:${site.email}`}><Mail size={19}/><span>Let’s start a conversation</span></a></div><a className="email-address" href={`mailto:${site.email}`}>{site.email}</a></div></section>;
}

export function Footer() {
  return <footer className="site-footer section-shell"><Link href="/#home" className="footer-identity">Nihal <em>Alakbarova</em></Link><span className="annotation">Science. Nature. People.</span><div><span className="annotation">© {new Date().getFullYear()} · {site.location}</span><a href="#top" className="back-top">Back to top</a></div></footer>;
}
