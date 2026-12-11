/**
 * Central list of images stored in /public/images.
 * Reference images through this file so paths live in one place.
 */
export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const images = {
  hero: {
    background: {
      src: "/images/hero/bedroom-teal-curtains.jpg",
      alt: "Bedroom with teal silk curtains, an upholstered headboard and a white bedside lamp",
      width: 1717,
      height: 2576,
    },
  },
  collections: {
    curtains: {
      src: "/images/collections/curtains.jpg",
      alt: "Gold swag valance over blue damask drapes and an embroidered sheer curtain",
      width: 2000,
      height: 1333,
    },
    wallpapers: {
      src: "/images/collections/wallpapers.jpg",
      alt: "Hallway covered in grey botanical print wallpaper with a round mirror and console table",
      width: 2000,
      height: 1335,
    },
    windowBlinds: {
      src: "/images/collections/window-blinds.jpg",
      alt: "Close-up of wooden window blinds catching warm sunlight",
      width: 1333,
      height: 2000,
    },
    artificialGrass: {
      src: "/images/collections/artificial-grass.jpg",
      alt: "Roll of green artificial grass on a light wooden floor",
      width: 2000,
      height: 1500,
    },
    sofaFabrics: {
      src: "/images/collections/sofa-fabrics.jpg",
      alt: "Grey textured fabric sofa with a rust cushion beside a wooden slat partition",
      width: 1679,
      height: 2000,
    },
    carpets: {
      src: "/images/collections/carpets.jpg",
      alt: "Rows of rolled, hand-woven patterned carpets and rugs",
      width: 2000,
      height: 1333,
    },
  },
} satisfies Record<string, Record<string, SiteImage>>;
