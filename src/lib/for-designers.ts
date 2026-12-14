import { images } from "@/lib/images";

/**
 * Content for the "For Designers" section on the homepage.
 * Review the wording so every promise matches how Btop Decors works with designers.
 */
export const FOR_DESIGNERS = {
  heading: "Design With Us. Let's Create Beautiful Homes Together.",
  intro:
    "Are you an interior designer? Come and work with Btop Decors. Bring your ideas and your clients, and we'll help you turn them into finished homes.",
  points: [
    "Curtains, blinds, wallpapers, carpets and sofa fabrics in one place",
    "Pieces made to measure for your projects",
    "Installation handled by our own fitters",
  ],
  ctaLabel: "Join as a designer",
  ctaHref: "/trade-partners",
  image: images.designers.floorPlan,
  focus: "40% 40%", // CSS object-position for cropping
} as const;
