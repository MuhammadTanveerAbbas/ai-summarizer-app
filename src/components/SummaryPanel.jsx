import { ArrowUpRight, Check, CircleAlert, Copy, Loader2 } from "lucide-react";
import Mark from "./Mark";
import SiteIcon from "./SiteIcon";
import { siteNameOf } from "../lib/url";

const Idle = () => (
  <div className="flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center">
    <Mark size={36} />
    <p className="text-[15px] font-medium text-ink">The short version lands here</p>
    <p className="max-w-[26ch] text-sm leading-relaxed text-ink-3">
      Paste a link above and the summary appears in this panel.
    </p>
  </div>
);

const Loading = () => (
  <div className="flex flex-1 flex-col">
    <p className="flex items-center gap-2 text-sm font-medium text-ink-2">
      <Loader2 size={16} className="animate-spin" aria-hidden="true" />
      Reading the article
    </p>
    <div className="mt-5 space-y-3" aria-hidden="true">
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-11/12" />
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-4/5" />
      <div className="skeleton h-3 w-2/3" />
    </div>
  </div>
);

const ErrorState = ({ message }) => (
  <div className="flex flex-1 flex-col justify-center gap-2 py-8">
    <CircleAlert size={20} className="text-danger" aria-hidden="true" />
    <p className="text-[15px] font-medium text-ink">That link did not work</p>
    <p className="text-sm leading-relaxed text-ink-2">{message}</p>
  </div>
);

const Success = ({ summary, sourceUrl, copied, onCopy }) => (
  <div className="flex flex-1 flex-col">
    <p className="summary-text">{summary}</p>
    <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
      <button type="button" onClick={onCopy} className="btn-quiet -ml-2.5">
        {copied ? (
          <>
            <Check size={15} aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy size={15} aria-hidden="true" />
            Copy summary
          </>
        )}
      </button>
      <a
        href={sourceUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-quiet"
      >
        Open article
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </div>
  </div>
);

const SummaryPanel = ({ result, copied, onCopy }) => {
  const { status } = result;
  const sourceName = result.sourceUrl
    ? result.siteName || siteNameOf(result.sourceUrl)
    : "";
  return (
    <aside
      className="card flex min-h-[300px] flex-col p-6 shadow-card lg:min-h-[440px] lg:p-7"
      aria-live="polite"
      aria-busy={status === "loading"}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <h2 className="panel-title">Summary</h2>
        {result.sourceUrl && (
          <span className="flex min-w-0 items-center gap-1.5 text-xs text-ink-3">
            <SiteIcon url={result.sourceUrl} size={14} />
            <span className="truncate" title={sourceName}>
              {sourceName}
            </span>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col pt-5">
        {status === "idle" && <Idle />}
        {status === "loading" && <Loading />}
        {status === "error" && <ErrorState message={result.message} />}
        {status === "success" && (
          <Success
            summary={result.summary}
            sourceUrl={result.sourceUrl}
            copied={copied}
            onCopy={onCopy}
          />
        )}
      </div>
    </aside>
  );
};

export default SummaryPanel;
