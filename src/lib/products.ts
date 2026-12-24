import { images, type SiteImage } from "@/lib/images";

export type ProductImage = { image: SiteImage; focus?: string }; // focus: CSS object-position for cropping

export type Product = {
  id: string; // also the link to the section, e.g. /products#curtains
  name: string;
  description: string;
  ctaLabel: string;
  /** The first photo is shown large, the rest beside it. Two to four photos fit best. */
  photos: ProductImage[];
};

export const PRODUCTS_PAGE = {
  heading: "Made for",
  headingAccent: "Every Room", // shown in deep sand, on its own line
  intro: "Everything that dresses a room, from the window to the floor. Pick a product to jump straight to it.",
  closing: {
    heading: "Not Sure What",
    headingAccent: "Suits Your Home?", // shown in sand
    text: "Book a free consultation and we'll help you choose the right fabrics, colours and finishes for each room.",
    ctaLabel: "Book a free consultation",
  },
};

/**
 * One section per product, in this order.
 * Review the wording so it matches what Btop Decors sells. Curtains, wallpapers and blinds use Btop Decors' own photos; the other products still use PLACEHOLDER stock photos.
 */
export const PRODUCTS: Product[] = [
  {
    id: "curtains",
    name: "Curtains",
    description:
      "Made to measure for your windows, from light sheers that soften the sun to full drapes that keep a bedroom dark. Choose the fabric, the pleat and the length, and we'll stitch and hang them for you.",
    ctaLabel: "Ask about curtains",
    photos: [
      { image: images.products.curtainsSheersAndDrapes, focus: "50% 45%" },
      { image: images.products.curtainsBlushDrapes, focus: "50% 45%" },
      { image: images.products.curtainsFloralPrint },
    ],
  },
  {
    id: "wallpapers",
    name: "Wallpapers",
    description:
      "Change the mood of a room without moving a wall. Pick from botanicals, textures, geometrics and plain shades, for one feature wall or the whole room.",
    ctaLabel: "Ask about wallpapers",
    photos: [
      { image: images.products.wallpaperBotanicalMural },
      { image: images.products.wallpaperTexturedWall, focus: "50% 40%" },
      { image: images.products.wallpaperSuperheroMural },
    ],
  },
  {
    id: "window-blinds",
    name: "Window Blinds",
    description:
      "Neat, easy control over light and privacy. Blinds sit close to the window, so they suit kitchens, studies, bathrooms and offices where curtains would get in the way.",
    ctaLabel: "Ask about blinds",
    photos: [
      { image: images.products.blindsZebraPair, focus: "50% 40%" },
      { image: images.products.blindsZebraWindow },
      { image: images.products.blindsRomanAlcove, focus: "50% 45%" },
      { image: images.products.blindsWoodenStaircase, focus: "50% 50%" },
    ],
  },
  {
    id: "artificial-grass",
    name: "Artificial Grass",
    description:
      "A green corner that needs no watering or mowing. Lay it on a balcony, a terrace or in a play area, and it stays neat through the year.",
    ctaLabel: "Ask about artificial grass",
    photos: [
      { image: images.collections.artificialGrass, focus: "50% 75%" },
      { image: images.products.artificialGrassRoll },
      { image: images.products.artificialGrassEdge, focus: "50% 45%" },
    ],
  },
  {
    id: "sofa-fabrics",
    name: "Sofa Fabrics",
    description:
      "Give a sofa you love a second life, or choose the fabric for a new one. Feel the textures, compare the colours and match them to your curtains and cushions.",
    ctaLabel: "Ask about sofa fabrics",
    photos: [
      { image: images.collections.sofaFabrics, focus: "50% 80%" },
      { image: images.products.sofaFabricsBlue },
      { image: images.products.sofaFabricsBeige },
    ],
  },
  {
    id: "carpets",
    name: "Carpets",
    description:
      "Warmth underfoot and a pattern that pulls the room together. Choose from traditional designs, soft modern textures and plain shades, in a size that fits your space.",
    ctaLabel: "Ask about carpets",
    photos: [
      { image: images.collections.carpets },
      { image: images.products.carpetsPatterned },
      { image: images.products.carpetsRolls },
    ],
  },
];
