/**
 * Real Google reviews republished by third-party directories.
 * Individual star ratings were not on those copies, so none are shown.
 * Wording is kept as published, including spelling. Excerpts are marked.
 */

export type Review = {
  id: string;
  name: string;
  dateLabel: string;
  text: string;
  excerpt: boolean;
  source: string;
  sourceUrl: string;
  /** Service-related quotes are preferred on the homepage. */
  aboutService: boolean;
};

const CHAMBER =
  "https://www.chamberofcommerce.uk/business-directory/england/east-acton/motorcycle-shop/333358-west-london-bikes-scooters-ltd";
const BRITAIN = "https://reviewbritain.com/london/151420-west-bikes-scooters-ltd";

export const REVIEWS: Review[] = [
  {
    id: "gaetano",
    name: "Gaetano",
    dateLabel: "11 March 2023",
    text: "I visit the store just to renew my MOT and ordinary maintenence. Thanks for your service guys, you are simply AMAZING!!!",
    excerpt: true,
    source: "Google review, via Chamber of Commerce UK",
    sourceUrl: CHAMBER,
    aboutService: true,
  },
  {
    id: "dean",
    name: "Dean",
    dateLabel: "1 May 2023",
    text: "These guys are friendly, honest and reasonable priced. Have been back and will return. Great service.",
    excerpt: false,
    source: "Google review, via Chamber of Commerce UK",
    sourceUrl: CHAMBER,
    aboutService: true,
  },
  {
    id: "josh",
    name: "Josh",
    dateLabel: "Published as “3 years ago”",
    text: "I had an issue with my mirror and helped me fix it, i asked to pay him for the service but he refused as it wasn’t a major issue.",
    excerpt: true,
    source: "Google review, via ReviewBritain",
    sourceUrl: BRITAIN,
    aboutService: true,
  },
  {
    id: "matthew",
    name: "Matthew",
    dateLabel: "Published as “7 years ago”",
    text: "Would rate higher than 5 stars if I could. Excellent customer service and incredibly knowledgeable. It's important to support local businesses and this business has my loyalty for any repairs or servicing.",
    excerpt: false,
    source: "Google review, via ReviewBritain",
    sourceUrl: BRITAIN,
    aboutService: true,
  },
  {
    id: "arthur",
    name: "Arthur",
    dateLabel: "Published as “3 years ago”",
    text: "Great team Great boss when he’s around too! Staff are always friendly and helpful most importantly never feel like your getting ripped off!",
    excerpt: false,
    source: "Google review, via ReviewBritain",
    sourceUrl: BRITAIN,
    aboutService: true,
  },
  {
    id: "mike",
    name: "Mike",
    dateLabel: "Published as “7 years ago”",
    text: "Ameen is the real deal. Helpful, trustworthy, and professional. I wouldn't take my scooter anywhere else.",
    excerpt: false,
    source: "Google review, via ReviewBritain",
    sourceUrl: BRITAIN,
    aboutService: true,
  },
  {
    id: "luke",
    name: "Luke",
    dateLabel: "Published as “6 years ago”",
    text: "Always helpful, knowledgable and best prices. Wouldn’t go anywhere else for my motorcycling needs",
    excerpt: false,
    source: "Google review, via ReviewBritain",
    sourceUrl: BRITAIN,
    aboutService: true,
  },
  {
    id: "ned",
    name: "Ned",
    dateLabel: "Published as “3 years ago”",
    text: "If i was Simon Cowell and this was Motorcycle Workshops Got Talent, you'd get a golden buzzer. Great friendly and fast service to a high standard:)",
    excerpt: false,
    source: "Google review, via ReviewBritain",
    sourceUrl: BRITAIN,
    aboutService: true,
  },
  {
    id: "michael",
    name: "Michael",
    dateLabel: "Published as “3 years ago”",
    text: "Brilliant shop the team are friendly and professional really quick service with no hesitation at all fantastic experience every time I go here.thanks alot",
    excerpt: false,
    source: "Google review, via ReviewBritain",
    sourceUrl: BRITAIN,
    aboutService: true,
  },
  {
    id: "mustafa",
    name: "Mustafa",
    dateLabel: "Published as “3 years ago”",
    text: "Such a wonderful and pleasant experience by Mr Ameen and his team. If you need anything bike/scooter related, this is the place to come.",
    excerpt: true,
    source: "Google review, via ReviewBritain",
    sourceUrl: BRITAIN,
    aboutService: false,
  },
  {
    id: "pale-rider",
    name: "PALE RIDER65",
    dateLabel: "29 April 2023",
    text: "Many thanks guy's... triumph is perfect.",
    excerpt: false,
    source: "Google review, via Chamber of Commerce UK",
    sourceUrl: CHAMBER,
    aboutService: true,
  },
  {
    id: "joel",
    name: "Joel",
    dateLabel: "25 March 2023",
    text: "Very glad to have been introduced to WL Bikes&Scooters. Ameen has gone above and beyond, helping and advising me regarding the purchase of my first bike. Proper gent, great shop and I’ll be sure to give them all the custom I can, going forward!",
    excerpt: false,
    source: "Google review, via Chamber of Commerce UK",
    sourceUrl: CHAMBER,
    aboutService: false,
  },
];

export const HOME_REVIEWS = [
  REVIEWS.find((review) => review.id === "dean")!,
  REVIEWS.find((review) => review.id === "mike")!,
  {
    ...REVIEWS.find((review) => review.id === "matthew")!,
    text: "Excellent customer service and incredibly knowledgeable. This business has my loyalty for any repairs or servicing.",
  },
  REVIEWS.find((review) => review.id === "luke")!,
];
