import { afterEach, beforeEach, expect, it, vi } from "vitest";

let storage: Map<string, string>;
let listeners: Map<string, EventListener>;

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("PROD", true);
  vi.stubEnv("VITE_GA4_MEASUREMENT_ID", "G-TEST123456");
  storage = new Map();
  listeners = new Map();
  vi.stubGlobal("window", {
    location: new URL("https://www.anrotex.com/services"),
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    },
  });
  vi.stubGlobal("document", {
    referrer: "", cookie: "", createElement: () => ({}), head: { appendChild: vi.fn() },
    addEventListener: (type: string, listener: EventListener) => listeners.set(type, listener),
    removeEventListener: (type: string, listener: EventListener) => {
      if (listeners.get(type) === listener) listeners.delete(type);
    },
  });
});

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
const events = () => (window.dataLayer ?? []).map(command => Array.from(command as ArrayLike<unknown>)).filter(([type]) => type === "event");

it("only attaches known cloud providers to enquiries and GA4 events", async () => {
  const { setAnalyticsConsent, trackEvent, analyticsUrl } = await import("./analytics");
  const { trackContactLink } = await import("./contact-tracking");
  setAnalyticsConsent("granted");
  trackContactLink("/contact?cloud=azure&focus=cost-review", window.location.href, "azure-review");
  expect(events()[0][2]).toMatchObject({ cloud_provider: "azure", service_interest: "Reduce cloud costs" });
  trackEvent("Lead Form Started", { cloud: "gcp" });
  trackEvent("Lead Form Submitted", { cloud: "gcp" });
  expect(events().slice(1).map(([, name, data]) => [name, data])).toEqual([
    ["form_start", { cloud_provider: "gcp", form_name: "enquiry" }],
    ["generate_lead", { cloud_provider: "gcp", form_name: "enquiry" }],
  ]);
  expect(analyticsUrl("/contact?cloud=private")).not.toContain("private");
  trackEvent("Lead Form Started", { cloud: "private" });
  expect(JSON.stringify(events())).not.toContain("private");
});

it("identifies form, email and telephone interest without treating other links as enquiries", async () => {
  const { contactIntent } = await import("./contact-tracking");
  const current = "https://www.anrotex.com/services";
  for (const href of ["/contact?focus=aws-migration", "https://www.anrotex.com/contact/?focus=aws-migration"]) {
    expect(contactIntent(href, current)).toEqual({ name: "Enquiry Link Click", focus: "AWS application migration", cloud: "aws" });
  }
  expect(contactIntent("#contact", current)?.name).toBe("Enquiry Link Click");
  expect(contactIntent("mailto:sales@anrotex.com", current)?.name).toBe("Email Click");
  expect(contactIntent("tel:+91-79727-02722", current)?.name).toBe("Phone Click");
  for (const href of ["/services#starting-projects", "/blog/reduce-aws-costs#worksheet", "https://other.example/contact", "https://www.anrotex.com.other.example/contact", "https://private@www.anrotex.com/contact", "javascript:alert(1)", "mailto:private@example.com", "mailto:sales@anrotex.com?subject=Download%20security%20concern", "tel:+123456789"]) {
    expect(contactIntent(href, current)).toBeUndefined();
  }
});

it("retains legacy events and records a separate contact intent without personal data", async () => {
  const { setAnalyticsConsent, trackEvent } = await import("./analytics");
  const { trackContactLink } = await import("./contact-tracking");
  setAnalyticsConsent("granted");
  const destination = "/contact?focus=aws-migration&email=private%40example.com&message=private";
  trackContactLink(destination, window.location.href, "services-migration");
  trackEvent("CTA Click", { source: "services-migration", destination });
  trackContactLink("mailto:sales@anrotex.com", window.location.href, "enquiry-email");
  trackContactLink("tel:+917972702722", window.location.href, "footer-contact");
  expect(events().map(([, name]) => name)).toEqual(["enquiry_link_click", "cta_click", "email_click", "phone_click"]);
  expect(events()[0][2]).toEqual({ event_source: "services-migration", cloud_provider: "aws", service_interest: "AWS application migration" });
  expect(events()[2][2]).toEqual({ event_source: "enquiry-email" });
  expect(events()[3][2]).toEqual({ event_source: "footer-contact" });
  expect(JSON.stringify(events())).not.toMatch(/private|mailto|tel:|sales@|79727|generate_lead/);
  expect(JSON.stringify(window.vaq)).not.toMatch(/private|mailto|tel:|sales@|79727/);
});

