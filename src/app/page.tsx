import Link from "next/link";
import { CountdownTimer } from "@/components/CountdownTimer";
import { NewsletterForm } from "@/components/NewsletterForm";

/* ─── Data ─────────────────────────────────────────────────────── */
const stats = [
  { value: "500+", label: "Expected Delegates" },
  { value: "60+",  label: "Expert Speakers" },
  { value: "30+",  label: "Countries" },
  { value: "3",    label: "Conference Days" },
];

const whyAttend = [
  {
    icon: "🧬",
    title: "World-Class Science",
    desc: "Access the latest clinical research, breakthroughs, and evidence-based protocols in nephrology from leading African and global institutions.",
  },
  {
    icon: "🤝",
    title: "Network & Collaborate",
    desc: "Connect with over 500 nephrologists, renal nurses, policymakers, industry leaders, and patient advocates under one roof.",
  },
  {
    icon: "🌍",
    title: "Pan-African Perspective",
    desc: "Hear first-hand case studies and policy discussions tackling the unique renal health burden across sub-Saharan Africa.",
  },
  {
    icon: "💡",
    title: "Practical Skills",
    desc: "Attend hands-on workshops and masterclasses designed to directly improve your clinical practice and institutional outcomes.",
  },
];

const featuredSpeakers = [
  { name: "Prof. Kwame Asante", title: "President, Ghana Medical Association", country: "🇬🇭", specialty: "Nephrology" },
  { name: "Dr. Amina Diallo", title: "Head of Renal Medicine, WHO Africa", country: "🇸🇳", specialty: "Renal Policy" },
  { name: "Prof. James Mensah", title: "Director, Korle Bu Renal Unit", country: "🇬🇭", specialty: "Transplantation" },
  { name: "Dr. Fatima Al-Hassan", title: "Chief Nephrologist, Aga Khan University", country: "🇰🇪", specialty: "Paediatric Nephrology" },
  { name: "Prof. David Osei", title: "Dean, UGBS Medical School", country: "🇬🇭", specialty: "Hypertension & CKD" },
  { name: "Dr. Chiamaka Eze", title: "Research Lead, APIN Health", country: "🇳🇬", specialty: "Dialysis Innovation" },
];

const agendaHighlights = [
  {
    day: "Day 1",
    date: "Oct 15",
    theme: "Burden & Epidemiology",
    sessions: [
      { time: "09:00", title: "Opening Ceremony & Keynote Address" },
      { time: "10:30", title: "CKD Prevalence in West Africa: New Data" },
      { time: "14:00", title: "Panel: Health System Barriers to Renal Care" },
      { time: "16:30", title: "Early Career Networking Mixer" },
    ],
  },
  {
    day: "Day 2",
    date: "Oct 16",
    theme: "Innovation & Technology",
    sessions: [
      { time: "09:00", title: "AI-Driven Early Detection of Kidney Disease" },
      { time: "11:00", title: "Affordable Dialysis: Solutions for Low-Resource Settings" },
      { time: "14:00", title: "Workshop: Point-of-Care Urine Testing" },
      { time: "16:00", title: "Industry Showcase & Exhibition" },
    ],
  },
  {
    day: "Day 3",
    date: "Oct 17",
    theme: "Policy & Action",
    sessions: [
      { time: "09:00", title: "Ministerial Roundtable: National Renal Health Policies" },
      { time: "11:00", title: "Transplantation Programmes: Lessons from Africa" },
      { time: "14:00", title: "Accra Declaration Workshop" },
      { time: "16:00", title: "Closing Ceremony & Awards" },
    ],
  },
];

const sponsors = {
  platinum: ["NephroTech Africa", "Ghana Health Service"],
  gold:     ["Fresenius Medical", "Novartis Ghana", "AstraZeneca"],
  silver:   ["Korle Bu Teaching Hospital", "World Kidney Fund", "USAID"],
  bronze:   ["Philips Healthcare", "Roche Diagnostics", "MedEquip Ghana", "LabAfrica"],
};

