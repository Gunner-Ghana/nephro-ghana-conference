"use client";
import { useState } from "react";

const packages = [
  {
    id: "delegate",
    label: "Full Delegate",
    price: "$450",
    earlyBird: "$299",
    popular: true,
    includes: [
      "All 3-day plenary sessions",
      "Workshop access (2 of your choice)",
      "Conference dinner & networking",
      "Programme booklet & materials",
      "Certificate of attendance (CPD)",
      "Delegate networking app access",
    ],
  },
  {
    id: "student",
    label: "Student / Trainee",
    price: "$150",
    earlyBird: "$99",
    popular: false,
    includes: [
      "All 3-day plenary sessions",
      "1 workshop access",
      "Welcome reception",
      "Programme booklet",
      "Certificate of attendance",
    ],
  },
  {
    id: "virtual",
    label: "Virtual Attendance",
    price: "$120",
    earlyBird: "$79",
    popular: false,
    includes: [
      "Live stream of all plenaries",
      "On-demand recordings (30 days)",
      "Digital programme materials",
      "Virtual networking lounge",
      "Digital certificate",
    ],
  },
  {
    id: "group",
    label: "Group (5+)",
    price: "From $350/pp",
    earlyBird: "From $229/pp",
    popular: false,
    includes: [
      "All full-delegate benefits",
      "Dedicated group coordinator",
      "Group exhibition visit",
      "Reserved seating block",
      "Invoice-based payment",
    ],
  },
];

export default function RegisterPage() {
  const [selected, setSelected] = useState("delegate");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section
        className="text-white py-20 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg,#DC2626 0%,#B91C1C 40%,#006838 100%)" }}
        aria-labelledby="register-heading"
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg width="100%" height="100%"><defs><pattern id="rdots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="rgba(255,255,255,0.07)"/></pattern></defs><rect width="100%" height="100%" fill="url(#rdots)"/></svg>
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-white/70 text-sm font-bold uppercase tracking-widest mb-3">Early-Bird Closes 31 July 2026</p>
          <h1 id="register-heading" className="text-5xl font-black mb-4">Register for NKHC 2026</h1>
          <div className="w-14 h-1 bg-white/50 rounded-full mx-auto mb-6" aria-hidden="true"/>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            15 – 17 October 2026 · Accra International Conference Centre, Ghana
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-7xl mx-auto px-6 py-16" aria-labelledby="packages-heading">
        <h2 id="packages-heading" className="text-3xl font-black text-center text-foreground mb-3">Choose Your Package</h2>
        <p className="text-center text-muted text-sm mb-10">Save up to 35% with early-bird pricing — valid until 31 July 2026</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              onClick={() => setSelected(pkg.id)}
              className={`relative rounded-2xl border-2 p-6 cursor-pointer transition-all duration-200 ${
                selected === pkg.id
                  ? "border-primary bg-primary-light shadow-lg scale-[1.02]"
                  : "border-border bg-white hover:border-primary/50"
              }`}
              aria-selected={selected === pkg.id}
              role="option"
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-black px-4 py-1 rounded-full whitespace-nowrap">
                  Most Popular
                </span>
              )}
              {selected === pkg.id && (
                <div className="absolute top-4 right-4 w-5 h-5 bg-primary rounded-full flex items-center justify-center" aria-hidden="true">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                </div>
              )}
              <h3 className="font-black text-foreground text-base mb-3">{pkg.label}</h3>
              <p className="text-3xl font-black text-primary mb-0.5">{pkg.earlyBird}</p>
              <p className="text-muted text-xs line-through mb-4">{pkg.price} standard rate</p>
              <ul className="space-y-1.5" role="list">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-foreground">
                    <svg className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Registration form */}
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <div className="bg-primary-light border border-primary rounded-2xl p-10 text-center" role="alert">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
              </div>
              <h2 className="text-2xl font-black text-foreground mb-2">Registration Received!</h2>
              <p className="text-muted">Thank you. A confirmation email will be sent within 24 hours with your invoice and delegate pack details.</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-border shadow-sm p-8 space-y-6"
              noValidate
              aria-labelledby="form-heading"
            >
              <h2 id="form-heading" className="text-xl font-black text-foreground">
                Delegate Information
                <span className="ml-2 text-xs font-semibold bg-primary-light text-primary px-3 py-1 rounded-full align-middle">
                  {packages.find(p => p.id === selected)?.label}
                </span>
              </h2>

              <fieldset className="space-y-4">
                <legend className="text-sm font-bold uppercase tracking-wider text-muted mb-3">Personal Details</legend>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-semibold text-foreground mb-1">First Name <span className="text-accent" aria-hidden="true">*</span></label>
                    <input id="first-name" type="text" required aria-required="true" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Kwame"/>
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-sm font-semibold text-foreground mb-1">Last Name <span className="text-accent" aria-hidden="true">*</span></label>
                    <input id="last-name" type="text" required aria-required="true" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Mensah"/>
                  </div>
                </div>
                <div>
                  <label htmlFor="reg-email" className="block text-sm font-semibold text-foreground mb-1">Email Address <span className="text-accent" aria-hidden="true">*</span></label>
                  <input id="reg-email" type="email" required aria-required="true" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="kwame@hospital.gh"/>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-1">Phone Number</label>
                  <input id="phone" type="tel" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="+233 244 000 000"/>
                </div>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="text-sm font-bold uppercase tracking-wider text-muted mb-3">Professional Details</legend>
                <div>
                  <label htmlFor="organisation" className="block text-sm font-semibold text-foreground mb-1">Organisation / Institution <span className="text-accent" aria-hidden="true">*</span></label>
                  <input id="organisation" type="text" required aria-required="true" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Korle Bu Teaching Hospital"/>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="role" className="block text-sm font-semibold text-foreground mb-1">Professional Role</label>
                    <select id="role" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground bg-white">
                      <option value="">Select role</option>
                      <option>Nephrologist</option>
                      <option>Renal Nurse</option>
                      <option>General Physician</option>
                      <option>Researcher</option>
                      <option>Policymaker</option>
                      <option>Industry Representative</option>
                      <option>Student / Trainee</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-sm font-semibold text-foreground mb-1">Country <span className="text-accent" aria-hidden="true">*</span></label>
                    <input id="country" type="text" required aria-required="true" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Ghana"/>
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-sm font-bold uppercase tracking-wider text-muted mb-3">Dietary & Access Needs</legend>
                <div>
                  <label htmlFor="dietary" className="block text-sm font-semibold text-foreground mb-1">Dietary Requirements</label>
                  <input id="dietary" type="text" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. Vegetarian, Halal, None"/>
                </div>
                <div className="mt-4">
                  <label htmlFor="access" className="block text-sm font-semibold text-foreground mb-1">Accessibility Requirements</label>
                  <input id="access" type="text" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. Wheelchair access, Sign language"/>
                </div>
              </fieldset>

              <div className="flex items-start gap-3">
                <input id="terms" type="checkbox" required aria-required="true" className="mt-1 w-4 h-4 accent-primary"/>
                <label htmlFor="terms" className="text-sm text-muted">
                  I agree to the <a href="#" className="text-primary underline">Terms & Conditions</a> and confirm that my information is correct.
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-dark text-white font-black py-4 rounded-xl text-base transition-colors"
              >
                Complete Registration →
              </button>

              <p className="text-xs text-muted text-center">
                You will receive an invoice within 24 hours. For group bookings or invoicing, email{" "}
                <a href="mailto:conference@nephroghana.com" className="text-primary hover:underline">conference@nephroghana.com</a>
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
