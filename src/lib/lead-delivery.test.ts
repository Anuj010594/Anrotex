import { afterEach, beforeEach, expect, it, vi } from "vitest";
import nodemailer from "nodemailer";

vi.mock("nodemailer", () => ({ default: { createTransport: vi.fn() } }));

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("TURNSTILE_SECRET_KEY", "test-secret");
  vi.stubEnv("SMTP_HOST", "mail.example.com");
  vi.stubEnv("SMTP_PORT", "465");
  vi.stubEnv("SMTP_USER", "test@example.com");
  vi.stubEnv("SMTP_PASS", "test-password");
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "info").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const request = (token: string) => ({
  method: "POST",
  headers: { origin: "https://www.anrotex.com", "content-type": "application/json" },
  body: {
    name: "Enquiry Test",
    email: "test@example.com",
    message: "We need help with our deployment pipeline.",
    projectType: "Improve deployment speed",
    startedAt: Date.now() - 10000,
    turnstileToken: token,
  },
});
const response = () => ({ setHeader: vi.fn(), status: vi.fn().mockReturnThis(), json: vi.fn() });

it("returns a retryable verification failure without delivering an enquiry", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
    success: false, "error-codes": ["timeout-or-duplicate"],
  }))));
  const { default: handler } = await import("../../api/send.js");
  const res = response();
  await handler(request("expired-token"), res);
  expect(res.status).toHaveBeenCalledWith(400);
  expect(res.json).toHaveBeenCalledWith({
    success: false,
    code: "verification_failed",
    error: "Please complete the security check and try again.",
  });
  expect(nodemailer.createTransport).not.toHaveBeenCalled();
});

it("never delivers without a configured verification secret, even when the old opt-out flag is set", async () => {
  vi.stubEnv("TURNSTILE_SECRET_KEY", "");
  vi.stubEnv("FORM_REQUIRE_TURNSTILE", "false");
  const { default: handler } = await import("../../api/send.js");
  const res = response();
  await handler(request(""), res);
  expect(res.status).toHaveBeenCalledWith(503);
  expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ success: false }));
  expect(nodemailer.createTransport).not.toHaveBeenCalled();
});

it("rejects an absent token without contacting verification or mail services", async () => {
  const verification = vi.fn();
  vi.stubGlobal("fetch", verification);
  const { default: handler } = await import("../../api/send.js");
  const res = response();
  await handler(request(""), res);
  expect(res.status).toHaveBeenCalledWith(400);
  expect(verification).not.toHaveBeenCalled();
  expect(nodemailer.createTransport).not.toHaveBeenCalled();
});

it.each([
  { success: true, action: "another_form", hostname: "www.anrotex.com" },
  { success: true, action: "lead_form", hostname: "another-site.example" },
])("rejects a token issued for the wrong form or hostname", async (result) => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(result))));
  const { default: handler } = await import("../../api/send.js");
  const res = response();
  await handler(request("wrong-context-token"), res);
  expect(res.status).toHaveBeenCalledWith(400);
  expect(nodemailer.createTransport).not.toHaveBeenCalled();
});

it("does not deliver when verification is unavailable", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Unavailable")));
  const { default: handler } = await import("../../api/send.js");
  const res = response();
  await handler(request("unverified-token"), res);
  expect(res.status).toHaveBeenCalledWith(400);
  expect(nodemailer.createTransport).not.toHaveBeenCalled();
});

it("reports success only after delivery accepts a fresh verified attempt", async () => {
  const verification = vi.fn().mockImplementation(async () => new Response(JSON.stringify({
    success: true, action: "lead_form", hostname: "www.anrotex.com",
  })));
  vi.stubGlobal("fetch", verification);
  const sendMail = vi.fn().mockRejectedValueOnce(new Error("Temporary delivery failure")).mockResolvedValueOnce({});
  vi.mocked(nodemailer.createTransport).mockReturnValue({ sendMail } as never);
  const { default: handler } = await import("../../api/send.js");
  const failed = response();
  await handler(request("first-token"), failed);
  expect(failed.status).toHaveBeenCalledWith(502);
  expect(failed.json).toHaveBeenCalledWith(expect.objectContaining({ success: false }));
  const retried = response();
  await handler(request("fresh-token"), retried);
  expect(retried.status).toHaveBeenCalledWith(200);
  expect(retried.json).toHaveBeenCalledWith({ success: true, requestId: expect.any(String) });
  expect(verification.mock.calls.map(([, options]) => options.body.get("response"))).toEqual(["first-token", "fresh-token"]);
  expect(sendMail).toHaveBeenCalledTimes(2);
  expect(nodemailer.createTransport).toHaveBeenCalledWith(expect.objectContaining({
    secure: true,
    requireTLS: true,
    disableFileAccess: true,
    disableUrlAccess: true,
  }));
});

it.each([["azure", "Microsoft Azure"], ["gcp", "Google Cloud"]])("includes %s in the enquiry email", async (cloud, label) => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
    success: true, action: "lead_form", hostname: "www.anrotex.com",
  }))));
  const sendMail = vi.fn().mockResolvedValue({});
  vi.mocked(nodemailer.createTransport).mockReturnValue({ sendMail } as never);
  const { default: handler } = await import("../../api/send.js");
  const req = request("cloud-token");
  Object.assign(req.body, { cloud, projectType: "Cloud migration" });
  const res = response();
  await handler(req, res);
  expect(res.status).toHaveBeenCalledWith(200);
  expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({ text: expect.stringContaining("Cloud: " + label) }));
});

it.each(["AWS Infrastructure Review", "CI/CD Pipeline Setup", "Terraform AWS Foundation", "Agency cloud delivery"])("delivers the selected %s project in the enquiry email", async (projectType) => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
    success: true, action: "lead_form", hostname: "www.anrotex.com",
  }))));
  const sendMail = vi.fn().mockResolvedValue({});
  vi.mocked(nodemailer.createTransport).mockReturnValue({ sendMail } as never);
  const { default: handler } = await import("../../api/send.js");
  const req = request("project-token");
  req.body.projectType = projectType;
  const res = response();
  await handler(req, res);
  expect(res.status).toHaveBeenCalledWith(200);
  expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({
    subject: `New ${projectType} enquiry`,
    text: expect.stringContaining(`Area of focus: ${projectType}`),
  }));
});
