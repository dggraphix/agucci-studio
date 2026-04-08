"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/site-content";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed left-0 right-0 top-0 z-[100] h-px bg-white/[0.04]">
        <motion.div
          className="h-full bg-gradient-to-r from-sand/50 via-blush/40 to-sand/30"
          style={{ width: progressWidth }}
        />
      </div>

      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-700 ${
          scrolled
            ? "border-b border-white/[0.06] bg-obsidian/92 backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12 xl:px-16">
          {/* Logo */}
          <a href="#" className="group flex items-center gap-3.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sand/25 bg-sand/[0.07] transition-all duration-300 group-hover:border-sand/45 group-hover:bg-sand/[0.13]">
              <span className="font-display text-[13px] italic leading-none text-sand">
                A
              </span>
            </div>
            <span className="text-[10.5px] font-medium uppercase tracking-[0.32em] text-champagne/62 transition-colors duration-300 group-hover:text-champagne/88">
              Agucci Studio
            </span>
          </a>

          {/* Center nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.slice(0, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[10.5px] uppercase tracking-[0.25em] text-champagne/38 transition-colors duration-300 hover:text-champagne/78"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-5">
            <span className="hidden text-[9.5px] uppercase tracking-[0.22em] text-champagne/24 md:block">
              Mississauga, ON
            </span>
            <a
              href="tel:9055680213"
              className="hidden text-[10px] uppercase tracking-[0.2em] text-champagne/38 transition-colors hover:text-champagne/62 lg:block"
            >
              905·568·0213
            </a>
            <a
              href="#contact"
              className="rounded-full border border-sand/28 bg-sand/[0.07] px-5 py-2 text-[10.5px] uppercase tracking-[0.25em] text-sand transition-all duration-300 hover:border-sand/48 hover:bg-sand/[0.14]"
            >
              Book
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
