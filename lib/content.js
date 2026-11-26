// ALL EDITABLE CONTENT LIVES HERE. Items marked placeholder: true are sample content.
// Swap text, prices and add real photos (set `photo: "/photos/x.jpg"` on an item) when you have them.
export const site = {
  name: "The Twin Bakes",
  tagline: "Cafe & Cakery",
  headline: "Cakes made for your sweetest days.",
  sub: "Custom cakes, fresh bakes and good coffee, baked with love in Zuarinagar, Goa.",
  whatsapp: "917219595536", // country code + number, no plus
  phones: ["7219595536", "8669005670"],
  instagram: "the.twin.bakes",
  address: "Near MES College Road, Zuarinagar, Chicalim, Goa",
  mapsQuery: "The Twin Bakes Cafe & Cakery Zuarinagar Goa",
  hours: "Daily, 10:00 AM to 9:00 PM", // placeholder
  hoursPlaceholder: true,
};

export const about = {
  title: "Two hands, one oven, a lot of butter.",
  text: [
    "The Twin Bakes started with a simple idea: a cake should feel like it was made just for you. Every order is baked fresh, decorated by hand and finished with care.",
    "Come in for a slice and a coffee, or send us your idea and we will bake it into something you can't stop smiling at.",
  ], // placeholder copy
  stats: [
    { n: "100%", l: "Baked fresh" },
    { n: "Custom", l: "Every design" },
    { n: "Goa", l: "Made locally" },
  ],
};

// art: which illustration to show until a real photo is added
export const menu = [
  { name: "Chocolate Truffle Cake", desc: "Dark chocolate sponge, silky ganache.", price: "₹ 000", art: "cake", tone: "choc", tag: "Signature", placeholder: true },
  { name: "Red Velvet", desc: "Cream cheese frosting, soft crumb.", price: "₹ 000", art: "cake", tone: "red", tag: "Favourite", placeholder: true },
  { name: "Fresh Fruit Cake", desc: "Seasonal fruit, light whipped cream.", price: "₹ 000", art: "cake", tone: "fruit", placeholder: true },
  { name: "Cupcake Box (6)", desc: "Assorted flavours, perfect for gifting.", price: "₹ 000", art: "cupcake", tone: "pink", placeholder: true },
  { name: "Cafe Coffee", desc: "Hot or cold, brewed strong.", price: "₹ 000", art: "coffee", tone: "choc", placeholder: true },
  { name: "Brownies & Cookies", desc: "Gooey centres, crisp edges.", price: "₹ 000", art: "cookie", tone: "choc", placeholder: true },
];

export const steps = [
  { t: "Tell us your idea", d: "Flavour, size, theme, date. Send it on WhatsApp." },
  { t: "We confirm the design", d: "You get a quote and a sketch before we bake." },
  { t: "Pick up fresh", d: "Collect from the cafe, or ask about delivery." },
]; // placeholder process

export const gallery = ["choc", "red", "fruit", "pink", "choc", "red"]; // placeholder tiles

export const reviews = [
  { q: "The cake looked even better than we imagined.", n: "Happy customer", placeholder: true },
  { q: "Soft, fresh and not too sweet. Ordering again.", n: "Happy customer", placeholder: true },
  { q: "Lovely cafe to sit and work in with a coffee.", n: "Happy customer", placeholder: true },
];
