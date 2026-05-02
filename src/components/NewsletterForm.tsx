"use client";
export function NewsletterForm() {
  return (
    <form
      className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
      onSubmit={(e) => e.preventDefault()}
      aria-label="Newsletter signup"
    >
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <input
        id="nl-email"
        type="email"
        required
        placeholder="your@email.com"
        className="flex-1 px-4 py-3 rounded-full border border-border bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        aria-required="true"
      />
      <button
        type="submit"
        className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-full text-sm transition-colors shrink-0"
      >
        Subscribe
      </button>
    </form>
  );
}
