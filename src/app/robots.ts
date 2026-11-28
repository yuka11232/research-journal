import type { MetadataRoute } from "next";
import { site } from "@/data/content";
export const dynamic="force-static";
export default function robots(): MetadataRoute.Robots {return {rules:{userAgent:"*",allow:"/"},sitemap:`${process.env.NEXT_PUBLIC_SITE_URL || site.origin}/sitemap.xml`};}
