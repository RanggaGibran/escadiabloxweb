import { LeaderboardTable, type LeaderboardRow } from "@/components/LeaderboardTable";
import { EarningsCard } from "@/components/EarningsCard";
import { ensureApiConfig } from "@/lib/config";
import { fetchBalance, fetchEarnings, fetchStatus } from "@/lib/api";

const LIMIT = 15;

function mapBalance(entries: Awaited<ReturnType<typeof fetchBalance>>["entries"]): LeaderboardRow[] {
  return entries.map((entry) => ({
    rank: entry.rank,
    uuid: entry.uuid,
    name: entry.name,
    value: entry.balance.toString(),
    formatted: entry.formatted
  }));
}

export default async function Page() {
  ensureApiConfig();
  const [balanceResult, earningsResult, statusResult] = await Promise.allSettled([
    fetchBalance(LIMIT),
    fetchEarnings("daily", LIMIT),
    fetchStatus()
  ]);

  const balanceEntries = balanceResult.status === "fulfilled" ? balanceResult.value.entries : [];
  const earningsEntries = earningsResult.status === "fulfilled" ? earningsResult.value.entries : [];
  const status = statusResult.status === "fulfilled" ? statusResult.value : null;

  const balanceRows = mapBalance(balanceEntries);
  const earningsRows: LeaderboardRow[] = earningsEntries.map((entry) => ({
    rank: entry.rank,
    uuid: entry.uuid,
    name: entry.name,
    value: entry.total.toString(),
    formatted: entry.formatted
  }));

  const apiOnline = status?.status === "OK";
  const uniquePlayers = new Set([...balanceRows, ...earningsRows].map((row) => row.name)).size;
  const uptime = status?.uptimeMillis ?? 0;
  const uptimeHours = Math.floor(uptime / (1000 * 60 * 60));
  const uptimeMinutes = Math.floor((uptime / (1000 * 60)) % 60);
  const uptimeDisplay = !status
    ? "—"
    : uptimeHours > 0
      ? `${uptimeHours}h${uptimeMinutes > 0 ? ` ${uptimeMinutes}m` : ""}`
      : `${Math.floor(uptime / (1000 * 60))}m`;

  const statCards = [
    {
      label: "Top balance",
      value: balanceRows[0]?.formatted ?? "—",
      meta: balanceRows[0]?.name ? `Owned by ${balanceRows[0].name}` : "Awaiting data"
    },
    {
      label: "Top earner (24h)",
      value: earningsRows[0]?.formatted ?? "—",
      meta: earningsRows[0]?.name ? `Claimed by ${earningsRows[0].name}` : "Awaiting data"
    },
    {
      label: "Players tracked",
      value: uniquePlayers.toString(),
      meta: "Unique players across leaderboards"
    },
    {
      label: "API uptime",
      value: uptimeDisplay,
      meta: status ? `Plugin ${status.plugin.name} v${status.plugin.version}` : "Waiting for API connection"
    }
  ];

  return (
    <main>
      <header className="hero">
        <div className="hero-meta">
          <span className={`status-chip ${apiOnline ? "ok" : "warn"}`}>
            {apiOnline ? "API online" : "API offline"}
          </span>
          <span className="status-chip">{status ? `Uptime ~${uptimeDisplay}` : "Awaiting heartbeat"}</span>
          <span className="status-chip">
            {uniquePlayers > 0 ? `Tracking ${uniquePlayers} players` : "Awaiting player data"}
          </span>
        </div>
        <h1>Escadia economy dashboard</h1>
        <p className="lede">
          Monitor the richest players and top earners from EscadiaBlox in real time. These numbers stream directly from
          the plugin&apos;s secured HTTP API.
        </p>
      </header>

      <section className="stats-grid">
        {statCards.map((card) => (
          <article key={card.label} className="stat-card">
            <span className="label">{card.label}</span>
            <strong className="value">{card.value}</strong>
            <span className="meta">{card.meta}</span>
          </article>
        ))}
      </section>

      <div className="tables-grid">
        <LeaderboardTable
          title="Balance leaderboard"
          description="Players ranked by current Vault balance."
          rows={balanceRows}
        />

        <EarningsCard initialPeriod="daily" initialRows={earningsRows} />
      </div>
    </main>
  );
}
