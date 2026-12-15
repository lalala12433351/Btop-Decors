/** Btop Decors' contact details, shown in the footer and on the contact page. */
export const CONTACT = {
  address: [
    "Commercial Premises Situated at No.1035, First Floor,",
    "9th Cross, 24th Main, HSR Layout, Sector‑1,",
    "Bengaluru – 560102",
  ],
  email: "btopdecors@gmail.com",
  phone: { label: "+91 88618 92323", href: "tel:+918861892323" },
  /** The Btop Decors listing on Google Maps, the same one the reviews come from. */
  mapEmbedUrl: "https://maps.google.com/maps?cid=13312784089604186800&z=16&output=embed",
} as const;

export const CONTACT_PAGE = {
  heading: "Contact",
  headingAccent: "Us", // shown in deep sand
  intro: "Tell us about your room and we'll help you plan it. Send the form, call, write, or come and see us in HSR Layout.",
} as const;
