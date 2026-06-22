import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ArrowRight, Check } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} | Halefang Projects`,
    description: service.shortDesc,
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="accent">{service.title}</Badge>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
            {service.title}
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl leading-relaxed">
            {service.description}
          </p>
          <div className="mt-8">
            <Button href="/get-a-quote" size="lg" className="!text-black">
              Get a Free Quote for {service.title.split(" ")[0]}
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="text-2xl font-semibold mb-6">
                What We Offer
              </h2>
              <div className="space-y-3">
                {service.subServices.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent-light flex items-center justify-center mt-0.5 shrink-0">
                      <Check className="w-3 h-3 text-accent" />
                    </div>
                    <span className="text-muted">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-cream rounded-2xl border border-border p-8 lg:p-10">
              <h2 className="text-xl font-semibold mb-4">
                Need {service.title.split(" ")[0]} Services?
              </h2>
              <p className="text-muted text-sm leading-relaxed mb-6">
                Contact us today for a free, no-obligation quote. Our team is
                ready to discuss your project and provide expert advice.
              </p>
              <div className="space-y-4">
                <Button href="/get-a-quote" className="w-full !text-black">
                  Get a Free Quote{" "}
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button href="/contact" variant="outline" className="w-full">
                  Contact Us
                </Button>
              </div>
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-xs text-muted mb-3">Or call us:</p>
                <a
                  href="tel:0121118434"
                  className="text-lg font-semibold text-accent hover:text-accent-dark transition-colors"
                >
                  012 111 8434
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-accent text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-semibold">
            Ready to Get Started?
          </h2>
          <p className="mt-3 text-white/80 max-w-xl mx-auto">
            Let Halefang bring your vision to life. Contact us today.
          </p>
          <div className="mt-6">
            <Button
              href="/get-a-quote"
              className="w-full sm:w-auto bg-white !text-black hover:bg-white/90"
            >
              Get a Free Quote
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
