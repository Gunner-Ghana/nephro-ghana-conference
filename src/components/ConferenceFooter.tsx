import Link from "next/link";

export function ConferenceFooter() {
  return (
    <footer className="bg-conf-dark text-white" role="contentinfo">
      {/* Top accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-accent via-primary to-accent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
              <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true" fill="none">
                <circle cx="20" cy="20" r="18" fill="#E8F5E9"/>
                <path d="M20 12c-4 0-7 3-7 7 0 5 7 11 7 11s7-6 7-11c0-4-3-7-7-7z" fill="#006838"/>
                <circle cx="16" cy="19" r="2" fill="#DC2626"/>
                <circle cx="24" cy="19" r="2" fill="#DC2626"/>
              </svg>
            </div>
            <div>
              <p className="font-black text-sm tracking-tight">NEPHROGHANA</p>
              <p className="text-accent text-xs font-bold tracking-widest uppercase">Kidney Health Conference</p>
            </div>
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-sm">
            Africa's premier gathering of nephrologists, healthcare professionals, policymakers,
            and advocates advancing kidney health across the continent.
          </p>
          <div className="flex gap-3 mt-5">
            {["Twitter/X", "LinkedIn", "Facebook"].map((social) => (
              <a
                key={social}
                href="#"
                aria-label={`NephroGhana Conference on ${social}`}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
              >
                <SocialIcon name={social} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer quick links">
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {[
              { href: "/about", label: "About the Conference" },
              { href: "/speakers", label: "Speakers" },
              { href: "/programme", label: "Programme" },
              { href: "/sponsors", label: "Sponsors & Partners" },
              { href: "/register", label: "Register" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/60 hover:text-white text-sm transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent mb-4">Contact</h3>
          <address className="not-italic space-y-3 text-sm text-white/60">
            <p>
              <span className="text-white/40 block text-xs uppercase tracking-wider">Venue</span>
              Accra International Conference Centre<br/>
              Liberation Road, Accra, Ghana
            </p>
            <p>
              <span className="text-white/40 block text-xs uppercase tracking-wider">Email</span>
              <a href="mailto:conference@nephroghana.com" className="hover:text-white transition-colors">
                conference@nephroghana.com
              </a>
            </p>
            <p>
              <span className="text-white/40 block text-xs uppercase tracking-wider">Phone</span>
              +233 244 220 361
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/40">
          <p>© 2026 NephroGhana Limited. All rights reserved.</p>
          <p>
            <a href="https://nephroghana.com" className="hover:text-white/70 transition-colors">
              nephroghana.com
            </a>
            {" · "}
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            {" · "}
            <a href="#" className="hover:text-white/70 transition-colors">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  if (name === "Twitter/X") return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
  if (name === "LinkedIn") return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}
