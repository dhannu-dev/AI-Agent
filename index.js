import dotenv from "dotenv";

import { weatherAgent } from "./agents/weather.agent";
import { run } from "@openai/agents";

dotenv.config();

async function main() {
  const result = await run(weatherAgent, "what is Next.js latest verison?");
  console.log(result.finalOutput);
}

main();
