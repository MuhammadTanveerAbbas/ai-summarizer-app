import { useCallback, useEffect, useRef, useState } from "react";
import SummarizeForm from "./SummarizeForm";
import SummaryPanel from "./SummaryPanel";
import HistoryList from "./HistoryList";
import { useHistory } from "../hooks/useHistory";
import { copyText } from "../lib/clipboard";
import { normalizeUrl } from "../lib/url";
import { useLazyGetSummaryQuery } from "../services/article";

const COPY_FEEDBACK_MS = 2000;

const describeError = (error) => {
  if (error?.error) return error.error;
  if (error?.status === "FETCH_ERROR") {
    return "Could not reach the reader. Check your connection and try again.";
  }
  if (error?.status === "PARSING_ERROR") {
    return "The reader sent an unexpected response. Try another link.";
  }
  if (typeof error?.status === "number") {
    return `The reader answered with ${error.status}. Try another link.`;
  }
  if (error?.message) return error.message;
  return "Something went wrong. Please try again.";
};

const Demo = () => {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState(null);
  const [result, setResult] = useState({ status: "idle" });
  const [copied, setCopied] = useState(null);
  const copyTimer = useRef(null);

  const { history, addEntry, clearHistory } = useHistory();
  const [getSummary] = useLazyGetSummaryQuery();

  const isBusy = result.status === "loading";

  // One timer for all copy feedback, cleared on unmount.
  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const flashCopied = useCallback((id) => {
    setCopied(id);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(null), COPY_FEEDBACK_MS);
  }, []);

  const handleCopy = useCallback(
    async (text, id) => {
      const ok = await copyText(text);
      if (ok) flashCopied(id);
    },
    [flashCopied]
  );

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault();
      const normalized = normalizeUrl(url);
      if (!normalized) {
        setUrlError(
          url.trim()
            ? "That does not look like a link. Use a full article URL."
            : "Paste an article URL first."
        );
        return;
      }

      setUrlError(null);
      setUrl(normalized);
      setResult({ status: "loading", sourceUrl: normalized });

      try {
        const data = await getSummary({ articleUrl: normalized }).unwrap();
        if (!data?.summary) {
          throw new Error("No summary came back for this link. Try another article.");
        }
        setResult({
          status: "success",
          summary: data.summary,
          title: data.title,
          siteName: data.siteName,
          sourceUrl: normalized,
        });
        addEntry({
          url: normalized,
          summary: data.summary,
          title: data.title,
          siteName: data.siteName,
        });
      } catch (error) {
        setResult({
          status: "error",
          message: describeError(error),
          sourceUrl: normalized,
        });
      }
    },
    [url, getSummary, addEntry]
  );

  const handleSelect = useCallback((item) => {
    setUrl(item.url);
    setUrlError(null);
    setResult({
      status: "success",
      summary: item.summary,
      title: item.title,
      siteName: item.siteName,
      sourceUrl: item.url,
    });
  }, []);

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-8 pb-16 lg:gap-y-10 lg:pb-20">
      <div className="min-w-0">
        <SummarizeForm
          url={url}
          onUrlChange={setUrl}
          onSubmit={handleSubmit}
          isBusy={isBusy}
          error={urlError}
        />
      </div>

      <div className="min-w-0">
        <SummaryPanel
          result={result}
          copied={copied === "summary"}
          onCopy={() => handleCopy(result.summary, "summary")}
        />
      </div>

      <div className="min-w-0">
        <HistoryList
          items={history}
          onSelect={handleSelect}
          onCopy={(itemUrl) => handleCopy(itemUrl, itemUrl)}
          onClear={clearHistory}
          copied={copied}
        />
      </div>
    </div>
  );
};

export default Demo;
