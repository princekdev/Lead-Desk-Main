import React from "react";

const ErrorState = ({ message = "Something went wrong.", onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 9v4m0 4h.01M10.29 3.86l-8.18 14.18A2 2 0 003.82 21h16.36a2 2 0 001.71-3.14L13.71 3.86a2 2 0 00-3.42 0z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="font-display text-base font-semibold text-ink">Couldn't load that</p>
      <p className="max-w-xs text-sm text-ink/50">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-secondary mt-2 !border-red-200 !bg-red-50 !text-red-500 hover:!bg-red-100">
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
