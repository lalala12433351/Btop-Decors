import { images, type SiteImage } from "@/lib/images";

/**
 * Content for the "For Designers and Architects" page (/trade-partners).
 * Review the wording so every promise matches how Btop Decors works with studios.
 */
export const TRADE_HERO = {
  heading: "For Designers",
  headingAccent: "and Architects", // shown in sand, on its own line
  intro:
    "You design the space. We supply, make and fit the curtains, blinds, wallpapers, carpets and fabrics that finish it, with trade pricing and one person to call.",
  ctaLabel: "Become a trade partner",
  ctaHref: "#partner-form",
  image: images.designers.sketching,
  focus: "52% 30%", // CSS object-position for cropping
};

export const TRADE_BENEFITS = {
  heading: "What You Get",
  intro: "Everything a studio needs from a furnishing supplier, without chasing five different shops.",
  items: [
    {
      title: "Trade pricing",
      text: "Partner studios get trade rates across our range. Every quote is itemised by room, so you can place it straight into your own proposal.",
    },
    {
      title: "One contact person",
      text: "The same person looks after your project from the first sample to the final fitting. They know your drawings, your client's choices and your dates.",
    },
    {
      title: "Sample support",
      text: "Tell us the look and the budget, and we'll put together fabric, wallpaper and carpet samples for your moodboard or client meeting.",
    },
    {
      title: "Measuring and fitting",
      text: "Our own team measures on site and installs the finished pieces, so nothing is lost between your drawing and the wall.",
    },
  ],
};

export const TRADE_PROJECTS: {
  heading: string;
  intro: string;
  items: { title: string; text: string; image: SiteImage; focus?: string }[];
} = {
  heading: "Projects We Handle",
  intro: "From a single apartment to a full floor of rooms, the way we work stays the same.",
  items: [
    {
      title: "Homes",
      text: "Apartments, villas and renovations. Layered curtains and sheers, sofa fabrics, wallpapers and rugs, matched room by room to your scheme.",
      image: images.projects.home,
      focus: "88% 50%",
    },
    {
      title: "Offices",
      text: "Cabins, meeting rooms and open floors. Blinds that control glare on screens, hard-wearing carpet tiles and wallcoverings that suit the brand.",
      image: images.projects.office,
      focus: "50% 70%",
    },
    {
      title: "Hotels",
      text: "Guest rooms, lobbies and restaurants. Drapes and fabrics repeated consistently across many rooms, planned around your opening date.",
      image: images.projects.hotel,
      focus: "95% 70%",
    },
  ],
};

export const TRADE_COMMERCIAL: {
  heading: string;
  headingAccent: string;
  intro: string;
  /**
   * To add a photo: put the file in /public/images/commercial, list it in lib/images.ts, then set `image` here.
   * Landscape photos, about 2000 x 1500, fit best. Without one, localhost shows an empty frame and the live site shows text only.
   */
  items: { title: string; text: string; uses: string[] /* small tags under the text */; image?: SiteImage; focus?: string }[];
  cta: { heading: string; text: string; label: string; href: string };
} = {
  heading: "Everything",
  headingAccent: "You Could Ask For", // shown in deep sand
  intro: "We print our own wallpaper and stitch our own curtains, so your project deals with one team from start to finish.",
  items: [
    {
      title: "UV print wallpaper",
      text: "We manufacture UV print wallpaper ourselves. Send us your artwork, pattern or brand graphics, and we'll print them to the size of your wall.",
      uses: ["Offices", "Hotels", "Restaurants"],
      image: images.products.wallpaperBotanicalMural,
      focus: "60% 50%",
    },
    {
      title: "Curtains stitched and installed in-house",
      text: "Our own team stitches your curtains to measure and installs them on site, so the same people look after the fabric, the finish and the fit.",
      uses: ["Measuring", "Stitching", "Installation"],
      image: images.collections.curtains,
    },
  ],
  cta: {
    heading: "Need any of these for your project?",
    text: "Tell us what you're looking for and we'll get back to you.",
    label: "Contact us",
    href: "/contact",
  },
};

export const TRADE_PROCESS = {
  heading: "How We Work With Your Studio",
  intro: "Four simple steps, with your studio in charge of the design throughout.",
  steps: [
    {
      title: "Share your project",
      text: "Send us drawings, a moodboard or just a rough idea, along with your budget and dates.",
    },
    {
      title: "Choose samples",
      text: "We suggest materials that fit the brief and prepare samples for you and your client to see and touch.",
    },
    {
      title: "Approve the quote",
      text: "We measure on site, then send an itemised quote at trade rates. Nothing is made until you approve it.",
    },
    {
      title: "We make and fit",
      text: "Your contact person keeps you updated while we make each piece, then our fitters install it and check the finish with you.",
    },
  ],
};

export const TRADE_FORM = {
  heading: "Become a Trade Partner",
  intro:
    "Tell us a little about your studio and the work you do. We'll call you to talk through trade pricing and your next project.",
  catalogue: {
    title: "Get our catalogue",
    text: "Send the form and you can download our product catalogue as a PDF, ready to share with your clients.",
    /** Put the PDF in /public and its path here, e.g. "/btop-decors-catalogue.pdf". Nothing about it shows until then. */
    file: "",
  },
};