it("does not replay contact actions before consent and stops Google events after withdrawal", async () => {
  const { setAnalyticsConsent } = await import("./analytics");
  const { trackContactLink } = await import("./contact-tracking");
  trackContactLink("/contact", window.location.href, "navigation-contact");
  setAnalyticsConsent("denied");
  trackContactLink("mailto:sales@anrotex.com", window.location.href, "enquiry-email");
  setAnalyticsConsent("granted");
  expect(events()).toEqual([]);
  trackContactLink("/contact?focus=cicd", window.location.href, "cicd-hero");
  expect(events()).toHaveLength(1);
  setAnalyticsConsent("denied");
  trackContactLink("tel:+917972702722", window.location.href, "footer-contact");
  expect(events()).toHaveLength(1);
});

it("excludes local, preview and staff contact interactions from both providers", async () => {
  const { setAnalyticsConsent } = await import("./analytics");
  const { trackContactLink } = await import("./contact-tracking");
  for (const location of ["http://127.0.0.1:8093/", "https://preview.vercel.app/", "https://www.anrotex.com/?analytics=off"]) {
    window.location.href = location;
    setAnalyticsConsent("granted");
    trackContactLink("/contact", location, "navigation-contact");
    trackContactLink("mailto:sales@anrotex.com", location, "enquiry-email");
    expect(events()).toEqual([]);
    expect(window.vaq).toBeUndefined();
  }
});

it("handles nested link targets, keyboard and middle clicks once, and removes listeners", async () => {
  const { setAnalyticsConsent } = await import("./analytics");
  const { installContactTracking } = await import("./contact-tracking");
  setAnalyticsConsent("granted");
  const link = { dataset: { contactSource: "services-migration" }, hasAttribute: () => false, getAttribute: () => "/contact?focus=aws-migration" };
  class Target { closest() { return link; } }
  vi.stubGlobal("Element", Target);
  const stop = installContactTracking();
  const fire = (type: string, button: number) => listeners.get(type)?.({ type, button, target: new Target() } as unknown as Event);
  fire("click", 0); // Mouse or keyboard activation.
  fire("click", 1); // Do not double-count the middle button.
  fire("auxclick", 1);
  fire("auxclick", 2); // Context menu is not contact intent.
  expect(events().map(([, name]) => name)).toEqual(["enquiry_link_click", "enquiry_link_click"]);
  stop();
  expect(listeners.size).toBe(0);
});

it("keeps migration interest distinct from a confirmed submission", async () => {
  const { setAnalyticsConsent, trackEvent } = await import("./analytics");
  const { trackContactLink } = await import("./contact-tracking");
  setAnalyticsConsent("granted");
  trackContactLink("/contact?focus=aws-migration", window.location.href, "homepage-migration");
  trackEvent("Lead Form Started", { focus: "AWS application migration", cloud: "aws" });
  trackEvent("Lead Form Error", { focus: "AWS application migration", cloud: "aws" });
  expect(events().some(([, name]) => name === "generate_lead")).toBe(false);
  trackEvent("Lead Form Submitted", { focus: "AWS application migration", email: "private@example.com" });
  expect(events().at(-1)).toEqual(["event", "generate_lead", { form_name: "enquiry", service_interest: "AWS application migration" }]);
  expect(JSON.stringify(events())).not.toContain("private");
});

it("records the AWS assessment download only with consent", async () => {
  const { setAnalyticsConsent, trackEvent } = await import("./analytics");
  const { installContactTracking } = await import("./contact-tracking");
  const stop = installContactTracking();
  class Download {
    closest() { return { dataset: { contactSource: "aws-sample-preview" }, hasAttribute: () => true, getAttribute: () => "/downloads/aws-review-sample.pdf" }; }
  }
  vi.stubGlobal("Element", Download);
  const click = () => listeners.get("click")?.({ type: "click", button: 0, target: new Download() } as unknown as Event);
  click();
  expect(window.vaq).toBeUndefined();
  setAnalyticsConsent("granted");
  click();
  expect(events().at(-1)).toEqual(["event", "assessment_download_click", { event_source: "aws-sample-preview" }]);
  trackEvent("Enquiry Link Click");
  expect(events().at(-1)?.[2]).toMatchObject({ last_resource: "aws_assessment" });
  stop();
});
