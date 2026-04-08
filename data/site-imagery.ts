export type SiteImage = {
  src: string;
  alt: string;
  objectPosition?: string;
};

export const heroImages = {
  primary: {
    src: "https://images.unsplash.com/photo-1750263147685-1bee1cdb8c44?auto=format&fit=crop&w=1400&q=80",
    alt: "Editorial portrait of a woman with glossy styled hair looking over her shoulder.",
    objectPosition: "object-center"
  },
  secondary: {
    src: "https://images.unsplash.com/photo-1560869713-bf165a9cfac1?auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury salon consultation moment with a client seated at a mirror station.",
    objectPosition: "object-center"
  },
  tertiary: {
    src: "https://images.unsplash.com/photo-1707979577466-2d6109c68a45?auto=format&fit=crop&w=1200&q=80",
    alt: "Close-up blonde hairstyle portrait with polished shine and soft editorial lighting.",
    objectPosition: "object-center"
  }
} satisfies Record<string, SiteImage>;

export const aboutImage: SiteImage = {
  src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1600&q=80",
  alt: "Modern premium salon interior with black styling chairs, mirrors, and softly lit product displays.",
  objectPosition: "object-center"
};

export const eventBeautyImage: SiteImage = {
  src: "https://images.unsplash.com/photo-1717177007172-d333206f67d6?auto=format&fit=crop&w=1400&q=80",
  alt: "Makeup artist applying eye makeup in warm editorial lighting for a special occasion beauty look.",
  objectPosition: "object-center"
};

export const servicesImages = {
  cuts: {
    src: "https://images.unsplash.com/photo-1560869713-bf165a9cfac1?auto=format&fit=crop&w=1200&q=80",
    alt: "Woman receiving a polished salon blowout and styling finish.",
    objectPosition: "object-center"
  },
  colour: {
    src: "https://images.unsplash.com/photo-1707979577466-2d6109c68a45?auto=format&fit=crop&w=1200&q=80",
    alt: "Softly backlit blonde hair with visible texture and luminous colour dimension.",
    objectPosition: "object-center"
  },
  treatments: {
    src: "https://images.unsplash.com/photo-1673465766620-1f336d434bff?auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury salon treatment session with a stylist working through the client's hair.",
    objectPosition: "object-center"
  },
  makeup: {
    src: "https://images.unsplash.com/photo-1654403868650-b67027f3627f?auto=format&fit=crop&w=1200&q=80",
    alt: "Detailed makeup application for a refined beauty finish.",
    objectPosition: "object-center"
  },
  occasion: {
    src: "https://images.unsplash.com/photo-1717177007172-d333206f67d6?auto=format&fit=crop&w=1200&q=80",
    alt: "Elegant woman checking a glamorous styled look in a softly lit salon mirror.",
    objectPosition: "object-center"
  }
} satisfies Record<string, SiteImage>;

export const galleryImages = {
  blonde: {
    src: "https://images.unsplash.com/photo-1560869713-bf165a9cfac1?auto=format&fit=crop&w=1400&q=80",
    alt: "Blonde bob portrait showing smooth texture and high-end salon finish.",
    objectPosition: "object-center"
  },
  brunette: {
    src: "https://images.unsplash.com/photo-1717050841123-e3b2c1d33e49?auto=format&fit=crop&w=1400&q=80",
    alt: "Brunette beauty portrait reflected in a salon mirror under warm lights.",
    objectPosition: "object-center"
  },
  treatment: {
    src: "https://images.unsplash.com/photo-1673465766620-1f336d434bff?auto=format&fit=crop&w=1400&q=80",
    alt: "Hair treatment appointment in progress with a luxury salon styling station.",
    objectPosition: "object-center"
  },
  occasion: {
    src: "https://images.unsplash.com/photo-1717177007172-d333206f67d6?auto=format&fit=crop&w=1400&q=80",
    alt: "Editorial beauty portrait with glamorous makeup and polished finish.",
    objectPosition: "object-center"
  },
  transformationBefore: {
    src: "https://images.unsplash.com/photo-1750263147685-1bee1cdb8c44?auto=format&fit=crop&w=1200&q=80",
    alt: "Salon consultation moment before a transformation, with client and stylist at the mirror.",
    objectPosition: "object-center"
  },
  transformationAfter: {
    src: "https://images.unsplash.com/photo-1717050841123-e3b2c1d33e49?auto=format&fit=crop&w=1200&q=80",
    alt: "Finished salon result with glossy styled hair and editorial portrait lighting.",
    objectPosition: "object-center"
  }
} satisfies Record<string, SiteImage>;
