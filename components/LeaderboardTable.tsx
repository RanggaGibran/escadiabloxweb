"use client";

import { ReactNode } from "react";

export type LeaderboardRow = {
  rank: number;
  uuid: string;
  name: string;
  value: string;
  formatted: string;
  note?: string;
};

type LeaderboardTableProps = {
  title: ReactNode;
  description: ReactNode;
  rows: LeaderboardRow[];
  emptyMessage?: string;
  footer?: ReactNode;
  actions?: ReactNode;
  refreshLabel?: string;
};

const DEFAULT_EMPTY = "No data available yet.";

const rankClass = (rank: number) => {
  if (rank === 1) return "rank-pill rank-1";
  if (rank === 2) return "rank-pill rank-2";
  if (rank === 3) return "rank-pill rank-3";
  return "rank-pill";
};

const initialsFrom = (name: string) => {
  const cleaned = name.trim();
  if (!cleaned) return "?";
  const words = cleaned.split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
};

const playerHeadUrl = (uuid: string) => {
  // Crafatar API for Minecraft player heads
  return `https://crafatar.com/avatars/${uuid}?size=128&overlay`;
};

export function LeaderboardTable({
  title,
  description,
  rows,
  emptyMessage = DEFAULT_EMPTY,
  footer,
  actions,
  refreshLabel = "Updated live"
}: LeaderboardTableProps) {
  return (
    <section className="table-card">
      <div className="table-header">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="table-tools">
          {actions}
          <span className="refresh-note">{refreshLabel}</span>
        </div>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th className="col-rank" scope="col">Rank</th>
              <th className="col-player" scope="col">Player</th>
              <th className="col-amount" scope="col">Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="empty-state">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={`${row.uuid}-${row.rank}`} className={`leader-row${row.rank <= 3 ? " is-top" : ""}`}>
                  <td className="col-rank" scope="row">
                    <span className={rankClass(row.rank)}>{row.rank}</span>
                  </td>
                  <td className="col-player">
                    <div className="leader-highlight">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={playerHeadUrl(row.uuid)}
                        alt={`${row.name}'s head`}
                        className="player-head"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = "inline-flex";
                        }}
                      />
                      <span className="avatar avatar-fallback" style={{ display: "none" }} aria-hidden>
                        {initialsFrom(row.name)}
                      </span>
                      <div className="leader-meta">
                        <span className="name">{row.name}</span>
                      </div>
                    </div>
                  </td>
                  <td className="col-amount">
                    <div className="value-figure">
                      {row.formatted}
                      {row.note ? <span className="note">{row.note}</span> : null}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {footer ? <div className="table-footer">{footer}</div> : null}
    </section>
  );
}
