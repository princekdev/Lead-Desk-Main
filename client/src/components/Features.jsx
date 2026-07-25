import React from "react";

const features = [
  {
    title: "Instant lead capture",
    detail:
      "A single, validated form collects the details you actually need — name, email, budget, and intent.",
    icon: (
      <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Real-time search",
    detail:
      "Filter your entire lead list by name or email as you type — no page reloads, no waiting.",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "One-click status updates",
    detail:
      "Move a lead from New to Contacted to Closed with a single dropdown — synced to MongoDB instantly.",
    icon: (
      <path
        d="M5 13l4 4L19 7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Built on a real stack",
    detail:
      "React, Express, and MongoDB Atlas under the hood — production patterns, not a toy demo.",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M8 9h8M8 13h5" strokeLinecap="round" />
      </>
    ),
  },
];

const Features = () => {
  return (
    <section className="bg-paper px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo">
            Features
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Everything a small team needs to run a pipeline
          </h2>
          <p className="mt-4 text-ink/60">
            No bloated CRM, no onboarding calls — just the tools to capture
            and manage leads well.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="card group p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo/10 text-indigo transition group-hover:bg-signal/15 group-hover:text-signal-dark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {f.icon}
                </svg>
              </div>
              <h3 className="font-display text-base font-semibold text-ink">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/55">
                {f.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
