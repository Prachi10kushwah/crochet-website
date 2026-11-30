export const INITIAL_PRODUCTS = [
  {
    id: "prod-1",
    title: "Daisy Granny Square Tote Bag",
    price: 899,
    category: "Bags",
    seller: "Meera's Yarn Studio",
    rating: 4.9,
    reviews: 42,
    material: "100% Combed Cotton Yarn",
    badge: "Bestseller",
    emoji: "🌼",
    bgTone: "bg-[#f8eae4]",
    description:
      "Hand-crocheted daisy motif tote bag with sturdy braided straps and soft cotton lining. Perfect for college, markets, or sunny brunches.",
  },
  {
    id: "prod-2",
    title: "Strawberry Milk Cow Plushie",
    price: 649,
    category: "Plushies",
    seller: "LoopsByAnanya",
    rating: 4.8,
    reviews: 31,
    material: "Velvet Chenille Yarn",
    badge: "Handmade",
    emoji: "🐮",
    bgTone: "bg-[#f5e1e4]",
    description:
      "Ultra-soft amigurumi cow plushie stuffed with hypoallergenic fiberfill. Safe for gifting and desk decor.",
  },
  {
    id: "prod-3",
    title: "Sage Ruffle Bucket Hat",
    price: 749,
    category: "Apparel",
    seller: "CozyHook Crafts",
    rating: 4.7,
    reviews: 19,
    material: "Soft Acrylic-Cotton Blend",
    badge: "Trending",
    emoji: "👒",
    bgTone: "bg-[#eaece2]",
    description:
      "Breathable handmade bucket hat with a gentle wavy brim. Lightweight and foldable for travel.",
  },
  {
    id: "prod-4",
    title: "Rose & Lavender Coaster Set (4 pcs)",
    price: 450,
    category: "Home Decor",
    seller: "YarnBloom Originals",
    rating: 5.0,
    reviews: 27,
    material: "Mercerized Cotton",
    badge: "Gift Pick",
    emoji: "🌸",
    bgTone: "bg-[#f4e5df]",
    description:
      "Set of 4 floral crochet coasters that double as a mini bouquet when rolled into the matching pot.",
  },
  {
    id: "prod-5",
    title: "Bow Hair Claw & Scrunchie Duo",
    price: 299,
    category: "Accessories",
    seller: "PetalStitches",
    rating: 4.8,
    reviews: 54,
    material: "Fine Cotton Thread",
    badge: "New",
    emoji: "🎀",
    bgTone: "bg-[#f7e7eb]",
    description:
      "Delicate hand-crocheted coquette bow hair accessory set in dusty rose and cream.",
  },
  {
    id: "prod-6",
    title: "Pastel Patchwork Cardigan",
    price: 2499,
    category: "Apparel",
    seller: "Meera's Yarn Studio",
    rating: 4.9,
    reviews: 14,
    material: "Chunky Merino Blend",
    badge: "Limited",
    emoji: "🧶",
    bgTone: "bg-[#f1e6dc]",
    description:
      "Cozy oversized granny-square cardigan crafted over 24 hours with pastel cream, blush, and cocoa squares.",
  },
];

export const STITCH_GLOSSARY = [
  {
    abbr: "ch",
    name: "Chain Stitch",
    level: "Beginner",
    summary: "The foundation of almost every crochet project. Yarn over and pull through the loop on your hook.",
  },
  {
    abbr: "sc",
    name: "Single Crochet",
    level: "Beginner",
    summary: "Creates a tight, dense fabric ideal for amigurumi plushies, bags, and coasters.",
  },
  {
    abbr: "hdc",
    name: "Half Double Crochet",
    level: "Beginner",
    summary: "Sits between single and double crochet in height—soft and flexible for hats and scarves.",
  },
  {
    abbr: "dc",
    name: "Double Crochet",
    level: "Beginner",
    summary: "Tall, airy stitch used in granny squares, shawls, and lacy summer tops.",
  },
  {
    abbr: "mr",
    name: "Magic Ring",
    level: "Intermediate",
    summary: "Adjustable starting loop for working in the round without leaving a center hole.",
  },
];

