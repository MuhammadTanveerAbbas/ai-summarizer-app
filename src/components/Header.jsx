import GithubIcon from "./GithubIcon";
import Mark from "./Mark";

const GITHUB_URL = "https://github.com/MuhammadTanveerAbbas/ai-summarizer-app";

const Header = () => (
  <header className="container-page">
    <nav className="flex h-16 items-center justify-between sm:h-[72px]" aria-label="Main">
      <a href="/" className="flex items-center gap-2.5 rounded-control">
        <Mark size={26} />
        <span className="wordmark">AI Summarizer</span>
      </a>
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noreferrer"
        className="nav-link"
      >
        <GithubIcon size={16} />
        GitHub
      </a>
    </nav>
  </header>
);

export default Header;
