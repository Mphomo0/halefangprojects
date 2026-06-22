"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90dvh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1600&q=80"
          alt="Construction site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/60" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center px-3 py-1 text-xs font-medium text-accent bg-white/10 border border-white/20 rounded-full mb-6">
              NHBRC Registered &bull; Est. 2011
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tighter leading-none text-balance text-white"
          >
            Building Your Vision{" "}
            <span className="text-accent">With Excellence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl leading-relaxed text-white/80 max-w-[65ch] mx-auto"
          >
            Halefang Constructions & Projects delivers premium construction,
            renovations, and design services across Gauteng. From concept to
            completion, we exceed expectations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button href="/get-a-quote" size="lg" className="w-full sm:w-auto !text-white">
              Get a Free Quote
            </Button>
            <Button href="/projects" variant="outline" size="lg" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10">
              View Our Projects
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex items-center justify-center gap-6 text-sm text-white/70"
          >
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-accent" />
              </span>
              Quality Guaranteed
            </span>
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-accent" />
              </span>
              On Time Delivery
            </span>
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-accent" />
              </span>
              NHBRC Registered
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
