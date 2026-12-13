/**
 * Extractive summarizer.
 * Takes article text (markdown from the reader) and returns the few
 * highest scoring sentences, in their original order.
 * No dependencies, so it runs fully in the browser.
 */

const STOPWORDS = new Set(
  (
    "a about above after again against all also am an and any are as at be because been before being below between both but by " +
    "can could did do does doing down during each few for from further had has have having he her here hers herself him himself his " +
    "how i if in into is it its itself just me more most my myself no nor not now of off on once only or other our ours ourselves out " +
    "over own same she should so some such than that the their theirs them themselves then there these they this those through to too " +
    "under until up very was we were what when where which while who whom why will with would you your yours yourself yourselves"
  ).split(/\s+/)
);

const MIN_SENTENCE_CHARS = 60;
const MAX_SENTENCE_CHARS = 280;
const MAX_SUMMARY_CHARS = 480;

/** House style: no em or en dashes in prose. Use commas instead. */
function tidyDashes(text) {
  return text
    .replace(/\s*[–—]\s*/g, ", ")
    .replace(/\s+-\s+/g, ", ")
    .replace(/^[,;:\s]+/, "")
    .replace(/,\s*,/g, ",")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** Strip markdown syntax and keep readable prose. */
function toPlainText(markdown) {
  return tidyDashes(
    markdown
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[\[[^\]]*\]\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/\[\s*\]\([^)]*\)/g, " ")
      .replace(/\[\d+\]/g, " ")
      .replace(/\[(edit|citation needed)\]/gi, " ")
      .replace(/<\/?[a-z][^>]*>/gi, " ")
      .replace(/^\s{0,3}(#{1,6}|>|[-*+]|\d+\.)\s+/gm, " ")
      .replace(/#{2,6}\s+/g, " ")
      .replace(/[*_~`]+/g, "")
      .replace(/\s+/g, " ")
      .trim()
  );
}

/** Split text into sentences without regex lookbehind, for older Safari. */
function splitSentences(text) {
  return text
    .replace(/([.!?])\s+(?=[A-Z0-9"'(])/g, "$1\n")
    .split("\n")
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

const wordsOf = (text) => text.toLowerCase().match(/[a-z0-9][a-z0-9'-]*/g) ?? [];

/**
 * Prose looks like prose: enough common words, and few needlessly
 * capitalized words. This drops navigation menus and link lists.
 */
function looksLikeProse(sentence) {
  const words = sentence.split(/\s+/);
  const common = words.filter((word) =>
    STOPWORDS.has(word.toLowerCase().replace(/[^a-z']/g, ""))
  ).length;
  const capitalized = words
    .slice(1)
    .filter((word) => /^[A-Z]/.test(word)).length;
  return (
    common >= 3 &&
    capitalized / Math.max(words.length - 1, 1) < 0.5 &&
    !/\$\d/.test(sentence) &&
    (sentence.match(/\?/g) ?? []).length <= 1 &&
    !/[?!]\S/.test(sentence)
  );
}

/**
 * Return the best `maxSentences` sentences of the text, joined in order.
 * Falls back to the opening of the text when no sentence qualifies.
 */
export function summarizeText(text, maxSentences = 3) {
  const plain = toPlainText(text);
  const sentences = splitSentences(plain).filter(
    (sentence) =>
      sentence.length >= MIN_SENTENCE_CHARS &&
      sentence.length <= MAX_SENTENCE_CHARS &&
      /[a-z]/.test(sentence) &&
      looksLikeProse(sentence)
  );
  if (sentences.length === 0) return plain.slice(0, MAX_SENTENCE_CHARS);

  // Word frequencies over the whole article, stopwords and tiny words ignored.
  const frequency = new Map();
  for (const word of wordsOf(plain)) {
    if (word.length < 3 || STOPWORDS.has(word)) continue;
    frequency.set(word, (frequency.get(word) ?? 0) + 1);
  }
  const peak = Math.max(...frequency.values(), 1);

  const ranked = sentences.map((sentence, index) => {
    const words = wordsOf(sentence).filter(
      (word) => word.length >= 3 && !STOPWORDS.has(word)
    );
    const weight = words.reduce(
      (sum, word) => sum + (frequency.get(word) ?? 0) / peak,
      0
    );
    const score = weight / Math.sqrt(words.length || 1);
    const position = 1 + 0.2 / (index + 1); // the opening sentence usually matters
    return { sentence, index, score: score * position };
  });

  const picked = ranked
    .sort((a, b) => b.score - a.score)
    .slice(0, maxSentences)
    .sort((a, b) => a.index - b.index)
    .map(({ sentence }) => sentence);

  // Keep the whole summary short enough to scan in one glance.
  const kept = [];
  let length = 0;
  for (const sentence of picked) {
    if (kept.length > 0 && length + sentence.length > MAX_SUMMARY_CHARS) break;
    kept.push(sentence);
    length += sentence.length;
  }
  return kept.join(" ");
}
