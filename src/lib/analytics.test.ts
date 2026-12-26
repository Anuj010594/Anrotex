import { afterEach, beforeEach, expect, it, vi } from "vitest";

let storage: Map<string, string>;
let scripts: Array<{ src: string }>;

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("PROD", true);
  vi.stubEnv("VITE_GA4_MEASUREMENT_ID", "G-TEST123456");
  storage = new Map();
  scripts = [];
  vi.stubGlobal("window", {
    location: new URL("https://www.anrotex.com/services?utm_source=linkedin&utm_medium=social&email=private%40example.com#contact"),
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    },
  });
  vi.stubGlobal("document", {
    referrer: "https://www.linkedin.com/posts/private-person?email=private@example.com",
    cookie: "",
    createElement: () => ({}),
    head: { appendChild: (script: { src: string }) => scripts.push(script) },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const commands = () => (window.dataLayer ?? []).map((command) => Array.from(command as ArrayLike<unknown>));
const pageViews = () => commands().filter(([type, name]) => type === "event" && name === "page_view");

it("retains the UK AI Search marker without accepting arbitrary marker values or private query fields", async () => {
  const { analyticsUrl } = await import("./analytics");
  expect(analyticsUrl("https://www.anrotex.com/blog/reduce-aws-costs?googsrc=ai-uk&utm_source=google&email=private%40example.com#private"))
    .toBe("https://www.anrotex.com/blog/reduce-aws-costs?utm_source=google&googsrc=ai-uk");
  for (const value of ["", "AI-UK", "ai-us", "private%40example.com", "ai-uk-extra"]) {
    expect(analyticsUrl(`/services?googsrc=${value}`)).toBe("https://www.anrotex.com/services");
  }
});

it("keeps AI attribution on the landing page after consent and updates it on navigation", async () => {
  window.location.href = "https://www.anrotex.com/blog/reduce-aws-costs?googsrc=ai-uk&email=private%40example.com";
  const analytics = await import("./analytics");
  analytics.trackPageView("/blog/reduce-aws-costs", "AWS costs");
  expect(commands()).toHaveLength(0);
  analytics.setAnalyticsConsent("granted");
  const landing = "https://www.anrotex.com/blog/reduce-aws-costs?googsrc=ai-uk";
  expect(pageViews()).toHaveLength(1);
  expect(pageViews()[0][2]).toMatchObject({ page_location: landing });
  expect(commands().find(([type]) => type === "set")?.[1]).toMatchObject({ page_location: landing });
  window.location.href = "https://www.anrotex.com/contact?focus=aws-review";
  analytics.trackPageView("/contact", "Contact");
  expect(pageViews()[1][2]).toMatchObject({
    page_location: "https://www.anrotex.com/contact?focus=aws-review",
    page_referrer: landing,
  });
  expect(JSON.stringify(commands())).not.toContain("private");
});

it("does not load Google or replay interactions collected before consent", async () => {
  const analytics = await import("./analytics");
  analytics.trackPageView("/services", "Services");
  analytics.startGoogleAnalytics();
  analytics.trackEvent("CTA Click", { source: "services-help-choose", destination: "/contact" });
  expect(scripts).toHaveLength(0);
  expect(commands()).toHaveLength(0);
  analytics.setAnalyticsConsent("denied");
  expect(scripts).toHaveLength(0);
  analytics.setAnalyticsConsent("granted");
  analytics.startGoogleAnalytics();
  expect(scripts).toHaveLength(1);
  expect(pageViews()).toHaveLength(1);
  expect(commands().some(([, name]) => name === "cta_click")).toBe(false);
  expect(pageViews()[0][2]).toEqual({
    page_title: "Services",
    page_location: "https://www.anrotex.com/services?utm_source=linkedin&utm_medium=social",
    page_referrer: "https://www.linkedin.com/",
  });
  expect(commands().find(([type]) => type === "config")?.[2]).toMatchObject({ send_page_view: false, allow_google_signals: false });
});

it("counts each committed route once, including back navigation, with the right referrer", async () => {
  const analytics = await import("./analytics");
  analytics.setAnalyticsConsent("granted");
  analytics.trackPageView("/services", "Services");
  analytics.trackPageView("/services", "Services");
  window.location.href = "https://www.anrotex.com/contact?focus=cicd";
  analytics.trackPageView("/contact", "Contact");
  window.location.href = "https://www.anrotex.com/services";
  analytics.trackPageView("/services", "Services");
  expect(pageViews()).toHaveLength(3);
  expect(pageViews()[1][2]).toMatchObject({ page_title: "Contact", page_referrer: "https://www.anrotex.com/services?utm_source=linkedin&utm_medium=social" });
  expect(pageViews()[2][2]).toMatchObject({ page_referrer: "https://www.anrotex.com/contact?focus=cicd" });
});

it("attributes form events to the current route under Google's parameter precedence", async () => {
  const analytics = await import("./analytics");
  analytics.trackPageView("/services", "Services");
  analytics.setAnalyticsConsent("granted");
  window.location.href = "https://www.anrotex.com/contact?focus=cicd";
  analytics.trackPageView("/contact", "Contact");
  analytics.trackEvent("Lead Form Started", { page: "/contact" });
  let globalParameters = {};
  let configParameters = {};
  let formParameters = {};
  for (const [command, name, parameters] of commands()) {
    if (command === "set") globalParameters = { ...globalParameters, ...name as object };
    if (command === "config") configParameters = { ...configParameters, ...parameters as object };
    if (command === "event" && name === "form_start") {
      formParameters = { ...globalParameters, ...configParameters, ...parameters as object };
    }
  }
  expect(formParameters).toMatchObject({
    page_title: "Contact",
    page_location: "https://www.anrotex.com/contact?focus=cicd",
    page_referrer: "https://www.anrotex.com/services?utm_source=linkedin&utm_medium=social",
  });
});

it("maps confirmed submissions and sends only permitted event parameters to Google", async () => {
  const { setAnalyticsConsent, trackEvent } = await import("./analytics");
  setAnalyticsConsent("granted");
  trackEvent("Lead Form Started", { page: "/contact", focus: "Improve deployment speed" });
  trackEvent("Lead Form Error", { page: "/contact", focus: "Improve deployment speed", message: "Private message" });
  for (const name of ["form_start", "form_error"]) {
    expect(commands().filter(([, event]) => event === name)).toEqual([
      ["event", name, { form_name: "enquiry", service_interest: "Improve deployment speed" }],
    ]);
  }
  expect(commands().some(([, name]) => name === "generate_lead")).toBe(false);
  trackEvent("Lead Form Submitted", { focus: "Improve deployment speed", email: "private@example.com", message: "Private message" });
  expect(commands().filter(([, name]) => name === "generate_lead")).toEqual([
    ["event", "generate_lead", { form_name: "enquiry", service_interest: "Improve deployment speed" }],
  ]);
  trackEvent("Service Click", { source: "services-comparison", destination: "/contact?focus=cicd&email=private%40example.com" });
  expect(commands().at(-1)).toEqual(["event", "service_click", { event_source: "services-comparison", link_url: "https://www.anrotex.com/contact?focus=cicd" }]);
  expect(JSON.stringify(commands())).not.toMatch(/private@example|Private message/);
  expect(JSON.stringify(window.vaq)).not.toMatch(/private@example|Private message/);
  trackEvent("Lead Form Started", { focus: "private@example.com" });
  expect(commands().at(-1)).toEqual(["event", "form_start", { form_name: "enquiry" }]);
});

it("stops measurement after withdrawal, even when persisting the choice fails", async () => {
  const analytics = await import("./analytics");
  analytics.setAnalyticsConsent("granted");
  analytics.trackPageView("/services", "Services");
  window.localStorage.setItem = () => { throw new Error("Storage unavailable"); };
  analytics.setAnalyticsConsent("denied");
  const count = commands().length;
  analytics.trackEvent("Lead Form Submitted", { focus: "DevOps consulting" });
  analytics.trackPageView("/contact", "Contact");
  expect(commands()).toHaveLength(count);
  expect((window as unknown as Record<string, unknown>)["ga-disable-G-TEST123456"]).toBe(true);
  expect(document.cookie).toContain("Max-Age=0");
});

it("keeps project and agency enquiries identifiable without sending form details", async () => {
  const { setAnalyticsConsent, trackEvent } = await import("./analytics");
  setAnalyticsConsent("granted");
  for (const focus of ["AWS Infrastructure Review", "CI/CD Pipeline Setup", "Terraform AWS Foundation", "Agency cloud delivery"]) {
    trackEvent("Lead Form Started", { focus, email: "private@example.com" });
    expect(commands().at(-1)).toEqual(["event", "form_start", { form_name: "enquiry", service_interest: focus }]);
    trackEvent("Lead Form Submitted", { focus, message: "Private workload details" });
    expect(commands().at(-1)).toEqual(["event", "generate_lead", { form_name: "enquiry", service_interest: focus }]);
  }
  expect(JSON.stringify(commands())).not.toMatch(/private@example|Private workload/);
});

it("excludes local, preview and opted-out visits from both analytics providers", async () => {
  const analytics = await import("./analytics");
  for (const url of ["http://localhost:8080/", "https://anrotex-preview.vercel.app/", "https://www.anrotex.com/?analytics=off"]) {
    window.location.href = url;
    analytics.setAnalyticsConsent("granted");
    analytics.trackEvent("CTA Click");
    expect(scripts).toHaveLength(0);
    expect(window.vaq).toBeUndefined();
  }
  window.location.href = "https://www.anrotex.com/services";
  expect(analytics.isAnalyticsExcluded()).toBe(true);
  window.location.href = "https://www.anrotex.com/?analytics=on";
  expect(analytics.isAnalyticsExcluded()).toBe(false);
});

it("keeps Vercel tracking available when GA4 is unconfigured and is safe during rendering", async () => {
  vi.stubEnv("VITE_GA4_MEASUREMENT_ID", "");
  const analytics = await import("./analytics");
  analytics.setAnalyticsConsent("granted");
  expect(scripts).toHaveLength(0);
  const data = { source: "cicd-hero", destination: "/contact?focus=cicd" };
  analytics.trackEvent("CTA Click", data);
  expect(window.vaq).toEqual([["event", { name: "CTA Click", data }]]);
  const client = vi.fn();
  window.va = client;
  analytics.trackEvent("Lead Form Started", { page: "/contact" });
  expect(client).toHaveBeenCalledWith("event", { name: "Lead Form Started", data: { page: "/contact" } });
  vi.stubGlobal("window", undefined);
  expect(() => analytics.trackEvent("CTA Click", data)).not.toThrow();
});

it("records one valid calculator change per visit without sending workload or price inputs", async () => {
  const { setAnalyticsConsent } = await import("./analytics");
  const { createFargateCalculatorTracker } = await import("./fargate-calculator-analytics");
  const { defaultNetworkCostValues: defaults } = await import("./fargate-network-costs");
  setAnalyticsConsent("granted");
  const record = createFargateCalculatorTracker();
  record(defaults, false);
  record({ ...defaults, awsGb: "100.00" }, false);
  record({ ...defaults, awsGb: "" }, false);
  record({ ...defaults, zones: "0" }, true);
  expect(commands().filter(([, name]) => name === "calculator_use")).toHaveLength(0);
  record({ ...defaults, awsGb: "2345", endpointHourly: "0.01234" }, false);
  record({ ...defaults, awsGb: "4567" }, true);
  record(defaults, false);
  record(defaults, true);
  expect(commands().filter(([, name]) => name === "calculator_use")).toEqual([
    ["event", "calculator_use", { event_source: "fargate-network-calculator" }],
  ]);
  expect(window.vaq).toEqual([["event", { name: "Calculator Used", data: { source: "fargate-network-calculator" } }]]);
  // Returning to the article creates a new calculator visit.
  createFargateCalculatorTracker()(defaults, true);
  expect(commands().filter(([, name]) => name === "calculator_use")).toHaveLength(2);
  expect(JSON.stringify(commands().filter(([type]) => type === "event"))).not.toMatch(/2345|4567|0\.01234|awsGb|endpointHourly/);
});

it("does not replay calculator use before consent and respects withdrawal, staff and preview exclusions", async () => {
  const { setAnalyticsConsent } = await import("./analytics");
  const { createFargateCalculatorTracker } = await import("./fargate-calculator-analytics");
  const { defaultNetworkCostValues: defaults } = await import("./fargate-network-costs");
  const record = createFargateCalculatorTracker();
  record(defaults, true);
  setAnalyticsConsent("denied");
  record(defaults, true);
  expect(window.vaq).toBeUndefined();
  setAnalyticsConsent("granted");
  expect(commands().some(([, name]) => name === "calculator_use")).toBe(false);
  record(defaults, true);
  expect(commands().filter(([, name]) => name === "calculator_use")).toHaveLength(1);
  setAnalyticsConsent("denied");
  createFargateCalculatorTracker()(defaults, true);
  for (const url of ["http://localhost:8092/", "https://anrotex-preview.vercel.app/", "https://www.anrotex.com/?analytics=off", "https://www.anrotex.com/services"]) {
    window.location.href = url;
    setAnalyticsConsent("granted");
    createFargateCalculatorTracker()(defaults, true);
  }
  expect(commands().filter(([, name]) => name === "calculator_use")).toHaveLength(1);
  expect(window.vaq).toHaveLength(1);
});

it("connects calculator use to the existing AWS review enquiry events without creating a lead early", async () => {
  const { setAnalyticsConsent, trackEvent, trackPageView } = await import("./analytics");
  const { createFargateCalculatorTracker } = await import("./fargate-calculator-analytics");
  const { defaultNetworkCostValues } = await import("./fargate-network-costs");
  window.location.href = "https://www.anrotex.com/blog/ecs-fargate-nat-gateway-vpc-endpoints";
  setAnalyticsConsent("granted");
  trackPageView(window.location.pathname, "Fargate networking");
  createFargateCalculatorTracker()(defaultNetworkCostValues, true);
  trackEvent("Service Click", { source: "fargate-calculator-review", destination: "/contact?focus=aws-review" });
  window.location.href = "https://www.anrotex.com/contact?focus=aws-review";
  trackPageView("/contact", "Contact");
  trackEvent("Lead Form Started", { focus: "AWS Infrastructure Review" });
  expect(commands().some(([, name]) => name === "generate_lead")).toBe(false);
  trackEvent("Lead Form Submitted", { focus: "AWS Infrastructure Review" });
  expect(commands().filter(([type, name]) => type === "event" && name !== "page_view")).toEqual([
    ["event", "calculator_use", { event_source: "fargate-network-calculator" }],
    ["event", "service_click", { event_source: "fargate-calculator-review", link_url: "https://www.anrotex.com/contact?focus=aws-review" }],
    ["event", "form_start", { form_name: "enquiry", service_interest: "AWS Infrastructure Review", last_resource: "calculator", calculator_source: "fargate-network-calculator" }],
    ["event", "generate_lead", { form_name: "enquiry", service_interest: "AWS Infrastructure Review", last_resource: "calculator", calculator_source: "fargate-network-calculator" }],
  ]);
});

it("does not repeatedly queue calculator activity when GA4 is unconfigured", async () => {
  vi.stubEnv("VITE_GA4_MEASUREMENT_ID", "");
  const { setAnalyticsConsent } = await import("./analytics");
  const { createFargateCalculatorTracker } = await import("./fargate-calculator-analytics");
  const { defaultNetworkCostValues } = await import("./fargate-network-costs");
  setAnalyticsConsent("granted");
  const record = createFargateCalculatorTracker();
  record(defaultNetworkCostValues, true);
  record({ ...defaultNetworkCostValues, awsGb: "2000" }, true);
  expect(window.vaq).toBeUndefined();
  expect(commands()).toHaveLength(0);
});

it.each(["azure-vm-calculator", "cloud-run-calculator", "stopped-ec2-calculator"] as const)(
  "attributes an enquiry to the valid change on %s only with consent", async source => {
    const { setAnalyticsConsent, trackEvent, trackPageView } = await import("./analytics");
    const { createCalculatorTracker } = await import("./calculator-analytics");
    const record = createCalculatorTracker(source);
    record(true);
    expect(window.vaq).toBeUndefined();
    setAnalyticsConsent("granted");
    trackPageView("/blog/azure-vm-stopped-vs-deallocated", "Azure");
    record(false);
    expect(commands().filter(([, name]) => name === "calculator_use")).toHaveLength(0);
    record(true);
    record(true);
    expect(commands().filter(([, name]) => name === "calculator_use")).toEqual([
      ["event", "calculator_use", { event_source: source }],
    ]);
    trackEvent("Enquiry Link Click");
    trackPageView("/contact", "Contact");
    trackEvent("Lead Form Started");
    trackEvent("Lead Form Submitted");
    for (const event of ["enquiry_link_click", "form_start", "generate_lead"]) {
      expect(commands().find(([, name]) => name === event)?.[2]).toMatchObject({
        calculator_source: source, last_resource: "calculator",
      });
    }
    setAnalyticsConsent("denied");
    setAnalyticsConsent("granted");
    trackPageView("/contact", "Contact");
    trackEvent("Lead Form Started");
    expect(commands().filter(([, name]) => name === "form_start").at(-1)?.[2]).not.toHaveProperty("calculator_source");
  },
);