/* ─── Speaker Avatar SVG ─────────────────────────────────────────── */
function SpeakerAvatar({ initials, accent }: { initials: string; accent?: boolean }) {
  return (
    <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
      <circle cx="40" cy="40" r="40" fill={accent ? "#DC2626" : "#006838"} opacity="0.15"/>
      <circle cx="40" cy="33" r="14" fill={accent ? "#DC2626" : "#006838"} opacity="0.6"/>
      <ellipse cx="40" cy="68" rx="22" ry="14" fill={accent ? "#DC2626" : "#006838"} opacity="0.4"/>
      <text x="40" y="37" textAnchor="middle" dominantBaseline="middle" fontSize="13" fontWeight="700" fill={accent ? "#DC2626" : "#006838"}>
        {initials}
      </text>
    </svg>
  );
}

function getInitials(name: string) {
  return name.split(" ").slice(-2).map(n => n[0]).join("");
}

/* ─── Page ───────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden pb-28 sm:pb-20"
        aria-labelledby="hero-heading"
        style={{ background: "linear-gradient(135deg, #0a1f14 0%, #122b1c 50%, #1a0a0a 100%)" }}
      >
        {/* Decorative grid overlay */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)"/>
          </svg>
        </div>

        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true"/>
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-accent/15 rounded-full blur-3xl pointer-events-none" aria-hidden="true"/>

        {/* DNA/kidney decorative SVG */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10 w-48 pointer-events-none hidden xl:block" aria-hidden="true">
          <svg viewBox="0 0 120 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            {Array.from({ length: 10 }).map((_, i) => (
              <g key={i}>
                <circle cx={i % 2 === 0 ? 30 : 90} cy={20 + i * 38} r="8" fill="#006838"/>
                <circle cx={i % 2 === 0 ? 90 : 30} cy={20 + i * 38} r="8" fill="#DC2626"/>
                <line x1={i % 2 === 0 ? 38 : 82} y1={20 + i * 38} x2={i % 2 === 0 ? 82 : 38} y2={20 + i * 38} stroke="white" strokeWidth="1.5" strokeDasharray="4 3"/>
              </g>
            ))}
          </svg>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center gap-6 sm:gap-8 w-full">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur rounded-full px-5 py-2 text-sm font-semibold">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" aria-hidden="true"/>
            15 – 17 October 2026 · Accra, Ghana
          </div>

          <div>
            <h1 id="hero-heading" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter">
              <span className="text-white">NephroGhana</span><br/>
              <span className="text-primary-light opacity-90">Kidney Health</span><br/>
              <span className="bg-gradient-to-r from-accent to-orange-400 bg-clip-text text-transparent">Conference</span>
              <span className="text-white/60 text-2xl sm:text-3xl md:text-4xl ml-2 sm:ml-3">2026</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Africa&apos;s premier gathering for advancing kidney health — uniting clinicians, researchers,
              policymakers, and industry leaders to drive real change.
            </p>

            <p className="mt-2 text-sm text-white/40 font-semibold tracking-widest uppercase">
              Theme: &quot;Advancing Renal Care: Innovation, Access & Equity in Africa&quot;
            </p>
          </div>

          {/* Countdown */}
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Conference Begins In</p>
            <CountdownTimer />
          </div>

          {/* CTAs */}
          <div className="w-full max-w-sm sm:max-w-none flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 items-stretch sm:items-center sm:justify-center">
            <Link
              href="/register"
              className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-full text-base shadow-xl transition-all duration-200 hover:scale-105 text-center"
            >
              Register Now →
            </Link>
            <Link
              href="/programme"
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-full text-base backdrop-blur transition-all duration-200 text-center"
            >
              View Programme
            </Link>
            <a
              href="#"
              className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 text-center"
            >
              Download Brochure
            </a>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2" aria-hidden="true">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <svg className="w-5 h-5 scroll-cue" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
          </svg>
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────────── */}
      <section className="bg-primary text-white py-8" aria-label="Conference statistics">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-black text-white">{s.value}</p>
              <p className="text-primary-light text-sm font-semibold mt-1 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14 items-center" aria-labelledby="about-heading">
        {/* Text */}
        <div>
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">About the Conference</p>
          <h2 id="about-heading" className="text-4xl font-black text-foreground leading-tight">
            Africa&apos;s Most Influential<br/>
            <span className="text-primary">Kidney Health Event</span>
          </h2>
          <span className="accent-line" aria-hidden="true"/>
          <p className="text-muted leading-relaxed mb-5">
            The NephroGhana Kidney Health Conference is the continent&apos;s foremost forum for advancing renal medicine,
            policy, and patient care. Now in its fourth year, the conference brings together over 500 professionals
            from 30+ countries for three days of transformative dialogue, clinical education, and networking.
          </p>
          <p className="text-muted leading-relaxed mb-8">
            From ground-breaking research presentations to ministerial policy roundtables, NKHC 2026 equips
            every attendee — clinician, policymaker, or industry partner — with the insights and connections
            needed to save more lives across Africa.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/about" className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Learn More
            </Link>
            <Link href="/register" className="border-2 border-accent text-accent hover:bg-accent hover:text-white font-bold px-6 py-3 rounded-full text-sm transition-colors">
              Register
            </Link>
          </div>
        </div>

        {/* Visual */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-conf-dark to-conf-mid p-8 aspect-[4/3] flex items-center justify-center">
            {/* Conference hall SVG illustration */}
            <svg viewBox="0 0 400 300" className="w-full" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Stage */}
              <rect x="60" y="200" width="280" height="10" rx="2" fill="#006838" opacity="0.8"/>
              <rect x="120" y="160" width="160" height="40" rx="4" fill="#122b1c" stroke="#006838" strokeWidth="1.5"/>
              {/* Podium */}
              <rect x="178" y="175" width="44" height="30" rx="4" fill="#006838" opacity="0.7"/>
              <circle cx="200" cy="165" r="8" fill="#DC2626" opacity="0.8"/>
              {/* Screen */}
              <rect x="130" y="100" width="140" height="55" rx="6" fill="#1a3626" stroke="#006838" strokeWidth="2"/>
              <text x="200" y="132" textAnchor="middle" fontSize="10" fill="#E8F5E9" fontWeight="600">NKHC 2026</text>
              {/* Audience rows */}
              {[240, 260, 280].map((y, row) =>
                Array.from({ length: 10 }).map((_, i) => (
                  <circle
                    key={`${row}-${i}`}
                    cx={80 + i * 26}
                    cy={y}
                    r="7"
                    fill={i % 3 === 0 ? "#DC2626" : "#006838"}
                    opacity={0.4 + row * 0.1}
                  />
                ))
              )}
              {/* Spotlights */}
              <polygon points="130,100 110,60 150,60" fill="#006838" opacity="0.1"/>
              <polygon points="270,100 250,60 290,60" fill="#DC2626" opacity="0.1"/>
            </svg>
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 bg-accent text-white rounded-2xl px-5 py-3 shadow-xl">
            <p className="text-2xl font-black">4th</p>
            <p className="text-xs font-semibold opacity-80">Annual Edition</p>
          </div>
        </div>
      </section>

      {/* ── WHY ATTEND ────────────────────────────────────────────── */}
      <section className="bg-conf-dark text-white py-20" aria-labelledby="why-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">Your Investment</p>
            <h2 id="why-heading" className="text-4xl font-black">Why Attend?</h2>
            <span className="accent-line mx-auto" aria-hidden="true"/>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyAttend.map((item) => (
              <article key={item.title} className="bg-conf-card rounded-2xl p-7 border border-white/10 hover:border-primary transition-colors duration-300 group">
                <div className="text-4xl mb-4" role="img" aria-label={item.title}>{item.icon}</div>
                <h3 className="font-bold text-lg mb-3 group-hover:text-primary-light transition-colors">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED SPEAKERS ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20" aria-labelledby="speakers-heading">
        <div className="text-center mb-12">
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">World-Class Expertise</p>
          <h2 id="speakers-heading" className="text-4xl font-black text-foreground">Featured Speakers</h2>
          <span className="accent-line mx-auto" aria-hidden="true"/>
          <p className="text-muted max-w-xl mx-auto mt-3">An exceptional faculty drawn from leading nephrology institutions, health ministries, and research bodies across Africa and beyond.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSpeakers.map((sp, i) => (
            <article key={sp.name} className="group bg-white rounded-2xl border border-border hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1">
              <div className="bg-gradient-to-br from-primary-light to-white h-40 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-white shadow-md">
                  <SpeakerAvatar initials={getInitials(sp.name)} accent={i % 2 === 0} />
                </div>
              </div>
              <div className="p-5 text-center">
                <p className="text-xl mb-0.5">{sp.country}</p>
                <h3 className="font-bold text-foreground text-base">{sp.name}</h3>
                <p className="text-muted text-sm mt-1 leading-snug">{sp.title}</p>
                <span className="inline-block mt-3 text-xs font-bold uppercase tracking-wider bg-primary-light text-primary px-3 py-1 rounded-full">
                  {sp.specialty}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/speakers" className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3 rounded-full transition-colors">
            View All Speakers →
          </Link>
        </div>
      </section>

      {/* ── PROGRAMME HIGHLIGHTS ──────────────────────────────────── */}
      <section className="bg-surface py-20" aria-labelledby="programme-heading">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">3-Day Event</p>
            <h2 id="programme-heading" className="text-4xl font-black text-foreground">Programme Highlights</h2>
            <span className="accent-line mx-auto" aria-hidden="true"/>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {agendaHighlights.map((day, di) => (
              <article key={day.day} className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className={`px-6 py-5 ${di === 0 ? "bg-primary" : di === 1 ? "bg-conf-dark" : "bg-accent"}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/60 text-xs font-bold uppercase tracking-wider">{day.day}</p>
                      <p className="text-white text-2xl font-black">{day.date}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-white/80 text-xs font-semibold bg-white/10 px-3 py-1 rounded-full">{day.theme}</span>
                    </div>
                  </div>
                </div>
                <ul className="divide-y divide-border" role="list">
                  {day.sessions.map((s) => (
                    <li key={s.title} className="px-6 py-4 flex gap-4 items-start group hover:bg-surface transition-colors">
                      <time className="text-accent font-bold text-sm shrink-0 mt-0.5">{s.time}</time>
                      <p className="text-sm text-foreground font-medium leading-snug">{s.title}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/programme" className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-8 py-3 rounded-full transition-colors">
              Full Programme →
            </Link>
          </div>
        </div>
      </section>

      {/* ── REGISTRATION CTA ──────────────────────────────────────── */}
      <section
        className="py-24 text-white text-center relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #006838 0%, #004d2a 60%, #DC2626 100%)" }}
        aria-labelledby="cta-heading"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg width="100%" height="100%"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="rgba(255,255,255,0.07)"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/></svg>
        </div>
        <div className="relative max-w-3xl mx-auto px-6">
          <p className="text-white/60 text-sm font-bold uppercase tracking-widest mb-3">Limited Seats Available</p>
          <h2 id="cta-heading" className="text-4xl md:text-5xl font-black leading-tight mb-4">
            Secure Your Place at<br/>NKHC 2026
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Early-bird registration closes 31 July 2026. Join 500+ professionals shaping the future of kidney health in Africa.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/register" className="bg-white text-accent font-black px-10 py-4 rounded-full text-lg hover:bg-accent-light transition-colors shadow-2xl">
              Register Now
            </Link>
            <Link href="/sponsors" className="bg-white/10 border border-white/30 text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-white/20 transition-colors backdrop-blur">
              Become a Sponsor
            </Link>
          </div>
        </div>
      </section>

      {/* ── SPONSORS ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16" aria-labelledby="sponsors-heading">
        <div className="text-center mb-10">
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">Our Partners</p>
          <h2 id="sponsors-heading" className="text-3xl font-black text-foreground">Sponsors & Supporters</h2>
          <span className="accent-line mx-auto" aria-hidden="true"/>
        </div>

        {/* Platinum */}
        <div className="mb-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-muted mb-5">Platinum Partners</p>
          <div className="flex flex-wrap justify-center gap-4">
            {sponsors.platinum.map((s) => (
              <div key={s} className="bg-gradient-to-b from-yellow-50 to-white border-2 border-yellow-400 rounded-xl px-10 py-5 font-black text-lg text-foreground shadow-sm">
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Gold */}
        <div className="mb-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-muted mb-5">Gold Sponsors</p>
          <div className="flex flex-wrap justify-center gap-4">
            {sponsors.gold.map((s) => (
              <div key={s} className="tier-gold bg-white rounded-xl px-8 py-4 font-bold text-foreground border border-border shadow-sm">
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Silver */}
        <div className="mb-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-muted mb-4">Silver Sponsors</p>
          <div className="flex flex-wrap justify-center gap-3">
            {sponsors.silver.map((s) => (
              <div key={s} className="tier-silver bg-white rounded-xl px-6 py-3 font-semibold text-sm text-foreground border border-border">
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Bronze */}
        <div>
          <p className="text-center text-xs font-bold uppercase tracking-widest text-muted mb-4">Bronze Sponsors</p>
          <div className="flex flex-wrap justify-center gap-3">
            {sponsors.bronze.map((s) => (
              <div key={s} className="tier-bronze bg-white rounded-xl px-5 py-2.5 text-sm text-foreground border border-border">
                {s}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link href="/sponsors" className="text-primary font-bold text-sm hover:underline">
            View all sponsors & become a partner →
          </Link>
        </div>
      </section>

      {/* ── VENUE ─────────────────────────────────────────────────── */}
      <section className="bg-conf-dark text-white py-16" aria-labelledby="venue-heading">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">Venue</p>
            <h2 id="venue-heading" className="text-3xl font-black mb-4">Accra International<br/>Conference Centre</h2>
            <span className="accent-line" aria-hidden="true"/>
            <address className="not-italic text-white/60 leading-relaxed space-y-3 text-sm mt-2">
              <p>Liberation Road, Accra, Ghana</p>
              <p>World-class facilities accommodating 500+ delegates, with dedicated exhibition halls, breakout rooms, and a dedicated media suite.</p>
              <p>
                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-primary-light hover:text-white transition-colors font-semibold">
                  Open in Google Maps →
                </a>
              </p>
            </address>
          </div>

          {/* Map placeholder illustration */}
          <div className="rounded-2xl overflow-hidden bg-conf-mid aspect-video flex items-center justify-center border border-white/10">
            <svg viewBox="0 0 400 250" className="w-full" aria-label="Venue map placeholder" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="400" height="250" fill="#122b1c"/>
              {/* Roads */}
              <line x1="0" y1="125" x2="400" y2="125" stroke="rgba(255,255,255,0.1)" strokeWidth="8"/>
              <line x1="200" y1="0" x2="200" y2="250" stroke="rgba(255,255,255,0.1)" strokeWidth="6"/>
              <line x1="0" y1="70" x2="400" y2="70" stroke="rgba(255,255,255,0.06)" strokeWidth="4"/>
              <line x1="0" y1="180" x2="400" y2="180" stroke="rgba(255,255,255,0.06)" strokeWidth="4"/>
              {/* Building blocks */}
              {[[60,90,50,30],[320,85,55,35],[60,145,40,25],[320,150,45,25],[130,50,60,30],[220,155,55,30]].map(([x,y,w,h],i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill="rgba(0,104,56,0.3)" stroke="rgba(0,104,56,0.5)" strokeWidth="1"/>
              ))}
              {/* Pin */}
              <circle cx="200" cy="125" r="16" fill="#DC2626"/>
              <circle cx="200" cy="125" r="8" fill="white"/>
              <circle cx="200" cy="125" r="4" fill="#DC2626"/>
              {/* Label */}
              <rect x="130" y="150" width="140" height="28" rx="6" fill="#006838"/>
              <text x="200" y="169" textAnchor="middle" fontSize="10" fontWeight="700" fill="white">Accra ICC</text>
            </svg>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ────────────────────────────────────────────── */}
      <section className="bg-primary-light py-14" aria-labelledby="newsletter-heading">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-2">Stay Updated</p>
          <h2 id="newsletter-heading" className="text-2xl font-black text-foreground mb-3">Get Conference Updates</h2>
          <p className="text-muted text-sm mb-6">Speaker announcements, session drops, and early-bird offers — delivered to your inbox.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
