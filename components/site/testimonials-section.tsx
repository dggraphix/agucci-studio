"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/site-content";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((prev) => (prev + 1) % testimonials.length),
      6500
    );
    return () => clearInterval(id);
  }, []);

  const current = testimonials[active];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-espresso py-24 sm:py-32"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-[880px] px-6 lg:px-12">
        {/* Decorative large open-quote */}
        <div className="mb-6 select-none font-display text-[7rem] leading-none text-champagne/[0.07] sm:text-[9.5rem]">
          &ldquo;
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className="font-display text-[clamp(1.5rem,3.2vw,2.5rem)] italic leading-[1.38] text-champagne/88">
              {current.quote}
            </blockquote>

            <div className="mt-8 flex items-center gap-4">
              <div className="h-px w-8 bg-sand/38" />
              <div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-sand/68">
                  {current.name}
                </p>
                <p className="mt-1 text-[11px] text-champagne/38">
                  {current.title}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation dots */}
        <div className="mt-10 flex items-center gap-2.5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`View testimonial ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-8 bg-sand/65"
                  : "w-2 bg-white/18 hover:bg-white/32"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
