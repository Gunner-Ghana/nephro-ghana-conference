import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Speakers | NephroGhana Kidney Health Conference 2026",
};

const speakers = [
  { name: "Prof. Kwame Asante", title: "President, Ghana Medical Association", country: "Ghana", flag: "🇬🇭", specialty: "Nephrology", topic: "Opening Keynote: The State of Renal Health in West Africa", bio: "Prof. Asante is a pioneer in nephrology education across West Africa with 30 years of clinical and teaching experience." },
  { name: "Dr. Amina Diallo", title: "Head of Renal Medicine, WHO Africa", country: "Senegal", flag: "🇸🇳", specialty: "Renal Policy", topic: "Universal Health Coverage and Kidney Disease: A Policy Roadmap", bio: "Dr. Diallo leads WHO Africa's initiative on non-communicable diseases with a focus on CKD burden reduction." },
  { name: "Prof. James Mensah", title: "Director, Korle Bu Renal Unit", country: "Ghana", flag: "🇬🇭", specialty: "Transplantation", topic: "Kidney Transplantation in Ghana: Progress and Challenges", bio: "Prof. Mensah performed Ghana's first live-donor kidney transplant and has trained over 50 transplant surgeons across Africa." },
  { name: "Dr. Fatima Al-Hassan", title: "Chief Nephrologist, Aga Khan University", country: "Kenya", flag: "🇰🇪", specialty: "Paediatric Nephrology", topic: "Childhood CKD: Early Detection Saves Lives", bio: "An internationally recognised expert in paediatric kidney disease, Dr. Al-Hassan has published over 80 peer-reviewed articles." },
  { name: "Prof. David Osei", title: "Dean, UGBS Medical School", country: "Ghana", flag: "🇬🇭", specialty: "Hypertension & CKD", topic: "Hypertension as the Silent Driver of CKD in Africa", bio: "Prof. Osei&apos;s research on hypertension-driven CKD has shaped Ghana&apos;s national screening protocols." },
  { name: "Dr. Chiamaka Eze", title: "Research Lead, APIN Health", country: "Nigeria", flag: "🇳🇬", specialty: "Dialysis Innovation", topic: "Low-Cost Dialysis Solutions for Sub-Saharan Africa", bio: "Dr. Eze is the inventor of an award-winning portable peritoneal dialysis system now deployed in 6 African countries." },
  { name: "Prof. Siham Bouamar", title: "Head of Nephrology, CHU Rabat", country: "Morocco", flag: "🇲🇦", specialty: "Glomerulonephritis", topic: "Autoimmune Nephropathies: Clinical Management Update", bio: "A leading authority on glomerular disease, Prof. Bouamar directs the largest nephrology unit in North Africa." },
  { name: "Dr. Emmanuel Tetteh", title: "CEO, GHS & Deputy Minister of Health", country: "Ghana", flag: "🇬🇭", specialty: "Health Policy", topic: "Ghana's National Kidney Health Strategic Plan 2026–2030", bio: "Dr. Tetteh champions the integration of renal health into Ghana&apos;s universal health coverage agenda." },
  { name: "Prof. Olusegun Awobusuyi", title: "Professor of Medicine, LUTH", country: "Nigeria", flag: "🇳🇬", specialty: "CKD-MBD", topic: "Mineral and Bone Disorder in CKD: Practical Approaches", bio: "Renowned for teaching excellence, Prof. Awobusuyi has trained a generation of nephrologists across West Africa." },
  { name: "Dr. Isabelle Kourouma", title: "Director, Institut Santé-Cœur", country: "Côte d&apos;Ivoire", flag: "🇨🇮", specialty: "Cardiorenal Syndrome", topic: "Managing the Heart-Kidney Axis in Advanced CKD", bio: "Dr. Kourouma leads a multidisciplinary cardiorenal programme serving 12,000 patients annually." },
  { name: "Prof. Njideka Okwu", title: "Founding Chair, African Kidney Foundation", country: "Nigeria", flag: "🇳🇬", specialty: "Patient Advocacy", topic: "Nothing About Us Without Us: Patient Voice in CKD Policy", bio: "Prof. Okwu co-founded the African Kidney Foundation and has been pivotal in shaping patient-centred care frameworks." },
  { name: "Dr. Tendai Mhuka", title: "Head of Nephrology, Parirenyatwa Hospital", country: "Zimbabwe", flag: "🇿🇼", specialty: "HIV-Associated Nephropathy", topic: "HIV Nephropathy in the ART Era: A Southern African Perspective", bio: "A specialist in infectious disease nephrology, Dr. Mhuka manages one of Africa&apos;s largest HIVAN cohorts." },
];

