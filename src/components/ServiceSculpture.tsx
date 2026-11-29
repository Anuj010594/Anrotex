import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { STARTING_PROJECTS } from "@/lib/starting-projects";
import TrackedLink from "./TrackedLink";
import { sculptureDrawerAmounts, sculptureStage } from "@/lib/sculpture-scroll";
import { Helmet } from "react-helmet";

const services = {
  "aws-review": {
    path: "/aws-cost-optimization",
    summary: "Find cost, access and reliability issues in one AWS workload.",
  },
  "cicd-setup": {
    path: "/ci-cd-automation",
    summary: "Build, test and deploy one application to AWS staging.",
  },
  "terraform-foundation": {
    path: "/terraform-aws",
    summary: "Set up AWS for one containerized application using Terraform.",
  },
};

const original = "/images/studio/sculpture-body.avif";
const imageFallback = (event: SyntheticEvent<SVGImageElement>) => {
  const image = event.currentTarget;
  if (image.getAttribute("href") === original) image.setAttribute("href", "/images/studio/sculpture-body.webp");
};
const facePath = (y: number) => `M620 ${y} L831 ${y + 38} V${y + 99} L620 ${y + 61} Z`;
const extensionPaths = (y: number, amount: number) => {
  const dx = -68 * amount;
  const dy = 24 * amount;
  return {
    top: `M620 ${y} L831 ${y + 38} L${831 + dx} ${y + 38 + dy} L${620 + dx} ${y + dy} Z`,
    side: `M831 ${y + 38} V${y + 99} L${831 + dx} ${y + 99 + dy} V${y + 38 + dy} Z`,
  };
};

