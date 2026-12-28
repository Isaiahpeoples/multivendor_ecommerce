const fs = require("fs");
const path = require("path");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const CLOUD_NAME = "dzbr13v9f";
const UPLOAD_PRESET = "acba8r8m";
const IMAGE_DIR = path.join(__dirname, "..", "tmp-transparent");
const CACHE_PATH = path.join(IMAGE_DIR, "cloudinary-urls.json");
const SELLER_ID = "user_2tPyBBxx0UcfelX4Rv5p0mMYTvE";
const STORE_URL = "northline-goods";
const SALE_END = "2027-10-31T23:59:00";

const IMAGE_FILES = [
  "northline-logo.png",
  "northline-cover.jpg",
  "womens-wool-coat.png",
  "womens-wool-coat-side.png",
  "mens-leather-sneakers.png",
  "mens-leather-sneakers-angle.png",
  "mens-navy-suit.png",
  "mens-navy-suit-detail.png",
  "makeup-palette.png",
  "makeup-palette-closed.png",
  "fitness-kit.png",
  "fitness-kit-bands.png",
  "smart-watch.png",
  "smart-watch-back.png",
  "computer-monitor.png",
  "computer-monitor-angle.png",
];

function loadCache() {
  if (!fs.existsSync(CACHE_PATH)) return {};
  return JSON.parse(fs.readFileSync(CACHE_PATH, "utf8"));
}

function saveCache(cache) {
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2));
}

