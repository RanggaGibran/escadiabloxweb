"use client";

import React from "react";
import { PeriodToggle } from "@/components/PeriodToggle";
import { LeaderboardTable, LeaderboardRow } from "@/components/LeaderboardTable";

type Period = "daily" | "weekly" | "monthly";

type EarningsCardProps = {
  initialPeriod: Period;
  initialRows: LeaderboardRow[];
};

const periodLabels: Record<Period, string> = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly"
};

export const EarningsCard: React.FC<EarningsCardProps> = ({ initialPeriod, initialRows }: EarningsCardProps) => {
  const [period, setPeriod] = React.useState<Period>(initialPeriod);
  const [rows, setRows] = React.useState<LeaderboardRow[]>(initialRows);
  const [isPending, startTransition] = React.useTransition();
  const [error, setError] = React.useState<string | null>(null);

  const handleChange = (next: Period) => {
    if (next === period) return;
    setError(null);
    startTransition(async () => {
      try {
        const res = await fetch(`/api/leaderboard/earnings?period=${next}`);
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error || "Failed to load leaderboard");
        }
        const data = await res.json();
        const mapped: LeaderboardRow[] = (data.entries || []).map((entry: any) => ({
          rank: entry.rank,
          uuid: entry.uuid,
          name: entry.name,
          value: String(entry.total),
          formatted: entry.formatted ?? entry.total
        }));
        setRows(mapped);
        setPeriod(next);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unexpected error");
      }
    });
  };

  const refreshLabel = isPending ? "Refreshing…" : `Showing ${periodLabels[period]} totals`;
  const emptyMessage = error ? `Unable to load leaderboard: ${error}` : isPending ? "Loading…" : "No data available yet.";

  return (
    <LeaderboardTable
      title="Earnings leaderboard"
      description="Track the highest earners across daily, weekly, and monthly snapshots."
      rows={rows}
      emptyMessage={emptyMessage}
      actions={<PeriodToggle value={period} onChange={handleChange} />}
      refreshLabel={refreshLabel}
      footer={
        error ? <div className="warning-box">Couldn&apos;t refresh leaderboard: {error}</div> : undefined
      }
    />
  );
};
