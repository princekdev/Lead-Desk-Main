import React from "react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="bg-paper px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-indigo-dark via-indigo to-ink px-6 py-14 text-center shadow-xl sm:px-16 sm:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold text-paper sm:text-4xl">
          Ready to stop losing track of leads?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-paper/70">
          Submit a test lead in under a minute and watch it land straight in
          the admin dashboard.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/lead-form" className="btn-primary">
            Submit a Lead
          </Link>
          <Link to="/admin" className="btn-secondary">
            View Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
