"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryImages } from "@/data/site-imagery";
import { galleryItems } from "@/data/site-content";

export function GallerySection() {
  const [blonde, brunette, treatment, occasion] = galleryItems;

  return (
    <section id="results" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 xl:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-7 bg-sand/40" />
              <span className="text-[9.5px] uppercase tracking-[0.38em] text-sand/62">
                Results & Gallery
              </span>
            </div>
            <h2 className="max-w-md font-display text-[clamp(2rem,3.5vw,3rem)] italic leading-tight text-champagne">
              The work, without filter.
            </h2>
          </div>
          <p className="max-w-xs text-[14px] leading-[1.8] text-champagne/38 sm:text-right">
            Dimensional colour, polished treatments, and editorial-ready
            finishes from the Agucci chair.
          </p>
        </motion.div>

        {/* Magazine editorial grid — flex layout for reliable heights */}
        <div className="flex flex-col gap-3 lg:h-[72vh] lg:flex-row">
          {/* Left: tall portrait */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
            className="group relative min-h-[55vw] overflow-hidden rounded-3xl border border-white/[0.06] lg:min-h-0 lg:w-[38%]"
          >
            <Image
              src={blonde.image.src}
              alt={blonde.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/18 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="mb-2 text-[9px] uppercase tracking-[0.35em] text-sand/58">
                {blonde.label}
              </p>
              <h3 className="font-display text-[1.75rem] italic leading-tight text-champagne">
                {blonde.title}
              </h3>
            </div>
          </motion.article>

          {/* Right: 2×2 grid */}
          <div className="flex flex-1 flex-col gap-3">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row">
              {/* Brunette */}
              <motion.article
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.07 }}
                className="group relative min-h-[44vw] flex-1 overflow-hidden rounded-3xl border border-white/[0.06] sm:min-h-0"
              >
                <Image
                  src={brunette.image.src}
                  alt={brunette.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/12 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="mb-1.5 text-[9px] uppercase tracking-[0.35em] text-sand/58">
                    {brunette.label}
                  </p>
                  <h3 className="font-display text-xl italic leading-tight text-champagne">
                    {brunette.title}
                  </h3>
                </div>
              </motion.article>

              {/* Editorial text block */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.12 }}
                className="flex flex-col justify-between rounded-3xl border border-white/[0.07] bg-white/[0.025] p-6 sm:w-[38%]"
              >
                <div>
                  <p className="mb-4 text-[9px] uppercase tracking-[0.35em] text-sand/52">
                    The Agucci finish
                  </p>
                  <p className="font-display text-lg italic leading-snug text-champagne/78">
                    &ldquo;From the first consultation to the final reveal.&rdquo;
                  </p>
                </div>
                <a
                  href="#contact"
                  className="group/link mt-6 inline-flex items-center gap-2 text-[9.5px] uppercase tracking-[0.28em] text-sand/55 transition-colors hover:text-sand/85"
                >
                  Book now
                  <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">
                    →
                  </span>
                </a>
              </motion.div>
            </div>

            <div className="flex flex-1 flex-col gap-3 sm:flex-row">
              {/* Treatment */}
              <motion.article
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.15 }}
                className="group relative min-h-[44vw] flex-1 overflow-hidden rounded-3xl border border-white/[0.06] sm:min-h-0"
              >
                <Image
                  src={treatment.image.src}
                  alt={treatment.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/12 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="mb-1.5 text-[9px] uppercase tracking-[0.35em] text-sand/58">
                    {treatment.label}
                  </p>
                  <h3 className="font-display text-xl italic leading-tight text-champagne">
                    {treatment.title}
                  </h3>
                </div>
              </motion.article>

              {/* Occasion */}
              <motion.article
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.2 }}
                className="group relative min-h-[44vw] overflow-hidden rounded-3xl border border-white/[0.06] sm:min-h-0 sm:w-[38%]"
              >
                <Image
                  src={occasion.image.src}
                  alt={occasion.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/12 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="mb-1.5 text-[9px] uppercase tracking-[0.35em] text-sand/58">
                    {occasion.label}
                  </p>
                  <h3 className="font-display text-xl italic leading-tight text-champagne">
                    {occasion.title}
                  </h3>
                </div>
              </motion.article>
            </div>
          </div>
        </div>

        {/* Before / After transformation strip */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="mt-3 grid grid-cols-2 gap-3"
        >
          {[
            {
              img: galleryImages.transformationBefore,
              label: "Before",
              title: "Consultation vision",
              desc: "Where the conversation starts.",
            },
            {
              img: galleryImages.transformationAfter,
              label: "After",
              title: "The Agucci finish",
              desc: "Elevated. Polished. Yours.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.06]"
            >
              <div className="relative h-52 sm:h-72">
                <Image
                  src={item.img.src}
                  alt={item.img.alt}
                  fill
                  sizes="50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/12 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="mb-1.5 text-[9px] uppercase tracking-[0.35em] text-sand/62">
                    {item.label}
                  </p>
                  <h3 className="font-display text-xl italic leading-tight text-champagne sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-champagne/45">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
