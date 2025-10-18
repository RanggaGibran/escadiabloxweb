"use client";

import React from "react";

type Period = "daily" | "weekly" | "monthly";

type PeriodToggleProps = {
  value: Period;
  onChange: (period: Period) => void;
  options?: Period[];
};

const labels: Record<Period, string> = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly"
};

export const PeriodToggle: React.FC<PeriodToggleProps> = ({ value, onChange, options = ["daily", "weekly", "monthly"] }: PeriodToggleProps) => {
  return (
    <div className="period-toggle">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={option === value ? "active" : undefined}
          onClick={() => onChange(option)}
        >
          {labels[option]}
        </button>
      ))}
    </div>
  );
};
