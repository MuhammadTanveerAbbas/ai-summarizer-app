<div align="center">
  <img src="./public/favicon.svg" alt="AI Summarizer favicon" width="48" height="48" />
  <h1 align="center">AI Summarizer</h1>
  <p align="center">Paste an article URL and get a short summary in seconds.</p>
  <img src="./public/og.png" alt="AI Summarizer: turn long articles into short, clear summaries" width="600" />
  <p align="center">
    <a href="https://url-ai-summarizer.vercel.app/">url-ai-summarizer.vercel.app</a>
    ·
    <a href="https://github.com/MuhammadTanveerAbbas/ai-summarizer-app">GitHub repository</a>
  </p>
</div>

---

### What it does

**AI Summarizer** turns a long article into a short, readable summary. Paste a URL, and the app fetches the article through the [Jina reader](https://r.jina.ai/) (free, no key needed), then runs an in-browser extractive summarizer to pick the highest-scoring sentences. Each summary is saved in `localStorage` so you can reopen or copy a link later.

### How it works

1. **Reader** - `src/lib/reader.js` fetches `https://r.jina.ai/<url>` and parses the plain-text response into a title and markdown body.
2. **Summarizer** - `src/lib/summarize.js` strips markdown, scores sentences by word frequency, and returns the top 3 sentences (≤ 480 chars total). Runs entirely in the browser, no API key required.
3. **RTK Query** - `src/services/article.js` wires the two steps above into a `getSummary` query using a custom `queryFn`, so the UI gets standard loading / error / success states for free.
4. **History** - `src/hooks/useHistory.js` persists summaries to `localStorage` under the key `articles`. Duplicate URLs are replaced with the newest entry.
5. **URL helpers** - `src/lib/url.js` normalises pasted URLs, extracts a human-readable site name, and builds Google favicon URLs for history rows.
6. **Clipboard** - `src/lib/clipboard.js` copies text via the async Clipboard API with a `textarea` fallback for plain-HTTP pages.

### Built with

- **React 18** + **Vite**
- **Redux Toolkit** and **RTK Query** (custom `queryFn`, no REST endpoint)
- **Tailwind CSS 3**
- **Lucide React** icons
- **Jina reader** (`r.jina.ai`) - free, keyless article extraction

### Run it

1. Install dependencies.

   ```bash
   npm install
   ```

2. Start the dev server.

   ```bash
   npm run dev
   ```

3. Open the printed local URL in your browser.

> No API key is needed. The Jina reader is free and requires no account.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint the source with ESLint |

### Notes

- History is stored in `localStorage` under the key `articles`, on this device only.
- Summarization runs fully in the browser - no text is sent to any server except the URL passed to the Jina reader.

---

<div align="center">
  Designed and developed by Muhammad Tanveer Abbas
  <br />
  <a href="https://url-ai-summarizer.vercel.app/">Live site</a>
  ·
  <a href="https://github.com/MuhammadTanveerAbbas/ai-summarizer-app">Source code on GitHub</a>
</div>
