import { execFileSync } from "node:child_process";
import { expect, it } from "vitest";

const check = (env: Record<string, string>) => execFileSync(process.execPath, ["scripts/check-form-config.mjs"], {
  env: { ...process.env, VERCEL_ENV: "production", VITE_TURNSTILE_SITE_KEY: "", TURNSTILE_SECRET_KEY: "", ...env },
  stdio: "pipe",
});

it("prevents production builds with incomplete or test-only verification", () => {
  expect(() => check({})).toThrow();
  expect(() => check({ VITE_TURNSTILE_SITE_KEY: "production-site" })).toThrow();
  expect(() => check({ VITE_TURNSTILE_SITE_KEY: "1x00000000000000000000AA", TURNSTILE_SECRET_KEY: "production-secret" })).toThrow();
  expect(() => check({ VITE_TURNSTILE_SITE_KEY: "production-site", TURNSTILE_SECRET_KEY: "1x0000000000000000000000000000000AA" })).toThrow();
});

it("allows a paired production configuration and local builds", () => {
  expect(() => check({ VITE_TURNSTILE_SITE_KEY: "production-site", TURNSTILE_SECRET_KEY: "production-secret" })).not.toThrow();
  expect(() => check({ VERCEL_ENV: "development" })).not.toThrow();
});
