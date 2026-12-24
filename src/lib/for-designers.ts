import { images } from "@/lib/images";

/**
 * Content for the "Partner With Us" section on the homepage.
 * Review the wording so every promise matches how Btop Decors works with partners.
 */
export const FOR_DESIGNERS = {
  heading: "Partner With Us. Let's Grow Together.",
  intro:
    "Are you a designer, architect, builder or business? Partner with Btop Decors. You bring the project, and we'll supply, make and fit the furnishings that finish it.",
  points: [
    "Curtains, blinds, wallpapers, carpets and sofa fabrics in one place",
    "Trade pricing and made-to-measure pieces",
    "Installation handled by our own fitters",
  ],
  ctaLabel: "Join as a partner",
  ctaHref: "/trade-partners",
  image: images.designers.floorPlan,
  focus: "40% 40%", // CSS object-position for cropping
} as const;
