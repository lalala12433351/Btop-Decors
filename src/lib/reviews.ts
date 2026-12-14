export type Review = {
  id: string;
  name: string;
  rating: number; // 1 to 5, as given on Google
  text: string;
  date?: string; // e.g. "March 2026"
};

export const REVIEWS_SECTION = {
  heading: "What Our Customers Say",
  intro: "Reviews from Google",
  /** Opens the reviews panel of the Btop Decors listing on Google. */
  googleUrl: "https://www.google.com/search?q=Btop+decors#lrd=0x3bae171f09bebffd:0xb8c08298685462b0,1",
  ctaLabel: "Check reviews",
};

/** Real Google reviews only, copied word for word. "…" marks a longer review that continues on Google. */
export const REVIEWS: Review[] = [
  {
    id: "mohammed-faiz",
    name: "Mohammed Faiz",
    rating: 5,
    text: "Got our curtain work done through BTop Decor in HSR Layout, and the results are excellent with high quality material & fair pricing. Highly recommended! Thanks Mr Zuhail.",
  },
  {
    id: "deepak-v",
    name: "Deepak V",
    rating: 5,
    text: "We had a wonderful experience with BTop Decors for our curtains and sheers! They provided a wide variety of options to choose from and guided us in selecting the right designs to suit our home. The quality of the work is excellent, and everything was completed on time. …",
  },
  {
    id: "vivek-pappu",
    name: "Vivek Pappu",
    rating: 5,
    text: "It was great working with Zuhail to get curtains done for our new home. He was able to expedite our order and have the curtains delivered on time as promised. Even the selection process was so seamless that he went out of his way to go get measurements done on site and then bring the samples to another location as we were unable to meet him onsite. …",
  },
  {
    id: "shruti-somni",
    name: "Shruti Somni",
    rating: 5,
    text: "We had a wonderful experience working with Zuhail for our new home. He customised our curtains beautifully and helped us choose the right fabrics, colours and designs. His suggestions were absolutely amazing and honestly made such a difference to the final look of our home. …",
  },
  {
    id: "amit-goyal",
    name: "Amit Goyal",
    rating: 5,
    text: "Through professional and high quality work..I would recommend BTOP for curtain work.. Our house look has totally changed with the Curtains. Mr. Zuhail expertise has helped us in selecting the rights Curtains , which made our house so beautiful. Thanks to Mr. Zuhail and his team for exceptional work.",
  },
];
