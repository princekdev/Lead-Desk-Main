import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-ink px-5 py-8 text-paper/50 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-signal" />
          <span className="font-display text-sm font-semibold text-paper/80">
            LeadDesk Mini
          </span>
        </div>

        <p className="text-center text-xs sm:text-sm">
          Built for{" "}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-signal underline decoration-signal/40 underline-offset-4 transition hover:text-signal-dark"
          >
            Digital Heroes Training Task
          </a>
        </p>

        <p className="text-xs text-paper/30">
          &copy; {new Date().getFullYear()} LeadDesk Mini
        </p>
      </div>
    </footer>
  );
};

export default Footer;
