import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Badge from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Contact Us | Halefang Projects",
  description:
    "Get in touch with Halefang Constructions & Projects. Call us, email us, or visit our office in Germiston, Gauteng.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="accent">Contact Us</Badge>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
            Get in{" "}
            <span className="text-accent">Touch</span>
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl">
            Ready to start your project? Reach out to us today.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="text-2xl font-semibold mb-8">
                Send Us a Message
              </h2>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="Your phone number"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm"
                  >
                    <option value="">Select a service...</option>
                    <option value="construction">Construction & Renovations</option>
                    <option value="painting">Painting</option>
                    <option value="roofing">Roofing & Ceiling</option>
                    <option value="paving">Paving & Flooring</option>
                    <option value="plumbing">Plumbing</option>
                    <option value="house-plans">House Plans</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-3.5 bg-accent text-white font-medium rounded-xl hover:bg-accent-dark transition-colors"
                >
                  Send Message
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

            <div>
              <h2 className="text-2xl font-semibold mb-8">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Phone</p>
                    <a
                      href="tel:0121118434"
                      className="text-muted hover:text-accent transition-colors"
                    >
                      012 111 8434
                    </a>
                    <br />
                    <a
                      href="tel:0733678292"
                      className="text-muted hover:text-accent transition-colors"
                    >
                      073 367 8292
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Email</p>
                    <a
                      href="mailto:info@halefangprojects.co.za"
                      className="text-muted hover:text-accent transition-colors"
                    >
                      info@halefangprojects.co.za
                    </a>
                    <br />
                    <a
                      href="mailto:recruit@halefangprojects.co.za"
                      className="text-muted hover:text-accent transition-colors text-sm"
                    >
                      recruit@halefangprojects.co.za (Job applications)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Address</p>
                    <p className="text-muted">
                      4754/7 Luthando Street, Ext 21
                      <br />
                      Rooderkopp, Germiston
                      <br />
                      Gauteng, 1401
                      <br />
                      South Africa
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center text-accent shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">Working Hours</p>
                    <div className="text-muted text-sm space-y-1">
                      <p>Mon &ndash; Fri: 8:00 AM &ndash; 5:00 PM</p>
                      <p>Saturday: 8:00 AM &ndash; 1:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 rounded-2xl bg-cream border border-border">
                <h3 className="font-semibold mb-2">Job Applications</h3>
                <p className="text-sm text-muted">
                  Submit your CV and applications to{" "}
                  <a
                    href="mailto:recruit@halefangprojects.co.za"
                    className="text-accent hover:underline"
                  >
                    recruit@halefangprojects.co.za
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
