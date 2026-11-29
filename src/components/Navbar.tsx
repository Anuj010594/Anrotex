import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { Link, useLocation } from "react-router-dom";
import TrackedLink from "@/components/TrackedLink";
import { useMotionPreference } from "@/hooks/use-motion-preference";

const links = [
  { label: "Services", path: "/services" }, { label: "Our work", path: "/case-studies" },
  { label: "About", path: "/about" }, { label: "Insights", path: "/blog" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { paused, toggle } = useMotionPreference();
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
      if (event.key === "Tab") {
        const items = [...(navigation.current?.querySelectorAll<HTMLElement>("a,button") ?? [])].filter(el=>el.getClientRects().length);
        const first=items[0], last=items[items.length-1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    const size = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if(size.matches) setOpen(false); };
    size.addEventListener("change",closeOnDesktop);
    document.addEventListener("keydown",close);
    return () => { document.body.style.overflow=overflow; document.removeEventListener("keydown",close); size.removeEventListener("change",closeOnDesktop); };
  }, [open]);
  const navLinks = () => links.map(link=><Link key={link.path} to={link.path} aria-current={pathname===link.path||pathname.startsWith(link.path+'/')?'page':undefined} onClick={()=>setOpen(false)} className="title-4">{link.label}</Link>);
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <nav ref={navigation} className="site-nav" data-open={open} aria-label={open?"Navigation menu":"Main navigation"} role={open?"dialog":undefined} aria-modal={open?true:undefined}>
      <div className="nav-inner">
        <Link to="/" className="brand-lockup" aria-label="Anrotex home"><img src="/Anrotex-mark.png" width="32" height="32" alt="" aria-hidden="true" /><span>Anrotex</span></Link>
        <div className="nav-links">{navLinks()}</div>
        <div className="nav-actions">
          <button type="button" className="motion-toggle" onClick={toggle} aria-label={paused?"Enable animation":"Pause animation"} title={paused?"Enable animation":"Pause animation"}>{paused?<PlayIcon size={16} aria-hidden="true" />:<PauseIcon size={16} aria-hidden="true" />}</button>
          <TrackedLink to="/contact" eventSource="desktop-navigation" className="nav-contact button-sm">Start a project <ArrowUpRightIcon size={16} aria-hidden="true" /></TrackedLink>
          <button ref={menuButton} type="button" className="menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}><span/><span/></button>
        </div>
      </div>
      {open&&<div id="mobile-navigation" className="mobile-navigation">{navLinks()}<TrackedLink to="/contact" eventSource="mobile-navigation" onClick={()=>setOpen(false)}>Discuss your project <ArrowUpRightIcon size={24} aria-hidden="true" /></TrackedLink><p className="caption-2">Cloud &amp; DevOps engineering.<br />From first conversation to handover.</p></div>}
    </nav>
  </>;
}
