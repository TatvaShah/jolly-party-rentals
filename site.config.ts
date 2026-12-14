import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Jolly Party Rentals",
  shortName: "Jolly Party",
  tagline: "Event design, styling and rentals for kids parties, weddings, social events and corporate across the GTA.",
  category: "Party styling and rentals",
  schemaType: "LocalBusiness",
  area: "Toronto, ON",
  siteUrl: "https://jolly-party-rentals-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#c2549a" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Party styling and rentals across the GTA",
    headline: "Every detail tells a story",
    subhead: "Jolly Party Rentals designs and styles themed kids birthdays, weddings, social events and corporate celebrations across the GTA, with custom installations, tablescapes and rentals like scalloped kids tables and clear Chiavari chairs. Licensed and insured. Message us on WhatsApp for pricing and availability.",
    primaryCta: { label: "WhatsApp us", href: "https://wa.me/14379257732" },
    images: [
      { src: "/images/post-6.jpg", alt: "A Cinderella themed party with a custom castle backdrop and kids tablescape by Jolly Party Rentals", width: 1440, height: 1920 },
      { src: "/images/post-1.jpg", alt: "A Christmas kids tablescape with teddy bears and a nutcracker by Jolly Party Rentals", width: 1080, height: 1440 },
      { src: "/images/post-4.jpg", alt: "A custom pink princess castle for a first birthday by Jolly Party Rentals", width: 1080, height: 810 },
    ],
    secondaryCta: { label: "See our parties", href: "#gallery" },
  },

  highlights: [
    "Event design and styling",
    "Custom installations",
    "Themed kids birthdays",
    "Kids tables and chairs for rent",
    "Licensed and insured",
  ],

  about: {
    title: "Welcome to Jolly",
    body: [
      "Jolly Party Rentals is an event design and styling team for weddings, social events and corporate celebrations across the GTA, with custom installations and party rentals.",
      "From a Cinderella castle and a pink princess first birthday to a Christmas tablescape for the little ones, every detail is designed to create a magical celebration. Kids workshops like build a bear and Christmas painting run with our sister team, Jolly Arts and Crafts.",
    ],
    image: { src: "/images/post-9.jpg", alt: "A colourful tropical party backdrop with balloons and a tablescape by Jolly Party Rentals", width: 1080, height: 1440 },
  },

  menu: {
    label: "Services",
    title: "Styling and rentals",
    variant: "list",
    showPrices: false,
    priceNote: "Message us for pricing and availability.",
    groups: [
      {
        title: "Event styling",
        items: [
          { name: "Themed kids birthdays", description: "Custom castles, backdrops and tablescapes, like Cinderella, Toy Story and princess themes." },
          { name: "Custom installations", description: "Statement backdrops and installations." },
          { name: "Tablescapes", description: "Styled tables, including seasonal and Christmas tablescapes." },
          { name: "Weddings, social and corporate events", description: "Event design and styling for every celebration." },
        ],
      },
      {
        title: "Rentals",
        items: [
          { name: "Scalloped kids table", description: "A sweet table for birthdays, themed parties and workshops." },
          { name: "Clear Chiavari chairs", description: "Kids size clear Chiavari chairs." },
          { name: "Crossback chairs", description: "Crossback chairs for styled tables." },
        ],
      },
    ],
    footnote: "Serving the GTA. Licensed and insured.",
  },

  gallery: {
    title: "Recent parties",
    items: [
      { src: "/images/post-6.jpg", width: 1440, height: 1920, alt: "A Cinderella themed party with a custom castle backdrop and kids tablescape by Jolly Party Rentals", caption: "Cinderella dream", href: "https://www.instagram.com/p/DZjKearDSOl/" },
      { src: "/images/post-1.jpg", width: 1080, height: 1440, alt: "A Christmas kids tablescape with teddy bears and a nutcracker by Jolly Party Rentals", caption: "Christmas tablescape", href: "https://www.instagram.com/p/Dg6fMznjb7u/" },
      { src: "/images/post-4.jpg", width: 1080, height: 810, alt: "A custom pink princess castle for a first birthday by Jolly Party Rentals", caption: "Princess castle", href: "https://www.instagram.com/p/Dg2ztP9lvTv/" },
      { src: "/images/post-8.jpg", width: 1440, height: 1920, alt: "A Cinderella carriage centrepiece by Jolly Party Rentals", caption: "Carriage centrepiece", href: "https://www.instagram.com/p/DZjKearDSOl/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1440, alt: "A colourful tropical party backdrop with balloons and a tablescape by Jolly Party Rentals", caption: "Tropical party", href: "https://www.instagram.com/p/Dc6tXgzFoBD/" },
      { src: "/images/post-10.jpg", width: 1536, height: 1024, alt: "A scalloped kids table with clear Chiavari chairs by Jolly Party Rentals", caption: "Scalloped kids table", href: "https://www.instagram.com/p/Df-Nf8LEXtO/" },
      { src: "/images/post-7.jpg", width: 1440, height: 1920, alt: "An outdoor Cinderella party table by Jolly Party Rentals", caption: "Outdoor party", href: "https://www.instagram.com/p/DZjKearDSOl/" },
      { src: "/images/post-2.jpg", width: 1080, height: 1440, alt: "Kids table set for a Christmas teddy bear party by Jolly Party Rentals", caption: "Teddy bear table", href: "https://www.instagram.com/p/Dg6fMznjb7u/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "jolly.partyrental",
    embeds: ["https://www.instagram.com/p/Dg6fMznjb7u/", "https://www.instagram.com/p/Dg2ztP9lvTv/", "https://www.instagram.com/p/DZjKearDSOl/"],
  },

  order: {
    label: "Book",
    title: "Plan your party",
    intro: "Message us on WhatsApp at 437-925-7732 or DM us for pricing and availability. Now booking 2027.",
    headerCtaLabel: "DM us",
    dmMessage: "Hi Jolly! I would like pricing and availability.\nEvent and theme:\nDate:\nGuest count:\nCity:",
    links: [
      { label: "WhatsApp 437-925-7732", href: "https://wa.me/14379257732" },
      { label: "Message on Instagram", href: "https://ig.me/m/jolly.partyrental" },
    ],
    note: "Serving the GTA. Licensed and insured.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I get pricing?", a: "Message us on WhatsApp or DM us for pricing and availability." },
    { q: "What can I rent?", a: "Scalloped kids tables, clear Chiavari chairs and crossback chairs." },
    { q: "Do you style themed parties?", a: "Yes. Themed kids birthdays with custom castles, backdrops and tablescapes." },
    { q: "Are you licensed and insured?", a: "Yes. Jolly is licensed and insured." },
  ],

  contact: {
    title: "Contact",
    area: "GTA, ON",
    phone: "437-925-7732",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/jolly.partyrental/" },
      { label: "WhatsApp", href: "https://wa.me/14379257732" },
    ],
  },

  seo: {
    title: "Jolly Party Rentals | Kids party styling and rentals in the GTA",
    description: "Event design, styling and rentals across the GTA: themed kids birthdays, custom installations, tablescapes, scalloped kids tables and Chiavari chairs. Licensed and insured.",
    keywords: ["Jolly Party Rentals", "kids party rentals GTA", "party styling Toronto", "kids table rental GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
