export type MenuItem = {
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  badge?: "NEW" | "POPULAR";
  dietary?: string[];
  ingredients?: string[];
};

export const CATEGORIES = [
  "All Items",
  "Hot Coffee",
  "Cold Coffee",
  "Non-Coffee Drinks",
  "Breakfast",
  "Sandwiches",
  "Bakery & Desserts",
] as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    slug: "espresso",
    name: "Classic Espresso",
    description: "A bold double shot pulled fresh, with a rich crema.",
    price: 4.5,
    category: "Hot Coffee",
    image: "/images/coffee 1.jfif",
    badge: "POPULAR",
    dietary: ["Vegan", "Gluten-Free"],
    ingredients: ["Espresso blend", "Filtered water"],
  },
  {
    slug: "cappuccino",
    name: "Cappuccino",
    description: "Espresso, steamed milk and a dusting of cocoa.",
    price: 5.0,
    category: "Hot Coffee",
    image: "/images/coffee 1.jfif",
    dietary: ["Vegetarian"],
    ingredients: ["Espresso", "Steamed milk", "Cocoa"],
  },
  {
    slug: "masala-chai-latte",
    name: "Masala Chai Latte",
    description: "Spiced chai slow-brewed with silky steamed milk.",
    price: 5.5,
    category: "Hot Coffee",
    image: "/images/chai 1.png",
    badge: "NEW",
    dietary: ["Vegetarian"],
    ingredients: ["Assam tea", "Cardamom", "Ginger", "Milk"],
  },
  {
    slug: "cold-brew",
    name: "Cold Brew",
    description: "18-hour steeped coffee over ice. Smooth and low-acid.",
    price: 5.5,
    category: "Cold Coffee",
    image: "/images/coffee 1.jfif",
    badge: "POPULAR",
    dietary: ["Vegan", "Gluten-Free"],
    ingredients: ["Coarse coffee", "Cold water", "Ice"],
  },
  {
    slug: "iced-chai",
    name: "Iced Masala Chai",
    description: "Chilled spiced chai with a splash of vanilla.",
    price: 5.0,
    category: "Cold Coffee",
    image: "/images/chai 1.png",
    dietary: ["Vegetarian"],
    ingredients: ["Chai concentrate", "Milk", "Vanilla", "Ice"],
  },
  {
    slug: "mango-lassi",
    name: "Mango Lassi",
    description: "Creamy yogurt smoothie with ripe Alphonso mango.",
    price: 6.0,
    category: "Non-Coffee Drinks",
    image: "/images/chatpateeee.png",
    badge: "NEW",
    dietary: ["Vegetarian", "Gluten-Free"],
    ingredients: ["Yogurt", "Mango", "Cardamom", "Honey"],
  },
  {
    slug: "hot-chocolate",
    name: "Hot Chocolate",
    description: "Melted dark chocolate whisked into warm milk.",
    price: 5.5,
    category: "Non-Coffee Drinks",
    image: "/images/logo.png",
    dietary: ["Vegetarian"],
    ingredients: ["Dark chocolate", "Milk", "Cinnamon"],
  },
  {
    slug: "mint-lemonade",
    name: "Mint Lemonade",
    description: "Crushed mint, fresh lemon and a hint of soda.",
    price: 4.5,
    category: "Non-Coffee Drinks",
    image: "/images/leaf-Photoroom.png",
    dietary: ["Vegan", "Gluten-Free"],
    ingredients: ["Mint", "Lemon", "Soda", "Sugar"],
  },
  {
    slug: "masala-omelette",
    name: "Masala Omelette",
    description: "Fluffy eggs tossed with onions, tomatoes and spices.",
    price: 7.5,
    category: "Breakfast",
    image: "/images/momo.png",
    badge: "POPULAR",
    dietary: ["Vegetarian", "Gluten-Free"],
    ingredients: ["Eggs", "Onion", "Tomato", "Masala"],
  },
  {
    slug: "avocado-toast",
    name: "Avocado Toast",
    description: "Sourdough piled with smashed avo, chili flakes and seeds.",
    price: 8.5,
    category: "Breakfast",
    image: "/images/chatateeee-Photoroom.png",
    badge: "NEW",
    dietary: ["Vegan", "Gluten-Free option"],
    ingredients: ["Sourdough", "Avocado", "Chili", "Seeds"],
  },
  {
    slug: "paneer-tikka-sandwich",
    name: "Paneer Tikka Sandwich",
    description: "Grilled paneer tikka with mint chutney, toasted sourdough.",
    price: 8.0,
    category: "Sandwiches",
    image: "/images/chowmieen-Photoroom.png",
    badge: "POPULAR",
    dietary: ["Vegetarian"],
    ingredients: ["Paneer", "Mint chutney", "Sourdough", "Spices"],
  },
  {
    slug: "grilled-cheese",
    name: "Triple Cheese Grilled",
    description: "Three cheeses, caramelized onions, pressed golden.",
    price: 7.0,
    category: "Sandwiches",
    image: "/images/chatpateeee.png",
    dietary: ["Vegetarian"],
    ingredients: ["Cheddar", "Mozzarella", "Onions", "Bread"],
  },
  {
    slug: "blueberry-muffin",
    name: "Blueberry Muffin",
    description: "Baked fresh every morning with a crumbly sugar top.",
    price: 4.0,
    category: "Bakery & Desserts",
    image: "/images/pakoooda.png",
    badge: "NEW",
    dietary: ["Vegetarian"],
    ingredients: ["Flour", "Blueberries", "Butter", "Sugar"],
  },
  {
    slug: "choco-chip-cookie",
    name: "Choco Chip Cookie",
    description: "Gooey-centered cookie baked to order.",
    price: 3.5,
    category: "Bakery & Desserts",
    image: "/images/chatateeee-Photoroom.png",
    dietary: ["Vegetarian"],
    ingredients: ["Flour", "Chocolate chips", "Butter", "Brown sugar"],
  },
];

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content: string[];
};

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "art-of-perfect-espresso",
    title: "The Art of the Perfect Espresso",
    excerpt:
      "Dialing in a shot is part science, part instinct. Here's how our baristas chase crema every single morning.",
    category: "Brewing Guides",
    date: "Dec 12, 2026",
    readTime: "6 min read",
    image: "/images/coffee 1.jfif",
    content: [
      "A great espresso starts long before the machine warms up. It starts with the bean – freshly roasted, rested for exactly the right number of days, and ground seconds before it hits the portafilter.",
      "We dose 18 grams, tamp level, and aim for a 36-gram yield in about 27 seconds. Miss any of those numbers and the shot tells you immediately – sour means under-extracted, bitter means over.",
      "The crema should be thick, reddish-brown and aromatic. If it collapses in seconds, the coffee is stale or the roast is off.",
      "Come try a flight of single-origin espressos on Fridays – tasting notes on the board, zero pretension.",
    ],
  },
  {
    slug: "behind-the-bar",
    title: "Behind the Bar: A Day with Our Baristas",
    excerpt:
      "4:30 AM alarms, latte art practice and the quiet joy of a perfect pour. A peek into our morning ritual.",
    category: "Behind the Scenes",
    date: "Dec 5, 2026",
    readTime: "5 min read",
    image: "/images/chai 1.png",
    content: [
      "The cafe opens at 7, but our day starts at 4:30. Beans get weighed, the machine gets backflushed, and the first test shot of the morning decides if we're dialing in or starting over.",
      "By 6:45 the pastry case is stocked and the playlist is cued. First regulars arrive at 7:15 sharp – they know the oat latte is ready before they ask.",
      "Mid-morning is pure flow: a steady rhythm of grinding, pulling and steaming. It's meditative work disguised as a rush.",
      "Afternoon slows down. That's when we restock, plan the weekend menu and argue (amicably) about the next seasonal drink.",
    ],
  },
  {
    slug: "summer-sips-preview",
    title: "Seasonal Sips: Summer Menu Preview",
    excerpt:
      "Mango cold foam, yuzu espresso tonic and a chai that's basically a dessert. Summer is coming to Brew & Bloom.",
    category: "Seasonal Drinks",
    date: "Nov 28, 2026",
    readTime: "4 min read",
    image: "/images/chatpateeee.png",
    content: [
      "Every season we retire a few drinks and birth a few new ones. Summer's lineup is our favorite yet.",
      "The Mango Cold Foam stacks vanilla cold brew under a cloud of mango-whipped cream. It looks like a dessert and drinks like a coffee.",
      "Yuzu Espresso Tonic is the crowd surprise – bitter espresso, bright citrus, sparkling water. Serve over a big cube and a grapefruit wheel.",
      "And the Iced Masala Chai gets a summer remix: extra cardamom, a touch of rose, served over crushed ice.",
    ],
  },
  {
    slug: "slow-mornings",
    title: "Cafe Culture: Why We Love Slow Mornings",
    excerpt:
      "No laptops before 9, no rush orders, just coffee and conversation. On building a cafe for lingering.",
    category: "Cafe Culture",
    date: "Nov 15, 2026",
    readTime: "7 min read",
    image: "/images/landing image-Photoroom.png",
    content: [
      "We designed Brew & Bloom for the in-between hours – the morning that doesn't need to be productive, the afternoon that deserves a second cup.",
      "That's why our tables are spaced for conversation, our playlist stays under conversation volume, and our staff never hurries you.",
      "Slow doesn't mean empty. It means the person making your coffee knows your name by the second visit.",
      "Stay for one more chapter. That's the whole idea.",
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Maya R.",
    role: "Regular since opening week",
    quote:
      "The cold brew here ruined every other coffee for me. Smooth, chocolatey, gone too fast.",
    rating: 5,
  },
  {
    name: "Daniel K.",
    role: "Works from the cafe",
    quote:
      "Best wifi, best playlists, best oat latte in the neighborhood. My office is officially here.",
    rating: 5,
  },
  {
    name: "Priya S.",
    role: "Weekend regular",
    quote:
      "Came for the coffee, stayed for the avocado toast and the fact that nobody rushes you. Perfect.",
    rating: 5,
  },
  {
    name: "Leo M.",
    role: "First-time visitor",
    quote:
      "The masala chai latte is dangerous. I ordered two and pretended it was for a friend.",
    rating: 4,
  },
];

export const HOURS = [
  ["Monday – Friday", "7:00 AM – 8:00 PM"],
  ["Saturday", "8:00 AM – 9:00 PM"],
  ["Sunday", "8:00 AM – 6:00 PM"],
];

export const ADDRESS = {
  street: "42 Bloom Street, Arts District",
  city: "Portland, OR 97209",
  phone: "+1 (555) 010-0199",
  email: "hello@brewandbloom.cafe",
};
