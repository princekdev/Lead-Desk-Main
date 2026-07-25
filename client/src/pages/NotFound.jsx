import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono text-sm text-indigo">404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 max-w-sm text-ink/55">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link to="/" className="btn-primary mt-8 !bg-indigo !text-white hover:!bg-indigo-dark">
        Back to home
      </Link>
    </section>
  );
};

export default NotFound;
