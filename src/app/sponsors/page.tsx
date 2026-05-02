import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sponsors & Partners | NephroGhana Kidney Health Conference 2026",
};

const tiers = [
  {
    id: "platinum", label: "Platinum Partner", color: "from-yellow-400 to-yellow-600", border: "border-yellow-400",
    price: "$25,000+",
    benefits: [
      "Exclusive branding on all conference materials & website",
      "Premium exhibition stand (6×6 m) in prime location",
      "10 delegate passes included",
      "Speaking slot in plenary session",
      "Full-page ad in programme booklet",
      "Logo on event backdrop and stage",
      "VIP dinner seats (10)",
      "Social media campaign inclusion",
    ],
    sponsors: ["NephroTech Africa", "Ghana Health Service"],
  },
  {
    id: "gold", label: "Gold Sponsor", color: "from-yellow-300 to-yellow-500", border: "border-yellow-300",
    price: "$12,000",
    benefits: [
      "Premium exhibition stand (4×4 m)",
      "6 delegate passes",
      "Panel speaking opportunity",
      "Half-page ad in programme booklet",
      "Logo on event backdrop",
      "VIP dinner seats (4)",
      "Social media feature post",
    ],
    sponsors: ["Fresenius Medical", "Novartis Ghana", "AstraZeneca"],
  },
  {
    id: "silver", label: "Silver Sponsor", color: "from-gray-300 to-gray-400", border: "border-gray-400",
    price: "$6,000",
    benefits: [
      "Standard exhibition stand (3×3 m)",
      "4 delegate passes",
      "Quarter-page ad in programme booklet",
      "Logo on conference website",
      "Brand mention in opening remarks",
    ],
    sponsors: ["Korle Bu Teaching Hospital", "World Kidney Fund", "USAID"],
  },
  {
    id: "bronze", label: "Bronze Sponsor", color: "from-orange-400 to-orange-600", border: "border-orange-400",
    price: "$3,000",
    benefits: [
      "Small exhibition table",
      "2 delegate passes",
      "Logo on conference website",
      "Brochure distribution at event",
    ],
    sponsors: ["Philips Healthcare", "Roche Diagnostics", "MedEquip Ghana", "LabAfrica"],
  },
];

const mediaPartners = ["KidneyTV Africa", "Ghana Health News", "The Lancet – Africa Edition", "BMJ Open"];
const supportingOrgs = ["International Society of Nephrology", "African Association of Nephrology", "WHO Ghana", "Ghana Nurses Association"];

export default function SponsorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-conf-dark text-white py-20 px-6" aria-labelledby="sponsors-page-heading">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-accent text-sm font-bold uppercase tracking-widest mb-3">Partner with Us</p>
          <h1 id="sponsors-page-heading" className="text-5xl font-black mb-4">Sponsors & Partners</h1>
          <div className="w-14 h-1 bg-accent rounded-full mx-auto mb-6" aria-hidden="true"/>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Position your organisation at the heart of Africa&apos;s most influential kidney health event.
            Reach 500+ decision-makers, clinicians, and policymakers from 30+ countries.
          </p>
          <a href="/register" className="inline-block mt-8 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-3 rounded-full transition-colors">
            Enquire About Sponsorship →
          </a>
        </div>
      </section>

      {/* Why sponsor */}
      <section className="max-w-7xl mx-auto px-6 py-16" aria-labelledby="why-sponsor-heading">
        <h2 id="why-sponsor-heading" className="text-3xl font-black text-center text-foreground mb-10">Why Sponsor NKHC 2026?</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { icon: "🎯", title: "Targeted Reach", desc: "Connect directly with 500+ nephrology professionals, health ministry officials, and healthcare procurement leads." },
            { icon: "🌍", title: "Pan-African Exposure", desc: "Gain brand visibility across 30+ African nations through on-site branding, digital channels, and media coverage." },
            { icon: "🤝", title: "Thought Leadership", desc: "Align your brand with cutting-edge science and patient-centred innovation in one of Africa's fastest-growing health segments." },
          ].map((item) => (
            <article key={item.title} className="bg-primary-light rounded-2xl p-8 text-center">
              <div className="text-4xl mb-3" role="img" aria-label={item.title}>{item.icon}</div>
              <h3 className="font-bold text-foreground text-lg mb-2">{item.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section className="bg-surface py-16 px-6" aria-labelledby="tiers-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="tiers-heading" className="text-3xl font-black text-center text-foreground mb-12">Sponsorship Packages</h2>
          <div className="space-y-10">
            {tiers.map((tier) => (
              <article key={tier.id} className={`bg-white rounded-2xl border-l-4 ${tier.border} shadow-sm overflow-hidden`}>
                <div className={`bg-gradient-to-r ${tier.color} px-8 py-5 flex items-center justify-between`}>
                  <div>
                    <h3 className="text-xl font-black text-white">{tier.label}</h3>
                    <p className="text-white/80 text-sm font-semibold mt-0.5">Investment from {tier.price}</p>
                  </div>
                  <a href="/register" className="bg-white text-foreground font-bold px-5 py-2 rounded-full text-sm hover:bg-opacity-90 transition-colors">
                    Enquire
                  </a>
                </div>
                <div className="p-8 grid md:grid-cols-2 gap-8">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-muted mb-4">What&apos;s Included</p>
                    <ul className="space-y-2" role="list">
                      {tier.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                          <svg className="w-4 h-4 text-primary mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                          </svg>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-muted mb-4">Current {tier.label}s</p>
                    <div className="flex flex-wrap gap-3">
                      {tier.sponsors.map((s) => (
                        <div key={s} className="bg-surface border border-border rounded-xl px-5 py-3 font-bold text-foreground text-sm">
                          {s}
                        </div>
                      ))}
                      <div className="border-2 border-dashed border-border rounded-xl px-5 py-3 text-muted text-sm font-semibold">
                        Your Organisation
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Media & Supporting */}
      <section className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-12" aria-labelledby="partners-heading">
        <div>
          <h2 id="partners-heading" className="text-2xl font-black text-foreground mb-6">Media Partners</h2>
          <div className="flex flex-wrap gap-3">
            {mediaPartners.map((p) => (
              <div key={p} className="bg-surface border border-border rounded-xl px-5 py-3 font-semibold text-sm text-foreground">{p}</div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-black text-foreground mb-6">Supporting Organisations</h2>
          <div className="flex flex-wrap gap-3">
            {supportingOrgs.map((p) => (
              <div key={p} className="bg-primary-light border border-primary/20 rounded-xl px-5 py-3 font-semibold text-sm text-primary">{p}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