export default function ServiceSculpture() {
  const [active, setActive] = useState<number | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const restoringFocus = useRef(false);
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLElement>(null);
  const scrollDriven = useRef(false);
  const layers = useRef<(SVGSVGElement | null)[]>([]);
  const showService = useCallback((next: number | null, amounts?: number[]) => {
    if (scene.current) scene.current.dataset.scrollPose = String(!!amounts);
    // Update only the moving surfaces; keep React out of each animation frame.
    layers.current.forEach((layer, index) => {
      if (!layer) return;
      const amount = amounts?.[index] ?? (next === index ? 1 : 0);
      const paths = extensionPaths(469 + index * 67, amount);
      layer.style.setProperty("--drawer-open", String(amount));
      layer.querySelector(".source-extension-top")?.setAttribute("d", paths.top);
      layer.querySelector(".source-extension-side")?.setAttribute("d", paths.side);
    });
    setActive(current => current === next ? current : next);
  }, []);

  useEffect(() => {
    const element = track.current;
    const figure = scene.current;
    if (!element || !figure) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let near = false;
    const update = () => {
      frame = 0;
      if (!mobile.matches || !near) return;
      // Keep keyboard-focused links stable while the visitor is using them.
      if (figure.contains(document.activeElement) && document.activeElement?.matches(":focus-visible")) return;
      const bounds = element.getBoundingClientRect();
      const travel = bounds.height - figure.getBoundingClientRect().height;
      // Short landscape screens scroll normally instead of pinning a panel taller than the viewport.
      const progress = travel > 1
        ? (84 - bounds.top) / travel
        : (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
      showService(sculptureStage(progress), reduced.matches ? undefined : sculptureDrawerAmounts(progress));
    };
    const schedule = () => { if (!frame && mobile.matches && near) frame = requestAnimationFrame(update); };
    const sync = () => {
      scrollDriven.current = mobile.matches;
      cancelAnimationFrame(frame); frame = 0;
      window.removeEventListener("scroll", schedule);
      if (mobile.matches && near) { window.addEventListener("scroll", schedule, { passive: true }); schedule(); }
      else showService(null);
    };
    const observer = new IntersectionObserver(([entry]) => { near = entry.isIntersecting; sync(); }, { rootMargin: "160px 0px" });
    observer.observe(element);
    mobile.addEventListener("change", sync);
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      mobile.removeEventListener("change", sync);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [showService]);

  return (
    <div ref={track} className="sculpture-scroll-track">
    <Helmet>
      <link rel="preload" as="image" type="image/avif" href={original} {...{ fetchpriority: "high" }} />
      <link rel="preload" as="image" type="image/webp" href="/images/studio/sculpture-drawer-faces.webp" {...{ fetchpriority: "high" }} />
    </Helmet>
    <figure
      ref={scene}
      className="service-sculpture"
      aria-label="Explore our three starting projects"
      onPointerLeave={event => {
        if (scrollDriven.current || event.pointerType !== "mouse") return;
        if (!event.currentTarget.contains(document.activeElement)) showService(null);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) showService(null);
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || active === null) return;
        event.preventDefault();
        restoringFocus.current = true;
        buttons.current[active]?.focus();
        restoringFocus.current = false;
        showService(null);
      }}
    >
      <div className="sculpture-view">
        <div className="sculpture-art">
        <picture className="sculpture-base" aria-hidden="true">
          <source srcSet={original} type="image/avif" />
          <img src="/images/studio/sculpture-body.webp" width="966" height="860" alt="" {...{ fetchpriority: "high" }} />
        </picture>
          {STARTING_PROJECTS.map((project, index) => {
            const open = active === index;
            const y = 469 + index * 67;
            const { top, side } = extensionPaths(y, 0);
            return (
              <svg ref={element => { layers.current[index] = element; }} className="sculpture-layer" key={project.focus} data-open={open} viewBox="0 0 1536 1024" role="group" aria-label={project.name}>
                <defs>
                  <clipPath id={`sculpture-face-${project.focus}`}><path d={facePath(y)} /></clipPath>
                  <clipPath id={`sculpture-top-${project.focus}`}><path className="source-extension-cut source-extension-top" d={top} /></clipPath>
                  <clipPath id={`sculpture-side-${project.focus}`}><path className="source-extension-cut source-extension-side" d={side} /></clipPath>
                </defs>
              <g className="source-drawer" data-open={open}
                onPointerMove={event => { if (event.pointerType === "mouse" && !scrollDriven.current) showService(index); }}>
                <g className="source-slot" transform={`matrix(1 .18 0 1 620 ${y})`} aria-hidden="true">
                  <svg width="211" height="61" viewBox="937 443 105 120" preserveAspectRatio="none">
                    <image href={original} onError={imageFallback} x="570" y="80" width="966" height="860" />
                  </svg>
                  <rect width="211" height="61" fill="#100b07" opacity=".45" />
                  <path d="M2 7 H209 M2 55 H209" stroke="#99744e" strokeWidth="2" />
                </g>
                {/* Project the rendered metal extension onto the moving drawer's two exposed faces. */}
                <g className="source-extension" clipPath={`url(#sculpture-top-${project.focus})`} aria-hidden="true">
                  <g transform={`translate(0 ${y - 536})`}>
                    <image href="/images/studio/sculpture-drawer-extensions.webp" x="522" y="534" width="328" height="152"
                      transform="matrix(.8980304 .0382282 .5028671 .7291615 -206.315632 121.4679631)" />
                  </g>
                </g>
                <g className="source-extension" clipPath={`url(#sculpture-side-${project.focus})`} aria-hidden="true">
                  <g transform={`translate(0 ${y - 536})`}>
                    <image href="/images/studio/sculpture-drawer-extensions.webp" x="522" y="534" width="328" height="152"
                      transform="matrix(.6017699 .0692574 0 .884058 320.699115 3.4001539)" />
                  </g>
                </g>
                <g className="source-drawer-face">
                  <image href="/images/studio/sculpture-drawer-faces.webp" x="618" y="466" width="216" height="240" clipPath={`url(#sculpture-face-${project.focus})`} aria-hidden="true" />
                  <foreignObject width="211" height="61" transform={`matrix(1 .18 0 1 620 ${y})`}>
                    <div className="source-face-controls">
                      <button ref={element => { buttons.current[index] = element; }}
                        id={`sculpture-button-${project.focus}`} type="button"
                        aria-label={project.name} aria-expanded={open}
                        aria-controls={`sculpture-panel-${project.focus}`}
                        onFocus={() => { if (!restoringFocus.current) showService(index); }}
                        onClick={() => showService(index)} />
                    </div>
                  </foreignObject>
                </g>
              </g>
              </svg>
            );
          })}
        </div>
      </div>
      {active !== null && <svg className="sculpture-connection" viewBox="0 0 1536 1024" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M947 ${561 + active * 67} H974 V810 H1016`} />
      </svg>}
      <figcaption className="sculpture-details" data-open={active !== null}>
        {STARTING_PROJECTS.map((project, index) => (
          <div className="sculpture-panel" key={project.focus} id={`sculpture-panel-${project.focus}`} hidden={active !== index} aria-labelledby={`sculpture-button-${project.focus}`}>
            <svg className="sculpture-panel-surface" viewBox="690 390 110 48" preserveAspectRatio="none" aria-hidden="true">
              <image href={original} onError={imageFallback} x="570" y="80" width="966" height="860" />
            </svg>
            <span className="sculpture-panel-fastener fastener-top" aria-hidden="true" />
            <span className="sculpture-panel-fastener fastener-bottom" aria-hidden="true" />
            <div className="sculpture-panel-content">
            <h2>{project.name}</h2>
            <div className="sculpture-price"><strong>{project.price}</strong><span>{project.days} business days</span></div>
            <p>{services[project.focus].summary}</p>
            <div className="sculpture-actions">
              <TrackedLink to={services[project.focus].path} eventName="Service Click" eventSource={`homepage-sculpture-scope-${project.focus}`}>View scope <ArrowUpRightIcon size={16} aria-hidden="true" /></TrackedLink>
              <TrackedLink to={`/contact?focus=${project.focus}`} eventSource={`homepage-sculpture-detail-${project.focus}`}>Discuss this project <ArrowUpRightIcon size={16} aria-hidden="true" /></TrackedLink>
            </div>
            </div>
          </div>
        ))}
      </figcaption>
    </figure>
    </div>
  );
}
