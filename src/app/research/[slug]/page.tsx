import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { research } from "@/data/content";
import { EntryPage } from "@/components/entry-page";

export function generateStaticParams() { return research.map(entry=>({slug:entry.slug})); }
export const dynamicParams = false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug}=await params;
  const entry=research.find(entry=>entry.slug===slug);
  if(!entry)return {};
  return {title:entry.title,description:entry.description,alternates:{canonical:`/research/${slug}/`},openGraph:{title:entry.title,description:entry.description,images:entry.cover?[{url:entry.cover.src,width:entry.cover.width,height:entry.cover.height,alt:entry.cover.alt}]:undefined}};
}
export default async function ResearchEntry({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const entry=research.find(entry=>entry.slug===slug);
  if(!entry)notFound();
  return <EntryPage entry={entry} isResearch/>;
}
