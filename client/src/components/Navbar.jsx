import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/lead-form", label: "Get in Touch" },
    { to: "/admin", label: "Admin" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-pulseSignal rounded-full bg-signal opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-signal" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-paper">
            LeadDesk <span className="text-signal">Mini</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 sm:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to === "/admin" && !isAuthenticated ? "/login" : link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-paper"
                    : "text-paper/60 hover:bg-white/5 hover:text-paper"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/lead-form" className="btn-primary ml-2 !px-5 !py-2 text-xs">
            Submit a Lead
          </Link>
        </div>

        <button
          className="flex items-center justify-center rounded-lg p-2 text-paper sm:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-ink px-5 py-3 sm:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to === "/admin" && !isAuthenticated ? "/login" : link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive ? "bg-white/10 text-paper" : "text-paper/60"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
