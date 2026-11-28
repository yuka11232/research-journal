import type { MetadataRoute } from "next";
import { projects, research, site } from "@/data/content";
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap {
  const origin=process.env.NEXT_PUBLIC_SITE_URL||site.origin;
  return [{url:origin,priority:1},...projects.map(p=>({url:`${origin}/projects/${p.slug}/`,priority:.8})),...research.map(p=>({url:`${origin}/research/${p.slug}/`,priority:.8}))];
}
