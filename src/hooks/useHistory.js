import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "articles";

/** Read saved entries, ignoring anything malformed in localStorage. */
function readHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry) =>
        entry &&
        typeof entry.url === "string" &&
        typeof entry.summary === "string"
    );
  } catch {
    return [];
  }
}

/**
 * Article history, kept in localStorage on this device.
 * The newest entry for a URL replaces the older one.
 */
export function useHistory() {
  const [history, setHistory] = useState(readHistory);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Storage can be full or blocked. The app keeps working in memory.
    }
  }, [history]);

  const addEntry = useCallback((entry) => {
    setHistory((previous) => [
      entry,
      ...previous.filter((item) => item.url !== entry.url),
    ]);
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  return { history, addEntry, clearHistory };
}
