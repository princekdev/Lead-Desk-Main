import React from "react";

const reasons = [
  {
    stat: "< 2 min",
    label: "To submit and store a lead",
    detail: "From form to database, validated on both ends.",
  },
  {
    stat: "3",
    label: "Pipeline stages",
    detail: "New, Contacted, Closed — simple enough that nothing gets skipped.",
  },
  {
    stat: "100%",
    label: "Server-side validated",
    detail: "Every field is re-checked on the backend. The client never wins.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-ink px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <span className="font-mono text-xs uppercase tracking-widest text-signal">
            Why LeadDesk Mini
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">
            Built to be trusted with real inquiries
          </h2>
          <p className="mt-4 text-paper/55">
            A lead capture tool is only useful if the data in it is accurate
            and nothing slips through. That's the whole design brief here.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
            >
              <p className="font-display text-4xl font-semibold text-signal">
                {r.stat}
              </p>
              <p className="mt-3 font-display text-sm font-semibold text-paper">
                {r.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper/50">
                {r.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
