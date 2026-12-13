/**
 * Free, keyless article reading.
 * The Jina reader (r.jina.ai) opens a public URL and returns it as clean
 * markdown with the page title. No API key or account is needed.
 */
const READER_URL = "https://r.jina.ai/";

export async function readArticle(articleUrl) {
  const response = await fetch(`${READER_URL}${articleUrl}`, {
    headers: { Accept: "text/plain" },
  });
  if (!response.ok) {
    throw new Error(
      response.status === 429
        ? "The free reader is busy right now. Wait a moment and try again."
        : `The reader could not open that link (${response.status}). Try another article.`
    );
  }
  return response.text();
}

/** Split the reader response into the page title and the article text. */
export function parseReaderResponse(text) {
  const title = text.match(/^Title:\s*(.+)$/m)?.[1]?.trim() ?? "";
  const marker = text.match(/^Markdown Content:\s*$/m);
  const content = marker ? text.slice(marker.index + marker[0].length) : text;
  return { title, content: content.trim() };
}
