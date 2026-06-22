"use client";

import { motion } from "framer-motion";

export default function Certifications() {
  return (
    <section className="py-12 lg:py-16 border-b border-border">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
              NHBRC
            </div>
            <div>
              <p className="text-sm font-semibold">NHBRC Registered</p>
              <p className="text-xs text-muted">Building industry regulator</p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-10 bg-border" />

          <div className="flex items-center gap-3">
            <span className="text-2xl">&#127942;</span>
            <div>
              <p className="text-sm font-semibold">Most Popular 2021</p>
              <p className="text-xs text-muted">HomeImprovement4U Award</p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-10 bg-border" />

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <span className="text-accent font-bold text-lg">CC</span>
            </div>
            <div>
              <p className="text-sm font-semibold">Close Corporation</p>
              <p className="text-xs text-muted">Established 2011</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
