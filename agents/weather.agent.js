import { Agent } from "@openai/agents";
import { getWeather } from "../tools/weather.tool";
import { aisdk } from "@openai/agents-extensions";
import { groq } from "@ai-sdk/groq";
import { webSearchTool } from "../tools/webSearchTool";

const model = aisdk(groq("openai/gpt-oss-120b"));

export const weatherAgent = new Agent({
  model: model,
  name: "Weather Agent",
  instructions: `
    You are an AI agent.
    Use weather tool for weather.
    Use web search for real-time information.
  `,
  tools: [getWeather, webSearchTool ],
});
