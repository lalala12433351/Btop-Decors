/**
 * Content for the "Why choose Btop Decors" section.
 * Review the wording so every promise matches how Btop Decors actually works.
 */
export const WHY_BTOP = {
  heading: "Why Homeowners Choose Btop Decors",
  intro:
    "From the first measurement to the final fitting, we take care of every detail so your home looks finished, not just furnished.",
  ctaLabel: "Book a free consultation",
  checklist: {
    title: "What you get with us",
    items: [
      { label: "Curtains & blinds", value: "Made to measure" },
      { label: "Fabrics & wallpapers", value: "Hand-picked" },
      { label: "Installation", value: "Our own fitters" },
      { label: "Your quote", value: "Fully itemised" },
      { label: "After-sales care", value: "Just a call away" },
    ],
  },
  /** Dark card over the checklist. Swap in a real figure (e.g. homes delivered) when you have one. */
  highlight: { value: "₹0", label: "For your home consultation" },
} as const;
