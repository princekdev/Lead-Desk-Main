import React from "react";
import LeadForm from "../components/LeadForm";

const LeadFormPage = () => {
  return (
    <section className="bg-paper px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-xl">
        <div className="mb-8 text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo">
            Lead form
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Let's hear about your project
          </h1>
          <p className="mt-3 text-ink/55">
            Fill in the details below — it takes less than a minute and goes
            straight into our pipeline.
          </p>
        </div>

        <div className="card p-6 sm:p-8">
          <LeadForm />
        </div>
      </div>
    </section>
  );
};

export default LeadFormPage;
