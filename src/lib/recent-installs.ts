import { images, type SiteImage } from "@/lib/images";
import type { ProductImage } from "@/lib/products";

export type Install = {
  id: string;
  title: string;
  room: string;
  services: string[];
  image: SiteImage;
  focus?: string; // CSS object-position for cropping
  stripFocus?: string; // the same, for the tall strips at the top of the Works page
  description: string;
  /** Two more photos of the same project, shown under the main one on the Works page. */
  details: ProductImage[];
  /** Shows a "Sample project" tag on the Works page. Remove it once the project is a real one. */
  isSample?: boolean;
};

export const RECENT_INSTALLS_SECTION = {
  heading: "Homes We've Recently Transformed",
  intro: "A look at some of our latest projects, from single rooms to complete makeovers.",
  ctaLabel: "View all projects",
  ctaHref: "/works",
};

/**
 * PLACEHOLDER projects using stock photos.
 * Replace titles, details and photos with real Btop Decors installs, then remove isSample. Newest first.
 * Shown on the homepage and, with description and details, on the Works page.
 */
export const RECENT_INSTALLS: Install[] = [
  {
    id: "teal-silk-bedroom",
    title: "Teal Silk Bedroom",
    room: "Master bedroom",
    services: ["Curtains", "Upholstery"],
    image: images.installs.install01,
    focus: "50% 45%",
    description:
      "Teal silk curtains run the full width of the wall behind the bed, and the bed skirt picks up the same colour. A patterned headboard and warm brown bedding keep the room restful.",
    details: [
      { image: images.installs.install01Headboard },
      { image: images.installs.install01Bedside },
    ],
    isSample: true,
  },
  {
    id: "grey-lounge",
    title: "Calm Grey Lounge",
    room: "Living room",
    services: ["Sofa Fabrics"],
    image: images.installs.install02,
    focus: "50% 70%",
    description:
      "A deep corner sofa in a soft grey weave sets the tone for the room. Matching cushions and one rust accent add warmth next to the pale floor and wooden partition.",
    details: [
      { image: images.installs.install02Cushions },
      { image: images.installs.install02Partition },
    ],
    isSample: true,
  },
  {
    id: "botanical-hallway",
    title: "Botanical Hallway",
    room: "Entrance & hallway",
    services: ["Wallpapers"],
    image: images.installs.install03,
    focus: "35% 50%",
    description:
      "Grey botanical wallpaper wraps the whole hallway, so a space you only pass through becomes one you notice. A round mirror and a glass console keep it light.",
    details: [
      { image: images.products.wallpapersConsole },
      { image: images.products.wallpapersHallway, focus: "50% 30%" },
    ],
    isSample: true,
  },
  {
    id: "royal-drawing-room",
    title: "Royal Drawing Room",
    room: "Formal living",
    services: ["Curtains", "Sheers"],
    image: images.installs.install04,
    stripFocus: "6% 50%",
    focus: "50% 40%",
    description:
      "Gold swags and blue damask drapes frame an embroidered sheer, under a carved gold valance. The sheer lets daylight in while the drapes give the window its formal look.",
    details: [
      { image: images.installs.install04Valance },
      { image: images.installs.install04Drape },
    ],
    isSample: true,
  },
  {
    id: "sunlit-study",
    title: "Sunlit Study",
    room: "Home office",
    services: ["Window Blinds"],
    image: images.installs.install05,
    description:
      "Wooden blinds turn strong sun into soft, even light. Tilt the slats to cut the glare on a screen, or open them up for the full view.",
    details: [
      { image: images.products.windowBlindsSlats },
      { image: images.products.windowBlindsLight },
    ],
    isSample: true,
  },
  {
    id: "green-play-corner",
    title: "Green Play Corner",
    room: "Kids' room",
    services: ["Artificial Grass"],
    image: images.installs.install06,
    focus: "60% 70%",
    description:
      "Artificial grass gives children a soft green patch to play on indoors. It rolls out over the existing floor and needs no watering or mowing.",
    details: [
      { image: images.products.artificialGrassRoll },
      { image: images.products.artificialGrassEdge, focus: "50% 45%" },
    ],
    isSample: true,
  },
];

export const WORKS_PAGE = {
  heading: "Our Works",
  intro: "Rooms dressed from the window to the floor. Pick one to see it up close.",
  closing: {
    heading: "Have a Room",
    headingAccent: "In Mind?", // shown in sand
    text: "Tell us about your space and we'll help you plan the fabrics, colours and finishes to suit it.",
    ctaLabel: "Book a free consultation",
  },
};
