export type MenuCategory =
  | "Starters"
  | "Main Courses"
  | "Pasta"
  | "Desserts"
  | "Beverages"
  | "Chef's Specials";

export type DietaryTag = "V" | "VG" | "GF" | "DF";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  dietary?: DietaryTag[];
  featured?: boolean;
  badge?: string;
  image?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "Interior" | "Cuisine" | "Kitchen" | "Dining Experience";
  aspect: "landscape" | "portrait" | "square";
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export const SITE_INFO = {
  name: "The Ember House",
  tagline: "Wood-Fired Contemporary Dining",
  announcement:
    "Winter Hearth Tasting Menu now pouring — five seasonal courses curated by Chef Julian Vance.",
  address: {
    street: "418 Mercer Row (Demo Address)",
    city: "Portland, OR 97209",
    country: "United States",
    full: "418 Mercer Row, Pearl District, Portland, OR 97209",
  },
  phone: "+1 (503) 555-0194",
  email: "concierge@theemberhouse.example",
  reservationEmail: "tables@theemberhouse.example",
  coordinates: {
    lat: 45.5266,
    lng: -122.683,
  },
  hours: [
    { days: "Tuesday – Thursday", time: "5:00 PM – 10:00 PM" },
    { days: "Friday – Saturday", time: "5:00 PM – 11:00 PM" },
    { days: "Sunday", time: "4:30 PM – 9:30 PM" },
    { days: "Monday", time: "Closed (Private Events)" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com", handle: "@theemberhouse.demo" },
    { label: "Facebook", href: "https://facebook.com", handle: "The Ember House" },
    { label: "X / Twitter", href: "https://x.com", handle: "@emberhouse_demo" },
  ],
  demoNotice:
    "Demonstration concept featuring fictional restaurant details, menus, and testimonials. No live reservations or payments are processed.",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  "Starters",
  "Main Courses",
  "Pasta",
  "Desserts",
  "Beverages",
  "Chef's Specials",
];

export const SIGNATURE_DISHES: MenuItem[] = [
  {
    id: "sig-scallops",
    name: "Seared Hokkaido Scallops",
    description:
      "Golden saffron brown-butter emulsion, hearth-charred baby fennel, crispy capers, coastal herbs.",
    price: 26,
    category: "Starters",
    dietary: ["GF"],
    featured: true,
    badge: "Signature",
    image: "/images/dish-scallops.jpg",
  },
  {
    id: "sig-ribeye",
    name: "45-Day Dry-Aged Ribeye",
    description:
      "White-oak wood-fired bone-in cut, roasted garlic thyme butter, charred shallots, flaky sea salt.",
    price: 68,
    category: "Main Courses",
    dietary: ["GF"],
    featured: true,
    badge: "House Favorite",
    image: "/images/dish-ribeye.jpg",
  },
  {
    id: "sig-truffle-pasta",
    name: "Black Truffle Tagliolini",
    description:
      "Hand-cut egg ribbons, aged Parmigiano-Reggiano emulsion, freshly shaved winter black truffle.",
    price: 38,
    category: "Pasta",
    dietary: ["V"],
    featured: true,
    badge: "Seasonal",
    image: "/images/dish-truffle-pasta.jpg",
  },
  {
    id: "sig-duck",
    name: "Hearth-Roasted Duck Breast",
    description:
      "Crisp spiced honey skin, smoked parsnip velouté, charred radicchio, dark plum reduction.",
    price: 46,
    category: "Main Courses",
    dietary: ["GF", "DF"],
    featured: true,
    badge: "Chef's Pick",
    image: "/images/dish-duck.jpg",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: "st-scallops",
    name: "Seared Hokkaido Scallops",
    description:
      "Golden saffron brown-butter emulsion, hearth-charred baby fennel, crispy capers, coastal herbs.",
    price: 26,
    category: "Starters",
    dietary: ["GF"],
    featured: true,
    badge: "Signature",
    image: "/images/dish-scallops.jpg",
  },
  {
    id: "st-burrata",
    name: "Charred Sourdough & Heirloom Burrata",
    description:
      "Hand-pulled burrata, blistered orchard tomatoes, cold-pressed basil oil, smoked sea salt.",
    price: 19,
    category: "Starters",
    dietary: ["V"],
    badge: "Popular",
  },
  {
    id: "st-crudo",
    name: "Hamachi Crudo",
    description:
      "Blood orange aguachile, shaved green apple, pickled fresno chili, toasted coriander oil.",
    price: 23,
    category: "Starters",
    dietary: ["GF", "DF"],
  },
  {
    id: "st-leeks",
    name: "Ember-Blistered Baby Leeks",
    description:
      "Whipped cultured hazelnut ricotta, black garlic vinaigrette, crispy buckwheat crunch.",
    price: 17,
    category: "Starters",
    dietary: ["VG", "GF"],
  },
  {
    id: "st-tartare",
    name: "Hand-Cut Beef Tartare",
    description:
      "Smoked egg yolk jam, fermented shallot, pickled radish veil, warm sourdough soldiers.",
    price: 24,
    category: "Starters",
    dietary: ["DF"],
    badge: "Chef's Pick",
    image: "/images/dish-burrata.jpg",
  },

  // Main Courses
  {
    id: "mn-ribeye",
    name: "45-Day Dry-Aged Ribeye",
    description:
      "White-oak wood-fired bone-in cut, roasted garlic thyme butter, charred shallots, flaky sea salt.",
    price: 68,
    category: "Main Courses",
    dietary: ["GF"],
    featured: true,
    badge: "Signature",
    image: "/images/dish-ribeye.jpg",
  },
  {
    id: "mn-duck",
    name: "Hearth-Roasted Duck Breast",
    description:
      "Crisp spiced honey skin, smoked parsnip velouté, charred radicchio, dark plum reduction.",
    price: 46,
    category: "Main Courses",
    dietary: ["GF", "DF"],
    featured: true,
    badge: "Chef's Pick",
    image: "/images/dish-duck.jpg",
  },
  {
    id: "mn-branzino",
    name: "Wood-Grilled Whole Branzino",
    description:
      "Stuffed with charred Meyer lemon, wild fennel pollen, saffron-tomato confit, green olive jus.",
    price: 44,
    category: "Main Courses",
    dietary: ["GF", "DF"],
  },
  {
    id: "mn-cauliflower",
    name: "Ash-Roasted Cauliflower Steak",
    description:
      "Caramelized tahini-miso glaze, pomegranate molasses, roasted maitake, toasted pistachio dukkah.",
    price: 31,
    category: "Main Courses",
    dietary: ["VG", "GF"],
    badge: "Plant-Forward",
  },
  {
    id: "mn-lamb",
    name: "Rosemary-Smoked Rack of Lamb",
    description:
      "Black olive tapenade crust, charred heirloom carrots, rosemary lamb jus, mint gremolata.",
    price: 56,
    category: "Main Courses",
    dietary: ["GF", "DF"],
  },

  // Pasta
  {
    id: "ps-truffle",
    name: "Black Truffle Tagliolini",
    description:
      "Hand-cut egg ribbons, aged Parmigiano-Reggiano emulsion, freshly shaved winter black truffle.",
    price: 38,
    category: "Pasta",
    dietary: ["V"],
    featured: true,
    badge: "Seasonal",
    image: "/images/dish-truffle-pasta.jpg",
  },
  {
    id: "ps-agnolotti",
    name: "Roasted Squash Agnolotti",
    description:
      "Hokkaido squash, sage brown butter, crisp amaretti crumb, aged balsamic pearls.",
    price: 32,
    category: "Pasta",
    dietary: ["V"],
  },
  {
    id: "ps-ragu",
    name: "Braised Short Rib Pappardelle",
    description:
      "Twelve-hour Barolo braised beef ragu, ribbon pasta, whipped sheep ricotta, lemon zest.",
    price: 36,
    category: "Pasta",
  },
  {
    id: "ps-chitarra",
    name: "Charred Octopus Chitarra",
    description:
      "Squid-ink bronze-die pasta, hearth-charred octopus, Calabrian chili butter, preserved lemon.",
    price: 39,
    category: "Pasta",
    dietary: ["DF"],
  },

  // Desserts
  {
    id: "ds-tart",
    name: "Smoked Dark Chocolate Tart",
    description:
      "72% single-origin ganache, burnt-orange salted caramel quenelle, toasted hazelnut praline.",
    price: 16,
    category: "Desserts",
    dietary: ["V"],
    featured: true,
    badge: "Signature",
    image: "/images/dish-dessert.jpg",
  },
  {
    id: "ds-cheesecake",
    name: "Wood-Fired Basque Cheesecake",
    description:
      "Deeply caramelized crust, custard center, roasted fig compote, thyme honey.",
    price: 15,
    category: "Desserts",
    dietary: ["V", "GF"],
  },
  {
    id: "ds-pavlova",
    name: "Charred Pear & Cardamom Pavlova",
    description:
      "Crisp meringue, cardamom mascarpone, poached winter pear, spiced cider reduction.",
    price: 14,
    category: "Desserts",
    dietary: ["V", "GF"],
  },
  {
    id: "ds-sorbet",
    name: "Blood Orange & Rosemary Sorbet",
    description:
      "Bright citrus palate cleanser layered with olive oil cake crumb and candied peel.",
    price: 12,
    category: "Desserts",
    dietary: ["VG", "GF"],
  },

  // Beverages
  {
    id: "bv-oldfashioned",
    name: "The Smoked Ember",
    description:
      "Small-batch rye whiskey, demerara syrup, charred Seville orange peel, rosemary oak smoke.",
    price: 18,
    category: "Beverages",
    featured: true,
    badge: "Bar Signature",
    image: "/images/cocktail-bar.jpg",
  },
  {
    id: "bv-fig-negroni",
    name: "Fig Leaf Negroni",
    description:
      "Botanical gin, sweet vermouth, fig-leaf infused bitter aperitivo, expressed grapefruit oil.",
    price: 17,
    category: "Beverages",
  },
  {
    id: "bv-zero-proof",
    name: "Spiced Orchard Highball (Zero-Proof)",
    description:
      "House-smoked apple shrub, ginger verjus, rosemary tonic, dehydrated citrus wheel.",
    price: 11,
    category: "Beverages",
    dietary: ["VG", "GF"],
    badge: "Zero-Proof",
  },
  {
    id: "bv-pinot",
    name: "Willamette Valley Pinot Noir",
    description:
      "Estate reserve, silky dark cherry, wild thyme, subtle cedar finish. Served by the glass.",
    price: 19,
    category: "Beverages",
    dietary: ["VG", "GF"],
  },

  // Chef's Specials
  {
    id: "cs-tasting",
    name: "Five-Course Ember Tasting Menu",
    description:
      "Our complete hearth journey: crudo, charred leeks, black truffle tagliolini, dry-aged ribeye, and smoked chocolate tart.",
    price: 115,
    category: "Chef's Specials",
    featured: true,
    badge: "Limited Nightly",
  },
  {
    id: "cs-pairing",
    name: "Curated Cellar Wine Pairing",
    description:
      "Four rare small-production European and Pacific Northwest pours tailored to each course.",
    price: 68,
    category: "Chef's Specials",
    badge: "Optional Pairing",
  },
  {
    id: "cs-caviar",
    name: "Osetra Caviar & Hearth Brioche",
    description:
      "30g sustainably farmed Osetra caviar, smoked crème fraîche, warm toasted milk brioche, chives.",
    price: 92,
    category: "Chef's Specials",
    badge: "Evening Feature",
  },
  {
    id: "cs-tomahawk",
    name: "For-Two Heritage Tomahawk",
    description:
      "36oz grass-fed prime cut carved tableside with ember potatoes, charred broccolini, and bone marrow jus.",
    price: 145,
    category: "Chef's Specials",
    dietary: ["GF"],
    badge: "Tableside Service",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    quote:
      "The dry-aged ribeye carried an unmistakable kiss of white oak without overpowering the meat. Every detail—from the stoneware to the pacing—felt quietly extraordinary.",
    author: "Elena Rostova",
    role: "Fictional Sample Review · Culinary Writer",
    rating: 5,
  },
  {
    id: "rev-2",
    quote:
      "Easily our favorite evening out in the city. The black truffle tagliolini and smoked old fashioned belong in a league of their own, wrapped in the warmest hospitality.",
    author: "Marcus Chen",
    role: "Fictional Sample Review · Architecture Editor",
    rating: 5,
  },
  {
    id: "rev-3",
    quote:
      "An intimate dining room where candlelight meets genuine craft. The staff anticipated every moment without hovering. It felt like dining inside an art book.",
    author: "Clara Whitfield",
    role: "Fictional Sample Review · Sommelier & Guest",
    rating: 5,
  },
  {
    id: "rev-4",
    quote:
      "From the heirloom burrata starter to the wood-fired duck, the restraint and balance on every plate made this dinner unforgettable. We are already planning our return.",
    author: "Devon Patel",
    role: "Fictional Sample Review · Local Diner",
    rating: 5,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    src: "/images/hero-dining.jpg",
    alt: "Candlelit walnut dining table set beside the open wood-fired hearth at The Ember House",
    caption: "Main Dining Table & Hearth View",
    category: "Interior",
    aspect: "landscape",
  },
  {
    id: "gal-2",
    src: "/images/dish-scallops.jpg",
    alt: "Pan-seared Hokkaido sea scallops with saffron butter and charred fennel",
    caption: "Seared Hokkaido Scallops",
    category: "Cuisine",
    aspect: "landscape",
  },
  {
    id: "gal-3",
    src: "/images/atmosphere-interior.jpg",
    alt: "Architectural dining room featuring Venetian plaster walls, oak tables, and leather chairs",
    caption: "The Dining Room Before Dusk",
    category: "Interior",
    aspect: "landscape",
  },
  {
    id: "gal-4",
    src: "/images/dish-ribeye.jpg",
    alt: "45-day dry-aged bone-in ribeye steak sliced with garlic thyme butter",
    caption: "45-Day Dry-Aged Ribeye",
    category: "Cuisine",
    aspect: "landscape",
  },
  {
    id: "gal-5",
    src: "/images/kitchen-fire.jpg",
    alt: "Chef grilling over open embers in the restaurant hearth kitchen",
    caption: "Over the White-Oak Embers",
    category: "Kitchen",
    aspect: "landscape",
  },
  {
    id: "gal-6",
    src: "/images/cocktail-bar.jpg",
    alt: "Smoked rye whiskey old fashioned cocktail garnished with orange peel on dark bar",
    caption: "The Smoked Ember Cocktail",
    category: "Dining Experience",
    aspect: "portrait",
  },
  {
    id: "gal-7",
    src: "/images/dish-truffle-pasta.jpg",
    alt: "Handmade tagliolini pasta topped generously with shaved winter black truffle",
    caption: "Black Truffle Tagliolini",
    category: "Cuisine",
    aspect: "landscape",
  },
  {
    id: "gal-8",
    src: "/images/fine-plating.jpg",
    alt: "Coastal grilled scallops and chilled cocktail arranged across a rustic timber table",
    caption: "Coastal Plates & Aperitifs",
    category: "Dining Experience",
    aspect: "portrait",
  },
  {
    id: "gal-9",
    src: "/images/dish-duck.jpg",
    alt: "Wood-roasted duck breast with smoked parsnip puree and charred radicchio",
    caption: "Hearth-Roasted Duck Breast",
    category: "Cuisine",
    aspect: "landscape",
  },
  {
    id: "gal-10",
    src: "/images/private-table.jpg",
    alt: "Guests toasting wine glasses over candlelit dinner plates",
    caption: "Evening Gatherings & Wine Service",
    category: "Dining Experience",
    aspect: "landscape",
  },
  {
    id: "gal-11",
    src: "/images/dish-dessert.jpg",
    alt: "Rich dark chocolate tart plated for dessert service",
    caption: "Smoked Dark Chocolate Tart",
    category: "Cuisine",
    aspect: "landscape",
  },
  {
    id: "gal-12",
    src: "/images/dish-burrata.jpg",
    alt: "Row of plated hand-cut beef tartare garnished with radish veils and micro herbs",
    caption: "Hand-Cut Beef Tartare Lineup",
    category: "Cuisine",
    aspect: "landscape",
  },
  {
    id: "gal-13",
    src: "/images/hearth-flames.jpg",
    alt: "Chef cooking with lively flames inside the open restaurant kitchen",
    caption: "Live Fire Service",
    category: "Kitchen",
    aspect: "landscape",
  },
  {
    id: "gal-14",
    src: "/images/wine-table.jpg",
    alt: "Polished crystal wine glasses set on wooden dining tables",
    caption: "Glassware & Evening Table Prep",
    category: "Dining Experience",
    aspect: "landscape",
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: "01",
    title: "Live-Fire Discipline",
    description:
      "Every savory course touches white-oak embers or cast-iron heat—building depth through patient flame rather than excess sauce.",
  },
  {
    index: "02",
    title: "Hyper-Seasonal Sourcing",
    description:
      "We partner directly with small Willamette growers, coastal day-boat fishers, and heritage grain millers so menus shift naturally with the harvest.",
  },
  {
    index: "03",
    title: "Quiet Hospitality",
    description:
      "No pretension, no hurried turns. Warm lighting, attentive pacing, and genuine conversation guide every table from first pour to final bite.",
  },
  {
    index: "04",
    title: "Cellar & Hearth Pairing",
    description:
      "Our beverage list celebrates low-intervention vineyards, smoked botanical spirits, and house-fermented zero-proof pairings.",
  },
];

export const STORY_TIMELINE = [
  {
    year: "2019",
    title: "A Single Brick Hearth",
    description:
      "Chef Julian Vance and hospitality director Nora Lindqvist sketched the first dining room around a custom-built brick grill inside a former textile warehouse.",
  },
  {
    year: "2021",
    title: "Direct Farm Collective",
    description:
      "Launched year-round planting partnerships with nine regional organic farms, letting harvest calendars dictate each seasonal tasting menu.",
  },
  {
    year: "2023",
    title: "The Cellar & Bar Program",
    description:
      "Expanded the lounge with a 180-label minimal-intervention cellar and a dedicated smoke-infusion cocktail station crafted from kitchen trimmings.",
  },
  {
    year: "2025",
    title: "Editorial Dining Today",
    description:
      "Welcoming forty-two guests nightly across intimate oak tables and a six-seat chef's hearth counter—deliberately small, unhurried, and personal.",
  },
];

export const DIETARY_LABELS: Record<DietaryTag, string> = {
  V: "Vegetarian",
  VG: "Vegan",
  GF: "Gluten-Free",
  DF: "Dairy-Free",
};
