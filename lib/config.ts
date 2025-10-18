export const API_BASE_URL = process.env.ESCADIA_API_BASE_URL ?? "http://localhost:8765";
export const API_KEY = process.env.ESCADIA_API_KEY ?? "";

export function ensureApiConfig() {
  if (!process.env.ESCADIA_API_BASE_URL) {
    console.warn("ESCADIA_API_BASE_URL is not set. Defaulting to http://localhost:8765");
  }
  if (!process.env.ESCADIA_API_KEY) {
    console.warn("ESCADIA_API_KEY is not set. Configure a token to proxy authenticated calls.");
  }
}
