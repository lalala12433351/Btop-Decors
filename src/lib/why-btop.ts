import { images, type SiteImage } from "@/lib/images";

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

/**
 * Cards in the moving row under the section, in this order. Keep at least six so the row can loop on wide screens.
 * Photos are PLACEHOLDER stock photos: replace with real Btop Decors work.
 */
export const WHY_BTOP_REASONS: { title: string; text: string; image: SiteImage; focus?: string }[] = [
  {
    title: "Made to measure",
    text: "We measure your windows, so every curtain and blind fits the way it should.",
    image: images.installs.install01,
  },
  {
    title: "Stitched in-house",
    text: "Our own team stitches your curtains, down to the pleats and trims.",
    image: images.installs.install04Drape,
  },
  {
    title: "Wallpaper we print ourselves",
    text: "We make our own UV print wallpaper, sized to your wall.",
    image: images.products.wallpaperBotanicalMural,
  },
  {
    title: "Our own fitters",
    text: "The people who install your pieces work for us, and they're a call away afterwards.",
    image: images.products.blindsZebraWindow,
  },
  {
    title: "Everything in one place",
    text: "Curtains, blinds, wallpapers, carpets, sofa fabrics and artificial grass.",
    image: images.products.sofaFabricsBlue,
  },
  {
    title: "A quote you can read",
    text: "Every item is listed with its price, so you know what you're paying for.",
    image: images.designers.floorPlan,
    focus: "40% 50%",
  },
];
