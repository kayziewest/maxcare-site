/* ============================================================
   MAXCARE STORE — demo catalogue (factual data, original copy)
   No third-party images: each product renders a generated
   studio "packshot" (see app.js makePackshot). Swap for real
   packshots later by giving a product an `img` URL.
   Prices in Naira. Structure modelled on Clicks (Hybris) IA.
   ============================================================ */
window.MAXCARE_DATA = (function () {
  const CATEGORIES = [
    { slug: "vitamins-supplements", name: "Vitamins & Supplements", icon: "pill", blurb: "Daily immunity, energy & wellness" },
    { slug: "pain-medicine", name: "Pain & Medicine", icon: "cross", blurb: "Fast, trusted relief" },
    { slug: "cough-cold", name: "Cough & Cold", icon: "cough", blurb: "Feel better, faster" },
    { slug: "allergy", name: "Allergy & Sinus", icon: "leaf", blurb: "Breathe easy all season" },
    { slug: "skincare", name: "Skincare", icon: "drop", blurb: "Glow, naturally" },
    { slug: "makeup", name: "Makeup", icon: "sparkle", blurb: "Colour for every skin" },
    { slug: "haircare", name: "Haircare", icon: "bottle", blurb: "Strong, healthy hair" },
    { slug: "toiletries", name: "Toiletries", icon: "pump", blurb: "Everyday essentials" },
    { slug: "fragrance", name: "Fragrance", icon: "perfume", blurb: "Signature scents" },
    { slug: "baby-care", name: "Baby & Mother", icon: "baby", blurb: "Gentle care for little ones" },
    { slug: "devices", name: "Devices & Diagnostics", icon: "device", blurb: "Monitor health at home" },
    { slug: "personal-care", name: "Personal Care", icon: "soap", blurb: "Look and feel your best" },
  ];

  // shape + accent drive the generated packshot in app.js
  const P = (id, name, brand, cat, price, opts = {}) => ({
    id, slug: id, name, brand, category: cat, price,
    oldPrice: opts.old || null,
    rating: opts.rating || (4 + Math.round(Math.random() * 9) / 10),
    reviews: opts.reviews || (20 + Math.floor(Math.random() * 400)),
    badge: opts.badge || null,
    rx: opts.rx || false,
    shape: opts.shape, accent: opts.accent,
    desc: opts.desc || "",
  });

  const PRODUCTS = [
    // Vitamins & Supplements
    P("vit-c-1000", "Vitamin C 1000mg, 30 Tablets", "Basic Supplement", "vitamins-supplements", 3200, { shape: "jar", accent: "#E8A23B", rating: 4.6, reviews: 214, badge: "Bestseller", desc: "High-strength vitamin C for daily immune support." }),
    P("multivit-60", "Multivitamin Daily Complete, 60s", "Basic Supplement", "vitamins-supplements", 4800, { shape: "jar", accent: "#E0533B", rating: 4.7, reviews: 168, desc: "A full day of essential vitamins and minerals in one tablet." }),
    P("vit-d3", "Vitamin D3 2000IU, 30 Softgels", "Basic Supplement", "vitamins-supplements", 3900, { shape: "jar", accent: "#F2C14E", rating: 4.8, reviews: 96, badge: "New", desc: "Supports bone strength and immunity." }),
    P("zinc-c", "Zinc + Vitamin C Immune Support", "Novartis", "vitamins-supplements", 5200, { shape: "jar", accent: "#2E8B6E", rating: 4.7, reviews: 141, desc: "Dual-action daily immune defence." }),
    P("omega-3", "Omega-3 Fish Oil 1000mg, 60s", "Basic Supplement", "vitamins-supplements", 6100, { shape: "jar", accent: "#3B7CE0", rating: 4.5, reviews: 132, desc: "Supports heart, brain and joint health." }),
    P("iron-folic", "Iron + Folic Acid, 30 Tablets", "Emzor", "vitamins-supplements", 2400, { shape: "box", accent: "#9E1016", rating: 4.4, reviews: 88, desc: "For energy and healthy red blood cells." }),
    P("probiotic", "Daily Probiotic, 30 Capsules", "Basic Supplement", "vitamins-supplements", 7400, { shape: "jar", accent: "#5BB98C", rating: 4.6, reviews: 74, badge: "New", desc: "Supports gut health and digestion." }),
    P("mens-energy", "Men's Daily Energy Formula, 30s", "Basic Supplement", "vitamins-supplements", 6500, { shape: "jar", accent: "#243E80", rating: 4.3, reviews: 81, desc: "Targeted support for everyday vitality." }),

    // Pain & Medicine
    P("paracetamol", "Paracetamol 500mg, 24 Tablets", "Emzor", "pain-medicine", 800, { shape: "box", accent: "#2E4EA1", rating: 4.6, reviews: 532, badge: "Bestseller", desc: "Trusted relief for headaches, fever and everyday pain." }),
    P("ibuprofen", "Ibuprofen 400mg, 20 Tablets", "Ranbaxy", "pain-medicine", 1500, { shape: "box", accent: "#C5141D", rating: 4.4, reviews: 287, old: 1900, badge: "Deal", desc: "Anti-inflammatory relief for aches and pain." }),
    P("pain-gel", "Pain Relief Gel 50g", "May & Baker", "pain-medicine", 2000, { shape: "tube", accent: "#2E8B6E", rating: 4.4, reviews: 73, desc: "Targeted relief for muscle and joint pain." }),
    P("aspirin", "Aspirin 300mg, 24 Tablets", "GSK", "pain-medicine", 950, { shape: "box", accent: "#E0533B", rating: 4.5, reviews: 164, desc: "Effective pain and fever relief." }),
    P("antacid", "Antacid Chewable, 30 Tablets", "May & Baker", "pain-medicine", 1300, { shape: "box", accent: "#5BB98C", rating: 4.3, reviews: 119, desc: "Fast relief from heartburn and indigestion." }),

    // Cough & Cold
    P("cough-syrup", "Bronquidiazina Cough Syrup 120ml", "Bronquidiazina", "cough-cold", 2400, { shape: "bottle", accent: "#9E1016", rating: 4.3, reviews: 64, desc: "Soothes dry and chesty coughs." }),
    P("cold-tabs", "Cough & Cold Relief Tablets, 16s", "GSK", "cough-cold", 1600, { shape: "box", accent: "#2E4EA1", rating: 4.5, reviews: 119, desc: "Multi-symptom cold and flu relief." }),
    P("throat-loz", "Honey & Lemon Throat Lozenges, 24s", "Strepsils", "cough-cold", 1200, { shape: "box", accent: "#E8A23B", rating: 4.6, reviews: 201, badge: "Bestseller", desc: "Soothes sore throats on the go." }),
    P("nasal-spray", "Saline Nasal Spray 20ml", "Emzor", "cough-cold", 1800, { shape: "bottle", accent: "#3B7CE0", rating: 4.4, reviews: 57, desc: "Gentle relief for blocked noses." }),

    // Allergy
    P("loratadine", "Loratadine 10mg Anti-Allergy, 10s", "Ranbaxy", "allergy", 1200, { shape: "box", accent: "#5BB98C", rating: 4.5, reviews: 158, desc: "Non-drowsy 24-hour allergy relief." }),
    P("cetirizine", "Cetirizine 10mg, 10 Tablets", "GSK", "allergy", 1100, { shape: "box", accent: "#2E8B6E", rating: 4.5, reviews: 142, desc: "Fast relief from hay fever and allergies." }),
    P("eye-drops", "Allergy Eye Drops 10ml", "Novartis", "allergy", 2600, { shape: "bottle", accent: "#3B7CE0", rating: 4.4, reviews: 49, desc: "Soothes itchy, watery eyes." }),

    // Skincare
    P("facial-wash", "Vitamin C Brightening Facial Wash 150ml", "Beauty Formulas", "skincare", 2100, { shape: "tube", accent: "#E8A23B", rating: 4.5, reviews: 188, old: 2600, badge: "Deal", desc: "Gentle daily cleanser for a brighter glow." }),
    P("moisturiser", "Daily Hydrating Moisturiser 100ml", "CeraVe", "skincare", 5400, { shape: "pump", accent: "#3B7CE0", rating: 4.8, reviews: 312, badge: "Bestseller", desc: "24-hour hydration for normal to dry skin." }),
    P("serum", "Niacinamide 10% Serum 30ml", "The Ordinary", "skincare", 4200, { shape: "bottle", accent: "#243E80", rating: 4.7, reviews: 264, desc: "Targets blemishes and uneven tone." }),
    P("sunscreen", "Face Sunscreen SPF 50, 50ml", "Nivea", "skincare", 3800, { shape: "tube", accent: "#F2C14E", rating: 4.6, reviews: 173, desc: "Broad-spectrum daily sun protection." }),
    P("charcoal-mask", "Clear Skin Charcoal Mask", "Beauty Formulas", "skincare", 1800, { shape: "tube", accent: "#16181C", rating: 4.4, reviews: 97, old: 2200, badge: "Deal", desc: "Draws out impurities for clearer skin." }),
    P("body-lotion", "Cocoa Body Lotion 400ml", "Nivea", "skincare", 3000, { shape: "pump", accent: "#8A5A2B", rating: 4.6, reviews: 124, desc: "Rich 24-hour hydration for soft skin." }),

    // Makeup
    P("foundation", "Stay Matte Liquid Foundation", "Rimmel", "makeup", 4500, { shape: "bottle", accent: "#C99A6E", rating: 4.4, reviews: 156, desc: "Long-wear, natural-matte finish." }),
    P("lipstick", "Moisture Renew Lipstick", "Rimmel", "makeup", 3200, { shape: "compact", accent: "#C5141D", rating: 4.6, reviews: 203, badge: "Bestseller", desc: "Hydrating colour that lasts." }),
    P("mascara", "Volume Boost Mascara", "Wet n Wild", "makeup", 2800, { shape: "compact", accent: "#16181C", rating: 4.5, reviews: 178, desc: "Bold volume in one coat." }),
    P("powder", "Pressed Setting Powder", "Revolution", "makeup", 3600, { shape: "compact", accent: "#E0A98C", rating: 4.3, reviews: 88, desc: "Sets makeup for a shine-free finish." }),

    // Haircare
    P("shampoo", "Repair & Strengthen Shampoo 400ml", "Pantene", "haircare", 3400, { shape: "bottle", accent: "#2E8B6E", rating: 4.6, reviews: 211, desc: "Restores strength to damaged hair." }),
    P("conditioner", "Moisturising Conditioner 400ml", "Herbal Essences", "haircare", 3400, { shape: "bottle", accent: "#5BB98C", rating: 4.5, reviews: 167, desc: "Deep moisture for soft, manageable hair." }),
    P("hair-food", "Nourishing Hair Food 250ml", "Cantu", "haircare", 4100, { shape: "jar", accent: "#E8A23B", rating: 4.7, reviews: 142, badge: "New", desc: "Rich treatment for natural curls." }),
    P("hair-oil", "Argan Hair Oil 100ml", "Marc Anthony", "haircare", 4800, { shape: "bottle", accent: "#B8860B", rating: 4.6, reviews: 98, desc: "Tames frizz and adds shine." }),

    // Toiletries / Personal care
    P("sanitiser", "Hand Sanitiser 250ml", "Maxcare", "toiletries", 1200, { shape: "pump", accent: "#2E4EA1", rating: 4.6, reviews: 256, old: 1450, badge: "Deal", desc: "Kills 99.9% of germs, kind on hands." }),
    P("body-wash", "Refreshing Body Wash 500ml", "Dove", "toiletries", 2900, { shape: "pump", accent: "#3B7CE0", rating: 4.7, reviews: 188, desc: "Gentle, moisturising daily cleanse." }),
    P("toothpaste", "Advanced Whitening Toothpaste 100ml", "Colgate", "toiletries", 1500, { shape: "tube", accent: "#C5141D", rating: 4.5, reviews: 233, desc: "For a brighter, healthier smile." }),
    P("deodorant", "48h Fresh Roll-On Deodorant", "Nivea", "personal-care", 1700, { shape: "bottle", accent: "#2E4EA1", rating: 4.5, reviews: 145, desc: "All-day freshness and protection." }),
    P("soap-bar", "Moisturising Soap Bar, 4 Pack", "Dove", "personal-care", 2200, { shape: "box", accent: "#E0E4EA", rating: 4.6, reviews: 176, desc: "Soft, nourished skin every wash." }),

    // Fragrance
    P("perfume-w", "Bloom Eau de Parfum 50ml", "Yardley", "fragrance", 8900, { shape: "perfume", accent: "#D44E78", rating: 4.6, reviews: 121, badge: "Bestseller", desc: "A fresh floral signature scent." }),
    P("perfume-m", "Classic Eau de Toilette 100ml", "Lenthéric", "fragrance", 9600, { shape: "perfume", accent: "#1B2A5E", rating: 4.5, reviews: 99, desc: "A warm, woody scent for him." }),
    P("body-mist", "Vanilla Body Mist 200ml", "Yardley", "fragrance", 3200, { shape: "bottle", accent: "#E8A23B", rating: 4.4, reviews: 87, desc: "Light, all-day fragrance." }),

    // Baby & Mother
    P("baby-lotion", "Gentle Baby Lotion 400ml", "Johnson's", "baby-care", 2600, { shape: "pump", accent: "#F2C14E", rating: 4.8, reviews: 264, badge: "Bestseller", desc: "Mild, moisturising care for delicate skin." }),
    P("baby-wash", "Top-to-Toe Baby Wash 500ml", "Johnson's", "baby-care", 2900, { shape: "pump", accent: "#5BB1E0", rating: 4.7, reviews: 198, desc: "Tear-free wash for hair and body." }),
    P("nappies", "Baby Dry Nappies, Size 4 (44s)", "Pampers", "baby-care", 6800, { shape: "box", accent: "#3B7CE0", rating: 4.7, reviews: 312, desc: "Up to 12 hours of dryness." }),
    P("baby-wipes", "Sensitive Baby Wipes, 64s", "Pampers", "baby-care", 1900, { shape: "box", accent: "#5BB98C", rating: 4.6, reviews: 221, desc: "Gentle cleansing for sensitive skin." }),

    // Devices & Diagnostics
    P("bp-monitor", "Upper-arm Blood Pressure Monitor", "Omron", "devices", 28900, { shape: "device", accent: "#243E80", rating: 4.8, reviews: 311, old: 32500, badge: "Top rated", desc: "Clinically validated home BP monitoring." }),
    P("thermometer", "Digital Thermometer, Fast-Read", "Maxcare Health", "devices", 5400, { shape: "device", accent: "#2E4EA1", rating: 4.7, reviews: 203, badge: "Top rated", desc: "Accurate readings in 10 seconds." }),
    P("glucometer", "Glucometer Kit + 25 Test Strips", "Accu-Chek", "devices", 18500, { shape: "device", accent: "#2E8B6E", rating: 4.6, reviews: 142, desc: "Simple, accurate blood-glucose testing." }),
    P("pulse-ox", "Fingertip Pulse Oximeter", "Omron", "devices", 9900, { shape: "device", accent: "#C5141D", rating: 4.5, reviews: 96, desc: "Spot-check oxygen levels at home." }),
  ];

  // ---- real product photography (Pexels, licence-free). Swap any per product. ----
  const PB = "https://images.pexels.com/photos/";
  const PQ = "?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop";
  const IMG = {
    "vitamins-supplements": ["13787562/pexels-photo-13787562.jpeg", "14433536/pexels-photo-14433536.jpeg", "14433532/pexels-photo-14433532.jpeg"],
    "pain-medicine": ["51929/medications-cure-tablets-pharmacy-51929.jpeg", "3873149/pexels-photo-3873149.jpeg", "9742879/pexels-photo-9742879.jpeg"],
    "cough-cold": ["9742879/pexels-photo-9742879.jpeg", "3873149/pexels-photo-3873149.jpeg"],
    "allergy": ["3873149/pexels-photo-3873149.jpeg", "51929/medications-cure-tablets-pharmacy-51929.jpeg"],
    "skincare": ["4735904/pexels-photo-4735904.jpeg", "7691159/pexels-photo-7691159.jpeg", "5240620/pexels-photo-5240620.jpeg"],
    "makeup": ["7290632/pexels-photo-7290632.jpeg", "3018845/pexels-photo-3018845.jpeg", "1121110/pexels-photo-1121110.jpeg"],
    "haircare": ["4154194/pexels-photo-4154194.jpeg", "13516803/pexels-photo-13516803.jpeg", "6387876/pexels-photo-6387876.jpeg"],
    "toiletries": ["7789606/pexels-photo-7789606.jpeg", "433624/pexels-photo-433624.jpeg", "4008464/pexels-photo-4008464.jpeg"],
    "personal-care": ["433624/pexels-photo-433624.jpeg", "7789606/pexels-photo-7789606.jpeg"],
    "fragrance": ["18656841/pexels-photo-18656841.jpeg", "965990/pexels-photo-965990.jpeg"],
    "baby-care": ["32950998/pexels-photo-32950998/free-photo-of-adorable-baby-on-couch-with-diapers-and-baby-products.jpeg", "34233828/pexels-photo-34233828/free-photo-of-adorable-baby-spa-day-with-skincare-products.jpeg"],
    "devices": ["8670204/pexels-photo-8670204.jpeg", "4680232/pexels-photo-4680232.jpeg", "5721676/pexels-photo-5721676.jpeg"],
  };
  const _ix = {};
  PRODUCTS.forEach((p) => { const a = IMG[p.category]; if (a && a.length) { const i = _ix[p.category] || 0; p.img = PB + a[i % a.length] + PQ; _ix[p.category] = i + 1; } });
  // tertiary colour-coding (beyond blue/red) + a representative photo per department
  const TONE = { "vitamins-supplements": "#E0A12E", "pain-medicine": "#C5141D", "cough-cold": "#1F9E83", "allergy": "#5BA152", "skincare": "#C04B6A", "makeup": "#8B3A62", "haircare": "#1F9E83", "toiletries": "#3B9AD6", "personal-care": "#C9A26B", "fragrance": "#8B3A62", "baby-care": "#3B9AD6", "devices": "#5BA152" };
  CATEGORIES.forEach((c) => { c.tone = TONE[c.slug] || "#2E4EA1"; const a = IMG[c.slug]; c.pic = a && a.length ? PB + a[0] + "?auto=compress&cs=tinysrgb&w=520&h=360&fit=crop" : null; });
  const _ban = (path, w) => PB + path + "?auto=compress&cs=tinysrgb&w=" + (w || 1200) + "&h=760&fit=crop";
  const BANNERS = {
    hero: _ban("4262410/pexels-photo-4262410.jpeg"),
    immunity: _ban("8525000/pexels-photo-8525000.jpeg"),
    beauty: _ban("10157938/pexels-photo-10157938.jpeg"),
    baby: _ban("32950998/pexels-photo-32950998/free-photo-of-adorable-baby-on-couch-with-diapers-and-baby-products.jpeg"),
    store: _ban("8657297/pexels-photo-8657297.jpeg"),
    rewards: _ban("7800414/pexels-photo-7800414.jpeg"),
  };

  const BRANDS = [...new Set(PRODUCTS.map((p) => p.brand))].sort();

  return { CATEGORIES, PRODUCTS, BRANDS, BANNERS };
})();
