export const CATEGORIES = [
  {
    name: "Crochet Flowers",
    slug: "Crochet Flowers",
    tagline: "Forever-blooming bouquets & stems",
    image:
      "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=700&q=80",
    emoji: "🌷",
  },
  {
    name: "Crochet Keychains",
    slug: "Crochet Keychains",
    tagline: "Pocket-sized charm for bags & keys",
    image:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=80",
    emoji: "🔑",
  },
  {
    name: "Crochet Bags",
    slug: "Crochet Bags",
    tagline: "Granny square totes & market slings",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80",
    emoji: "👜",
  },
  {
    name: "Crochet Accessories",
    slug: "Crochet Accessories",
    tagline: "Hair bows, headbands & scrunchies",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80",
    emoji: "🎀",
  },
  {
    name: "Crochet Toys & Plushies",
    slug: "Crochet Toys & Plushies",
    tagline: "Soft amigurumi companions",
    image:
      "https://images.unsplash.com/photo-1559715541-5daf8a0296d0?auto=format&fit=crop&w=700&q=80",
    emoji: "🧸",
  },
  {
    name: "Crochet Home Decor",
    slug: "Crochet Home Decor",
    tagline: "Coasters, throws & table runners",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80",
    emoji: "🏡",
  },
  {
    name: "Crochet Clothing",
    slug: "Crochet Clothing",
    tagline: "Cardigans, bucket hats & shrugs",
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80",
    emoji: "🧥",
  },
  {
    name: "Customized Gifts",
    slug: "Customized Gifts",
    tagline: "Personalized keepsakes made to order",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
    emoji: "🎁",
  },
];

