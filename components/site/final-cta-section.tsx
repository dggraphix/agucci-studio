"use client";

import { motion } from "framer-motion";

export function FinalCtaSection() {
  return (
    <section className="border-t border-white/[0.06] py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] italic leading-tight text-champagne">
            Ready for your next transformation?
          </h2>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-sand px-7 py-3.5 text-[10.5px] font-semibold uppercase tracking-[0.25em] text-obsidian transition-all duration-300 hover:bg-champagne"
          >
            Book Your Experience
          </a>
        </motion.div>
      </div>
    </section>
  );
}
