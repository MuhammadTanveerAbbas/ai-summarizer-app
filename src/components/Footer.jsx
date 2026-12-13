import Mark from "./Mark";

const Footer = () => (
  <footer className="border-t border-line">
    <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-8">
      <div className="flex items-center gap-2.5">
        <Mark size={20} />
        <span className="text-sm font-medium text-ink">AI Summarizer</span>
      </div>
      <p className="text-xs text-ink-3 sm:text-sm sm:text-ink-2">
        Made by{" "}
        <a
          href="https://tanveer-v1-portfolio.netlify.app/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-ink underline decoration-line-strong underline-offset-2 transition-colors hover:decoration-ink"
        >
          Tanveer
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
