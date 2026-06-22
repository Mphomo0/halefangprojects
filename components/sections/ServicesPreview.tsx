"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Paintbrush,
  Layers,
  Wrench,
  Ruler,
  ArrowUpFromLine,
} from "lucide-react";
import { services } from "@/lib/data";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-7 h-7" />,
  Paintbrush: <Paintbrush className="w-7 h-7" />,
  Roofing: <ArrowUpFromLine className="w-7 h-7" />,
  Layers: <Layers className="w-7 h-7" />,
  Wrench: <Wrench className="w-7 h-7" />,
  Ruler: <Ruler className="w-7 h-7" />,
};

export default function ServicesPreview() {
  return (
    <section className="py-20 lg:py-28 bg-cream">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            title="Our Services"
            subtitle="From concept to completion, we offer a full range of construction services tailored to your needs."
          />
        </motion.div>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card href={`/services/${service.slug}`}>
                <div className="p-6 lg:p-8">
                  <div className="w-14 h-14 rounded-xl bg-accent-light flex items-center justify-center text-accent mb-5">
                    {iconMap[service.icon]}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