async function uploadImage(filename, cache) {
  if (cache[filename]) {
    console.log(`reuse ${filename}: ${cache[filename]}`);
    return cache[filename];
  }

  const filePath = path.join(IMAGE_DIR, filename);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing image: ${filePath}`);
  }

  const buffer = fs.readFileSync(filePath);
  const form = new FormData();
  form.append("file", new Blob([buffer]), filename);
  form.append("upload_preset", UPLOAD_PRESET);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: form }
  );
  const payload = await response.json();
  if (!response.ok || !payload.secure_url) {
    throw new Error(
      `Cloudinary upload failed for ${filename}: ${JSON.stringify(payload)}`
    );
  }

  cache[filename] = payload.secure_url;
  saveCache(cache);
  console.log(`uploaded ${filename}: ${payload.secure_url}`);
  return payload.secure_url;
}

function htmlDescription(title, paragraphs, bullets) {
  const body = paragraphs.map((text) => `<p>${text}</p>`).join("\n");
  const list = bullets.map((item) => `<li>${item}</li>`).join("\n");
  return `<p><strong>${title}</strong></p>\n${body}\n<ul>\n${list}\n</ul>`;
}

function productPayload(urls, product) {
  const images = product.images.map((key, index) => ({
    url: urls[key],
    alt: `${product.name} photo ${index + 1}`,
    order: index + 1,
  }));

  return {
    name: product.name,
    description: product.description,
    slug: product.slug,
    brand: "Northline",
    shippingFeeMethod: "ITEM",
    freeShippingForAllCountries: true,
    categoryId: product.categoryId,
    subCategoryId: product.subCategoryId,
    offerTagId: product.offerTagId,
    specs: { create: product.specs },
    questions: { create: product.questions },
    variants: {
      create: [
        {
          variantName: product.variantName,
          variantDescription: product.variantDescription,
          variantImage: urls[product.images[0]],
          slug: product.variantSlug,
          isSale: true,
          saleEndDate: SALE_END,
          sku: product.sku,
          keywords: product.keywords,
          weight: product.weight,
          images: { create: images },
          colors: { create: product.colors.map((name) => ({ name })) },
          sizes: { create: product.sizes },
          specs: { create: product.variantSpecs },
        },
      ],
    },
  };
}

function catalog(urls) {
  return [
    {
      name: "Northline Studio Wool Wrap Coat",
      slug: "northline-studio-wool-wrap-coat",
      categoryId: "7ea7f323-edd4-49e0-b344-fa774ceb33d6",
      subCategoryId: "6f9cf804-6a8f-4e84-bbe9-8f4e87ada237",
      offerTagId: "2b7df06e-5ed3-4b36-bc3c-206d078fcbe8",
      variantName: "Camel Wrap Coat",
      variantSlug: "northline-studio-wool-wrap-coat-camel",
      variantDescription:
        "A tailored camel wrap coat with a self-tie belt, notched lapels, and a mid-calf length for everyday winter layering.",
      sku: "NLG-COAT-CAMEL-01",
      keywords:
        "coat,outerwear,wool,wrap coat,women,winter,camel,northline,belted coat",
      weight: 1.4,
      images: ["womens-wool-coat.png", "womens-wool-coat-side.png"],
      colors: ["#C4A574"],
      sizes: [
        { size: "XS", quantity: 18, price: 189.99, discount: 15 },
        { size: "S", quantity: 24, price: 189.99, discount: 15 },
        { size: "M", quantity: 28, price: 189.99, discount: 15 },
        { size: "L", quantity: 22, price: 189.99, discount: 15 },
        { size: "XL", quantity: 16, price: 189.99, discount: 15 },
      ],
      description: htmlDescription(
        "Tailored Wool-Blend Wrap Coat for Cold-Weather Layering",
        [
          "The Northline Studio Wool Wrap Coat is cut for a clean, long silhouette with a self-tie belt that cinches the waist without extra hardware. Soft wool-blend fabric holds warmth while remaining easy to wear over knits or office layers.",
          "Notched lapels, a hidden inner closure, and a mid-calf hem keep the coat polished for commuting, travel, and weekend wear. The camel tone pairs with denim, tailored trousers, and winter boots.",
        ],
        [
          "Wool-blend shell with a smooth interior lining",
          "Self-tie belt and notched lapel collar",
          "Side pockets and a mid-calf length",
          "Available in XS through XL",
        ]
      ),
      specs: [
        { name: "Material", value: "Wool blend shell, polyester lining" },
        { name: "Length", value: "Mid-calf" },
        { name: "Closure", value: "Wrap front with self-tie belt" },
        { name: "Collar", value: "Notched lapel" },
        { name: "Pockets", value: "Two side welt pockets" },
        { name: "Care", value: "Dry clean recommended" },
        { name: "Season", value: "Fall and winter" },
      ],
      variantSpecs: [
        { name: "Color", value: "Camel" },
        { name: "Fit", value: "Tailored wrap fit" },
        { name: "Package Includes", value: "1x wrap coat, 1x matching belt" },
      ],
      questions: [
        {
          question: "Is this coat warm enough for winter?",
          answer:
            "Yes. The wool-blend shell and full lining are designed for fall and winter layering over sweaters or light jackets.",
        },
        {
          question: "Does the coat include a belt?",
          answer:
            "Yes. A matching self-tie belt is included so you can wear the coat open or cinched at the waist.",
        },
        {
          question: "How should I choose a size?",
          answer:
            "Choose your usual coat size. If you plan to layer thick knits underneath, consider sizing up for extra room through the shoulders and sleeves.",
        },
        {
          question: "Can I machine wash this coat?",
          answer:
            "Dry cleaning is recommended to protect the wool-blend fabric, lapel shape, and lining.",
        },
      ],
    },
    {
      name: "Northline Minimalist White Leather Sneakers",
      slug: "northline-minimalist-white-leather-sneakers",
      categoryId: "e9c6f9df-fb53-4c48-bc74-51f8fc5430bf",
      subCategoryId: "d7035ec1-adb5-41f7-89cb-7d77af6feb1a",
      offerTagId: "85e5d330-67fc-432a-bb50-77960662e3ef",
      variantName: "White Leather",
      variantSlug: "northline-minimalist-white-leather-sneakers-white",
      variantDescription:
        "Clean white leather sneakers with a low profile, cushioned insole, and durable rubber cupsole.",
      sku: "NLG-SHOE-WHT-01",
      keywords:
        "sneakers,shoes,leather,white sneakers,men,casual,northline,minimalist",
      weight: 0.9,
      images: [
        "mens-leather-sneakers.png",
        "mens-leather-sneakers-angle.png",
      ],
      colors: ["#F5F5F5"],
      sizes: [
        { size: "8", quantity: 20, price: 98.0, discount: 10 },
        { size: "9", quantity: 26, price: 98.0, discount: 10 },
        { size: "10", quantity: 30, price: 98.0, discount: 10 },
        { size: "11", quantity: 24, price: 98.0, discount: 10 },
        { size: "12", quantity: 18, price: 98.0, discount: 10 },
      ],
      description: htmlDescription(
        "Everyday White Leather Sneakers with a Clean Low Profile",
        [
          "Northline Minimalist White Leather Sneakers keep the upper simple: smooth leather panels, tonal stitching, and a padded collar. The rubber cupsole adds grip for daily walking without a bulky athletic look.",
          "A cushioned insole and flexible construction make these sneakers easy to wear with jeans, chinos, or casual suiting. The bright white finish is meant to stay versatile across seasons.",
        ],
        [
          "Smooth leather upper with tonal laces",
          "Cushioned insole for all-day comfort",
          "Rubber cupsole with a low-profile silhouette",
          "Men's sizes 8 through 12",
        ]
      ),
      specs: [
        { name: "Upper", value: "Smooth leather" },
        { name: "Sole", value: "Rubber cupsole" },
        { name: "Closure", value: "Lace-up" },
        { name: "Insole", value: "Cushioned foam" },
        { name: "Style", value: "Low-top casual sneaker" },
        { name: "Care", value: "Wipe clean with a damp cloth" },
      ],
      variantSpecs: [
        { name: "Color", value: "White" },
        { name: "Fit", value: "True to size" },
        { name: "Package Includes", value: "1 pair of sneakers" },
      ],
      questions: [
        {
          question: "Are these sneakers true to size?",
          answer:
            "Yes. Most shoppers should order their usual sneaker size. If you are between sizes, choose the larger size.",
        },
        {
          question: "Is the upper real leather?",
          answer:
            "Yes. The upper is smooth leather with tonal stitching and a padded collar.",
        },
        {
          question: "Can I wear these with a suit?",
          answer:
            "Yes. The low-profile white leather design works with casual suiting, chinos, and denim.",
        },
        {
          question: "How do I clean the sneakers?",
          answer:
            "Wipe the leather with a damp cloth and mild soap. Let them air dry away from direct heat.",
        },
      ],
    },
    {
      name: "Northline Modern Fit Navy Wool Blend Suit",
      slug: "northline-modern-fit-navy-wool-blend-suit",
      categoryId: "e9c6f9df-fb53-4c48-bc74-51f8fc5430bf",
      subCategoryId: "88806216-1ea4-419d-b9ee-cbd5d16d414d",
      offerTagId: "19136387-e8aa-41b1-b93b-9f1952e0b950",
      variantName: "Navy Suit",
      variantSlug: "northline-modern-fit-navy-wool-blend-suit-navy",
      variantDescription:
        "A modern-fit navy suit with a two-button jacket, matching trousers, and a wool-blend cloth that holds its shape.",
      sku: "NLG-SUIT-NVY-01",
      keywords:
        "suit,navy suit,men,wool blend,formal,wedding,office,northline,modern fit",
      weight: 1.8,
      images: ["mens-navy-suit.png", "mens-navy-suit-detail.png"],
      colors: ["#1B2A4A"],
      sizes: [
        { size: "38R", quantity: 12, price: 249.99, discount: 20 },
        { size: "40R", quantity: 18, price: 249.99, discount: 20 },
        { size: "42R", quantity: 20, price: 249.99, discount: 20 },
        { size: "44R", quantity: 16, price: 249.99, discount: 20 },
        { size: "46R", quantity: 10, price: 249.99, discount: 20 },
      ],
      description: htmlDescription(
        "Modern Fit Navy Suit for Work, Weddings, and Evening Events",
        [
          "The Northline Modern Fit Navy Wool Blend Suit is built as a two-piece set: a two-button jacket with notch lapels and matching flat-front trousers. The navy cloth reads formal without looking stiff, so it works for interviews, office days, and ceremonies.",
          "A structured shoulder, flap pockets, and a clean trouser break keep the silhouette current. The wool-blend fabric resists wrinkles better than pure wool while still draping cleanly.",
        ],
        [
          "Two-piece jacket and trouser set",
          "Two-button jacket with notch lapels",
          "Wool-blend fabric with a modern fit",
          "Sizes 38R through 46R",
        ]
      ),
      specs: [
        { name: "Pieces", value: "Jacket and trousers" },
        { name: "Material", value: "Wool blend" },
        { name: "Jacket", value: "Two-button, notch lapel, flap pockets" },
        { name: "Trousers", value: "Flat front, zip fly" },
        { name: "Fit", value: "Modern fit" },
        { name: "Care", value: "Dry clean only" },
        { name: "Occasion", value: "Business, wedding, formal events" },
      ],
      variantSpecs: [
        { name: "Color", value: "Navy" },
        { name: "Pattern", value: "Solid" },
        { name: "Package Includes", value: "1x suit jacket, 1x matching trousers" },
      ],
      questions: [
        {
          question: "Does this listing include both the jacket and trousers?",
          answer:
            "Yes. Each size includes a matching navy jacket and trousers sold as a two-piece suit.",
        },
        {
          question: "What does modern fit mean?",
          answer:
            "Modern fit sits between slim and classic: tailored through the chest and waist with enough room to move comfortably.",
        },
        {
          question: "Is a shirt or tie included?",
          answer:
            "No. The suit includes the jacket and trousers only. Pair it with a dress shirt and tie of your choice.",
        },
        {
          question: "How should the suit be cleaned?",
          answer:
            "Dry clean only. Hang the jacket on a shaped hanger and steam lightly if needed between wears.",
        },
      ],
    },
    {
      name: "Northline Radiance Neutral Eyeshadow Palette",
      slug: "northline-radiance-neutral-eyeshadow-palette",
      categoryId: "e0d6c8aa-2b7c-4ead-8e18-4bfd4cb92c02",
      subCategoryId: "b17034c0-792e-42b9-9605-f56f3b01b6a4",
      offerTagId: "66a1e1a1-1f81-4b8c-a9e5-9f200aa0bbfe",
      variantName: "Neutral Palette",
      variantSlug: "northline-radiance-neutral-eyeshadow-palette-neutral",
      variantDescription:
        "A compact six-pan neutral eyeshadow palette with matte and shimmer finishes for day-to-night looks.",
      sku: "NLG-MAKEUP-PAL-01",
      keywords:
        "makeup,eyeshadow,palette,neutral,beauty,cosmetics,northline,shimmer",
      weight: 0.18,
      images: ["makeup-palette.png", "makeup-palette-closed.png"],
      colors: ["#C9A27A"],
      sizes: [{ size: "Standard", quantity: 60, price: 32.0, discount: 12 }],
      description: htmlDescription(
        "Six-Pan Neutral Eyeshadow Palette with Matte and Shimmer Finishes",
        [
          "The Northline Radiance Neutral Eyeshadow Palette collects everyday browns, champagnes, and deeper espresso tones in one compact case with a mirror. Blend the mattes for a soft wash of color, then press the shimmers onto the lid for evening wear.",
          "The powders are designed to layer without looking chalky. The slim compact fits in a work bag or travel pouch, and the closed rose-gold case protects the pans between uses.",
        ],
        [
          "Six coordinated neutral shades",
          "Mix of matte and shimmer finishes",
          "Built-in mirror and slim compact",
          "Suitable for daytime and evening looks",
        ]
      ),
      specs: [
        { name: "Shades", value: "6 pans" },
        { name: "Finish", value: "Matte and shimmer" },
        { name: "Palette Size", value: "Compact with mirror" },
        { name: "Skin Type", value: "Suitable for most skin tones" },
        { name: "Use", value: "Day and night eye looks" },
        { name: "Care", value: "Keep closed and store in a cool, dry place" },
      ],
      variantSpecs: [
        { name: "Color Story", value: "Warm neutrals" },
        { name: "Package Includes", value: "1x eyeshadow palette" },
      ],
      questions: [
        {
          question: "How many shades are in the palette?",
          answer:
            "The palette includes six coordinated neutral shades with both matte and shimmer finishes.",
        },
        {
          question: "Is this palette good for beginners?",
          answer:
            "Yes. The neutral tones are easy to blend for everyday looks and can be layered for more depth at night.",
        },
        {
          question: "Does the compact include a mirror?",
          answer:
            "Yes. The lid opens to a built-in mirror so you can apply the shades without a separate compact.",
        },
        {
          question: "Can I use these shades on the brow bone or as liner?",
          answer:
            "The lighter shades work on the brow bone, and the deepest espresso shade can be pressed along the lash line for definition.",
        },
      ],
    },
    {
      name: "Northline Pro Resistance Band and Nutrition Kit",
      slug: "northline-pro-resistance-band-and-nutrition-kit",
      categoryId: "e0d6c8aa-2b7c-4ead-8e18-4bfd4cb92c02",
      subCategoryId: "5d4880be-220f-45d5-a86a-9a85da237eaf",
      offerTagId: "212eeff7-d452-40a6-8f8f-08de3bb70199",
      variantName: "Home Training Kit",
      variantSlug: "northline-pro-resistance-band-and-nutrition-kit-standard",
      variantDescription:
        "A home training kit with loop resistance bands, a shaker bottle, and a carry pouch for daily workouts.",
      sku: "NLG-FIT-KIT-01",
      keywords:
        "fitness,resistance bands,nutrition,shaker,workout,home gym,northline,training",
      weight: 1.1,
      images: ["fitness-kit.png", "fitness-kit-bands.png"],
      colors: ["#111111"],
      sizes: [{ size: "Standard", quantity: 45, price: 54.99, discount: 18 }],
      description: htmlDescription(
        "Home Training Kit with Resistance Bands, Shaker, and Carry Pouch",
        [
          "The Northline Pro Resistance Band and Nutrition Kit packs the basics for strength sessions at home or on the road. Color-coded loop bands cover light through heavy resistance, and the stainless shaker keeps water or a recovery drink close during training.",
          "A drawstring pouch holds the bands and handles between workouts. Use the kit for warm-ups, mobility work, lower-body circuits, and travel sessions when a full gym is not available.",
        ],
        [
          "Color-coded loop resistance bands",
          "Stainless shaker bottle with measurement marks",
          "Carry pouch for gym bags and travel",
          "Suitable for beginner and intermediate training",
        ]
      ),
      specs: [
        { name: "Kit Contents", value: "Loop bands, shaker bottle, carry pouch" },
        { name: "Band Levels", value: "Light, medium, heavy, and extra heavy" },
        { name: "Bottle", value: "Stainless shaker with flip lid" },
        { name: "Use", value: "Strength, mobility, and home workouts" },
        { name: "Care", value: "Wipe bands dry after use; hand wash bottle" },
      ],
      variantSpecs: [
        { name: "Color", value: "Black and stainless" },
        {
          name: "Package Includes",
          value: "Resistance bands, shaker bottle, carry pouch",
        },
      ],
      questions: [
        {
          question: "What is included in the kit?",
          answer:
            "The kit includes color-coded loop resistance bands, a shaker bottle, and a carry pouch.",
        },
        {
          question: "Are the bands suitable for beginners?",
          answer:
            "Yes. Start with the lighter bands for warm-ups and mobility, then move to heavier bands as strength improves.",
        },
        {
          question: "Can I take this kit while traveling?",
          answer:
            "Yes. The bands pack into the pouch and the shaker fits in a standard bottle pocket on most gym bags.",
        },
        {
          question: "How should I care for the bands?",
          answer:
            "Wipe the bands dry after sweaty sessions and store them away from direct sunlight and sharp edges.",
        },
      ],
    },
    {
      name: "Northline Horizon Pro GPS Smart Watch",
      slug: "northline-horizon-pro-gps-smart-watch",
      categoryId: "7976b9ab-7efd-4b88-b5fa-f08828d3f4cb",
      subCategoryId: "f14f2e13-523e-426c-ac00-2fb52dcb5c3e",
      offerTagId: "e24a4a5d-d21e-4502-b2e0-a9d7287736a0",
      variantName: "Black Sport Band",
      variantSlug: "northline-horizon-pro-gps-smart-watch-black",
      variantDescription:
        "A GPS smart watch with heart-rate tracking, workout modes, and a round always-ready display.",
      sku: "NLG-WATCH-BLK-01",
      keywords:
        "smart watch,gps,fitness tracker,heart rate,electronics,northline,wearable",
      weight: 0.08,
      images: ["smart-watch.png", "smart-watch-back.png"],
      colors: ["#1A1A1A"],
      sizes: [{ size: "One Size", quantity: 40, price: 179.0, discount: 15 }],
      description: htmlDescription(
        "GPS Smart Watch with Heart-Rate Tracking and Daily Activity Stats",
        [
          "The Northline Horizon Pro GPS Smart Watch tracks workouts, heart rate, steps, and outdoor temperature from a round display that stays readable in daylight. Built-in GPS maps runs and walks without needing to carry a phone.",
          "The black sport band is light enough for all-day wear, and the rear sensor array supports continuous heart-rate and recovery checks. Use it for training, commuting, and everyday notifications.",
        ],
        [
          "Built-in GPS for outdoor workouts",
          "Heart-rate, step, and activity tracking",
          "Round display with sport watch face",
          "Comfortable black silicone band",
        ]
      ),
      specs: [
        { name: "Display", value: "Round color display" },
        { name: "Connectivity", value: "Bluetooth and built-in GPS" },
        { name: "Sensors", value: "Heart rate, activity, outdoor temperature" },
        { name: "Band", value: "Black silicone sport band" },
        { name: "Water Resistance", value: "Splash and sweat resistant" },
        { name: "Battery", value: "Multi-day typical use" },
        { name: "Compatibility", value: "Pairs with iOS and Android phones" },
      ],
      variantSpecs: [
        { name: "Color", value: "Black" },
        { name: "Size", value: "Adjustable one-size band" },
        { name: "Package Includes", value: "1x smart watch, 1x charging cable" },
      ],
      questions: [
        {
          question: "Does this watch have built-in GPS?",
          answer:
            "Yes. Built-in GPS tracks outdoor runs and walks without requiring your phone to stay with you.",
        },
        {
          question: "Can I wear it while exercising?",
          answer:
            "Yes. The watch is splash and sweat resistant and includes workout tracking with heart-rate monitoring.",
        },
        {
          question: "Will it work with my phone?",
          answer:
            "The Horizon Pro pairs with both iOS and Android phones over Bluetooth.",
        },
        {
          question: "Is the band adjustable?",
          answer:
            "Yes. The black silicone sport band is one size with multiple adjustment holes.",
        },
      ],
    },
    {
      name: "Northline UltraVue 27-Inch 4K IPS Monitor",
      slug: "northline-ultravue-27-inch-4k-ips-monitor",
      categoryId: "7976b9ab-7efd-4b88-b5fa-f08828d3f4cb",
      subCategoryId: "8b6abc80-b0d4-43f4-a240-c56134406e0d",
      offerTagId: "7745071b-c109-434c-9df9-98b019cdfaf9",
      variantName: "27-inch 4K",
      variantSlug: "northline-ultravue-27-inch-4k-ips-monitor-black",
      variantDescription:
        "A 27-inch 4K IPS monitor with a slim bezel, adjustable stand, and sharp text for work and creative tasks.",
      sku: "NLG-MON-27-4K",
      keywords:
        "monitor,4k,27 inch,ips,display,computer,electronics,northline,ultravue",
      weight: 5.4,
      images: ["computer-monitor.png", "computer-monitor-angle.png"],
      colors: ["#111111"],
      sizes: [{ size: "27 inch", quantity: 22, price: 329.99, discount: 10 }],
      description: htmlDescription(
        "27-Inch 4K IPS Monitor for Sharp Work, Study, and Creative Projects",
        [
          "The Northline UltraVue 27-Inch 4K IPS Monitor delivers crisp text and wide viewing angles for spreadsheets, design work, and streaming. The slim black bezel keeps the desk setup clean, and the stand supports everyday height and tilt adjustments.",
          "IPS color helps photos and video stay consistent from the side, while 4K resolution gives extra room for side-by-side windows. Connect a laptop or desktop for a dedicated home-office display.",
        ],
        [
          "27-inch 4K IPS panel",
          "Slim bezel and matte black finish",
          "Adjustable stand for desk setups",
          "Suited to office work, study, and media",
        ]
      ),
      specs: [
        { name: "Screen Size", value: "27 inches" },
        { name: "Resolution", value: "3840 x 2160 (4K UHD)" },
        { name: "Panel", value: "IPS" },
        { name: "Aspect Ratio", value: "16:9" },
        { name: "Stand", value: "Tilt and height adjustable" },
        { name: "Finish", value: "Matte black" },
        { name: "Use", value: "Office, creative work, and media" },
      ],
      variantSpecs: [
        { name: "Color", value: "Black" },
        { name: "Size", value: "27 inch" },
        {
          name: "Package Includes",
          value: "1x monitor, 1x stand, 1x power cable, 1x display cable",
        },
      ],
      questions: [
        {
          question: "What resolution does this monitor use?",
          answer:
            "The UltraVue uses a 3840 x 2160 4K UHD IPS panel for sharp text and detailed images.",
        },
        {
          question: "Is the stand adjustable?",
          answer:
            "Yes. The included stand supports tilt and height adjustment for a more comfortable desk setup.",
        },
        {
          question: "Is this monitor good for office work?",
          answer:
            "Yes. The 27-inch 4K screen gives extra workspace for documents, browsers, and side-by-side windows.",
        },
        {
          question: "What comes in the box?",
          answer:
            "The package includes the monitor, stand, power cable, and a display cable.",
        },
      ],
    },
  ];
}

async function ensureStore(urls) {
  const existing = await prisma.store.findUnique({
    where: { url: STORE_URL },
  });

  const data = {
    name: "Northline Goods",
    description:
      "Northline Goods is a curated shop for everyday clothing, beauty, fitness, and electronics. Each listing is selected for clean design, practical details, and reliable quality.",
    email: "northlinegoods@email.com",
    phone: "0000000001",
    url: STORE_URL,
    logo: urls["northline-logo.png"],
    cover: urls["northline-cover.jpg"],
    status: "ACTIVE",
    featured: true,
    returnPolicy: "Return in 30 days.",
    defaultShippingService: "International Delivery",
    defaultShippingFeePerItem: 5,
    defaultShippingFeeForAdditionalItem: 2.5,
    defaultShippingFeePerKg: 0,
    defaultShippingFeeFixed: 0,
    defaultDeliveryTimeMin: 5,
    defaultDeliveryTimeMax: 14,
    userId: SELLER_ID,
  };

  if (existing) {
    const store = await prisma.store.update({
      where: { id: existing.id },
      data,
    });
    console.log(`updated store ${store.name} (${store.id})`);
    return store;
  }

  const store = await prisma.store.create({ data });
  console.log(`created store ${store.name} (${store.id})`);
  return store;
}

async function ensureProducts(storeId, urls) {
  const created = [];

  for (const product of catalog(urls)) {
    const existing = await prisma.product.findUnique({
      where: { slug: product.slug },
      select: { id: true, slug: true, storeId: true },
    });

    if (existing) {
      console.log(`skip existing product ${existing.slug}`);
      created.push(existing);
      continue;
    }

    const saved = await prisma.product.create({
      data: {
        ...productPayload(urls, product),
        storeId,
      },
      select: {
        id: true,
        slug: true,
        name: true,
        subCategory: { select: { url: true, name: true } },
      },
    });
    console.log(
      `created product ${saved.name} -> /browse?subCategory=${saved.subCategory.url}`
    );
    created.push(saved);
  }

  return created;
}

async function main() {
  const cache = loadCache();
  // Reuse the logo already uploaded during the Cloudinary access check.
  if (!cache["northline-logo.png"]) {
    cache["northline-logo.png"] =
      "https://res.cloudinary.com/dzbr13v9f/image/upload/v1798431141/ulzayjlcwdart7rpapdp.png";
    saveCache(cache);
  }

  const urls = {};
  for (const filename of IMAGE_FILES) {
    urls[filename] = await uploadImage(filename, cache);
  }

  const store = await ensureStore(urls);
  const products = await ensureProducts(store.id, urls);

  const featuredEmpty = await prisma.subCategory.findMany({
    where: {
      featured: true,
      url: {
        in: [
          "womens-outerwear",
          "men-shoes",
          "men-suits",
          "makeup",
          "fitness-and-nutrition",
          "smart-watches",
          "monitors",
        ],
      },
    },
    select: {
      name: true,
      url: true,
      _count: { select: { products: true } },
    },
  });

  console.log(
    JSON.stringify(
      {
        store: {
          id: store.id,
          name: store.name,
          url: store.url,
          status: store.status,
          logo: store.logo,
          cover: store.cover,
        },
        products,
        featuredEmpty,
      },
      null,
      2
    )
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
