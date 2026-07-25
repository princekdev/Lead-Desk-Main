import React from "react";

const accentMap = {
  ink: "bg-ink/5 text-ink/60",
  signal: "bg-signal/15 text-signal-dark",
  amber: "bg-amber/15 text-amber",
  indigo: "bg-indigo/10 text-indigo",
};

const StatCard = ({ label, value, accent = "ink", icon }) => {
  return (
    <div className="card flex items-center justify-between p-5">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-ink/40">{label}</p>
        <p className="mt-1 font-display text-3xl font-semibold text-ink">{value}</p>
      </div>
      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentMap[accent]}`}>
        {icon}
      </span>
    </div>
  );
};

export default StatCard;
