import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programme | NephroGhana Kidney Health Conference 2026",
};

const programme = [
  {
    day: "Day 1", date: "Thursday, 15 October 2026", theme: "Burden, Epidemiology & Access",
    color: "bg-primary",
    sessions: [
      { time: "07:30 – 08:30", type: "Registration", title: "Delegate Registration & Welcome Coffee", speaker: "", location: "Main Foyer" },
      { time: "09:00 – 09:45", type: "Keynote", title: "Opening Ceremony & Ministerial Address", speaker: "H.E. Minister of Health, Ghana", location: "Plenary Hall" },
      { time: "09:45 – 10:30", type: "Keynote", title: "The State of Renal Health in West Africa: New Data", speaker: "Prof. Kwame Asante", location: "Plenary Hall" },
      { time: "10:30 – 11:00", type: "Break",    title: "Networking Coffee Break", speaker: "", location: "Exhibition Hall" },
      { time: "11:00 – 12:30", type: "Panel",    title: "Health System Barriers to Renal Care", speaker: "Moderated Panel", location: "Plenary Hall" },
      { time: "12:30 – 14:00", type: "Break",    title: "Lunch & Exhibition", speaker: "", location: "Exhibition Hall" },
      { time: "14:00 – 15:00", type: "Session",  title: "Universal Health Coverage and Kidney Disease", speaker: "Dr. Amina Diallo", location: "Plenary Hall" },
      { time: "15:00 – 16:00", type: "Session",  title: "CKD Epidemiology: Sub-Saharan Africa Burden Study", speaker: "Prof. Olusegun Awobusuyi", location: "Plenary Hall" },
      { time: "16:00 – 16:30", type: "Break",    title: "Afternoon Coffee Break", speaker: "", location: "Exhibition Hall" },
      { time: "16:30 – 18:00", type: "Workshop", title: "Workshop A: Community Screening Protocols", speaker: "NephroGhana Team", location: "Room B1" },
      { time: "18:30 – 21:00", type: "Social",   title: "Welcome Cocktail Reception", speaker: "", location: "Garden Terrace" },
    ],
  },
  {
    day: "Day 2", date: "Friday, 16 October 2026", theme: "Innovation, Technology & Treatment",
    color: "bg-conf-dark",
    sessions: [
      { time: "08:30 – 09:00", type: "Break",    title: "Morning Coffee", speaker: "", location: "Exhibition Hall" },
      { time: "09:00 – 10:00", type: "Keynote",  title: "AI-Driven Early Detection of Kidney Disease", speaker: "Dr. Chiamaka Eze", location: "Plenary Hall" },
      { time: "10:00 – 11:00", type: "Session",  title: "Affordable Dialysis: Solutions for Low-Resource Settings", speaker: "Prof. Njideka Okwu", location: "Plenary Hall" },
      { time: "11:00 – 11:30", type: "Break",    title: "Networking Coffee Break", speaker: "", location: "Exhibition Hall" },
      { time: "11:30 – 12:30", type: "Session",  title: "Cardiorenal Syndrome: Managing the Heart-Kidney Axis", speaker: "Dr. Isabelle Kourouma", location: "Plenary Hall" },
      { time: "12:30 – 14:00", type: "Break",    title: "Lunch & Poster Viewing", speaker: "", location: "Exhibition Hall" },
      { time: "14:00 – 15:30", type: "Workshop", title: "Workshop B: Point-of-Care Urine Testing Masterclass", speaker: "Roche Diagnostics Team", location: "Room B2" },
      { time: "14:00 – 15:30", type: "Workshop", title: "Workshop C: Peritoneal Dialysis for Home Care", speaker: "Fresenius Medical", location: "Room B3" },
      { time: "15:30 – 16:30", type: "Session",  title: "HIV Nephropathy in the ART Era", speaker: "Dr. Tendai Mhuka", location: "Plenary Hall" },
      { time: "16:30 – 18:00", type: "Panel",    title: "Industry Roundtable: Investment in Renal Tech", speaker: "Multi-Industry Panel", location: "Plenary Hall" },
      { time: "18:00 – 19:00", type: "Social",   title: "Industry Showcase & Awards Pre-reception", speaker: "", location: "Exhibition Hall" },
    ],
  },
  {
    day: "Day 3", date: "Saturday, 17 October 2026", theme: "Policy, Action & The Accra Declaration",
    color: "bg-accent",
    sessions: [
      { time: "08:30 – 09:00", type: "Break",    title: "Morning Coffee", speaker: "", location: "Exhibition Hall" },
      { time: "09:00 – 10:30", type: "Panel",    title: "Ministerial Roundtable: National Renal Health Policies", speaker: "Health Ministers — 5 Countries", location: "Plenary Hall" },
      { time: "10:30 – 11:00", type: "Break",    title: "Networking Coffee Break", speaker: "", location: "Exhibition Hall" },
      { time: "11:00 – 12:00", type: "Session",  title: "Kidney Transplantation in Africa: Progress & Challenges", speaker: "Prof. James Mensah", location: "Plenary Hall" },
      { time: "12:00 – 13:30", type: "Break",    title: "Lunch & Final Exhibition", speaker: "", location: "Exhibition Hall" },
      { time: "13:30 – 15:00", type: "Workshop", title: "Accra Declaration Workshop: Drafting Africa's Renal Agenda", speaker: "All Delegates", location: "Plenary Hall" },
      { time: "15:00 – 15:30", type: "Break",    title: "Break", speaker: "", location: "" },
      { time: "15:30 – 16:30", type: "Keynote",  title: "Closing Ceremony, Awards & Declaration Signing", speaker: "Conference Leadership", location: "Plenary Hall" },
    ],
  },
];

