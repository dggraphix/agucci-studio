"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { serviceCategories } from "@/data/site-content";

export function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-28">
      {/* Section header */}
      <div className="mx-auto mb-14 max-w-[1440px] px-6 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-7 bg-sand/40" />
              <span className="text-[9.5px] uppercase tracking-[0.38em] text-sand/62">
                Services
              </span>
            </div>
            <h2 className="max-w-lg font-display text-[clamp(2rem,3.5vw,3rem)] italic leading-tight text-champagne">
              A full beauty menu,
              <br />
              presented with polish.
            </h2>
          </div>
          <a
            href="#contact"
            className="group hidden items-center gap-2.5 text-[10.5px] uppercase tracking-[0.25em] text-champagne/38 transition-colors hover:text-champagne/68 sm:flex"
          >
            Book a Consultation
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>

      {/* Top rule */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 xl:px-16">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      </div>

      {/* Editorial numbered bands */}
      {serviceCategories.map((service, index) => {
        const isOdd = index % 2 === 1;
        return (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75 }}
            className="editorial-band"
          >
            <div className="mx-auto max-w-[1440px] px-6 lg:px-12 xl:px-16">
              <div
                className={`flex min-h-[26rem] flex-col lg:flex-row lg:items-stretch ${
                  isOdd ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content side */}
                <div className="relative flex flex-1 flex-col justify-center py-10 lg:px-12 xl:px-16">
                  {/* Ghost number */}
                  <span className="pointer-events-none absolute right-4 top-6 select-none font-display text-[5.5rem] leading-none text-champagne/[0.045] lg:text-[7rem]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="mb-4 text-[9px] uppercase tracking-[0.38em] text-sand/55">
                    {service.eyebrow}
                  </p>
                  <h3 className="mb-5 font-display text-[clamp(1.8rem,2.8vw,2.6rem)] italic leading-tight text-champagne">
                    {service.title}
                  </h3>
                  <p className="mb-7 max-w-[440px] text-[14.5px] leading-[1.9] text-champagne/48">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-white/[0.07] px-3.5 py-1.5 text-[9.5px] uppercase tracking-[0.18em] text-champagne/42"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Vertical rule (desktop) */}
                <div className="hidden w-px bg-white/[0.06] lg:block" />

                {/* Image side */}
                <div className="group relative h-64 overflow-hidden lg:h-auto lg:w-[42%]">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                      service.image.objectPosition ?? ""
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
}
