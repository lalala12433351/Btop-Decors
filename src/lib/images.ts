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
  brand: {
    logo: {
      src: "/images/brand/btop-decor-logo.png",
      alt: "Btop Decor",
      width: 140,
      height: 100,
    },
  },
  hero: {
    background: {
      src: "/images/hero/living-room-arc-lamp.jpg",
      alt: "Sunlit living room with a grey sofa, a brass arc lamp, leather chairs and a woven rug",
      width: 3360,
      height: 1772,
    },
    /** The middle of the same photo, so phones held upright don't download the parts they never show. */
    backgroundPortrait: {
      src: "/images/hero/living-room-arc-lamp-portrait.jpg",
      alt: "Sunlit living room with a grey sofa, a brass arc lamp, leather chairs and a woven rug",
      width: 1440,
      height: 1772,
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
  designers: {
    sketching: {
      src: "/images/designers/designer-sketching.jpg",
      alt: "Designer sketching a house on paper at a drafting table beside a sheer-curtained window",
      width: 2400,
      height: 1600,
    },
    floorPlan: {
      src: "/images/designers/designer-floor-plan.jpg",
      alt: "Designer drawing on a printed floor plan with a pencil and scale ruler",
      width: 2000,
      height: 1333,
    },
  },
  projects: {
    home: {
      src: "/images/projects/home-living-room.jpg",
      alt: "Sunlit living room with sheer curtains, beige drapes, a light fabric sofa and a patterned rug",
      width: 2400,
      height: 1601,
    },
    office: {
      src: "/images/projects/office-meeting-room.jpg",
      alt: "Office meeting room with a long wooden table, black chairs, pendant lights and dark carpet",
      width: 1536,
      height: 2304,
    },
    hotel: {
      src: "/images/projects/hotel-lobby.jpg",
      alt: "Hotel lobby with blue fabric armchairs around a low table under a wooden slat ceiling",
      width: 2200,
      height: 1946,
    },
  },
  /** Extra photos for the products page. PLACEHOLDER stock photos: replace with real Btop Decors products. */
  products: {
    curtainsTeal: {
      src: "/images/hero/bedroom-teal-curtains.jpg",
      alt: "Bedroom with teal silk curtains, an upholstered headboard and a white bedside lamp",
      width: 1717,
      height: 2576,
    },
    curtainsSheers: {
      src: "/images/products/curtains-sheers.jpg",
      alt: "Living room window with white sheers and beige drapes",
      width: 1600,
      height: 1200,
    },
    wallpapersConsole: {
      src: "/images/products/wallpapers-console.jpg",
      alt: "Botanical wallpaper behind a glass console table and a vase of flowers",
      width: 1000,
      height: 750,
    },
    wallpapersHallway: {
      src: "/images/products/wallpapers-hallway.jpg",
      alt: "Botanical wallpaper running around a hallway doorway",
      width: 928,
      height: 696,
    },
    windowBlindsSlats: {
      src: "/images/products/window-blinds-slats.jpg",
      alt: "Close view of the grain on wooden blind slats",
      width: 900,
      height: 675,
    },
    windowBlindsLight: {
      src: "/images/products/window-blinds-light.jpg",
      alt: "Daylight passing through open wooden blinds",
      width: 1040,
      height: 735,
    },
    artificialGrassRoll: {
      src: "/images/products/artificial-grass-roll.jpg",
      alt: "End of a roll of artificial grass showing its thickness",
      width: 860,
      height: 645,
    },
    artificialGrassEdge: {
      src: "/images/products/artificial-grass-edge.jpg",
      alt: "Edge of artificial grass laid flat on a light floor",
      width: 860,
      height: 600,
    },
    sofaFabricsBlue: {
      src: "/images/products/sofa-fabrics-blue.jpg",
      alt: "Row of armchairs in blue woven fabric",
      width: 1600,
      height: 1200,
    },
    sofaFabricsBeige: {
      src: "/images/products/sofa-fabrics-beige.jpg",
      alt: "Sofa cushions in a pale beige fabric in sunlight",
      width: 1600,
      height: 1200,
    },
    carpetsPatterned: {
      src: "/images/products/carpets-patterned.jpg",
      alt: "Cream carpet with a geometric pattern on a wooden floor",
      width: 1600,
      height: 1100,
    },
    carpetsRolls: {
      src: "/images/products/carpets-rolls.jpg",
      alt: "Close view of rolled carpets with traditional patterns",
      width: 960,
      height: 720,
    },
  },
  /** PLACEHOLDER stock photos: replace with real project photos (same file names). */
  installs: {
    install01: {
      src: "/images/installs/install-01.jpg",
      alt: "Bedroom with teal silk curtains behind an upholstered bed",
      width: 1717,
      height: 2576,
    },
    install02: {
      src: "/images/installs/install-02.jpg",
      alt: "Living room with a grey fabric sectional sofa and wooden slat partition",
      width: 1679,
      height: 2000,
    },
    install03: {
      src: "/images/installs/install-03.jpg",
      alt: "Hallway with grey botanical wallpaper and a round mirror",
      width: 2000,
      height: 1335,
    },
    install04: {
      src: "/images/installs/install-04.jpg",
      alt: "Formal drapes with a gold valance and embroidered sheer curtain",
      width: 2000,
      height: 1333,
    },
    install05: {
      src: "/images/installs/install-05.jpg",
      alt: "Wooden window blinds filtering warm sunlight",
      width: 1333,
      height: 2000,
    },
    install06: {
      src: "/images/installs/install-06.jpg",
      alt: "Artificial grass being rolled out on a wooden floor",
      width: 2000,
      height: 1500,
    },
    install01Headboard: {
      src: "/images/installs/install-01-headboard.jpg",
      alt: "Patterned velvet headboard in a cream frame against teal curtains",
      width: 744,
      height: 558,
    },
    install01Bedside: {
      src: "/images/installs/install-01-bedside.jpg",
      alt: "White bedside lamp in front of teal silk curtains",
      width: 787,
      height: 590,
    },
    install02Cushions: {
      src: "/images/installs/install-02-cushions.jpg",
      alt: "Rust and grey cushions on a grey woven sofa",
      width: 711,
      height: 533,
    },
    install02Partition: {
      src: "/images/installs/install-02-partition.jpg",
      alt: "Wall light beside a wooden slat partition",
      width: 889,
      height: 667,
    },
    install04Valance: {
      src: "/images/installs/install-04-valance.jpg",
      alt: "Carved gold valance above an embroidered sheer curtain",
      width: 711,
      height: 533,
    },
    install04Drape: {
      src: "/images/installs/install-04-drape.jpg",
      alt: "Gold swag with beaded trim over blue damask drapes",
      width: 667,
      height: 500,
    },
  },
} satisfies Record<string, Record<string, SiteImage>>;
