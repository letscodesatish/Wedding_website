// Central place for all wedding content.
// Update placeholder values (marked below) before sharing the site.

export const couple = {
  groom: {
    name: "Ansh Raj Verma",
    short: "Ansh",
    photo: "/images/groom.jpg",
    father: "Prabhat Chandra Verma",
    mother: "Arti Verma",
  },
  bride: {
    name: "Sheetal",
    short: "Sheetal",
    photo: "/images/bride.jpg",
    father: "Ravi Chandel",
    mother: "Rekha Chandel",
  },
  weddingDateLabel: "3rd – 4th February 2027",
  // Countdown target: start of the wedding day (Pheras)
  weddingTargetISO: "2027-02-04T07:00:00+05:30",
  hashtag: "#AnshWedsSheetal", // suggested hashtag, change if you prefer another
  welcomeMessage:
    "Together with our families, we joyfully invite you to witness the beginning of our forever. Your presence, blessings and love mean the world to us — come celebrate this new journey with joy, laughter and togetherness.",
  familyWelcomeMessage:
    "With immense joy and the blessings of our elders, our families warmly welcome you to be a part of this sacred union. Your presence will make our celebration truly complete.",
};

export const venue = {
  name: "Asha Garden",
  address: "Asha Garden, G.T Road, Kannauj, Uttar Pradesh",
  mapLink: "https://maps.app.goo.gl/Zyo1qhcrA3APQnVG7?g_st=ic",
  mapEmbed:
    "https://www.google.com/maps?q=Asha+Garden,+G.T+Road,+Kannauj&output=embed",
};

export type WeddingEvent = {
  id: string;
  name: string;
  dateLabel: string;
  isoDate: string;
  time: string;
  venue: string;
  dress: string;
  dressNote?: string;
  icon: "sun" | "music" | "flame" | "sparkles";
  theme: "haldi" | "sangeet" | "wedding" | "reception";
  note?: string;
};

export const events: WeddingEvent[] = [
  {
    id: "haldi",
    name: "Haldi Carnival",
    dateLabel: "3rd February 2027",
    isoDate: "2027-02-03",
    time: "12:00 PM",
    venue: venue.name,
    dress: "Funky Formal",
    icon: "sun",
    theme: "haldi",
  },
  {
    id: "sangeet",
    name: "Sangeet Night",
    dateLabel: "3rd February 2027",
    isoDate: "2027-02-03",
    time: "7:00 PM",
    venue: venue.name,
    dress: "Sizzling & Stars",
    icon: "music",
    theme: "sangeet",
  },
  {
    id: "pheras",
    name: "Wedding Ceremony (Pheras)",
    dateLabel: "4th February 2027",
    isoDate: "2027-02-04",
    time: "12:00 PM",
    venue: venue.name,
    dress: "Pastel Ivory Elegance",
    dressNote:
      "Ladies: Elegant Lehengas & Sarees · Gentlemen: Classy Sherwanis & Indo-Western Attire",
    icon: "flame",
    theme: "wedding",
  },
  {
    id: "reception",
    name: "Wedding Reception",
    dateLabel: "4th February 2027",
    isoDate: "2027-02-04",
    time: "7:00 PM",
    venue: venue.name,
    dress: "Formal Elegance",
    dressNote:
      "Ladies: Designer Sarees & Elegant Lehengas · Gentlemen: Classic Tuxedos & Tailored Suits",
    icon: "sparkles",
    theme: "reception",
  },
];

export const rsvp = {
  contactName: "Family Contact",
  whatsappNumber: "917388992116", // digits only, country code first, no + or spaces
  deadlineLabel: "Kindly RSVP at your earliest convenience",
};

export const gallery = [
  { src: couple.groom.photo, alt: "Ansh Raj Verma", caption: "The Groom" },
  { src: couple.bride.photo, alt: "Sheetal", caption: "The Bride" },
];
