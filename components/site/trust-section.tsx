"use client";

import {
  Gem,
  MapPin,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { trustPoints } from "@/data/site-content";

const trustIcons = [ShieldCheck, Sparkles, Scissors, Gem, Star, MapPin];
const trustSpans = [
  "xl:col-span-5",
  "xl:col-span-3",
  "xl:col-span-4",
  "xl:col-span-4",
  "xl:col-span-5",
  "xl:col-span-3"
];

export function TrustSection() {
  return (
    <section className="section-space">
      <div className="container">
        <div className="section-shell">
          <div className="grid gap-6 xl:grid-cols-12 xl:items-end">
            <Reveal className="xl:col-span-5">
              <SectionHeading
                eyebrow="Why Choose Agucci"
                title="Trust-building design that feels premium and believable."
                description="This section is where the brand earns confidence quickly: experience, consultation, premium service categories, local credibility, and a welcoming studio atmosphere."
              />
            </Reveal>

            <Reveal className="xl:col-span-7" delay={0.05}>
              <div className="premium-card p-7 sm:p-8">
                <p className="max-w-2xl font-display text-3xl leading-tight text-champagne sm:text-[2.6rem]">
                  Trusted by clients in Mississauga for elevated care,
                  thoughtful service, and transformational beauty results.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-12">
            {trustPoints.map((point, index) => {
              const Icon = trustIcons[index] ?? Sparkles;
              const isLargeCard = index === 0 || index === 4;

              return (
                <Reveal
                  key={point.title}
                  delay={index * 0.05}
                  className={trustSpans[index]}
                >
                  <article
                    className={`${isLargeCard ? "premium-card" : "premium-card-soft"} flex h-full flex-col p-6 sm:p-7`}
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sand">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3
                      className={`font-display leading-tight text-champagne ${isLargeCard ? "text-[2rem] sm:text-[2.3rem]" : "text-2xl"}`}
                    >
                      {point.title}
                    </h3>
                    <p className="mt-4 flex-1 text-sm leading-7 text-champagne/68">
                      {point.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
