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
    details: [], // its extra stock photos were removed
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
    details: [], // its extra stock photos were removed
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

const c = images.curtainWorks;

/**
 * The Curtains page (/works): one section per folder in public/images/curtains, with that folder's photos.
 * These are Btop Decors' own photos. The homepage keeps using RECENT_INSTALLS above.
 */
export const CURTAIN_WORKS: Install[] = [
  {
    id: "blackout",
    title: "Blackout Curtains",
    room: "Bedrooms and media rooms",
    services: ["Blackout drapes", "Sheers"],
    image: c.bedroomBlackout,
    focus: "50% 55%",
    stripFocus: "75% 50%",
    description:
      "Lined drapes that shut out street lights and early sun, so the room stays dark when you want to sleep. Pair them with a sheer to keep soft daylight in during the day.",
    details: [],
  },
  {
    id: "cotton",
    title: "Cotton Curtains",
    room: "Living rooms and bedrooms",
    services: ["Cotton drapes", "Sheers"],
    image: c.cottonGreyPleated,
    focus: "50% 45%",
    description:
      "Soft, breathable cotton that falls in neat pleats and is easy to live with every day. We stitch it in solids, textures and prints to suit the colours of your room.",
    details: [{ image: c.cottonGreyLinenLook, focus: "50% 40%" }, { image: c.cottonFloralDrapes }, { image: c.cottonBedroomDrapes }],
  },
  {
    id: "embroidery",
    title: "Embroidered Curtains",
    room: "Living rooms and bedrooms",
    services: ["Embroidered sheers", "Drapes"],
    image: c.embroideredCreamSheer,
    focus: "50% 45%",
    description:
      "Fine embroidery on sheer fabric catches the light and adds detail without making the room feel heavy. Framed by plain or patterned drapes, it gives a window a finished look.",
    details: [{ image: c.embroideredFloralDrapes }, { image: c.embroideredGreyPleated, focus: "50% 45%" }],
  },
  {
    id: "linen-sheer",
    title: "Linen Sheer Curtains",
    room: "Living rooms and lounges",
    services: ["Linen sheers"],
    image: c.linenSheerLounge,
    focus: "50% 50%",
    stripFocus: "60% 50%",
    description:
      "A light linen weave that filters bright sun into a soft glow while keeping the room private. It hangs in relaxed folds that suit calm, natural interiors.",
    details: [],
  },
  {
    id: "printed",
    title: "Printed Curtains",
    room: "Living rooms and kids' rooms",
    services: ["Printed curtains"],
    image: c.printedBotanical,
    focus: "50% 55%",
    description:
      "Bold prints turn a window into the centrepiece of the room. Choose from botanicals, colour fades and patterns, printed on fabric and stitched to fit your window.",
    details: [{ image: c.printedOmbre, focus: "50% 50%" }],
  },
];

export const WORKS_PAGE = {
  heading: "Our Curtains",
  intro: "Curtains we've stitched and fitted in homes across Bangalore. Pick a style to see it up close.",
  closing: {
    heading: "Have a Window",
    headingAccent: "In Mind?", // shown in sand
    text: "Tell us about your space and we'll help you choose the fabric, style and finish to suit it.",
    ctaLabel: "Book a free consultation",
  },
};