export const TUTORIALS = [
  {
    id: "tut-1",
    title: "Your First Granny Square",
    level: "Beginner",
    duration: "20 mins",
    hookSize: "4.0 mm",
    yarn: "Medium (4-ply) Cotton",
    emoji: "🟩",
    summary: "Master the classic crochet motif used to make tote bags, blankets, and cardigans.",
    steps: [
      {
        title: "Make a Magic Ring (or Chain 4 & Join)",
        detail: "Wrap yarn around two fingers to form an X, pull up a loop, and chain 3 (counts as your first double crochet).",
      },
      {
        title: "Round 1: Create 4 Clusters",
        detail: "Work 2 double crochets (dc) into the ring, chain 2 for the corner. Repeat (3 dc, ch 2) three more times and slip stitch to the top of starting ch-3.",
      },
      {
        title: "Round 2: Build the Corners",
        detail: "Slip stitch into the nearest ch-2 corner space. Work (3 dc, ch 2, 3 dc) in every corner space with ch-1 between corners.",
      },
      {
        title: "Fasten Off & Weave Ends",
        detail: "Cut yarn leaving a 10cm tail, pull through the last loop, and weave ends neatly on the back with a tapestry needle.",
      },
    ],
  },
  {
    id: "tut-2",
    title: "Mini Crochet Tulip Keychain",
    level: "Beginner",
    duration: "30 mins",
    hookSize: "3.5 mm",
    yarn: "Cotton DK + Fiberfill",
    emoji: "🌷",
    summary: "A cute, quick project you can gift or sell at craft fairs—great practice for working in rounds.",
    steps: [
      {
        title: "Start the Tulip Cup",
        detail: "Make a magic ring with 6 single crochets (sc). Pull tight and place a stitch marker.",
      },
      {
        title: "Increase Rounds",
        detail: "Round 2: 2 sc in each stitch (12 sc). Round 3: (1 sc, 1 inc) x 6 (18 sc).",
      },
      {
        title: "Shape the Body & Stuff",
        detail: "Work 5 rounds of 18 sc even. Stuff lightly with fiberfill before closing.",
      },
      {
        title: "Pinch & Sew the Petals",
        detail: "Pinch opposite edges together and stitch across the center, then pinch the other two sides to form 4 petals. Add a green stem and keyring!",
      },
    ],
  },
  {
    id: "tut-3",
    title: "Textured Market Tote Bag",
    level: "Intermediate",
    duration: "2.5 hrs",
    hookSize: "4.5 mm",
    yarn: "2 Skeins Combed Cotton",
    emoji: "👜",
    summary: "Learn how to crochet a sturdy flat base, mesh body, and reinforced handles that won't stretch out.",
    steps: [
      {
        title: "Crochet the Oval Base",
        detail: "Chain 26 and work single crochets around both sides of the chain, increasing 3 sc at each end for 4 rounds.",
      },
      {
        title: "Mesh Body Rounds",
        detail: "Work (1 dc, ch 1, skip 1 stitch) around for 14 rounds to create a stretchy, breathable net.",
      },
      {
        title: "Top Rim & Handles",
        detail: "Work 2 rounds of sc, then chain 55 for each handle, skipping 20 stitches across the top edge.",
      },
      {
        title: "Reinforce the Straps",
        detail: "Work 2 more rounds of sc around the entire rim and handles for extra strength.",
      },
    ],
  },
  {
    id: "tut-4",
    title: "Pricing & Photographing Your Crochet to Sell",
    level: "Creator Guide",
    duration: "15 mins",
    hookSize: "No hook needed",
    yarn: "Business Basics",
    emoji: "📸",
    summary: "Turn your hobby into income: calculate yarn cost + time, style natural-light photos, and list on YarnBloom.",
    steps: [
      {
        title: "Use a Simple Pricing Formula",
        detail: "Start with (Material Cost x 2) + (Hours Spent x Hourly Rate) so your handmade time is valued fairly.",
      },
      {
        title: "Shoot in Soft Natural Light",
        detail: "Place your piece near a window on a neutral linen or wooden surface—avoid harsh flash.",
      },
      {
        title: "Write Clear Care & Size Details",
        detail: "Mention yarn fiber (cotton/acrylic), dimensions, and hand-wash instructions to build buyer trust.",
      },
      {
        title: "Publish in YarnBloom Seller Studio",
        detail: "Head to the Sell section below, fill in your item details, and list it live in the shop!",
      },
    ],
  },
];
