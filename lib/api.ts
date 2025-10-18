import { API_BASE_URL, API_KEY } from "@/lib/config";

export type BalanceEntry = {
  rank: number;
  uuid: string;
  name: string;
  balance: number;
  formatted: string;
};

export type EarningsEntry = {
  rank: number;
  uuid: string;
  name: string;
  total: number;
  formatted: string;
};

export type BalanceResponse = {
  type: "balance";
  limit: number;
  offset: number;
  entries: BalanceEntry[];
};

export type EarningsResponse = {
  type: "earnings";
  period: "daily" | "weekly" | "monthly";
  limit: number;
  entries: EarningsEntry[];
};

async function callApi<T>(path: string, params?: URLSearchParams): Promise<T> {
  const url = new URL(path, API_BASE_URL);
  if (params) {
    url.search = params.toString();
  }

  const res = await fetch(url, {
    headers: {
      "Accept": "application/json",
      ...(API_KEY ? { "X-API-Key": API_KEY } : {})
    },
    cache: "no-store"
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Escadia API ${res.status}: ${body}`);
  }

  return res.json() as Promise<T>;
}

export function fetchBalance(limit = 10) {
  const params = new URLSearchParams();
  params.set("limit", String(limit));
  return callApi<BalanceResponse>("/api/leaderboard/balance", params);
}

export function fetchEarnings(period: "daily" | "weekly" | "monthly" = "daily", limit = 10) {
  const params = new URLSearchParams();
  params.set("period", period);
  params.set("limit", String(limit));
  return callApi<EarningsResponse>("/api/leaderboard/earnings", params);
}

export async function fetchStatus() {
  return callApi<{ status: string; plugin: { name: string; version: string }; uptimeMillis: number }>(
    "/api/status"
  );
}
