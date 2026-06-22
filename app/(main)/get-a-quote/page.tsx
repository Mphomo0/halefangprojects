import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import { Phone, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Get a Free Quote | Halefang Projects",
  description:
    "Request a free, no-obligation quote for your construction, renovation, or design project in Gauteng.",
};

export default function QuotePage() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="accent">Free Quote</Badge>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
            Get a Free{" "}
            <span className="text-accent">Quote</span>
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl">
            Tell us about your project and we&apos;ll get back to you with a
            no-obligation quote within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
            <div className="lg:col-span-3">
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Phone Number <span className="text-accent">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      placeholder="Your phone number"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Service Needed <span className="text-accent">*</span>
                    </label>
                    <select
                      id="service"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                    >
                      <option value="">Select a service...</option>
                      <option value="construction">
                        Construction & Renovations
                      </option>
                      <option value="painting">Painting</option>
                      <option value="roofing">Roofing & Ceiling</option>
                      <option value="paving">Paving & Flooring</option>
                      <option value="plumbing">Plumbing</option>
                      <option value="house-plans">House Plans</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    placeholder="e.g. Germiston, Pretoria, Johannesburg"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="budget"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                  >
                    <option value="">Select range...</option>
                    <option value="under-50k">Under R50,000</option>
                    <option value="50k-100k">R50,000 &ndash; R100,000</option>
                    <option value="100k-250k">R100,000 &ndash; R250,000</option>
                    <option value="250k-500k">R250,000 &ndash; R500,000</option>
                    <option value="500k-1m">R500,000 &ndash; R1,000,000</option>
                    <option value="over-1m">Over R1,000,000</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Describe your project in detail..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-3.5 bg-accent text-black font-medium rounded-xl hover:bg-accent-dark transition-colors inline-flex items-center justify-center gap-2"
                >
                  Get My Free Quote <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-muted text-center">
                  This is a placeholder form. Email us directly at{" "}
                  <a
                    href="mailto:info@halefangprojects.co.za"
                    className="text-accent hover:underline"
                  >
                    info@halefangprojects.co.za
                  </a>
                </p>
              </form>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-cream rounded-2xl border border-border p-8 lg:p-10 sticky top-28">
                <h3 className="text-xl font-semibold mb-4">
                  Why Get a Quote From Us?
                </h3>
                <ul className="space-y-4">
                  {[
                    "Free, no-obligation estimates",
                    "Response within 24 hours",
                    "Detailed project breakdown",
                    "NHBRC registered & insured",
                    "14+ years of experience",
                    "Quality guaranteed",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <span className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mt-0.5 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm font-medium mb-2">
                    Prefer to call?
                  </p>
                  <a
                    href="tel:0121118434"
                    className="flex items-center gap-2 text-lg font-semibold text-accent hover:text-accent-dark transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    012 111 8434
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
