import type { Metadata } from "next";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Testimonials | Halefang Projects",
  description:
    "Hear from our satisfied clients across Gauteng. Read reviews and testimonials for Halefang Constructions & Projects.",
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="accent">Testimonials</Badge>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
            What Our Clients{" "}
            <span className="text-accent">Say</span>
          </h1>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-border p-6 lg:p-8"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < item.rating
                          ? "fill-accent text-accent"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-muted text-sm leading-relaxed mb-6">
                  &ldquo;{item.content}&rdquo;
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="text-xs text-muted">{item.role}</p>
                  {item.project && (
                    <p className="text-xs text-accent mt-1">
                      Project: {item.project}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection light />
    </>
  );
}
