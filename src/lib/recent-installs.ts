import { images, type SiteImage } from "@/lib/images";

export type Install = {
  id: string;
  title: string;
  room: string;
  services: string[];
  image: SiteImage;
  focus?: string; // CSS object-position for cropping
};

export const RECENT_INSTALLS_SECTION = {
  eyebrow: "Recent Installs",
  heading: "Homes We've Recently Transformed",
  intro: "A look at some of our latest projects, from single rooms to complete makeovers.",
  ctaLabel: "View all projects",
  ctaHref: "/projects", // TODO: point to the real projects page once it exists
};

/**
 * PLACEHOLDER projects using stock photos.
 * Replace titles, details and photos with real Btop Decors installs. Newest first.
 */
export const RECENT_INSTALLS: Install[] = [
  {
    id: "teal-silk-bedroom",
    title: "Teal Silk Bedroom",
    room: "Master bedroom",
    services: ["Curtains", "Upholstery"],
    image: images.installs.install01,
    focus: "50% 45%",
  },
  {
    id: "grey-lounge",
    title: "Calm Grey Lounge",
    room: "Living room",
    services: ["Sofa Fabrics"],
    image: images.installs.install02,
    focus: "50% 70%",
  },
  {
    id: "botanical-hallway",
    title: "Botanical Hallway",
    room: "Entrance & hallway",
    services: ["Wallpapers"],
    image: images.installs.install03,
    focus: "35% 50%",
  },
  {
    id: "royal-drawing-room",
    title: "Royal Drawing Room",
    room: "Formal living",
    services: ["Curtains", "Sheers"],
    image: images.installs.install04,
    focus: "50% 40%",
  },
  {
    id: "sunlit-study",
    title: "Sunlit Study",
    room: "Home office",
    services: ["Window Blinds"],
    image: images.installs.install05,
  },
  {
    id: "green-play-corner",
    title: "Green Play Corner",
    room: "Kids' room",
    services: ["Artificial Grass"],
    image: images.installs.install06,
    focus: "60% 70%",
  },
];
