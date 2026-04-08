import { galleryImages, servicesImages } from "@/data/site-imagery";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Treatments", href: "#treatments" },
  { label: "Results", href: "#results" },
  { label: "Stories", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

export const heroBadges = [
  "Serving clients since 2003",
  "Luxury consultations",
  "Mississauga studio"
];

export const serviceCategories = [
  {
    title: "Haircuts & Styling",
    eyebrow: "Shape, movement, polish",
    description:
      "Precision cutting, tailored styling, and glossy finishing that leave every appointment feeling refined, effortless, and beautifully wearable.",
    highlights: ["Women's haircuts", "Signature blowouts", "Polished finishing work"],
    image: servicesImages.cuts
  },
  {
    title: "Colour & Balayage",
    eyebrow: "Dimensional colour artistry",
    description:
      "Balayage, blonding, highlights, ombre, and colour services designed with tone, maintenance, and transformation in mind.",
    highlights: ["Balayage", "Blonding", "Highlights & ombre"],
    image: servicesImages.colour
  },
  {
    title: "Premium Treatments",
    eyebrow: "Repair, smoothness, strength",
    description:
      "Targeted treatments that restore softness, seal in shine, and support stronger-feeling hair after chemical services or seasonal stress.",
    highlights: ["Keratin treatment", "Hair botox", "Olaplex rituals"],
    image: servicesImages.treatments
  },
  {
    title: "Makeup & Threading",
    eyebrow: "Beauty finishing services",
    description:
      "Refined makeup artistry and eyebrow threading that complement your look with balance, softness, and camera-ready definition.",
    highlights: ["Makeup", "Eyebrow threading", "Beauty touch-ups"],
    image: servicesImages.makeup
  },
  {
    title: "Special Occasion Beauty",
    eyebrow: "Event-ready confidence",
    description:
      "Elegant styling for weddings, celebrations, and milestone moments when the finish needs to feel polished from every angle.",
    highlights: ["Formal styling", "Celebration glam", "Occasion-ready hair"],
    image: servicesImages.occasion
  }
];

export const signatureTreatments = [
  {
    name: "Keratin Treatment",
    result: "Smoother, softer, more polished hair.",
    description:
      "A luxury smoothing experience designed to reduce frizz, refine texture, and leave hair looking sleek without sacrificing softness.",
    image: servicesImages.treatments
  },
  {
    name: "Hair Botox",
    result: "Revived shine with a healthier-feeling finish.",
    description:
      "A reparative treatment ritual focused on deep nourishment, softness, and a silkier look for hair that feels overworked or dehydrated.",
    image: servicesImages.cuts
  },
  {
    name: "Olaplex Treatment",
    result: "Bond-building care that supports stronger strands.",
    description:
      "Ideal before or after colour services, this treatment helps reinforce hair integrity while preserving gloss, movement, and manageability.",
    image: galleryImages.treatment
  },
  {
    name: "Balayage & Blonding",
    result: "Dimensional colour with a luxury studio finish.",
    description:
      "Thoughtful placement, personalized consultations, and tone-conscious artistry come together for colour that feels elevated, luminous, and bespoke.",
    image: galleryImages.blonde
  }
];

export const galleryItems = [
  {
    label: "Editorial blonde dimension",
    title: "Blonding with depth and light",
    description:
      "Dimensional tones, luminous finish, and a polished look designed to feel expensive in every setting.",
    image: galleryImages.blonde
  },
  {
    label: "Brunette gloss refresh",
    title: "Rich colour, mirror-like shine",
    description:
      "A soft, healthy sheen with tonal richness that reads refined rather than flat.",
    image: galleryImages.brunette
  },
  {
    label: "Treatment finish",
    title: "Smoothness you can see instantly",
    description:
      "Luxury treatment work that elevates texture, controls frizz, and leaves hair feeling visibly renewed.",
    image: galleryImages.treatment
  },
  {
    label: "Occasion styling",
    title: "Glamorous, event-ready beauty",
    description:
      "Structured styling and beauty finishing for celebrations where every detail needs to photograph beautifully.",
    image: galleryImages.occasion
  }
];

export const trustPoints = [
  {
    title: "Established Since 2003",
    description:
      "A longstanding Mississauga salon presence built on consistency, care, and beautifully personalized service."
  },
  {
    title: "Consultation-Led Experience",
    description:
      "Every appointment begins with listening, strategy, and tailored recommendations designed around your goals."
  },
  {
    title: "Colour & Treatment Focus",
    description:
      "Balayage, blonding, and restorative care are presented with the polish and precision of a premium studio."
  },
  {
    title: "Friendly, Professional Team",
    description:
      "Warm hospitality meets detail-oriented service so the experience feels elevated from start to finish."
  },
  {
    title: "Event-Ready Beauty Services",
    description:
      "Hair, makeup, and finishing details are handled with a luxury beauty mindset for high-importance moments."
  },
  {
    title: "Trusted Local Studio",
    description:
      "Soft, welcoming energy paired with expert service makes Agucci Studio feel both personal and confidently professional."
  }
];

export const testimonials = [
  {
    quote:
      "The consultation felt thoughtful from the start, and my colour came out glossy, dimensional, and exactly in line with the look I wanted.",
    name: "Colour guest",
    title: "Mississauga client"
  },
  {
    quote:
      "The salon feels clean, welcoming, and elevated. My treatment left my hair feeling softer, smoother, and much easier to style.",
    name: "Treatment guest",
    title: "Returning local client"
  },
  {
    quote:
      "From styling to finishing touches, everything felt polished and calm. I left feeling confident and completely event-ready.",
    name: "Occasion styling guest",
    title: "Beauty client"
  }
];

export const eventBeautyPoints = [
  "Special occasion styling with polished finish work",
  "Makeup artistry designed for soft glamour",
  "Beauty support for celebrations, formal events, and milestone moments"
];

export const contactDetails = {
  address: "5025 Heatherleigh Ave Unit 3, Mississauga, ON L5V 2Y7",
  phone: "905-568-0213",
  email: "info@aguccistudio.ca"
};

export const businessHours = [
  "Consultation bookings can be discussed by phone or email inquiry",
  "Special occasion beauty requests can be arranged directly with the studio",
  "Hours may vary, please call to confirm current availability"
];
