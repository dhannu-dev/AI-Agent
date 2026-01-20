import dotenv from "dotenv";
dotenv.config();

export async function serpSearch(query) {
  const url = `https://serpapi.com/search.json?q=${encodeURIComponent(
    query,
  )}&engine=google&api_key=${process.env.SERP_API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("SerpAPI request failed");

  return res.json();
}
