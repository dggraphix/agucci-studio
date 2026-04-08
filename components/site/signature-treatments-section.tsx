"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { signatureTreatments } from "@/data/site-content";

export function SignatureTreatmentsSection() {
  return (
    <section id="treatments" className="py-20 sm:py-28">
      {/* Header */}
      <div className="mx-auto mb-12 max-w-[1440px] px-6 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <div className="h-px w-7 bg-sand/40" />
              <span className="text-[9.5px] uppercase tracking-[0.38em] text-sand/62">
                Signature Treatments
              </span>
            </div>
            <h2 className="max-w-lg font-display text-[clamp(2rem,3.5vw,3rem)] italic leading-tight text-champagne">
              High-impact services, given the spotlight they deserve.
            </h2>
          </div>
          <p className="max-w-xs text-[14px] leading-[1.8] text-champagne/38 sm:text-right">
            Smoother. Healthier. More luminous.
            <br />
            These treatments change everything.
          </p>
        </motion.div>
      </div>

      {/* 2 × 2 full-image grid */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {signatureTreatments.map((treatment, index) => (
            <motion.article
              key={treatment.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.82, delay: index * 0.07 }}
              className="group relative min-h-[58vh] cursor-default overflow-hidden rounded-3xl border border-white/[0.06]"
            >
              {/* Image */}
              <Image
                src={treatment.image.src}
                alt={treatment.image.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className={`object-cover transition-transform duration-700 group-hover:scale-[1.05] ${
                  treatment.image.objectPosition ?? ""
                }`}
              />

              {/* Base gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/28 to-transparent" />
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Ghost index */}
              <div className="absolute right-6 top-6 select-none font-display text-[4.5rem] leading-none text-white/[0.045]">
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Text (bottom) */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="mb-2 text-[9px] uppercase tracking-[0.38em] text-sand/62">
                  {treatment.result}
                </p>
                <h3 className="font-display text-[1.9rem] italic leading-tight text-champagne sm:text-[2.2rem]">
                  {treatment.name}
                </h3>
                {/* Description — hidden by default, revealed on hover */}
                <p className="mt-0 max-h-0 overflow-hidden text-[14px] leading-[1.8] text-champagne/62 opacity-0 transition-all duration-500 group-hover:mt-4 group-hover:max-h-28 group-hover:opacity-100">
                  {treatment.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