export const INITIAL_PRODUCTS = [
  {
    id: "yb-1",
    name: "Blush Tulip & Lavender Forever Bouquet",
    price: 1199,
    category: "Crochet Flowers",
    createdAt: "2026-12-10",
    featured: true,
    stock: 12,
    customizable: true,
    colors: ["Blush Pink", "Cream & Sage", "Lavender Mist"],
    seller: {
      name: "Meera's Yarn Studio",
      location: "Jaipur, India",
      rating: 4.9,
      sales: 148,
    },
    rating: 4.9,
    reviewsCount: 38,
    description:
      "Hand-crocheted bouquet of 3 blush tulips, 2 lavender sprigs, and eucalyptus leaves wrapped in kraft linen paper. Never wilts and makes an unforgettable keepsake gift.",
    images: [
      "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=900&q=80",
    ],
    reviews: [
      {
        id: "r1",
        author: "Aarohi K.",
        rating: 5,
        comment: "Looks even prettier in person! Gifted it for my sister's graduation.",
        date: "2 days ago",
      },
      {
        id: "r2",
        author: "Riya S.",
        rating: 5,
        comment: "Tight neat stitches and lovely packaging.",
        date: "1 week ago",
      },
    ],
  },
  {
    id: "yb-2",
    name: "Daisy Granny Square Tote Bag",
    price: 1450,
    category: "Crochet Bags",
    createdAt: "2026-12-12",
    featured: true,
    stock: 8,
    customizable: true,
    colors: ["Warm Cream", "Sage & Ivory", "Espresso Brown"],
    seller: {
      name: "Loop & Loom",
      location: "Bengaluru, India",
      rating: 4.8,
      sales: 96,
    },
    rating: 4.8,
    reviewsCount: 29,
    description:
      "Spacious hand-crocheted daisy motif tote bag crafted with 100% combed cotton yarn and reinforced braided shoulder straps. Easily fits a 14-inch laptop and daily essentials.",
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80",
    ],
    reviews: [
      {
        id: "r3",
        author: "Neha M.",
        rating: 5,
        comment: "Sturdy straps and zero stretching even with books inside.",
        date: "5 days ago",
      },
    ],
  },
  {
    id: "yb-3",
    name: "Strawberry Milk Cow Amigurumi Plushie",
    price: 799,
    category: "Crochet Toys & Plushies",
    createdAt: "2026-12-14",
    featured: true,
    stock: 15,
    customizable: true,
    colors: ["Strawberry Pink", "Caramel Mocha"],
    seller: {
      name: "LoopsByAnanya",
      location: "Pune, India",
      rating: 5.0,
      sales: 210,
    },
    rating: 5.0,
    reviewsCount: 54,
    description:
      "Ultra-soft velvet chenille cow plushie stuffed with hypoallergenic fiberfill and embroidered safety details. A cozy desk buddy or nursery gift.",
    images: [
      "https://images.unsplash.com/photo-1559715541-5daf8a0296d0?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80",
    ],
    reviews: [
      {
        id: "r4",
        author: "Kavya D.",
        rating: 5,
        comment: "So squishy and well-made. My daughter hasn't put it down!",
        date: "3 days ago",
      },
    ],
  },
  {
    id: "yb-4",
    name: "Mini Sunflower & Bee Keychain Duo",
    price: 349,
    category: "Crochet Keychains",
    createdAt: "2026-12-15",
    featured: true,
    stock: 25,
    customizable: true,
    colors: ["Sunny Yellow", "Pastel Peach"],
    seller: {
      name: "PetalStitches",
      location: "Delhi, India",
      rating: 4.9,
      sales: 312,
    },
    rating: 4.9,
    reviewsCount: 61,
    description:
      "Adorable pair of mini sunflower and bumblebee crochet keychains on brass swivel clasps. Lightweight and durable for backpacks, keys, and AirPods cases.",
    images: [
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=900&q=80",
    ],
    reviews: [],
  },
  {
    id: "yb-5",
    name: "Coquette Ribbon Bow Hair Claw & Scrunchie",
    price: 399,
    category: "Crochet Accessories",
    createdAt: "2026-12-11",
    featured: false,
    stock: 20,
    customizable: true,
    colors: ["Dusty Rose", "Ivory Cream", "Forest Olive"],
    seller: {
      name: "PetalStitches",
      location: "Delhi, India",
      rating: 4.9,
      sales: 312,
    },
    rating: 4.8,
    reviewsCount: 22,
    description:
      "Delicate hand-crocheted bow hair clip paired with a ruffled cotton scrunchie. Gentle on hair and adds an effortless handmade touch.",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    ],
    reviews: [],
  },
  {
    id: "yb-6",
    name: "Botanical Rose Coaster Set (4 Pieces)",
    price: 549,
    category: "Crochet Home Decor",
    createdAt: "2026-12-08",
    featured: true,
    stock: 14,
    customizable: true,
    colors: ["Terracotta & Cream", "Sage & Blush"],
    seller: {
      name: "YarnBloom Originals",
      location: "Mumbai, India",
      rating: 4.9,
      sales: 175,
    },
    rating: 4.9,
    reviewsCount: 33,
    description:
      "Set of 4 absorbent mercerized cotton coasters that fold neatly into a mini crochet flower pot when not in use.",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    ],
    reviews: [],
  },
  {
    id: "yb-7",
    name: "Heirloom Pastel Patchwork Cardigan",
    price: 2899,
    category: "Crochet Clothing",
    createdAt: "2026-12-16",
    featured: true,
    stock: 4,
    customizable: true,
    colors: ["Earth & Cream", "Peach Sorbet"],
    seller: {
      name: "Meera's Yarn Studio",
      location: "Jaipur, India",
      rating: 4.9,
      sales: 148,
    },
    rating: 5.0,
    reviewsCount: 16,
    description:
      "Cozy relaxed-fit granny square cardigan crafted over 24 hours with soft merino-cotton blend yarn and wooden buttons.",
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80",
    ],
    reviews: [],
  },
  {
    id: "yb-8",
    name: "Custom Initial & Birth-Flower Gift Hamper",
    price: 1599,
    category: "Customized Gifts",
    createdAt: "2026-12-17",
    featured: false,
    stock: 10,
    customizable: true,
    colors: ["Custom Palette"],
    seller: {
      name: "YarnBloom Originals",
      location: "Mumbai, India",
      rating: 4.9,
      sales: 175,
    },
    rating: 4.9,
    reviewsCount: 19,
    description:
      "Bespoke crochet gift box featuring a custom initial keychain, single-stem birth flower, and hand-lettered keepsake card.",
    images: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80",
    ],
    reviews: [],
  },
];

