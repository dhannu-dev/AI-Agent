import { tool } from "@openai/agents";
import z from "zod";
import { serpSearch } from "../client/serp.client";

export const webSearchTool = tool({
  name: "Web Search",
  description: "Search the web using Google via SerpAPI",
  parameters: z.object({
    query: z.string(),
  }),

  async execute({ query }) {
    const data = await serpSearch(query);

    if (!data.organic_results?.length) {
      return "No search results found.";
    }

    return data.organic_results
      .slice(0, 5)
      .map(
        (r, i) =>
          `${i + 1}. ${r.title}\n${r.link}\n${r.snippet || ""}`
      )
      .join("\n\n");
  },
});
