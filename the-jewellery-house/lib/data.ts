export type Category = "Rings" | "Necklaces" | "Earrings" | "Bracelets";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  gallery: string[];
  description: string;
  material: string;
  details: string[];
  label?: string;
  collections: string[];
  variantLabel?: string;
  variants?: string[];
};

const image = (id: string, width = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=86`;

export const FALLBACK_PRODUCT_IMAGE = image("photo-1617038220319-276d3cfab638");

const galleries = (first: string, second: string, third: string) => [
  image(first),
  image(second),
  image(third),
];

export const products: Product[] = [
  {
    id: "p-01", slug: "celeste-signet-ring", name: "Celeste Signet Ring", category: "Rings", price: 248,
    image: image("photo-1605100804763-247f67b3557e"), gallery: galleries("photo-1605100804763-247f67b3557e", "photo-1617038220319-276d3cfab638", "photo-1608042314453-ae338d80c427"),
    description: "A softly sculpted signet in polished vermeil, designed as an everyday signature.", material: "18k gold vermeil on recycled sterling silver", details: ["Hand-finished", "Hypoallergenic sterling silver", "Made to layer"], label: "Best Seller", collections: ["everyday-elegance", "modern-classics"], variantLabel: "Size", variants: ["5", "6", "7", "8"],
  },
  {
    id: "p-02", slug: "solitaire-drop-necklace", name: "Solitaire Drop Necklace", category: "Necklaces", price: 295,
    image: image("photo-1599643478518-a784e5dc4c8f"), gallery: galleries("photo-1599643478518-a784e5dc4c8f", "photo-1611652022419-a9419f74343d", "photo-1596944924616-7b38e7cfac36"),
    description: "A single luminous stone suspended from a delicate chain — a quiet celebration of light.", material: "18k gold vermeil, cubic zirconia", details: ["Adjustable 16–18 in chain", "Lobster clasp", "Hand-polished finish"], label: "New", collections: ["the-golden-edit", "gifts-that-last"], variantLabel: "Length", variants: ["16 in", "18 in"],
  },
  {
    id: "p-03", slug: "muse-hoop-earrings", name: "Muse Hoop Earrings", category: "Earrings", price: 185,
    image: image("photo-1535632066927-ab7c9ab60908"), gallery: galleries("photo-1535632066927-ab7c9ab60908", "photo-1635767798638-3e25273a8236", "photo-1617038220319-276d3cfab638"),
    description: "The essential hoop, reimagined with a softly rounded profile and polished warmth.", material: "Recycled sterling silver with 18k gold plating", details: ["24mm diameter", "Secure click closure", "Pair of two"], collections: ["everyday-elegance", "modern-classics"],
  },
  {
    id: "p-04", slug: "luna-chain-bracelet", name: "Luna Chain Bracelet", category: "Bracelets", price: 220,
    image: image("photo-1573408301185-9146fe634ad0"), gallery: galleries("photo-1573408301185-9146fe634ad0", "photo-1611652022419-a9419f74343d", "photo-1605100804763-247f67b3557e"),
    description: "Fine links catch the light with every movement in this considered, weightless bracelet.", material: "14k gold-filled chain", details: ["Adjustable 6.5–7.5 in", "Spring ring clasp", "Designed for stacking"], label: "Best Seller", collections: ["the-golden-edit", "everyday-elegance"],
  },
  {
    id: "p-05", slug: "aurelia-band", name: "Aurelia Band", category: "Rings", price: 165,
    image: image("photo-1598560912005-59a0d74ad3e2"), gallery: galleries("photo-1598560912005-59a0d74ad3e2", "photo-1608042314453-ae338d80c427", "photo-1605100804763-247f67b3557e"),
    description: "A slender, softly squared band made to be worn alone or woven into your story.", material: "18k gold vermeil on sterling silver", details: ["2mm profile", "Comfort fit", "Polished by hand"], collections: ["modern-classics", "everyday-elegance"], variantLabel: "Size", variants: ["5", "6", "7", "8", "9"],
  },
  {
    id: "p-06", slug: "maris-pearl-studs", name: "Maris Pearl Studs", category: "Earrings", price: 210,
    image: image("photo-1619119069152-a2b331eb392a"), gallery: galleries("photo-1619119069152-a2b331eb392a", "photo-1635767798638-3e25273a8236", "photo-1535632066927-ab7c9ab60908"),
    description: "Petite freshwater pearls set in a warm gold frame for a modern heirloom feel.", material: "Freshwater pearl, 18k gold vermeil", details: ["8mm pearl", "Butterfly back", "Natural variations are unique"], label: "New", collections: ["gifts-that-last", "modern-classics"],
  },
  {
    id: "p-07", slug: "solstice-pendant", name: "Solstice Pendant", category: "Necklaces", price: 320,
    image: image("photo-1599643477877-530eb83abc8e"), gallery: galleries("photo-1599643477877-530eb83abc8e", "photo-1599643478518-a784e5dc4c8f", "photo-1611652022419-a9419f74343d"),
    description: "A sculptural pendant inspired by the calm geometry of the sun at its highest point.", material: "18k gold vermeil, lab-created stone", details: ["18 in cable chain", "Pendant 18mm", "Lobster clasp"], collections: ["the-golden-edit", "gifts-that-last"],
  },
  {
    id: "p-08", slug: "iris-cuff", name: "Iris Cuff", category: "Bracelets", price: 275,
    image: image("photo-1611652022419-a9419f74343d"), gallery: galleries("photo-1611652022419-a9419f74343d", "photo-1573408301185-9146fe634ad0", "photo-1599643478518-a784e5dc4c8f"),
    description: "A clean, open silhouette with a whisper of sculptural drama for special evenings.", material: "Recycled sterling silver with 18k gold plating", details: ["Open back for ease", "Fits most wrists", "Hand-finished edges"], label: "Limited", collections: ["modern-classics", "the-golden-edit"],
  },
  {
    id: "p-09", slug: "nova-stack-ring", name: "Nova Stack Ring", category: "Rings", price: 135,
    image: image("photo-1617038220319-276d3cfab638"), gallery: galleries("photo-1617038220319-276d3cfab638", "photo-1598560912005-59a0d74ad3e2", "photo-1605100804763-247f67b3557e"),
    description: "A fine ribbon of light, designed to sit beautifully beside your most-loved rings.", material: "14k gold-filled", details: ["1mm profile", "Comfort fit", "Light-catching texture"], collections: ["everyday-elegance", "gifts-that-last"], variantLabel: "Size", variants: ["5", "6", "7", "8"],
  },
  {
    id: "p-10", slug: "aurora-huggies", name: "Aurora Huggies", category: "Earrings", price: 195,
    image: image("photo-1635767798638-3e25273a8236"), gallery: galleries("photo-1635767798638-3e25273a8236", "photo-1619119069152-a2b331eb392a", "photo-1535632066927-ab7c9ab60908"),
    description: "A petite hug of gold that brings a subtle glimmer to every day.", material: "18k gold vermeil on sterling silver", details: ["12mm diameter", "Hinged closure", "Pair of two"], collections: ["everyday-elegance", "modern-classics"],
  },
  {
    id: "p-11", slug: "celestial-lariat", name: "Celestial Lariat", category: "Necklaces", price: 340,
    image: image("photo-1596944924616-7b38e7cfac36"), gallery: galleries("photo-1596944924616-7b38e7cfac36", "photo-1599643477877-530eb83abc8e", "photo-1599643478518-a784e5dc4c8f"),
    description: "A fluid lariat necklace with a small constellation of light at its center.", material: "14k gold-filled chain, cubic zirconia", details: ["Adjustable 18–20 in", "Drop 2.5 in", "Fine cable chain"], label: "Best Seller", collections: ["the-golden-edit", "modern-classics"],
  },
  {
    id: "p-12", slug: "cora-twist-hoops", name: "Cora Twist Hoops", category: "Earrings", price: 230,
    image: image("photo-1617038260897-41a1f14a8ca0"), gallery: galleries("photo-1617038260897-41a1f14a8ca0", "photo-1635767798638-3e25273a8236", "photo-1619119069152-a2b331eb392a"),
    description: "A graphic twist on the classic hoop, with a hand-drawn rhythm in every curve.", material: "18k gold vermeil", details: ["30mm diameter", "Post and hinge closure", "Pair of two"], collections: ["modern-classics", "the-golden-edit"],
  },
  {
    id: "p-13", slug: "atlas-chain", name: "Atlas Chain", category: "Necklaces", price: 285,
    image: image("photo-1611652022419-a9419f74343d"), gallery: galleries("photo-1611652022419-a9419f74343d", "photo-1599643478518-a784e5dc4c8f", "photo-1599643477877-530eb83abc8e"),
    description: "A considered chain with enough presence to stand alone, and enough ease to layer.", material: "Gold vermeil on sterling silver", details: ["18 in length", "3.4mm links", "Lobster clasp"], collections: ["the-golden-edit", "everyday-elegance"],
  },
  {
    id: "p-14", slug: "eden-tennis-bracelet", name: "Eden Tennis Bracelet", category: "Bracelets", price: 410,
    image: image("photo-1611652022419-a9419f74343d"), gallery: galleries("photo-1611652022419-a9419f74343d", "photo-1573408301185-9146fe634ad0", "photo-1608042314453-ae338d80c427"),
    description: "A fine row of light, set close and easy, for the moments that deserve a little more.", material: "Gold vermeil, lab-created stones", details: ["6.75 in length", "Box clasp with safety", "Hand-set stones"], label: "New", collections: ["gifts-that-last", "the-golden-edit"],
  },
  {
    id: "p-15", slug: "arc-sculptural-ring", name: "Arc Sculptural Ring", category: "Rings", price: 260,
    image: image("photo-1608042314453-ae338d80c427"), gallery: galleries("photo-1608042314453-ae338d80c427", "photo-1605100804763-247f67b3557e", "photo-1598560912005-59a0d74ad3e2"),
    description: "An architectural silhouette softened by a high-polish finish and satisfying weight.", material: "Recycled sterling silver", details: ["5mm profile", "Comfort fit", "Mirror-polished"], collections: ["modern-classics", "gifts-that-last"], variantLabel: "Size", variants: ["5", "6", "7", "8", "9"],
  },
  {
    id: "p-16", slug: "little-star-charm", name: "Little Star Charm", category: "Bracelets", price: 145,
    image: image("photo-1601121141461-9d6647bca1ed"), gallery: galleries("photo-1601121141461-9d6647bca1ed", "photo-1573408301185-9146fe634ad0", "photo-1611652022419-a9419f74343d"),
    description: "A tiny talisman for the person who always finds the light.", material: "18k gold vermeil", details: ["Charm 10mm", "Adjustable chain", "Gift-ready presentation"], label: "Gift idea", collections: ["gifts-that-last", "everyday-elegance"],
  },
];

export const collections = [
  { slug: "everyday-elegance", name: "Everyday Elegance", eyebrow: "THE DAILY EDIT", description: "Quietly considered pieces that make the everyday feel exceptional.", image: image("photo-1599643478518-a784e5dc4c8f") },
  { slug: "the-golden-edit", name: "The Golden Edit", eyebrow: "A STUDY IN LIGHT", description: "Warm, polished layers designed to catch the light — and keep it.", image: image("photo-1611652022419-a9419f74343d") },
  { slug: "modern-classics", name: "Modern Classics", eyebrow: "TIMELESS, REFINED", description: "The new essentials: sculptural forms with an enduring point of view.", image: image("photo-1605100804763-247f67b3557e") },
  { slug: "gifts-that-last", name: "Gifts That Last", eyebrow: "FOR THEIR STORY", description: "Meaningful pieces, wrapped with intention and made to be remembered.", image: image("photo-1619119069152-a2b331eb392a") },
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getCollection = (slug: string) => collections.find((collection) => collection.slug === slug);
