import assert from "node:assert/strict";

// Do not publish a form whose browser and server cannot both verify submissions.
if (process.env.VERCEL_ENV === "production") {
  for (const name of ["VITE_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY"]) {
    assert(process.env[name]?.trim(), `${name} must be configured before a production build.`);
  }
  assert(
    !/^([123])x0+/.test(process.env.VITE_TURNSTILE_SITE_KEY.trim()),
    "Use a real Turnstile widget for production, not a testing site key.",
  );
  assert(
    !/^([123])x0+/.test(process.env.TURNSTILE_SECRET_KEY.trim()),
    "Use the production Turnstile secret, not a testing secret.",
  );
}
