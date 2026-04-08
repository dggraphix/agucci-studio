"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { heroImages } from "@/data/site-imagery";

const TICKER_ITEMS = [
  "LUXURY HAIR",
  "COLOUR ARTISTRY",
  "BALAYAGE",
  "KERATIN TREATMENTS",
  "BLONDING",
  "MAKEUP ARTISTRY",
  "OCCASION BEAUTY",
  "AGUCCI STUDIO",
];

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Mobile: background image */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={heroImages.primary.src}
          alt={heroImages.primary.alt}
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/55 to-obsidian/90" />
      </div>

      {/* Desktop: split panels */}
      <div className="absolute inset-0 hidden lg:grid lg:grid-cols-[45%_55%]">
        <div className="bg-obsidian" />
        <div className="relative overflow-hidden">
          <motion.div style={{ y: imageY }} className="absolute inset-0 scale-[1.08]">
            <Image
              src={heroImages.primary.src}
              alt={heroImages.primary.alt}
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/22 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/28 via-transparent to-obsidian/65" />
          </motion.div>
        </div>
      </div>

      {/* Content layer */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col px-6 pt-24 lg:px-12 xl:px-16">
        <motion.div style={{ y: contentY }} className="flex flex-1 items-center">
          <div className="w-full lg:max-w-[52%]">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mb-10 flex items-center gap-3"
            >
              <div className="h-px w-7 bg-sand/45" />
              <span className="text-[9.5px] uppercase tracking-[0.38em] text-sand/65">
                Mississauga&apos;s Premier Studio · Est. 2003
              </span>
            </motion.div>

            {/* Headline — italic serif + light sans */}
            <div className="mb-10">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "102%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.05, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[clamp(3.6rem,7vw,6.5rem)] italic leading-[1.0] text-champagne"
                >
                  Beautifully
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: "102%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.05, delay: 0.67, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[clamp(3.6rem,7vw,6.5rem)] font-extralight leading-[1.0] text-champagne/32"
                >
                  personal.
                </motion.div>
              </div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.88 }}
              className="mb-10 max-w-[390px] text-[15px] leading-[1.9] text-champagne/48"
            >
              Luxury hair, colour, and beauty designed around who you are.
              Every visit begins with a conversation.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.02 }}
              className="mb-14 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="rounded-full bg-sand px-7 py-3.5 text-[10.5px] font-semibold uppercase tracking-[0.25em] text-obsidian transition-all duration-300 hover:bg-champagne"
              >
                Book Consultation
              </a>
              <a
                href="#services"
                className="group flex items-center gap-2.5 text-[10.5px] uppercase tracking-[0.25em] text-champagne/40 transition-colors hover:text-champagne/70"
              >
                Explore Services
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.22 }}
              className="flex items-center"
            >
              {[
                { val: "20+", label: "Years" },
                { val: "Expert", label: "Styling" },
                { val: "Consult-first", label: "Always" },
              ].map((s, i) => (
                <div key={i} className="flex items-center">
                  {i > 0 && <div className="mx-6 h-6 w-px bg-white/10" />}
                  <div>
                    <div className="font-display text-xl italic leading-tight text-champagne/80">
                      {s.val}
                    </div>
                    <div className="text-[9px] uppercase tracking-[0.22em] text-champagne/28">
                      {s.label}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom spacer for marquee */}
        <div className="h-12" />
      </div>

      {/* Floating card (desktop) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.38 }}
        className="absolute bottom-20 right-8 z-20 hidden w-56 lg:block xl:right-14"
      >
        <div className="rounded-2xl border border-white/[0.09] bg-obsidian/78 p-5 backdrop-blur-xl">
          <p className="mb-2 text-[9px] uppercase tracking-[0.3em] text-sand/55">
            Studio promise
          </p>
          <p className="text-[12.5px] leading-[1.75] text-champagne/68">
            &ldquo;Every appointment begins with listening — never
            assumptions.&rdquo;
          </p>
        </div>
      </motion.div>

      {/* Marquee ticker */}
      <div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-t border-white/[0.05] bg-obsidian/90 backdrop-blur-sm">
        <div className="flex animate-marquee whitespace-nowrap py-3">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center">
              <span className="px-7 text-[9px] uppercase tracking-[0.42em] text-champagne/30">
                {item}
              </span>
              <span className="text-[7px] text-sand/22">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
