/**
 * URL helpers for the summarizer form and the history list.
 */

/** Trim the input and add https:// when the user pasted a bare domain. */
export function normalizeUrl(value) {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (!parsed.hostname.includes(".")) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

/** The site name without www, for a compact label. */
export function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** The path and query, for the second line of a history row. */
export function pathOf(url) {
  try {
    const parsed = new URL(url);
    return `${parsed.pathname}${parsed.search}` === "/" ? "" : `${parsed.pathname}${parsed.search}`;
  } catch {
    return "";
  }
}

/** Hosts where the first label is the real brand, not the platform. */
const SHARED_HOSTS = new Set([
  "vercel.app",
  "netlify.app",
  "github.io",
  "pages.dev",
  "web.app",
  "firebaseapp.com",
  "herokuapp.com",
  "glitch.me",
  "substack.com",
  "notion.site",
  "blogspot.com",
  "wixsite.com",
  "wordpress.com",
]);

/** Second level parts of country domains: example.co.uk, example.com.au. */
const SECOND_LEVEL = new Set([
  "co", "com", "org", "net", "ac", "gov", "edu", "ne", "or", "go",
]);

/** The brand part of a hostname: blog.example.com -> example. */
function brandFromHost(host) {
  const labels = host.replace(/^www\./, "").split(".");
  if (labels.length === 1) return labels[0];
  if (SHARED_HOSTS.has(labels.slice(-2).join("."))) return labels[0];
  const secondLast = labels[labels.length - 2];
  if (labels.length >= 3 && SECOND_LEVEL.has(secondLast)) {
    return labels[labels.length - 3];
  }
  return secondLast;
}

const SMALL_WORDS = new Set([
  "a", "an", "and", "as", "at", "by", "for", "in", "of", "on", "or",
  "the", "to", "via", "vs",
]);

/**
 * Tidy a display name: single spaces, no underscores or hyphens.
 * All-lowercase or ALL-CAPS names are title cased ("my site" -> "My Site").
 * Names that already mix cases are kept as written (eBay, iPhone, GitHub).
 */
export function prettyName(value) {
  const name = (value ?? "").trim().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
  if (!name) return "";
  if (/[a-z]/.test(name) && /[A-Z]/.test(name)) return name;
  return name
    .toLowerCase()
    .split(" ")
    .map((word, index) =>
      index > 0 && SMALL_WORDS.has(word)
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}

/**
 * A short, human readable site name.
 * Prefers the title segment that matches the hostname ("The MVP Guy | ..."),
 * then the usual "Page | Site" suffix, then the hostname brand.
 */
export function siteNameOf(url, title = "") {
  let brand;
  try {
    brand = brandFromHost(new URL(url).hostname);
  } catch {
    return url;
  }

  const key = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const segments = title
    .split(/\s+[|·–-]\s+/)
    .map((segment) => segment.trim())
    .filter(Boolean);

  const brandKey = key(brand);
  const matching = segments.find((segment) => {
    const segmentKey = key(segment);
    return (
      segmentKey.length >= 4 &&
      brandKey.length >= 4 &&
      (segmentKey.startsWith(brandKey) || brandKey.startsWith(segmentKey))
    );
  });
  if (matching && matching.length <= 32) return prettyName(matching);

  const suffix = segments.length > 1 ? segments[segments.length - 1] : "";
  if (
    suffix.length >= 2 &&
    suffix.length <= 32 &&
    /^[A-Z0-9]/.test(suffix) &&
    !suffix.includes("/")
  ) {
    return prettyName(suffix);
  }
  return prettyName(brand);
}

/** Icon service URL for a site. The image falls back to a glyph on error. */
export function faviconUrl(url, size = 64) {
  try {
    const host = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=${size}`;
  } catch {
    return null;
  }
}
