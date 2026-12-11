/**
 * Content for the "Why choose Btop Decors" section.
 * Review the wording so every promise matches how Btop Decors actually works.
 */
export const WHY_BTOP = {
  eyebrow: "Why Btop Decors",
  heading: "Six Reasons Homeowners Choose Btop Decors",
  intro:
    "From the first measurement to the final fitting, we take care of every detail so your home looks finished, not just furnished.",
  reasons: [
    {
      icon: "consultation",
      title: "Free Home Consultation",
      description:
        "Our team visits your home, takes measurements and suggests options that suit your space, style and budget.",
    },
    {
      icon: "measure",
      title: "Made to Measure",
      description:
        "Curtains, blinds and carpets are cut and stitched to the exact size of your windows and floors.",
    },
    {
      icon: "swatches",
      title: "Curated Collections",
      description:
        "Hand-picked fabrics, wallpapers, blinds and rugs in styles that range from classic to modern.",
    },
    {
      icon: "install",
      title: "Expert Installation",
      description:
        "Our own fitters install everything neatly and leave your room clean and ready to use.",
    },
    {
      icon: "pricing",
      title: "Transparent Pricing",
      description:
        "You get a clear, itemised quote before any work begins, with no hidden charges later.",
    },
    {
      icon: "care",
      title: "After-Sales Care",
      description:
        "Need an adjustment, repair or care advice after installation? We are just a call away.",
    },
  ],
} as const;

export type ReasonIcon = (typeof WHY_BTOP.reasons)[number]["icon"];
