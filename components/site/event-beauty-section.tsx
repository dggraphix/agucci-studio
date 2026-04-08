"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { eventBeautyImage } from "@/data/site-imagery";
import { eventBeautyPoints } from "@/data/site-content";

export function EventBeautySection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      {/* Full-bleed background image */}
      <Image
        src={eventBeautyImage.src}
        alt={eventBeautyImage.alt}
        fill
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/65 via-obsidian/52 to-obsidian/82" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/38 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-[1440px] flex-col justify-center px-6 py-24 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[600px]"
        >
          {/* Eyebrow */}
          <div className="mb-8 flex items-center gap-3">
            <div className="h-px w-7 bg-sand/45" />
            <span className="text-[9.5px] uppercase tracking-[0.38em] text-sand/68">
              Event Beauty
            </span>
          </div>

          {/* Headline */}
          <h2 className="mb-8 font-display text-[clamp(2.8rem,5vw,5rem)] italic leading-[1.06] text-champagne">
            For moments that deserve a polished finish.
          </h2>

          {/* Description */}
          <p className="mb-10 text-[15px] leading-[1.9] text-champagne/52">
            Weddings, celebrations, and milestone events styled with the same
            luxury intention as every other Agucci appointment — just with more
            to celebrate.
          </p>

          {/* Service points */}
          <ul className="mb-12 space-y-4">
            {eventBeautyPoints.map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                className="flex items-start gap-3"
              >
                <span className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-sand/55" />
                <span className="text-[14px] leading-[1.8] text-champagne/62">
                  {point}
                </span>
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#contact"
            className="inline-block rounded-full border border-sand/30 bg-sand/[0.1] px-7 py-3.5 text-[10.5px] uppercase tracking-[0.25em] text-sand backdrop-blur-sm transition-all duration-300 hover:border-sand/50 hover:bg-sand/[0.18]"
          >
            Book Event Beauty
          </a>
        </motion.div>
      </div>
    </section>
  );
}
