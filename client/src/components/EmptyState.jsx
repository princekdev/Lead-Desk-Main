import React from "react";

const EmptyState = ({ title = "Nothing here yet", detail, actionLabel, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink/5 text-ink/30">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <rect x="4" y="6" width="16" height="14" rx="2" />
          <path d="M4 10h16M9 3v3M15 3v3" strokeLinecap="round" />
        </svg>
      </div>
      <p className="font-display text-base font-semibold text-ink">{title}</p>
      {detail && <p className="max-w-xs text-sm text-ink/50">{detail}</p>}
      {actionLabel && (
        <button onClick={onAction} className="btn-secondary mt-2 !border-ink/10 !bg-ink/5 !text-ink hover:!bg-ink/10">
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
