"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { aboutImage } from "@/data/site-imagery";

const stats = [
  { value: "20+", label: "Years in Mississauga" },
  { value: "5k+", label: "Guests served" },
  { value: "100%", label: "Consult-first" },
];

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden">
      <div className="grid min-h-[88vh] lg:grid-cols-[55%_45%]">
        {/* Left: Full-bleed image */}
        <div className="relative min-h-[55vh] overflow-hidden lg:min-h-0">
          <motion.div
            style={{ y: imageY }}
            className="absolute inset-0 scale-[1.08]"
          >
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            {/* Blend with right panel */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-obsidian/35 lg:to-obsidian/50" />
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/22 via-transparent to-obsidian/55 lg:hidden" />
          </motion.div>
        </div>

        {/* Right: Content */}
        <div className="relative flex flex-col justify-center overflow-hidden bg-obsidian px-8 py-16 lg:px-12 lg:py-24 xl:px-16">
          {/* Oversized "20+" ghost number */}
          <span className="pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 select-none font-display text-[11rem] leading-none text-champagne/[0.04] xl:text-[15rem]">
            20+
          </span>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-[480px]"
          >
            {/* Eyebrow */}
            <div className="mb-8 flex items-center gap-3">
              <div className="h-px w-7 bg-sand/40" />
              <span className="text-[9.5px] uppercase tracking-[0.38em] text-sand/62">
                Our story
              </span>
            </div>

            {/* Heading */}
            <h2 className="mb-8 font-display text-[clamp(2.4rem,4vw,3.8rem)] italic leading-[1.08] text-champagne">
              A salon built on conversation.
            </h2>

            {/* Body copy */}
            <p className="mb-5 text-[15px] leading-[1.9] text-champagne/50">
              Since 2003, Agucci Studio has served Mississauga clients with a
              warm, consultative approach — treating every appointment as a
              personal collaboration, not a transaction.
            </p>
            <p className="mb-12 text-[15px] leading-[1.9] text-champagne/36">
              Whether it&apos;s dimensional colour, restorative treatments, or
              occasion styling, every service starts with listening.
            </p>

            {/* Stats */}
            <div className="mb-12 flex items-start">
              {stats.map((s, i) => (
                <div key={i} className="flex items-stretch">
                  {i > 0 && (
                    <div className="mx-7 mt-1 w-px self-stretch bg-white/[0.08]" />
                  )}
                  <div>
                    <div className="font-display text-[1.9rem] italic leading-tight text-champagne/88">
                      {s.value}
                    </div>
                    <div className="mt-1 text-[9px] uppercase tracking-[0.22em] text-champagne/32">
                      {s.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pull quote */}
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6">
              <p className="font-display text-[1.2rem] italic leading-snug text-champagne/72">
                &ldquo;Luxury should feel personal, not intimidating.&rdquo;
              </p>
              <p className="mt-3 text-[9px] uppercase tracking-[0.28em] text-sand/48">
                Agucci Studio
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
