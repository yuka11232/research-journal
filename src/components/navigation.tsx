"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/content";

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-20% 0px -55% 0px", threshold: 0 });
    navigation.forEach(item => { const el = document.getElementById(item.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
      if (event.key === "Tab") {
        const links = Array.from(panel.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
        const first = menuButton.current;
        const last = links.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", handleKey); };
  }, [open]);

  return <header className="site-header">
    <div className="nav-shell">
      <Link href="/#home" className="identity" aria-label={`${site.name}, home`} onClick={()=>setOpen(false)}><span className="monogram">NA<span>.</span></span><span className="identity-name">Nihal Alakbarova</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item=><Link key={item.id} href={`/#${item.id}`} className={(isHome && active === item.id) || (!isHome && pathname.startsWith(`/${item.id}`)) ? "active" : ""} aria-current={isHome && active === item.id ? "location" : undefined}>{item.label}</Link>)}</nav>
      <button ref={menuButton} className="mobile-menu-toggle icon-button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open ? <X size={22}/> : <Menu size={23}/>}</button>
    </div>
    {open && <div className="mobile-menu" id="mobile-navigation" ref={panel}><nav aria-label="Mobile navigation">{navigation.map(item=><Link key={item.id} href={`/#${item.id}`} onClick={()=>setOpen(false)}>{item.label}</Link>)}</nav><p className="annotation">{site.location}<br/>A personal research journal</p></div>}
  </header>;
}
