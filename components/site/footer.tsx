import { navLinks, contactDetails } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-white/[0.06] pt-14">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 xl:px-16">
        {/* Top: Three columns */}
        <div className="grid gap-10 pb-12 sm:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full border border-sand/20 bg-sand/[0.06]">
                <span className="font-display text-[11px] italic leading-none text-sand">
                  A
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-champagne/52">
                Agucci Studio
              </span>
            </div>
            <p className="max-w-[220px] text-[13px] leading-[1.8] text-champagne/36">
              Luxury hair, colour, and beauty in Mississauga since 2003.
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-sand/48">
              Navigate
            </p>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[13px] text-champagne/42 transition-colors hover:text-champagne/72"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-sand/48">
              Find us
            </p>
            <div className="flex flex-col gap-3">
              <p className="text-[13px] leading-[1.7] text-champagne/42">
                {contactDetails.address}
              </p>
              <a
                href={`tel:${contactDetails.phone}`}
                className="text-[13px] text-champagne/42 transition-colors hover:text-champagne/68"
              >
                {contactDetails.phone}
              </a>
              <a
                href={`mailto:${contactDetails.email}`}
                className="text-[13px] text-champagne/42 transition-colors hover:text-champagne/68"
              >
                {contactDetails.email}
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        {/* Large wordmark */}
        <div className="relative pb-10 pt-6 text-center">
          <p className="select-none font-display text-[clamp(3rem,11vw,11rem)] leading-none tracking-[0.04em] text-champagne/[0.05]">
            AGUCCI STUDIO
          </p>
          <p className="mt-3 text-[9.5px] uppercase tracking-[0.24em] text-champagne/22">
            &copy; {new Date().getFullYear()} Agucci Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
