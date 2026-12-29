/** Btop Decors' contact details, shown in the footer and on the contact page. */
export const CONTACT = {
  address: [
    "Commercial Premises Situated at No.1035, First Floor,",
    "9th Cross, 24th Main, HSR Layout, Sector‑1,",
    "Bengaluru – 560102",
  ],
  email: "btopdecors@gmail.com",
  phone: { label: "+91 88618 92323", href: "tel:+918861892323" },
  /** Opens a WhatsApp chat with the message already typed in. */
  whatsapp: `https://wa.me/918861892323?text=${encodeURIComponent("Hi, I am interested in your service")}`,
  /** The Btop Decors listing on Google Maps, the same one the reviews come from. */
  mapEmbedUrl: "https://maps.google.com/maps?cid=13312784089604186800&z=16&output=embed",
  mapUrl: "https://maps.google.com/?cid=13312784089604186800",
  social: {
    instagram: "https://www.instagram.com/btop_decors/",
    facebook: "https://www.facebook.com/profile.php?id=100084047197739&mibextid=ZbWKwL",
    linkedin: "https://www.linkedin.com/in/btop-decor-a05852242/",
  },
} as const;

export const CONTACT_PAGE = {
  heading: "Contact",
  headingAccent: "Us", // shown in deep sand
  intro: "Let us help you improve your home, hotel or office. From curtains and wallpapers to blinds and carpets, we'll help you choose what suits the space and fit it for you. Send the form, call, write, or come and see us in HSR Layout.",
} as const;