const typeStyles: Record<string, string> = {
  Keynote:      "bg-accent text-white",
  Session:      "bg-primary-light text-primary",
  Workshop:     "bg-yellow-100 text-yellow-800",
  Panel:        "bg-blue-100 text-blue-800",
  Break:        "bg-border text-muted",
  Registration: "bg-border text-muted",
  Social:       "bg-purple-100 text-purple-800",
};

export default function ProgrammePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-conf-dark text-white py-20 px-6" aria-labelledby="prog-heading">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-3">3 Days · 30+ Sessions</p>
          <h1 id="prog-heading" className="text-5xl font-black mb-4">Conference Programme</h1>
          <div className="w-14 h-1 bg-accent rounded-full mx-auto mb-6" aria-hidden="true"/>
          <p className="text-white/70 max-w-xl mx-auto">
            Three days of plenaries, workshops, panels, and networking spanning the full spectrum of kidney health —
            from clinical science to policy and innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a href="#" className="bg-accent hover:bg-accent-dark text-white font-bold px-7 py-3 rounded-full text-sm transition-colors">
              Download Full Agenda (PDF)
            </a>
            <a href="/register" className="border border-white/30 text-white hover:bg-white/10 font-semibold px-7 py-3 rounded-full text-sm transition-colors">
              Register Now
            </a>
          </div>
        </div>
      </section>

      {/* Legend */}
      <div className="bg-surface border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center">
          <span className="text-xs font-bold uppercase tracking-wider text-muted">Session Types:</span>
          {Object.entries(typeStyles).filter(([k]) => !["Registration","Break"].includes(k)).map(([type, cls]) => (
            <span key={type} className={`px-3 py-1 rounded-full text-xs font-bold ${cls}`}>{type}</span>
          ))}
        </div>
      </div>

      {/* Programme days */}
      <div className="max-w-7xl mx-auto px-6 py-14 space-y-16">
        {programme.map((day) => (
          <section key={day.day} aria-labelledby={`day-${day.day.replace(" ","")}`}>
            {/* Day header */}
            <div className={`${day.color} text-white rounded-2xl px-8 py-6 mb-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between`}>
              <div>
                <p className="text-white/60 text-xs font-bold uppercase tracking-widest">{day.day}</p>
                <h2 id={`day-${day.day.replace(" ","")}`} className="text-2xl font-black mt-1">{day.date}</h2>
              </div>
              <div className="bg-white/10 rounded-xl px-5 py-2 text-center">
                <p className="text-white/70 text-xs uppercase tracking-wider font-semibold">Theme</p>
                <p className="text-white font-bold text-sm mt-0.5">{day.theme}</p>
              </div>
            </div>

            {/* Sessions table */}
            <div className="rounded-2xl border border-border overflow-hidden bg-white">
              <div className="hidden sm:grid grid-cols-[110px_100px_1fr_180px] gap-4 bg-surface px-6 py-3 text-xs font-bold uppercase tracking-wider text-muted border-b border-border">
                <span>Time</span>
                <span>Type</span>
                <span>Session</span>
                <span>Location</span>
              </div>
              <ul className="divide-y divide-border" role="list">
                {day.sessions.map((s, i) => (
                  <li key={i} className={`sm:grid sm:grid-cols-[110px_100px_1fr_180px] gap-4 px-6 py-4 items-start hover:bg-surface transition-colors ${s.type === "Break" || s.type === "Registration" ? "opacity-60" : ""}`}>
                    <time className="text-accent font-bold text-xs whitespace-nowrap">{s.time}</time>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full w-fit ${typeStyles[s.type] ?? "bg-border text-muted"}`}>{s.type}</span>
                    <div>
                      <p className="font-semibold text-foreground text-sm leading-snug">{s.title}</p>
                      {s.speaker && <p className="text-muted text-xs mt-1">{s.speaker}</p>}
                    </div>
                    <p className="text-muted text-xs mt-1 sm:mt-0">{s.location}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
