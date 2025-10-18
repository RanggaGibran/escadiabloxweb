import { NextRequest, NextResponse } from "next/server";
import { API_BASE_URL, API_KEY } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get("limit") ?? "10";
  const offset = searchParams.get("offset") ?? "0";

  const url = new URL("/api/leaderboard/balance", API_BASE_URL);
  url.searchParams.set("limit", limit);
  url.searchParams.set("offset", offset);

  const res = await fetch(url, {
    headers: {
      "Accept": "application/json",
      ...(API_KEY ? { "X-API-Key": API_KEY } : {})
    },
    cache: "no-store"
  });

  if (!res.ok) {
    const body = await res.text();
    return NextResponse.json({ error: body || "Failed to reach Escadia API" }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "private, max-age=0, must-revalidate"
    }
  });
}
