import { tool } from "@openai/agents";
import z from "zod";

export const getWeather = tool({
  name: "Get Weather",
  description: "Get the current weather for a given city.",
  parameters: z.object({
    cityname: z.string(),
  }),
  async execute({ cityname }) {
    const url = `https://wttr.in/${cityname.toLowerCase()}?format=%C+%t`;
    const response = await fetch(url);
    const weather = await response.text();
    return `The current weather in ${cityname} is: ${weather}`;
  },
});
