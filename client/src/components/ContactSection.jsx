import React from "react";
import LeadForm from "./LeadForm";

const ContactSection = () => {
  return (
    <section id="contact" className="bg-ink px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-signal">
            Get in touch
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">
            Tell us what you're working on
          </h2>
          <p className="mt-4 max-w-md text-paper/55">
            Fill in a few details and it lands directly in our pipeline —
            same form your prospects will use.
          </p>

          <div className="mt-10 space-y-5">
            {[
              "Reviewed within one business day",
              "No spam, no mailing lists",
              "Your data stored securely in MongoDB Atlas",
            ].map((point) => (
              <div key={point} className="flex items-center gap-3 text-sm text-paper/70">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal/15 text-signal">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {point}
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6 sm:p-8">
          <LeadForm compact />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
