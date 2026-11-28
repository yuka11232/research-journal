import type { Metadata, Viewport } from "next";
import { Navigation } from "@/components/navigation";
import { site } from "@/data/content";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.origin),
  title: { default: site.title, template: "%s | Nihal Alakbarova" },
  description: site.description,
  alternates: { canonical: "/" },
  applicationName: "Nihal’s Research Journal",
  authors: [{ name: site.name }],
  keywords: ["Nihal Alakbarova", "botanical research", "Azerbaijan", "student research", "The Living Herbarium", "Botanicals", "sustainability"],
  openGraph: { title: site.title, description: site.description, type: "website", locale: "en_GB", siteName: site.name, images: [{url:"/images/nihal-portrait.webp",width:968,height:1250,alt:"Nihal Alakbarova in Baku"}] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/images/nihal-portrait.webp"] },
  icons: { icon: "/icon.svg", apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport={width:"device-width",initialScale:1,themeColor:"#f7f5ee"};

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
  return <html lang="en"><body id="top"><a href="#main-content" className="skip-link">Skip to content</a><Navigation/>{children}</body></html>;
}
