import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | NephroGhana Kidney Health Conference 2026",
};

const pillars = [
  { label: "Connect", desc: "Forge lasting partnerships across Africa's nephrology community.", color: "bg-primary" },
  { label: "Learn",   desc: "Access the latest clinical evidence and best-practice protocols.", color: "bg-conf-dark" },
  { label: "Act",     desc: "Leave with an action plan to improve outcomes in your institution.", color: "bg-accent" },
];

const pastStats = [
  { edition: "2023", delegates: 320, countries: 18, sessions: 42 },
  { edition: "2024", delegates: 400, countries: 24, sessions: 58 },
  { edition: "2025", delegates: 460, countries: 28, sessions: 64 },
];

const committee = [
  { name: "Prof. Kwame Asante",   role: "Conference Chair",       org: "Ghana Medical Association" },
  { name: "Dr. Amina Diallo",     role: "Scientific Co-Chair",    org: "WHO Africa" },
  { name: "Dr. Fatima Al-Hassan", role: "Programme Director",     org: "Aga Khan University" },
  { name: "Mr. Kofi Sarkodie",    role: "Operations Director",    org: "NephroGhana Ltd" },
  { name: "Dr. Chiamaka Eze",     role: "Innovation Track Lead",  org: "APIN Health" },
  { name: "Prof. David Osei",     role: "Scientific Committee",   org: "UGBS Medical School" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative text-white py-24 px-6 overflow-hidden"
        style={{ background: "linear-gradient(135deg,#0a1f14 0%,#122b1c 70%,#1a0a0a 100%)" }}
        aria-labelledby="about-heading"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true"/>
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-3">NKHC 2026</p>
          <h1 id="about-heading" className="text-5xl font-black mb-4">About the Conference</h1>
          <div className="w-14 h-1 bg-accent rounded-full mx-auto mb-6" aria-hidden="true"/>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Four years of transforming how Africa tackles kidney disease — through science, policy, and community.
          </p>
        </div>
      </section>

      {/* 3 pillars */}
      <section className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6" aria-label="Conference pillars">
        {pillars.map((p) => (
          <div key={p.label} className={`${p.color} text-white rounded-2xl p-8 text-center`}>
            <p className="text-4xl font-black mb-2">{p.label}</p>
            <p className="text-white/70 text-sm">{p.desc}</p>
          </div>
        ))}
      </section>

      {/* About text */}
      <section className="max-w-7xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-14 items-start" aria-labelledby="about-text-heading">
        <div>
          <h2 id="about-text-heading" className="text-3xl font-black text-foreground mb-4">Our Story</h2>
          <span className="accent-line" aria-hidden="true"/>
          <p className="text-muted leading-relaxed mb-4">
            The NephroGhana Kidney Health Conference (NKHC) was founded in 2023 as a response to a stark reality:
            chronic kidney disease (CKD) affects an estimated 10% of adults across sub-Saharan Africa, yet fewer
            than 5% of those who need dialysis can access it. Most people with kidney disease in Africa are
            diagnosed only when their condition is irreversible.
          </p>
          <p className="text-muted leading-relaxed mb-4">
            NKHC was created to change that — by convening the continent&apos;s best minds, amplifying patient voices,
            and holding decision-makers accountable through evidence and advocacy.
          </p>
          <p className="text-muted leading-relaxed">
            Now in its fourth year, the conference has grown from a regional forum of 320 delegates to Africa&apos;s
            largest dedicated kidney health event, drawing participants from 30+ countries and generating three
            binding policy commitments signed by Health Ministers at each edition.
          </p>
        </div>

        <div className="space-y-5">
          <div className="bg-primary-light rounded-2xl p-6 border-l-4 border-primary">
            <h3 className="font-bold text-foreground mb-2">Our Mission</h3>
            <p className="text-muted text-sm leading-relaxed">
              To advance kidney health in Africa by accelerating the adoption of evidence-based screening,
              treatment, and policy — leaving no patient behind.
            </p>
          </div>
          <div className="bg-accent-light rounded-2xl p-6 border-l-4 border-accent">
            <h3 className="font-bold text-foreground mb-2">Our Vision</h3>
            <p className="text-muted text-sm leading-relaxed">
              A continent where every person at risk of kidney disease is detected early, treated effectively,
              and supported comprehensively within a robust health system.
            </p>
          </div>
          <div className="bg-surface rounded-2xl p-6 border border-border">
            <h3 className="font-bold text-foreground mb-2">The Accra Declaration</h3>
            <p className="text-muted text-sm leading-relaxed">
              Since 2023, each NKHC edition closes with the Accra Declaration — a set of concrete, time-bound
              commitments by Ministers, health agencies, and clinical bodies to improve renal care access.
            </p>
          </div>
        </div>
      </section>

      {/* Past editions */}
      <section className="bg-conf-dark text-white py-16 px-6" aria-labelledby="history-heading">
        <div className="max-w-5xl mx-auto">
          <h2 id="history-heading" className="text-3xl font-black text-center mb-10">Past Editions</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pastStats.map((ed) => (
              <div key={ed.edition} className="bg-conf-card rounded-2xl p-8 text-center border border-white/10">
                <p className="text-accent font-black text-4xl">{ed.edition}</p>
                <div className="mt-4 space-y-2">
                  <p className="text-white/80 text-sm"><span className="text-white font-bold text-xl">{ed.delegates}</span> Delegates</p>
                  <p className="text-white/80 text-sm"><span className="text-white font-bold text-xl">{ed.countries}</span> Countries</p>
                  <p className="text-white/80 text-sm"><span className="text-white font-bold text-xl">{ed.sessions}</span> Sessions</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organising committee */}
      <section className="max-w-7xl mx-auto px-6 py-16" aria-labelledby="committee-heading">
        <h2 id="committee-heading" className="text-3xl font-black text-foreground text-center mb-10">Organising Committee</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {committee.map((m) => (
            <div key={m.name} className="bg-white border border-border rounded-2xl p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center font-black text-primary shrink-0">
                {m.name.split(" ").slice(-1)[0][0]}
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">{m.name}</p>
                <p className="text-accent text-xs font-semibold">{m.role}</p>
                <p className="text-muted text-xs">{m.org}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-light py-14 px-6 text-center" aria-labelledby="about-cta-heading">
        <h2 id="about-cta-heading" className="text-2xl font-black text-foreground mb-3">Ready to be part of NKHC 2026?</h2>
        <p className="text-muted mb-6">Join 500+ professionals in Accra this October.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/register" className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-3 rounded-full transition-colors">Register Now</Link>
          <Link href="/speakers" className="bg-white border border-border hover:border-primary text-foreground font-bold px-8 py-3 rounded-full transition-colors">View Speakers</Link>
        </div>
      </section>
    </>
  );
}
