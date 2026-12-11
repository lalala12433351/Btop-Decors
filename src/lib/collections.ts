import { images, type SiteImage } from "@/lib/images";

export type Collection = {
  id: string;
  name: string;
  title: string; // caption shown over the large image
  image: SiteImage;
  focus?: string; // CSS object-position for cropping
};

export const COLLECTIONS_SECTION = {
  heading: "Discover Perfect Home Interiors",
  ctaLabel: "Explore all designs",
  ctaHref: "/collections", // TODO: point to the real collections page once it exists
};

/** Tabs appear in this order. */
export const COLLECTIONS: Collection[] = [
  {
    id: "curtains",
    name: "Curtains",
    title: "Gold Swag Valance With Embroidered Sheer Curtains",
    image: images.collections.curtains,
    focus: "50% 30%",
  },
  {
    id: "wallpapers",
    name: "Wallpapers",
    title: "Botanical Print Wallpaper For A Bright Hallway",
    image: images.collections.wallpapers,
  },
  {
    id: "window-blinds",
    name: "Window Blinds",
    title: "Warm Wooden Blinds That Filter Soft Light",
    image: images.collections.windowBlinds,
    focus: "50% 40%",
  },
  {
    id: "artificial-grass",
    name: "Artificial Grass",
    title: "Soft, Easy-Lay Artificial Grass",
    image: images.collections.artificialGrass,
    focus: "50% 65%",
  },
  {
    id: "sofa-fabrics",
    name: "Sofa Fabrics",
    title: "Textured Grey Sofa Fabric With Warm Accents",
    image: images.collections.sofaFabrics,
    focus: "50% 70%",
  },
  {
    id: "carpets",
    name: "Carpets",
    title: "Hand-Woven Patterned Carpets And Rugs",
    image: images.collections.carpets,
  },
];
