import { createApi } from "@reduxjs/toolkit/query/react";
import { parseReaderResponse, readArticle } from "../lib/reader";
import { summarizeText } from "../lib/summarize";
import { siteNameOf } from "../lib/url";

/**
 * Summarize a public article URL.
 * The article is read by the free reader and the summary is made locally
 * by src/lib/summarize.js, so no API key is needed.
 */
export const articleApi = createApi({
  reducerPath: "articleApi",

  endpoints: (builder) => ({
    getSummary: builder.query({
      async queryFn({ articleUrl }) {
        try {
          const { title, content } = parseReaderResponse(
            await readArticle(articleUrl)
          );
          const summary = summarizeText(content);
          if (!summary) {
            throw new Error(
              "No readable text came back for this link. Try another article."
            );
          }
          return {
            data: { summary, title, siteName: siteNameOf(articleUrl, title) },
          };
        } catch (error) {
          return { error: { status: "CUSTOM_ERROR", error: error.message } };
        }
      },
    }),
  }),
});

export const { useLazyGetSummaryQuery } = articleApi;