function SpeakerCard({ sp, i }: { sp: typeof speakers[0]; i: number }) {
  const colors = ["#006838", "#DC2626", "#004d2a", "#B91C1C"];
  const bg = colors[i % colors.length];
  const initials = sp.name.split(" ").slice(-2).map(n => n[0]).join("");

  return (
    <article className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Avatar area */}
      <div className="h-44 flex items-center justify-center relative" style={{ background: `linear-gradient(135deg, ${bg}22, ${bg}11)` }}>
        <div className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-black text-white ring-4 ring-white shadow-lg" style={{ background: bg }}>
          {initials}
        </div>
        <span className="absolute top-4 right-4 text-2xl" aria-label={`From ${sp.country}`}>{sp.flag}</span>
      </div>

      {/* Info */}
      <div className="p-6 flex-1 flex flex-col">
        <h2 className="font-black text-foreground text-lg leading-tight">{sp.name}</h2>
        <p className="text-muted text-sm mt-1 leading-snug">{sp.title}</p>
        <span className="inline-block mt-3 text-xs font-bold uppercase tracking-wider bg-primary-light text-primary px-3 py-1 rounded-full self-start">
          {sp.specialty}
        </span>
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-accent font-bold uppercase tracking-wider mb-1">Session Topic</p>
          <p className="text-sm text-foreground font-semibold leading-snug">{sp.topic}</p>
        </div>
        <p className="text-muted text-xs leading-relaxed mt-3 flex-1">{sp.bio}</p>
      </div>
    </article>
  );
}

export default function SpeakersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-conf-dark text-white py-20 px-6" aria-labelledby="speakers-page-heading">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-3">NKHC 2026</p>
          <h1 id="speakers-page-heading" className="text-5xl font-black mb-4">Our Speakers</h1>
          <div className="w-14 h-1 bg-accent rounded-full mx-auto mb-6" aria-hidden="true"/>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            An exceptional faculty of 60+ clinicians, researchers, policy leaders, and advocates from 30+ countries,
            united by a commitment to transforming kidney health across Africa.
          </p>
        </div>
      </section>

      {/* Filter bar placeholder */}
      <div className="bg-surface border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-center">
          <span className="text-sm font-semibold text-muted">Filter by:</span>
          {["All", "Nephrology", "Policy", "Transplantation", "Innovation", "Paediatrics"].map((tag) => (
            <button
              key={tag}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-colors ${
                tag === "All" ? "bg-primary text-white border-primary" : "bg-white text-muted border-border hover:border-primary hover:text-primary"
              }`}
              aria-pressed={tag === "All"}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {speakers.map((sp, i) => (
            <SpeakerCard key={sp.name} sp={sp} i={i}/>
          ))}
        </div>
      </section>

      {/* Submit abstract CTA */}
      <section className="bg-primary-light py-14 px-6 text-center" aria-labelledby="abstract-heading">
        <div className="max-w-2xl mx-auto">
          <h2 id="abstract-heading" className="text-2xl font-black text-foreground mb-3">Want to Present at NKHC 2026?</h2>
          <p className="text-muted mb-6">Submit an abstract for oral or poster presentation. The Scientific Committee will review all submissions.</p>
          <a href="/register" className="inline-block bg-accent hover:bg-accent-dark text-white font-bold px-8 py-3 rounded-full transition-colors">
            Submit Abstract →
          </a>
        </div>
      </section>
    </>
  );
}
