import { images, type SiteImage } from "@/lib/images";

export type CollectionPhoto = {
  image: SiteImage;
  caption: string; // shown over the large image
  focus?: string; // CSS object-position for cropping
};

export type Collection = {
  id: string;
  name: string;
  /** Up to six. The first one shows when the category is picked; the rest are tiles beside it. */
  photos: CollectionPhoto[];
};

export const COLLECTIONS_SECTION = {
  heading: "Discover Perfect Home Interiors",
  ctaLabel: "Explore all designs",
  ctaHref: "/products",
};

const { collections: col, products: p, curtainWorks: cw } = images;

/** Tabs appear in this order. */
export const COLLECTIONS: Collection[] = [
  {
    id: "curtains",
    name: "Curtains",
    photos: [
      { image: col.curtainsTieback, caption: "Floral Tie-Back Drapes Over A Leaf Print Sheer", focus: "50% 45%" },
      { image: p.curtainsBlushDrapes, caption: "Blush Drapes With Copper Tie-Backs", focus: "50% 40%" },
      { image: cw.embroideredCreamSheer, caption: "Embroidered Sheer Between Cream Drapes", focus: "50% 45%" },
      { image: cw.linenSheerLounge, caption: "Ivory Linen Sheer For A Bright Lounge" },
      { image: cw.printedBotanical, caption: "Botanical Print Curtains Fading To Teal", focus: "50% 55%" },
      { image: cw.bedroomBlackout, caption: "Beige Blackout Drapes For Restful Bedrooms", focus: "50% 55%" },
    ],
  },
  {
    id: "wallpapers",
    name: "Wallpapers",
    photos: [
      { image: col.wallpapers, caption: "Botanical Print Wallpaper For A Bright Hallway" },
      { image: p.wallpaperBotanicalMural, caption: "Botanical Mural Behind A Backlit Mirror", focus: "60% 50%" },
      { image: p.wallpaperTexturedWall, caption: "Woven Diamond Texture Across A Full Wall" },
      { image: p.wallpaperSuperheroMural, caption: "Superhero City Mural For A Kid's Room" },
    ],
  },
  {
    id: "window-blinds",
    name: "Window Blinds",
    photos: [
      { image: col.windowBlinds, caption: "Warm Wooden Blinds That Filter Soft Light", focus: "50% 40%" },
      { image: p.blindsZebraWindow, caption: "Grey Zebra Blind In A Wooden Frame" },
      { image: p.blindsRomanAlcove, caption: "Beige Roman Blind Above A Window Seat" },
      { image: p.blindsWoodenStaircase, caption: "Wooden Blinds Beside A Floating Staircase" },
      { image: p.blindsZebraPair, caption: "A Pair Of Zebra Blinds Framing A Mirror" },
    ],
  },
  {
    id: "artificial-grass",
    name: "Artificial Grass",
    photos: [
      { image: col.artificialGrass, caption: "Soft, Easy-Lay Artificial Grass", focus: "50% 65%" },
      { image: p.artificialGrassRoll, caption: "Thick, Dense Pile That Stays Green" },
      { image: p.artificialGrassEdge, caption: "Neat Edges On Any Floor" },
    ],
  },
  {
    id: "sofa-fabrics",
    name: "Sofa Fabrics",
    photos: [
      { image: col.sofaFabrics, caption: "Textured Grey Sofa Fabric With Warm Accents", focus: "50% 70%" },
      { image: p.sofaFabricsBlue, caption: "Woven Blue Fabric For Armchairs" },
      { image: p.sofaFabricsBeige, caption: "Pale Beige Fabric In Soft Sunlight" },
    ],
  },
  {
    id: "carpets",
    name: "Carpets",
    photos: [
      { image: col.carpets, caption: "Hand-Woven Patterned Carpets And Rugs" },
      { image: p.carpetsPatterned, caption: "Geometric Cream Carpet On A Wooden Floor" },
      { image: p.carpetsRolls, caption: "Traditional Patterns In Every Size" },
    ],
  },
];
