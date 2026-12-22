import { useState } from "react";
import { CopyIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import { SITE_URL } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";

type Props = {
  image: string;
  imageAlt: string;
  section: string;
  summary: string;
};

export default function GuideExample({ image, imageAlt, section, summary }: Props) {
  const [state, setState] = useState<"ready" | "copied" | "manual">("ready");
  const diagram = new URL(image).pathname;
  const citation = `${summary}\n\nSource: Anrotex\n${SITE_URL}${section}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(citation);
    } catch {
      setState("manual");
      return;
    }
    setState("copied");
    trackEvent("Summary Copied", { source: "guide-example" });
  };

  return (
    <div id="example-summary" className="my-8 scroll-mt-28">
      <a href={diagram} aria-label="Open the full-size diagram">
        <img src={diagram} alt={imageAlt} width={1200} height={630} loading="lazy" decoding="async" className="!my-0 h-auto w-full" />
      </a>
      <p className="!my-4">{summary}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-y border-brand-navy/20 py-2 text-sm font-semibold">
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
          <CopyIcon size={18} aria-hidden="true" />Copy summary and link
        </button>
        <a href={diagram} download className="inline-flex min-h-11 items-center gap-2 !text-sm"
          onClick={() => trackEvent("Diagram Download Click", { source: "guide-example", destination: diagram })}>
          <DownloadSimpleIcon size={18} aria-hidden="true" />Download diagram (PNG)
        </a>
      </div>
      <span role="status" className="block text-sm">{state === "copied" ? "Summary and link copied." : state === "manual" ? "Select the text below to copy it." : ""}</span>
      {state === "manual" && (
        <textarea aria-label="Summary and source link" className="mt-2 w-full border border-brand-navy/30 bg-transparent p-3 text-base" readOnly
          rows={7} value={citation} onFocus={event => event.currentTarget.select()} />
      )}
    </div>
  );
}
