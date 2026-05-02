"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/speakers", label: "Speakers" },
  { href: "/programme", label: "Programme" },
  { href: "/sponsors", label: "Sponsors" },
];

export function ConferenceHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-accent text-white text-xs font-semibold text-center py-2 px-4 tracking-wide" role="banner">
        🗓 15–17 October 2026 &nbsp;|&nbsp; Accra International Conference Centre, Ghana &nbsp;|&nbsp;
        <span className="opacity-80">#NephroGhanaConf2026</span>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-conf-dark/95 shadow-2xl backdrop-blur-md" : "bg-conf-dark"
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="NephroGhana Conference — Home">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
              <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true" fill="none">
                <circle cx="20" cy="20" r="18" fill="#E8F5E9"/>
                <path d="M20 12c-4 0-7 3-7 7 0 5 7 11 7 11s7-6 7-11c0-4-3-7-7-7z" fill="#006838"/>
                <circle cx="16" cy="19" r="2" fill="#DC2626"/>
                <circle cx="24" cy="19" r="2" fill="#DC2626"/>
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-white font-black text-base tracking-tight">NEPHROGHANA</p>
              <p className="text-accent text-xs font-bold tracking-widest uppercase">Conference 2026</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? "text-white bg-primary"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/register"
              className="bg-accent hover:bg-accent-dark text-white font-bold px-6 py-2.5 rounded-full text-sm transition-colors duration-200 shadow-lg"
            >
              Register Now
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2 rounded-md hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/>}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div id="mobile-menu" className="lg:hidden bg-conf-mid border-t border-white/10 px-6 py-4 space-y-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-semibold ${
                    active ? "bg-primary text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/register"
                className="block text-center bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 rounded-full text-sm"
              >
                Register Now
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
