import { NextResponse } from "next/server";
import { API_BASE_URL, API_KEY } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = new URL("/api/status", API_BASE_URL);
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
