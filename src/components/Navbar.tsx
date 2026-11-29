import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Pause, Play, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import TrackedLink from "@/components/TrackedLink";
import { useMotionPreference } from "@/hooks/use-motion-preference";

const links = [
  { label: "Services", path: "/services" },
  { label: "Our work", path: "/case-studies" },
  { label: "About", path: "/about" },
  { label: "Insights", path: "/blog" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { paused, toggle } = useMotionPreference();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  const navLinks = () => links.map(link => <Link key={link.path} to={link.path} aria-current={pathname === link.path || pathname.startsWith(link.path+'/') ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</Link>);
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <nav className="site-nav" aria-label="Main navigation">
      <div className="site-container nav-inner">
        <Link to="/" className="brand-lockup" aria-label="Anrotex home"><img src="/Anrotex-mark.png" width="34" height="34" alt="" aria-hidden="true" /><span>Anrotex<span className="brand-period">.</span></span></Link>
        <div className="nav-links">{navLinks()}</div>
        <div className="nav-actions">
          <button type="button" className="motion-toggle" onClick={toggle} aria-label={paused ? "Enable animation" : "Pause animation"} title={paused ? "Enable animation" : "Pause animation"}>{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}</button>
          <TrackedLink to="/contact" eventSource="desktop-navigation" className="nav-contact">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></TrackedLink>
          <button ref={menuButton} type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {open && <div id="mobile-navigation" className="mobile-navigation">{navLinks()}<TrackedLink to="/contact" eventSource="mobile-navigation" onClick={() => setOpen(false)}>Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></TrackedLink></div>}
    </nav>
  </>;
}
