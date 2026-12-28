// Ruchita Saree Aura — Master Product Database
// Used by index.html and product.html
// Update prices, images, or details here once — reflects everywhere.

const PRODUCTS = [
  {
    id: 5, sku: "RUC-005",
    nameBn: "তানাবানা সফট সিল্ক কাতান শাড়ি", nameEn: "Tanabana Soft Silk Katan Saree",
    regPrice: 3250, offerPrice: 2925, stock: "Available", category: "Soft Silk & Katan",
    tags: ["Party", "Puja Collection"], color: "Purple / Amboradory", fabric: "Soft Silk Katan",
    weave: "Powerloom / Soft Katan weave", blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "সফট সিল্ক কাতান শাড়ি, সঙ্গে ব্লাউজ পিস। হালকা ও নরম ড্রেপ, সারাদিন আরামদায়ক।",
    descEn: "TanaBanaa soft silk katan saree with blouse piece. Soft drape and comfortable for long wear.",
    usageBn: "উৎসব, পারিবারিক অনুষ্ঠান ও দাওয়াতে মানানসই।",
    careBn: "ড্রাই ক্লিন বা ঠান্ডা পানিতে নরম হাতে ধুয়ে ছায়ায় শুকান। উল্টোদিকে লো আয়রন করুন।",
    images: ["tanabana-cover.jpg.jpg","tanabana-pallu.jpg.jpg","tanabana-border.jpg.jpg","tanabana-blouse.jpg.webp"]
  },
  {
    id: 9, sku: "RUC-009",
    nameBn: "কানি কাতান শাড়ি", nameEn: "Kani Katan Saree",
    regPrice: 3200, offerPrice: null, stock: "Available", category: "Soft Silk & Katan",
    tags: ["Party", "Puja Collection"], color: "Multicolor", fabric: "Kani Katan Soft Silk",
    weave: "Woven Kani motif", blousePiece: "Included — Red (unstitched)", length: "5.5 Meter approx.",
    descBn: "মাল্টিকালার কানি কাতান শাড়ি। সূক্ষ্ম বোনা কাজ, নকশাদার আঁচল ও পাড়ের সঙ্গে লাল ব্লাউজ পিস।",
    descEn: "Multicolor Kani Katan saree with fine woven work, patterned anchal and border, and red blouse piece.",
    usageBn: "বিয়ে, বৌভাত ও বিশেষ উৎসবে রাজকীয় লুকের জন্য।",
    careBn: "ড্রাই ক্লিন করানো ভালো। ঘরে ধুলে ঠান্ডা পানিতে নরম হাতে, ছায়ায় শুকিয়ে লো আয়রন।",
    images: [
      "https://cdn.shopify.com/s/files/1/0769/7088/5257/files/ruchita-kani-full-body-d88ff2c7.png?v=1797414261&width=1200",
      "https://cdn.shopify.com/s/files/1/0769/7088/5257/files/ruchita-kani-pallu-d0605614.png?v=1797414261&width=1200",
      "https://cdn.shopify.com/s/files/1/0769/7088/5257/files/ruchita-kani-border-591b5e37.png?v=1797414261&width=1200",
      "https://cdn.shopify.com/s/files/1/0769/7088/5257/files/generated-image_1590fc35-c7cc-474a-bec0-6a1b89d00f65.png?v=1797414855&width=1200"
    ]
  },
  {
    id: 7, sku: "RUC-007",
    nameBn: "কাশ্মীরী কাতান শাড়ি", nameEn: "Kashmiri Katan Saree",
    regPrice: 2850, offerPrice: 2565, stock: "Available", category: "Soft Silk & Katan",
    tags: ["Indian / Overseas", "Kashmiri Kani Katan", "Party", "Puja Collection"],
    color: "Magenta / Deep Purple", fabric: "Pure Katan material", weave: "Meenakari work",
    blousePiece: "Included — Contrast (unstitched)", length: "5.5 Meter approx.",
    descBn: "পিওর কাতান ম্যাটেরিয়ালের শাড়ি, মিনাকারী কাজ করা। (Magenta/Deep Purple)",
    descEn: "Pure katan saree with meenakari work and contrast blouse piece.",
    usageBn: "বিয়ে, বৌভাত ও গালা অনুষ্ঠানের জন্য উপযুক্ত।",
    careBn: "শুধু ড্রাই ক্লিন। প্লাস্টিকের বদলে সুতি কাপড়ের থলেতে রাখুন।",
    images: [
      "https://cdn.shopify.com/s/files/1/0769/7088/5257/files/rn-image_picker_lib_temp_4c5ec610-335a-4aed-99a4-dd336976084e.png?v=1792497395&width=1200",
      "https://cdn.shopify.com/s/files/1/0769/7088/5257/files/rn-image_picker_lib_temp_25157c5b-75ab-43b9-a2b5-201c68e929f1.jpg?v=1792500709&width=1200",
      "Meta_AI_kashmiri-kani-deep-purple-cover_20261228_150554.webp",
      "Meta_AI_kashmiri-kani-deep-purple-anchal_20261228_150600.webp",
      "Meta_AI_kashmiri-kani-deep-purple-paar_20261228_150604.webp",
      "Meta_AI_kashmiri-kani-deep-purple-blouse_20261228_150607.webp"
    ],
    imageLabels: ["Magenta Cover", "Magenta Anchal", "Deep Purple Cover", "Deep Purple Anchal", "Deep Purple Paar", "Deep Purple Blouse"]
  },
  {
    id: 10, sku: "RUC-010",
    nameBn: "মাসরু সাটিন সিল্ক – ফিরোজা", nameEn: "Masru Satin Silk – Firoja",
    regPrice: 2150, offerPrice: null, stock: "Available", category: "Masru Satin Silk",
    tags: ["Party", "Eid Collection"], color: "Firoja (Turquoise)", fabric: "Masru Satin Silk",
    weave: "Buti body, Paisley anchal-border", blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "ফিরোজা রঙের মাসরু সাটিন সিল্ক শাড়ি। বুটির জমিন ও পেইসলি নকশার আঁচল-পাড়, সঙ্গে মানানসই ব্লাউজ পিস।",
    descEn: "Masru Satin Silk saree in Firoja (turquoise). Buti body with traditional paisley anchal-border and matching blouse piece.",
    usageBn: "গায়ে হলুদ, দিনের অনুষ্ঠান ও উৎসবে ফ্রেশ লুকের জন্য।",
    careBn: "ড্রাই ক্লিন করানো ভালো। পরার পর বাতাসে রেখে ভাঁজ করুন।",
    images: ["https://cdn.shopify.com/s/files/1/0769/7088/5257/files/generated-image_5a2da4e5-7201-4712-9319-09812558a033.png?v=1794479664&width=1200"]
  },
  {
    id: 11, sku: "RUC-011",
    nameBn: "আসাম সিল্ক – রোজ পিংক", nameEn: "Assam Silk – Rose Pink",
    regPrice: 2050, offerPrice: null, stock: "Available", category: "Assam Silk",
    tags: ["Indian / Overseas", "Party", "Eid Collection", "Puja Collection"],
    color: "Rose Pink", fabric: "Assam Silk", weave: "Woven",
    blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "রোজ পিংক রঙের আসাম সিল্ক শাড়ি।", descEn: "Assam Silk saree in Rose Pink colour.",
    usageBn: "দৈনন্দিন, অফিস ও হালকা অনুষ্ঠানে আরামদায়ক।",
    careBn: "ড্রাই ক্লিন বা ঠান্ডা পানিতে নরম হাতে ধোয়া। ছায়ায় শুকান।",
    images: ["assam-cover.png","assam-pallu.png","assam-border.png","assam-blouse.png"]
  },
  {
    id: 12, sku: "RUC-012",
    nameBn: "আসাম সিল্ক – ল্যাভেন্ডার ব্লু", nameEn: "Assam Silk – Lavender Blue",
    regPrice: 2050, offerPrice: null, stock: "Available", category: "Assam Silk",
    tags: ["Indian / Overseas", "Party", "Eid Collection"],
    color: "Lavender Blue", fabric: "Assam Silk", weave: "Woven",
    blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "ল্যাভেন্ডার ব্লু রঙের আসাম সিল্ক শাড়ি।", descEn: "Assam Silk saree in Lavender Blue colour.",
    usageBn: "দৈনন্দিন ও দিনের অনুষ্ঠানে ফ্রেশ লুকের জন্য।",
    careBn: "ঠান্ডা পানিতে নরম হাতে ধুয়ে ছায়ায় শুকান। লো আয়রন।",
    images: ["lavender-cover.png","lavender-pallu.png","lavender-border.png","lavender-blouse.png"]
  },
  {
    id: 13, sku: "RUC-013",
    nameBn: "আসাম সিল্ক – মিন্ট", nameEn: "Assam Silk – Mint",
    regPrice: 2050, offerPrice: null, stock: "Sold Out", category: "Assam Silk",
    tags: ["Indian / Overseas", "Party", "Eid Collection"],
    color: "Mint", fabric: "Assam Silk", weave: "Woven",
    blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "মিন্ট রঙের আসাম সিল্ক শাড়ি।", descEn: "Assam Silk saree in Mint colour.",
    usageBn: "দৈনন্দিন ও দিনের অনুষ্ঠানে ফ্রেশ লুকের জন্য।",
    careBn: "ঠান্ডা পানিতে নরম হাতে ধুয়ে ছায়ায় শুকান। লো আয়রন।",
    images: ["assam-silk-mint-cover.webp","assam-silk-mint-pallu.webp","assam-silk-mint-border.webp","assam-silk-mint-blouse.webp"]
  },
  {
    id: 14, sku: "RUC-014",
    nameBn: "কাশ্মীরী কানি কাতান, ইয়েলো বেজ", nameEn: "Kashmiri Kani Katan, Yellow Base",
    regPrice: 3200, offerPrice: null, stock: "Available", category: "Soft Silk & Katan",
    tags: ["Indian / Overseas", "Kashmiri Kani Katan", "Party", "Eid Collection", "Puja Collection"],
    origin: "Indian", color: "Yellow Base", fabric: "Kani Katan", weave: "Woven Kani — Barfi pattern",
    blousePiece: "Included", length: "—",
    descBn: "কাশ্মীরী কানি কাতান শাড়ি — ইয়েলো বেজ, বর্ফি প্যাটার্ন। অরিজিন: ইন্ডিয়ান। ব্লাউজ পিসসহ।",
    descEn: "Indian Kashmiri Kani Katan saree with yellow base and Barfi pattern, with blouse piece.",
    usageBn: "উৎসব, পার্টি ও দাওয়াতে মানানসই।",
    careBn: "ড্রাই ক্লিন করানোই নিরাপদ। উল্টোদিকে লো আয়রন করুন।",
    images: [
      "Meta_AI_kani-katan-barfi-yellow-cover-final5_20261228_032936.webp",
      "Meta_AI_kani-katan-barfi-yellow-pallu-final5_20261228_032939.webp",
      "Meta_AI_kani-katan-barfi-yellow-border-final5_20261228_032942.webp",
      "Meta_AI_kani-katan-barfi-yellow-blouse-final5_20261228_032945.webp"
    ]
  },
  {
    id: 8, sku: "RUC-008",
    nameBn: "সফট কাতান ল্যাভেন্ডার", nameEn: "Soft Katan - Lavender",
    regPrice: 2050, offerPrice: 1845, stock: "Available", category: "Soft Silk & Katan",
    tags: ["Eid Collection"], color: "Lavender", fabric: "Soft Katan Silk", weave: "Soft plain weave",
    blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "ল্যাভেন্ডার কালারের সফট কাতান শাড়ি।", descEn: "Lavender Silk Soft Katan Saree.",
    usageBn: "উৎসব, দাওয়াত ও সান্ধ্যকালীন অনুষ্ঠানে।",
    careBn: "ড্রাই ক্লিন করানো ভালো। উল্টোদিকে লো আয়রন।",
    images: ["https://cdn.shopify.com/s/files/1/0769/7088/5257/files/IMG-20261026-WA0011.jpg?v=1792980367&width=1200"]
  },
  {
    id: 4, sku: "RUC-004",
    nameBn: "টাঙ্গাইল জামদানি শাড়ি (নীল)", nameEn: "Tangail Jamdani Saree (Blue)",
    regPrice: 2000, offerPrice: null, stock: "Available", category: "Dhakai Jamdani",
    tags: ["Eid Collection", "Puja Collection"], color: "Blue", fabric: "Handloom Cotton Mixed",
    weave: "Dhakai Jamdani handloom", blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "নীল রঙের টাঙ্গাইল জামদানি শাড়ি। ১০০% হ্যান্ডলুম, কটন মিক্সড।",
    descEn: "Tangail Jamdani saree in blue. 100% handloom, cotton mixed.",
    usageBn: "পূজা, উৎসব ও ঐতিহ্যবাহী আয়োজনে।",
    careBn: "প্রথম কয়েকবার ড্রাই ক্লিন। পরে ঠান্ডা পানিতে নরম হাতে। ছায়ায় শুকান।",
    images: ["https://cdn.shopify.com/s/files/1/0769/7088/5257/files/17917.png?v=1792605480&width=1200"]
  },
  {
    id: 6, sku: "RUC-006",
    nameBn: "লাল সাদা শাড়ি (ট্র্যাডিশনাল)", nameEn: "Lal Sada - Traditional",
    regPrice: 1850, offerPrice: 1665, stock: "Available", category: "Soft Silk & Katan",
    tags: ["Puja Collection"], color: "White with Red Border", fabric: "Crepe Silk", weave: "Crepe Silk",
    blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "সাদা শাড়ি ও লাল পাড়, ক্রেপ সিল্ক। বাঙালি ঐতিহ্যের চিরন্তন লুক।",
    descEn: "White + Red Border | Crepe Silk",
    usageBn: "বিয়ে, পূজা ও যেকোনো ঐতিহ্যবাহী অনুষ্ঠানে।",
    careBn: "ড্রাই ক্লিন করানো ভালো। ভেজা অবস্থায় ভাঁজ করবেন না।",
    images: ["https://cdn.shopify.com/s/files/1/0769/7088/5257/files/IMG-20261026-WA0010.jpg?v=1792980488&width=1200"]
  },
  {
    id: 3, sku: "RUC-003",
    nameBn: "টাঙ্গাইল হাফ সিল্ক বুট্টি", nameEn: "Tangail Half Silk Buti",
    regPrice: 1400, offerPrice: null, stock: "Available", category: "Tangail Half Silk Buti",
    tags: ["Eid Collection"], color: "As per image", fabric: "Half Silk (Mixed Cotton)",
    weave: "Handloom Buti design", blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "বুট্টি নকশার টাঙ্গাইল হাফ সিল্ক শাড়ি।",
    descEn: "Tangail half silk saree featuring a buti design.",
    usageBn: "দৈনন্দিন, অফিস ও ছোট অনুষ্ঠানে।",
    careBn: "ঠান্ডা পানিতে নরম হাতে ধুয়ে ছায়ায় শুকান।",
    images: ["https://cdn.shopify.com/s/files/1/0769/7088/5257/files/rn-image_picker_lib_temp_0dc32840-648d-49e3-b9fe-ab31485bc0fd.png?v=1792501602&width=1200"]
  },
  {
    id: 1, sku: "RUC-001",
    nameBn: "টাঙ্গাইল মনিপুরী শাড়ি – ব্রাউন", nameEn: "Tangail Monipuri Saree – Brown",
    regPrice: 1000, offerPrice: null, stock: "Available", category: "Original Tangail Monipuri",
    color: "Brown", fabric: "Half Silk", weave: "Handloom Tangail Monipuri",
    blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "হাফ সিল্কের টাঙ্গাইল মনিপুরী শাড়ি, চমৎকার নকশাসহ।",
    descEn: "Tangail Monipuri half-silk saree with a distinctive design.",
    usageBn: "দৈনন্দিন, অফিস ও পারিবারিক আয়োজনে।",
    careBn: "ড্রাই ক্লিন বা ঠান্ডা পানিতে নরম হাতে ধোয়া।",
    images: ["monipuri-brown-cover.jpg.webp","monipuri-brown-pallu.jpg.webp","monipuri-brown-border.jpg.webp","monipuri-brown-blouse.jpg.webp"]
  },
  {
    id: 2, sku: "RUC-002",
    nameBn: "টাঙ্গাইল মনিপুরী শাড়ি – রেড", nameEn: "Tangail Monipuri Saree – Red",
    regPrice: 1000, offerPrice: null, stock: "Available", category: "Original Tangail Monipuri",
    color: "Red", fabric: "Half Silk", weave: "Handloom Tangail Monipuri",
    blousePiece: "Included (unstitched)", length: "5.5 Meter approx.",
    descBn: "হাফ সিল্কের টাঙ্গাইল মনিপুরী শাড়ি, চমৎকার নকশাসহ।",
    descEn: "Tangail Monipuri half-silk saree with a distinctive design.",
    usageBn: "দৈনন্দিন, উৎসব ও পারিবারিক আয়োজনে।",
    careBn: "ঠান্ডা পানিতে নরম হাতে ধুয়ে ছায়ায় শুকান।",
    images: ["https://cdn.shopify.com/s/files/1/0769/7088/5257/files/rn-image_picker_lib_temp_9cc5607d-bf8a-46df-8b03-d11c07fb7071.jpg?v=1792634983&width=1200"]
  }
];

// Helper: lookup by id
function getProductByIdFromDB(id) {
  return PRODUCTS.find(p => String(p.id) === String(id));
}
