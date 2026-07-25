import React from "react";
import { Link } from "react-router-dom";

const pipelineStages = [
  { label: "New", detail: "Inquiry lands", color: "bg-signal" },
  { label: "Contacted", detail: "Rep reaches out", color: "bg-amber" },
  { label: "Closed", detail: "Deal decided", color: "bg-indigo-light" },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-ink px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
      {/* Ambient grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#3DDC84 1px, transparent 1px), linear-gradient(90deg, #3DDC84 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/10 px-3 py-1 text-xs font-medium text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            Live lead pipeline
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-paper sm:text-5xl lg:text-6xl">
            Every inquiry, tracked
            <br />
            from <span className="text-signal">first click</span> to close.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/60 sm:text-lg">
            LeadDesk Mini gives your team one place to capture inquiries and
            move them through the pipeline — no spreadsheets, no lost
            follow-ups, no guesswork.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/lead-form" className="btn-primary">
              Submit a Lead
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link to="/admin" className="btn-secondary">
              View Admin Dashboard
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-6 text-xs text-paper/40">
            <span>No login required for this demo</span>
            <span className="h-1 w-1 rounded-full bg-paper/20" />
            <span>MongoDB Atlas backed</span>
          </div>
        </div>

        {/* Signature element: live pipeline signal path */}
        <div className="animate-fadeUp rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-glow sm:p-8">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-widest text-paper/40">
            Pipeline signal
          </p>
          <div className="flex flex-col gap-0">
            {pipelineStages.map((stage, i) => (
              <div key={stage.label} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${stage.color} text-xs font-bold text-ink`}
                  >
                    {i + 1}
                  </span>
                  {i < pipelineStages.length - 1 && (
                    <span className="my-1 h-10 w-px flex-1 bg-gradient-to-b from-white/25 to-transparent" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="font-display text-sm font-semibold text-paper">{stage.label}</p>
                  <p className="text-xs text-paper/45">{stage.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-signal/20 bg-signal/5 p-4">
            <p className="font-mono text-[11px] text-signal/80">
              status: <span className="text-signal">tracking_active</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
