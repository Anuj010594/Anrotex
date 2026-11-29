import { useEffect, useRef, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

import { MotionPreference } from "@/hooks/use-motion-preference";
import { useLocation } from "react-router-dom";

export default function SiteExperience({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    if (paused || !('IntersectionObserver' in window)) return;
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.setAttribute('data-visible', 'true');
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    const words = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.setAttribute('data-visible', 'true');
        words.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0.5 });
    const setup = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-observed])').forEach(el => {
        el.dataset.observed = 'true';
        if (el.getBoundingClientRect().top > window.innerHeight) el.dataset.revealPending = 'true';
        reveal.observe(el);
      });
      document.querySelectorAll<HTMLElement>('[data-word-reveal]:not([data-observed])').forEach((el,index) => {
        el.dataset.observed = 'true';
        el.style.setProperty('--word-delay', `${index * 45}ms`);
        words.observe(el);
      });
    };
    setup();
    // Lazy routes can mount after this effect; watch their insertion once.
    const changes = new MutationObserver(setup);
    changes.observe(document.getElementById('root')!, {childList:true,subtree:true});
    return () => {
      reveal.disconnect(); words.disconnect(); changes.disconnect();
      document.querySelectorAll('[data-observed]').forEach(el=>{el.removeAttribute('data-observed'); el.removeAttribute('data-reveal-pending');});
    };
  }, [pathname, paused]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let saved = false;
      try { saved = localStorage.getItem("anrotex-motion") === "paused"; } catch { /* Storage is optional. */ }
      setPaused(media.matches || saved);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "playing";
    const halo = cursor.current;
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!halo || paused) return;
    let frame = 0;
    const hide = () => { cancelAnimationFrame(frame); halo.dataset.visible = "false"; };
    const move = (event: PointerEvent) => {
      if (!pointer.matches || event.pointerType !== "mouse") return hide();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        halo.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        halo.dataset.visible = "true";
        halo.dataset.interactive = String(event.target instanceof Element && !!event.target.closest("a,button,summary"));
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    document.addEventListener("keydown", hide);
    window.addEventListener("blur", hide);
    pointer.addEventListener("change", hide);
    return () => {
      cancelAnimationFrame(frame);
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("keydown", hide);
      window.removeEventListener("blur", hide);
      pointer.removeEventListener("change", hide);
    };
  }, [paused]);
  const toggle = () => {
    const next = !paused;
    setPaused(next);
    try { localStorage.setItem("anrotex-motion", next ? "paused" : "playing"); } catch { /* Keep the control usable without storage. */ }
  };
  return <MotionPreference.Provider value={{ paused, toggle }}>
    <MotionConfig reducedMotion={paused ? "always" : "user"}>
      {children}
      <div ref={cursor} className="cursor-halo" aria-hidden="true"><span /></div>
    </MotionConfig>
  </MotionPreference.Provider>;
}
