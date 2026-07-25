import React from "react";

const styles = {
  New: "bg-signal/15 text-signal-dark",
  Contacted: "bg-amber/15 text-amber",
  Closed: "bg-ink/10 text-ink/60",
};

const StatusBadge = ({ status }) => {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status] || styles.Closed}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

export default StatusBadge;
