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
      width: 369,
      height: 171,
    },
    /** The same logo with the sand parts in deep brown, so it shows on light backgrounds. */
    logoDark: {
      src: "/images/brand/btop-decor-logo-dark.png",
      alt: "Btop Decor",
      width: 369,
      height: 171,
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
    curtainsTieback: {
      src: "/images/collections/curtains-tieback.jpg",
      alt: "Brown floral curtains held back with tie-backs over a leaf-patterned sheer at a wide window",
      width: 1340,
      height: 1075,
    },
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
    // Btop Decors' own photos, in folders by product
    curtainsSheersAndDrapes: {
      src: "/images/products/curtains/sheers-and-drapes.jpg",
      alt: "Patterned white sheers between cream drapes across a wide glass door",
      width: 960,
      height: 1280,
    },
    curtainsBlushDrapes: {
      src: "/images/products/curtains/blush-drapes.jpg",
      alt: "White sheers framed by blush drapes, tied back with copper tiebacks",
      width: 1122,
      height: 1402,
    },
    curtainsFloralPrint: {
      src: "/images/products/curtains/floral-print.jpg",
      alt: "Curtain printed with wild flowers that fade into teal at the hem",
      width: 1194,
      height: 1317,
    },
    wallpaperBotanicalMural: {
      src: "/images/products/wallpapers/botanical-mural.jpg",
      alt: "Botanical mural wallpaper behind a round backlit mirror and wooden side tables",
      width: 1448,
      height: 1086,
    },
    wallpaperTexturedWall: {
      src: "/images/products/wallpapers/textured-wall.jpg",
      alt: "Pale wallpaper with a woven diamond pattern across a full wall",
      width: 1086,
      height: 1448,
    },
    wallpaperSuperheroMural: {
      src: "/images/products/wallpapers/superhero-mural.jpg",
      alt: "Superhero city mural printed across a full wall",
      width: 1600,
      height: 900,
    },
    blindsZebraPair: {
      src: "/images/products/window-blinds/zebra-pair.jpg",
      alt: "Two grey zebra blinds either side of a round backlit mirror and a floating shelf",
      width: 1448,
      height: 1086,
    },
    blindsZebraWindow: {
      src: "/images/products/window-blinds/zebra-window.jpg",
      alt: "Grey zebra blind inside a wooden window frame",
      width: 1448,
      height: 1086,
    },
    blindsRomanAlcove: {
      src: "/images/products/window-blinds/roman-alcove.jpg",
      alt: "Beige fabric blind in a lit window alcove above a built-in seat",
      width: 1094,
      height: 1437,
    },
    blindsWoodenStaircase: {
      src: "/images/products/window-blinds/wooden-staircase.jpg",
      alt: "Wooden blinds on a window beside a floating staircase",
      width: 960,
      height: 1280,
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
  curtainWorks: {
    bedroomBlackout: {
      src: "/images/curtains/blackout/bedroom-blackout.jpg",
      alt: "Bedroom with beige blackout drapes over a full-height sheer",
      width: 1448,
      height: 1086,
    },
    cottonGreyPleated: {
      src: "/images/curtains/cotton/grey-pleated.jpg",
      alt: "Grey cotton drapes in tall pleats over white sheers",
      width: 1197,
      height: 1315,
    },
    cottonGreyLinenLook: {
      src: "/images/curtains/cotton/grey-linen-look.jpg",
      alt: "Pleated grey cotton curtain softening the daylight",
      width: 1086,
      height: 1448,
    },
    cottonFloralDrapes: {
      src: "/images/curtains/cotton/floral-drapes.jpg",
      alt: "Floral cotton drapes tied back either side of a patterned sheer",
      width: 1340,
      height: 1075,
    },
    cottonBedroomDrapes: {
      src: "/images/curtains/cotton/bedroom-drapes.jpg",
      alt: "Beige cotton drapes and a sheer across a bedroom window",
      width: 1448,
      height: 1086,
    },
    embroideredCreamSheer: {
      src: "/images/curtains/embroidery/cream-embroidered-sheer.jpg",
      alt: "Embroidered sheer between cream drapes over a wooden floor",
      width: 960,
      height: 1280,
    },
    embroideredFloralDrapes: {
      src: "/images/curtains/embroidery/floral-drapes.jpg",
      alt: "Embroidered sheer behind tied-back floral drapes",
      width: 1340,
      height: 1075,
    },
    embroideredGreyPleated: {
      src: "/images/curtains/embroidery/grey-pleated.jpg",
      alt: "Embroidered sheers between grey pleated drapes",
      width: 1197,
      height: 1315,
    },
    linenSheerLounge: {
      src: "/images/curtains/linen-sheer/lounge-sheer.jpg",
      alt: "Ivory linen sheer on a brass rod behind an orange armchair",
      width: 1448,
      height: 1086,
    },
    printedBotanical: {
      src: "/images/curtains/printed/botanical-print.jpg",
      alt: "Printed curtain with blue and pink botanicals fading to teal",
      width: 1194,
      height: 1317,
    },
    printedOmbre: {
      src: "/images/curtains/printed/ombre-print.jpg",
      alt: "Printed curtain fading from orange through white to deep blue",
      width: 1086,
      height: 1228,
    },
  },
} satisfies Record<string, Record<string, SiteImage>>;
