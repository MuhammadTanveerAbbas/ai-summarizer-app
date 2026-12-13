import { Loader2, Link2, Sparkles } from "lucide-react";

const SummarizeForm = ({ url, onUrlChange, onSubmit, isBusy, error }) => (
  <form onSubmit={onSubmit} noValidate className="flex flex-col gap-2">
    <label htmlFor="article-url" className="label">
      Article URL
    </label>
    <div className="flex flex-col gap-2 sm:flex-row">
      <div className={`field ${error ? "border-danger focus-within:border-danger" : ""}`}>
        <Link2 size={18} aria-hidden="true" className="shrink-0 text-ink-3" />
        <input
          id="article-url"
          type="url"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          placeholder="Paste an article URL"
          value={url}
          onChange={(event) => onUrlChange(event.target.value)}
          disabled={isBusy}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "url-error" : undefined}
          className="input"
        />
      </div>
      <button type="submit" className="btn-primary sm:w-auto" disabled={isBusy}>
        {isBusy ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Summarizing
          </>
        ) : (
          <>
            <Sparkles size={16} aria-hidden="true" />
            Summarize
          </>
        )}
      </button>
    </div>
    {error && (
      <p id="url-error" className="text-sm text-danger">
        {error}
      </p>
    )}
  </form>
);

export default SummarizeForm;
