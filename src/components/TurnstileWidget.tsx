import { useEffect, useRef, useState } from "react";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";

type TurnstileOptions = {
  sitekey: string;
  action: string;
  theme: "light";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

type TurnstileWidgetProps = {
  onTokenChange: (token: string) => void;
};

const SCRIPT_ID = "anrotex-turnstile-script";
const SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export default function TurnstileWidget({
  onTokenChange,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !containerRef.current) return;

    let cancelled = false;
    let widgetId = "";
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    setFailed(false);

    const fail = () => {
      if (cancelled) return;
      onTokenChange("");
      setFailed(true);
      if (script && !window.turnstile) script.dataset.failed = "true";
    };
    const loadTimeout = window.setTimeout(() => {
      if (!window.turnstile) fail();
    }, 15_000);

    const renderWidget = () => {
      if (
        cancelled ||
        widgetId ||
        !containerRef.current ||
        !window.turnstile
      ) {
        return;
      }

      window.clearTimeout(loadTimeout);
      try {
        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          action: "lead_form",
          theme: "light",
          callback: (token) => {
            if (cancelled) return;
            setFailed(false);
            onTokenChange(token);
          },
          "expired-callback": () => { if (!cancelled) onTokenChange(""); },
          "error-callback": fail,
        });
      } catch {
        fail();
      }
    };

    if (script?.dataset.failed === "true" && !window.turnstile) {
      script.remove();
      script = null;
    }

    if (window.turnstile) {
      renderWidget();
    } else {
      const isNewScript = !script;
      script ??= document.createElement("script");
      script.addEventListener("load", renderWidget, { once: true });
      script.addEventListener("error", fail, { once: true });
      if (isNewScript) {
        script.id = SCRIPT_ID;
        script.src = SCRIPT_URL;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      window.clearTimeout(loadTimeout);
      script?.removeEventListener("load", renderWidget);
      script?.removeEventListener("error", fail);
      if (widgetId && window.turnstile) {
        window.turnstile.remove(widgetId);
      }
    };
  }, [onTokenChange, attempt]);

  if (!TURNSTILE_SITE_KEY) return null;

  return (
    <div className="mt-5">
      <div ref={containerRef} role="group" aria-label="Security verification" />
      {failed && (
        <div className="mt-2 text-sm" role="alert">
          <p>The security check could not finish. Your details are still here.</p>
          <button type="button" className="underline" onClick={() => setAttempt((value) => value + 1)}>Try the security check again</button>
          <p>Or email <a className="underline" href="mailto:sales@anrotex.com">sales@anrotex.com</a>.</p>
        </div>
      )}
    </div>
  );
}
