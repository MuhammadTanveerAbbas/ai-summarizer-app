import { useState } from "react";
import { Check, Copy } from "lucide-react";
import SiteIcon from "./SiteIcon";
import { hostOf, pathOf, siteNameOf } from "../lib/url";

const HistoryList = ({ items, onSelect, onCopy, onClear, copied }) => {
  const [confirming, setConfirming] = useState(false);

  const clear = () => {
    onClear();
    setConfirming(false);
  };

  return (
    <section aria-labelledby="recent-title" className="flex flex-col gap-3">
      <div className="flex min-h-8 items-center justify-between gap-3">
        <h2 id="recent-title" className="label">
          Recent
        </h2>
        {items.length > 0 && !confirming && (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="btn-quiet text-xs"
          >
            Clear
          </button>
        )}
        {confirming && (
          <div className="flex items-center gap-1">
            <span className="text-xs text-ink-2">Clear all?</span>
            <button type="button" onClick={clear} className="btn-danger text-xs">
              Clear
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="btn-quiet text-xs"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-ink-3">
          Articles you summarize are kept here, on this device.
        </p>
      ) : (
        <ul className="flex max-h-[300px] flex-col gap-0.5 overflow-y-auto pr-1">
          {items.map((item) => {
            const title = item.title || hostOf(item.url);
            const detail =
              item.siteName ||
              (item.title
                ? siteNameOf(item.url, item.title)
                : pathOf(item.url) || "/");
            return (
              <li key={item.url} className="history-row">
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="min-w-0 flex-1 rounded-control px-2.5 py-2 text-left"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <SiteIcon url={item.url} size={15} />
                    <span
                      className="truncate text-sm font-medium text-ink"
                      title={title}
                    >
                      {title}
                    </span>
                  </span>
                  <span
                    className="block truncate text-xs text-ink-3"
                    title={detail}
                  >
                    {detail}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onCopy(item.url)}
                  className="icon-btn mr-1"
                  aria-label={
                    copied === item.url
                      ? "Link copied"
                      : `Copy link for ${hostOf(item.url)}`
                  }
                >
                  {copied === item.url ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Copy size={15} aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default HistoryList;
