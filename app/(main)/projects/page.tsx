import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/data";
import Badge from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Our Projects | Halefang Projects",
  description:
    "Browse our portfolio of construction, renovation, and design projects across Gauteng, South Africa.",
};

export default function ProjectsPage() {
  const categories = [...new Set(projects.map((p) => p.category))];

  return (
    <>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-cream">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="accent">Our Portfolio</Badge>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl">
            Projects We&apos;ve{" "}
            <span className="text-accent">Delivered</span>
          </h1>
          <p className="mt-4 text-lg text-muted max-w-2xl">
            A showcase of our work across Gauteng.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <span
                key={cat}
                className="px-4 py-2 text-sm font-medium bg-accent text-white rounded-lg"
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group block"
              >
                <div className="relative h-72 rounded-2xl overflow-hidden bg-cream">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-2.5 py-1 text-xs font-medium bg-accent text-white rounded-md mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/70">{project.location}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
