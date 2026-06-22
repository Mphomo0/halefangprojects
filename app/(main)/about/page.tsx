import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About Us | Halefang Projects",
  description:
    "Learn about Halefang Constructions & Projects — our philosophy, mission, and commitment to quality construction in Gauteng since 2011.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="accent" >About Us</Badge>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
              Building Gauteng Since{" "}
              <span className="text-accent">2011</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Our Philosophy</h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  At Halefang Construction, we strongly believe that business
                  growth is a boon to job creation and economic growth in South
                  Africa. We aim to be amongst the pioneers in the quest for
                  changing the status quo and breaking new grounds.
                </p>
                <p>
                  We believe that small and medium enterprises are the answer
                  to sustained economic growth for ALL South Africans. Our
                  philosophy is to provide the best possible business practice
                  and customer service levels linked to client budget
                  constraints.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Our mission is to exceed clients&apos; expectations by
                  providing superior levels of service and products while
                  adding value to our clients&apos; business needs.
                </p>
                <p>
                  Our long term goals are to stimulate job creation and hence
                  contribute to the economic prosperity of South Africa. We
                  continue to target the corporate business sectors to ensure
                  long term sustainable growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Why Choose Halefang?"
            subtitle="We take pride in our workmanship and deliver on time, every time."
          />
          <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "14+ Years Experience",
                desc: "Decades of hands-on experience in the construction industry across Gauteng.",
              },
              {
                title: "Quality Workmanship",
                desc: "We are proud of our work and take pride in what we do. No job is too small.",
              },
              {
                title: "Client Focused",
                desc: "We supply all required services on time with ease, always exceeding expectations.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-border p-8"
              >
                <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection light title="Let's Build Together" subtitle="Contact us today to discuss your project. No job is too big or too small." />
    </>
  );
}
