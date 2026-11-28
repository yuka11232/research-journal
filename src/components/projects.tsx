"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, site, type Entry } from "@/data/content";
import { Botanical, BotanicalMark } from "./botanical";
import { Photo } from "./photo";
import { SectionLabel } from "./about";

export function ProjectArtwork({ project, detail = false }: { project: Entry; detail?: boolean }) {
  if(project.cover) return <Photo photo={project.cover} eager={detail} sizes={detail ? "100vw" : "(max-width: 700px) 100vw, 50vw"}/>;
  if(project.slug==="ecoai") return <div className="ecoai-art" aria-label="EcoAI environmental research framework, typographic project cover">
    <div className="annotation art-label">Environmental research / Digital tools</div><div className="topographic-lines" aria-hidden="true">{Array.from({length:8},(_,i)=><span key={i} style={{width:`${140+i*48}px`,height:`${105+i*34}px`,transform:`translate(-50%,-50%) rotate(${i*3-25}deg)`}}/>)}</div>
    <span className="ecoai-title">Eco<span>AI</span></span><div className="ecoai-subtitle">Reading our environment.<br/>Reimagining our relationship with it.</div><div className="annotation art-bottom">An enquiry into environmental liveability</div>
  </div>;
  return <div className="collective-art" aria-label="The Youth Collective, typographic project cover"><span className="annotation art-label">Learning is something we share.</span><Botanical className="collective-botanical"/><div className="collective-title">The Youth<br/><em>Collective.</em></div><div className="annotation art-bottom">Learn. Build. Pass it on.</div><BotanicalMark className="collective-mark"/></div>;
}

export function ProjectPreview({ project }: { project: Entry }) {
  return <article className={`project-preview project-${project.theme}`}>
    <Link href={`/projects/${project.slug}/`} className="project-cover" aria-label={`Explore ${project.title}`}><ProjectArtwork project={project}/><span className="project-open">Explore project</span><span className="project-number annotation">Project {project.number}</span></Link>
    <div className="project-caption"><div><p className="annotation project-category">{project.category}</p><h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3><p>{project.description}</p></div><span className="project-caption-number annotation">{project.number}</span></div>
  </article>;
}

export function Projects() {
  const [filter,setFilter]=useState("All work");
  const selected=filter==="All work" ? projects : projects.filter(p=>p.filters.includes(filter));
  return <section id="projects" className="projects-section section-shell section-spacing" aria-labelledby="projects-heading">
    <SectionLabel number="02">Selected work</SectionLabel>
    <div className="section-heading-row"><h2 id="projects-heading">Ideas <em>beyond<br/>the classroom.</em></h2><p>{site.projects.introduction}</p></div>
    <div className="project-filter-row"><div className="project-filters" role="group" aria-label="Filter projects">{site.projects.filters.map(item=><button key={item} aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}</div><span className="annotation project-count" aria-live="polite">{String(selected.length).padStart(2,"0")} projects</span></div>
    <div className="projects-grid">{selected.map(project=><ProjectPreview key={project.slug} project={project}/>)}</div>
  </section>;
}
