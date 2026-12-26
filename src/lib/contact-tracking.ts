import { trackEvent } from "./analytics";
import { enquirySelection } from "./project-types";

// Contact interest is separate from an API-confirmed enquiry. Never forward a
// mailto/tel destination, query contents or link text to either provider.
export function contactIntent(href: string, currentUrl: string) {
  try {
    const current = new URL(currentUrl);
    const target = new URL(href, current);
    if (target.protocol === "mailto:" && target.pathname.toLowerCase() === "sales@anrotex.com" && !target.search) return { name: "Email Click" };
    if (target.protocol === "tel:" && target.pathname.replace(/[\s()-]/g, "") === "+917972702722") return { name: "Phone Click" };
    if (!/^https?:$/.test(target.protocol) || target.username || target.password) return;
    const internal = target.origin === current.origin || target.origin === "https://www.anrotex.com" || target.origin === "https://anrotex.com";
    if (!internal) return;
    if (target.pathname.replace(/\/$/, "") !== "/contact" && target.hash !== "#contact") return;
    const { project, cloud } = enquirySelection(target.searchParams);
    return { name: "Enquiry Link Click", focus: project || undefined, cloud: cloud || undefined };
  } catch { /* Invalid links are not contact interest. */ }
}

export function trackContactLink(href: string, currentUrl: string, source: string) {
  const intent = contactIntent(href, currentUrl);
  if (intent) trackEvent(intent.name, { source, ...(intent.cloud ? { cloud: intent.cloud } : {}), ...(intent.focus ? { focus: intent.focus } : {}) });
}

export function installContactTracking() {
  const record = (event: MouseEvent) => {
    if (event.type === "click" ? event.button !== 0 : event.button !== 1) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    if (link.hasAttribute("download")) {
      if (link.getAttribute("href") === "/downloads/aws-review-sample.pdf") {
        trackEvent("Assessment Download Click", { source: link.dataset.contactSource });
      }
      return;
    }
    const source = link.dataset.contactSource || (link.closest("footer") ? "footer-contact" : link.closest("nav,header,[aria-label='Main navigation']") ? "navigation-contact" : "page-contact");
    trackContactLink(link.getAttribute("href") ?? "", window.location.href, source);
  };
  // Capture before navigation changes the page context. Keyboard activation
  // emits click; middle-button navigation emits auxclick only.
  document.addEventListener("click", record, true);
  document.addEventListener("auxclick", record, true);
  return () => {
    document.removeEventListener("click", record, true);
    document.removeEventListener("auxclick", record, true);
  };
}