export const TUTORIALS = [
  {
    id: "tut-1",
    title: "Classic Crochet Tulip Flower",
    category: "Crochet Flowers",
    level: "Beginner",
    duration: "25 mins",
    thumbnail:
      "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=800&q=80",
    youtubeEmbedUrl: "https://www.youtube.com/embed/aAxGTnVNJiE",
    description:
      "Learn to crochet a realistic 3D tulip with leaf and wrapped stem—perfect for everlasting bouquets and gifts.",
    materials: [
      "4-ply Cotton Yarn (Pink & Sage Green)",
      "3.5 mm Crochet Hook",
      "Floral Wire (25 cm) & Fiberfill",
      "Tapestry Needle & Scissors",
    ],
    yarnAndHook: "Medium 4-ply combed cotton with a 3.5 mm aluminum hook for tight, structured petals.",
    introduction:
      "Crocheted tulips are one of the most rewarding beginner projects. You only need Magic Ring, Single Crochet, and Increase stitches.",
    steps: [
      {
        title: "Magic Ring & Base Rounds",
        instruction:
          "Start with a magic ring and work 6 single crochets (sc). Pull tight. Round 2: work 2 sc in each stitch (12 sc). Round 3: (1 sc, 1 inc) x 6 (18 sc).",
        image:
          "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Build the Tulip Cup",
        instruction:
          "Work Rounds 4 to 10 evenly with 18 sc in each round. Keep your tension consistent so no stuffing peeks through.",
        image:
          "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Insert Stem, Stuff & Pinch Petals",
        instruction:
          "Insert floral wire through the bottom center, add fiberfill, then pinch opposite edges together and stitch across the center in a cross (+) shape to form 4 petals.",
        image:
          "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Crochet Leaf & Wrap Stem",
        instruction:
          "Chain 12 for the leaf, work sc, hdc, and dc along the chain to shape it, then wrap green yarn neatly down the wire.",
        image:
          "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=600&q=80",
      },
    ],
    tips: [
      "Use a stitch marker at the start of every round so you don't lose count.",
      "A tiny dab of hot glue at the bottom of the stem keeps the green wrap secure.",
    ],
    finalResultImage:
      "https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tut-2",
    title: "Granny Square Market Tote Bag",
    category: "Bags",
    level: "Intermediate",
    duration: "2.5 hrs",
    thumbnail:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    youtubeEmbedUrl: "https://www.youtube.com/embed/euq0Y0P6wRk",
    description:
      "Craft a sturdy, stylish daisy granny square tote bag with reinforced braided straps that hold everyday essentials.",
    materials: [
      "3 Skeins 100% Cotton Yarn (Cream, Brown, Sage)",
      "4.0 mm Crochet Hook",
      "Stitch Markers & Yarn Needle",
    ],
    yarnAndHook: "100% mercerized cotton yarn (non-stretchy) with a 4.0 mm hook.",
    introduction:
      "This tote uses 13 classic granny squares joined in a diamond layout. Cotton yarn ensures the bag stays structured over time.",
    steps: [
      {
        title: "Crochet 13 Daisy Granny Squares",
        instruction:
          "Make a yellow center with 12 dc, switch to white for 12 puff-stitch petals, then square it off using green/cream corners (3 dc, ch 2, 3 dc).",
        image:
          "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Join Squares with Slip Stitch",
        instruction:
          "Lay out the 13 squares with right sides facing together and join along the back loops for a clean, flat seam.",
        image:
          "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Add Top Border & Sturdy Handles",
        instruction:
          "Work 3 rounds of single crochet around the top opening, then chain 60 for each strap and reinforce with 2 rows of sc.",
        image:
          "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
      },
    ],
    tips: [
      "Block each granny square with steam before joining so the bag edges align perfectly.",
      "Double-strand the handles if you plan to carry heavy books or a laptop.",
    ],
    finalResultImage:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tut-3",
    title: "Mini Bumblebee Amigurumi Keychain",
    category: "Keychains",
    level: "Beginner",
    duration: "35 mins",
    thumbnail:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    youtubeEmbedUrl: "https://www.youtube.com/embed/5_4d7v5pM5Q",
    description:
      "A cute pocket-sized bee keychain with clean color changes, tiny wings, and a brass keyring.",
    materials: [
      "Yellow, Black & White Cotton Yarn",
      "3.0 mm Crochet Hook",
      "6 mm Safety Eyes & Fiberfill",
      "Keyring Clasp",
    ],
    yarnAndHook: "DK weight cotton with a 3.0 mm hook for neat amigurumi stitches.",
    introduction:
      "Working in continuous spirals makes this bee seamless. You'll practice invisible color changes between yellow and black stripes.",
    steps: [
      {
        title: "Head & Stripes Body",
        instruction:
          "Start with yellow yarn: MR 6 sc, increase to 18 sc. Alternate 2 rounds yellow and 2 rounds black for 6 rounds.",
        image:
          "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Add Eyes, Stuff & Close",
        instruction:
          "Place safety eyes between Rounds 3 and 4, stuff firmly, and decrease to 6 sc before closing.",
        image:
          "https://images.unsplash.com/photo-1559715541-5daf8a0296d0?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Attach Mini Wings & Keyring",
        instruction:
          "Make two small white circles (MR 6 sc, sl st), sew onto the back, and loop a keyring through the top.",
        image:
          "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80",
      },
    ],
    tips: [
      "Finish the last yarn-over of a stitch with the new color for crisp stripe transitions.",
    ],
    finalResultImage:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tut-4",
    title: "Coquette Bow Hair Clip & Scrunchie",
    category: "Accessories",
    level: "Beginner",
    duration: "20 mins",
    thumbnail:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    youtubeEmbedUrl: "https://www.youtube.com/embed/v3u4P4oW7mA",
    description:
      "Create delicate ribbon-style crochet bows that attach to alligator clips or hair ties in under 20 minutes.",
    materials: [
      "Fine Cotton Thread or Sport Yarn",
      "2.5 mm Crochet Hook",
      "Metal Hair Clip or Elastic Band",
    ],
    yarnAndHook: "Sport-weight cotton with a 2.5 mm hook for crisp drape.",
    introduction:
      "A quick, scrap-yarn friendly accessory project that also sells wonderfully at craft pop-ups.",
    steps: [
      {
        title: "Crochet the Bow Ribbon Strip",
        instruction:
          "Chain 50 and work 3 rows of half-double crochet (hdc) turning with ch 1 at each end.",
        image:
          "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Pinch & Wrap Center",
        instruction:
          "Fold into a classic bow shape, wrap yarn tightly around the middle 8 times, and knot securely at the back.",
        image:
          "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
      },
    ],
    tips: [
      "Stiffen the tails lightly with diluted fabric starch if you want extra crispness.",
    ],
    finalResultImage:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tut-5",
    title: "Textured Bunny Amigurumi Plush",
    category: "Toys",
    level: "Advanced",
    duration: "4 hrs",
    thumbnail:
      "https://images.unsplash.com/photo-1559715541-5daf8a0296d0?auto=format&fit=crop&w=800&q=80",
    youtubeEmbedUrl: "https://www.youtube.com/embed/6a1p7vF3lM0",
    description:
      "Master seamless limb attachment, sculpted cheeks, and floppy ears in this heirloom amigurumi bunny pattern.",
    materials: [
      "Velvet Chenille Yarn (2 Skeins)",
      "4.5 mm Crochet Hook",
      "10 mm Safety Eyes & Polyester Stuffing",
    ],
    yarnAndHook: "Chunky chenille yarn with a 4.5 mm ergonomic hook.",
    introduction:
      "Designed for makers ready to level up their amigurumi shaping, invisible decreases, and facial embroidery.",
    steps: [
      {
        title: "Shape Head & Seamless Body",
        instruction:
          "Work from the top of the head down to the base in one continuous piece using invisible decreases around the neck.",
        image:
          "https://images.unsplash.com/photo-1559715541-5daf8a0296d0?auto=format&fit=crop&w=600&q=80",
      },
      {
        title: "Crochet Floppy Ears & Limbs",
        instruction:
          "Leave ears unstuffed so they drape naturally; stuff paws lightly and crochet them directly into the body rounds.",
        image:
          "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=600&q=80",
      },
    ],
    tips: [
      "Use cotton yarn for the magic ring even when working with chenille—chenille can snap when pulled tight.",
    ],
    finalResultImage:
      "https://images.unsplash.com/photo-1559715541-5daf8a0296d0?auto=format&fit=crop&w=800&q=80",
  },
];

export const CUSTOMER_REVIEWS = [
  {
    id: "rev-1",
    name: "Ananya Sharma",
    role: "Verified Buyer",
    rating: 5,
    text: "Ordered a custom tulip bouquet for my mom's birthday and she cried happy tears! The craftsmanship on YarnBloom feels so personal and warm.",
  },
  {
    id: "rev-2",
    name: "Ishita Verma",
    role: "Beginner Maker",
    rating: 5,
    text: "I started with the written Tulip tutorial because I prefer reading steps over pausing videos. Made my first flower in one evening!",
  },
  {
    id: "rev-3",
    name: "Meera Nair",
    role: "Independent Seller",
    rating: 5,
    text: "Selling my crochet bags on YarnBloom helped me turn my weekend hobby into steady orders from people who truly value handmade work.",
  },
];
