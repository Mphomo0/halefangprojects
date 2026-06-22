import type { Metadata } from "next";
import { services } from "@/lib/data";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import {
  Building2,
  Paintbrush,
  Layers,
  Wrench,
  Ruler,
  ArrowUpFromLine,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Halefang Projects",
  description:
    "Explore our full range of construction services including building renovations, painting, roofing, paving, plumbing, and house plans in Gauteng.",
};

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-8 h-8" />,
  Paintbrush: <Paintbrush className="w-8 h-8" />,
  Roofing: <ArrowUpFromLine className="w-8 h-8" />,
  Layers: <Layers className="w-8 h-8" />,
  Wrench: <Wrench className="w-8 h-8" />,
  Ruler: <Ruler className="w-8 h-8" />,
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="accent">Our Services</Badge>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
            Comprehensive Construction{" "}
            <span className="text-accent">Solutions</span>
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl">
            From foundation to finishing, we deliver quality across every trade.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <Card key={service.id} href={`/services/${service.slug}`}>
                <div className="p-8">
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 rounded-xl bg-accent-light flex items-center justify-center text-accent shrink-0">
                      {iconMap[service.icon]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-xl font-semibold mb-2">
                        {service.title}
                      </h2>
                      <p className="text-muted text-sm leading-relaxed">
                        {service.shortDesc}
                      </p>
                      <span className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-accent">
                        Learn more <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
