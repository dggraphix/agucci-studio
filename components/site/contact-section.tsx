"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { businessHours, contactDetails } from "@/data/site-content";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 xl:px-16">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex items-center gap-3"
        >
          <div className="h-px w-7 bg-sand/40" />
          <span className="text-[9.5px] uppercase tracking-[0.38em] text-sand/62">
            Contact
          </span>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[40%_60%] lg:gap-16 xl:gap-20">
          {/* Left: Large type + contact details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="mb-12 font-display text-[clamp(3rem,5.5vw,5.5rem)] italic leading-[1.0] text-champagne">
              Let&apos;s talk.
            </h2>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sand/45" />
                <div>
                  <p className="mb-1.5 text-[9px] uppercase tracking-[0.3em] text-sand/52">
                    Visit
                  </p>
                  <p className="text-[15px] leading-[1.8] text-champagne/62">
                    {contactDetails.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-sand/45" />
                <div>
                  <p className="mb-1.5 text-[9px] uppercase tracking-[0.3em] text-sand/52">
                    Call
                  </p>
                  <a
                    href={`tel:${contactDetails.phone}`}
                    className="text-[15px] text-champagne/62 transition-colors hover:text-champagne/88"
                  >
                    {contactDetails.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sand/45" />
                <div>
                  <p className="mb-1.5 text-[9px] uppercase tracking-[0.3em] text-sand/52">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="text-[15px] text-champagne/62 transition-colors hover:text-champagne/88"
                  >
                    {contactDetails.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="mt-12 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 sm:p-6">
              <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-sand/50">
                Hours & Booking
              </p>
              <ul className="space-y-2">
                {businessHours.map((h, i) => (
                  <li
                    key={i}
                    className="text-[13px] leading-[1.8] text-champagne/45"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Booking form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            id="booking"
          >
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.025] p-7 sm:p-10">
              <h3 className="mb-2 font-display text-[2rem] italic text-champagne">
                Request a Consultation
              </h3>
              <p className="mb-8 text-[14px] leading-[1.8] text-champagne/42">
                Tell us about your goals and we&apos;ll be in touch to confirm
                your appointment.
              </p>

              <form
                className="space-y-4"
                aria-label="Consultation request form"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Full name"
                    aria-label="Full name"
                    className="input-surface"
                  />
                  <input
                    type="tel"
                    placeholder="Phone number"
                    aria-label="Phone number"
                    className="input-surface"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="email"
                    placeholder="Email address"
                    aria-label="Email address"
                    className="input-surface"
                  />
                  <input
                    type="text"
                    placeholder="Service of interest"
                    aria-label="Service of interest"
                    className="input-surface"
                  />
                </div>
                <textarea
                  placeholder="Tell us about your hair goals, event details, or vision..."
                  rows={5}
                  aria-label="Message"
                  className="input-surface min-h-[8rem] resize-none rounded-2xl py-4"
                />

                <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12px] leading-[1.7] text-champagne/36">
                    Prefer to speak directly? Call{" "}
                    <a
                      href={`tel:${contactDetails.phone}`}
                      className="text-sand/55 transition-colors hover:text-sand/80"
                    >
                      {contactDetails.phone}
                    </a>
                  </p>
                  <a
                    href={`mailto:${contactDetails.email}?subject=Consultation Request`}
                    className="shrink-0 rounded-full bg-sand px-7 py-3.5 text-[10.5px] font-semibold uppercase tracking-[0.25em] text-obsidian transition-all duration-300 hover:bg-champagne"
                  >
                    Send Request
                  </a>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
