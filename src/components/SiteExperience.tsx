import { useEffect, useRef, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

import { MotionPreference } from "@/hooks/use-motion-preference";

export default function SiteExperience({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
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
