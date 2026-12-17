import fs from "fs";
import path from "path";
import type { DatabaseSchema, Saree } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

const SEED_DB: DatabaseSchema = {
  settings: {
    inrToUsdRate: 85,
    roundingStepUsd: 5,
    defaultInternationalMultiplier: 1.45,
    countryMultipliers: {
      US: 1.5,
      CA: 1.5,
      GB: 1.45,
      AE: 1.35,
      EU: 1.45,
      AU: 1.5,
      NZ: 1.5,
    },
    showSoldArchive: true,
    fallPicoFeeInr: 750,
    tasselsFeeInr: 1200,
  },
  sarees: [
    // === 5 PEACOCK HUE COLLECTIVES ===
    {
      id: "sar-001",
      sku: "PH-COL-101",
      title: "Midnight Peacock Resham Silk",
      slug: "midnight-peacock-resham-silk",
      occasion: "Casual Wear",
      brand: "Collectives",
      baseInrPrice: 18500,
      saleInrPrice: 15900,
      color: "Deep Teal",
      silkType: "Pure Mulberry Silk",
      pattern: "Floral Vine",
      border: "Zari & Resham Border",
      blouseType: "Embroidered Unstitched",
      embroideryCraft: "Hand-done Zardozi & Resham Floral Vine",
      blouseDetails: "80 cm Pure Silk Unstitched Blouse with embroidered sleeve border",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 520,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Dry clean only. Store wrapped in unbleached muslin.",
      description:
        "A feather-light pure mulberry silk drape in deep peacock teal, accented with delicate hand-worked resham vines along the border. Designed for effortless daytime elegance.",
      images: [
        "/images/sarees/teal-resham.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: true,
      createdAt: "2026-12-01T10:00:00.000Z",
    },
    {
      id: "sar-003",
      sku: "PH-COL-102",
      title: "Terracotta Lotus Aari Silk",
      slug: "terracotta-lotus-aari-silk",
      occasion: "Casual Wear",
      brand: "Collectives",
      baseInrPrice: 14500,
      saleInrPrice: 12500,
      color: "Terracotta Rust",
      silkType: "Pure Handloom Matka Silk",
      pattern: "Lotus Butti",
      border: "Minimal Woven Border",
      blouseType: "Solid Pure Silk",
      embroideryCraft: "Fine Kashmiri Aari & Threadwork",
      blouseDetails: "80 cm Matching Pure Silk Blouse Piece",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 490,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Dry clean only. Steam iron on reverse.",
      description:
        "Warm terracotta handloom silk featuring subtle lotus buds worked in fine aari needlework along the pallu. Breathable, fluid, and ideal for first-time saree buyers.",
      images: [
        "/images/sarees/terracotta-aari.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: true,
      createdAt: "2026-12-05T10:00:00.000Z",
    },
    {
      id: "sar-005",
      sku: "PH-COL-103",
      title: "Blush Rose Chikankari & Mukaish Silk",
      slug: "blush-rose-chikankari-mukaish-silk",
      occasion: "Casual Wear",
      brand: "Collectives",
      baseInrPrice: 17500,
      saleInrPrice: null,
      color: "Dusty Rose",
      silkType: "Pure Crepe Silk",
      pattern: "Scattered Mukaish Stars",
      border: "Delicate Chikankari Border",
      blouseType: "Solid Pure Silk",
      embroideryCraft: "Hand Shadow-Work Chikankari with Fine Mukaish",
      blouseDetails: "80 cm Pure Crepe Silk Blouse Piece",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 460,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Dry clean only.",
      description:
        "Fluid dusty-rose pure crepe silk speckled with hand-twisted mukaish stars and delicate chikankari florals. Effortless to drape in under five minutes.",
      images: [
        "/images/sarees/rose-mukaish.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: true,
      createdAt: "2026-12-07T10:00:00.000Z",
    },
    {
      id: "sar-006",
      sku: "PH-COL-104",
      title: "Noir & Antique Gold Badla Silk",
      slug: "noir-antique-gold-badla-silk",
      occasion: "Festive",
      brand: "Collectives",
      baseInrPrice: 19500,
      saleInrPrice: null,
      color: "Charcoal Black",
      silkType: "Pure Organza-Silk",
      pattern: "Geometric Badla",
      border: "Antique Gold Zari Border",
      blouseType: "Silk-Satin Unstitched",
      embroideryCraft: "Hand-Beaten Antique Gold Badla & Sequin Work",
      blouseDetails: "80 cm Silk-Satin Blouse Piece",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 440,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Dry clean only.",
      description:
        "A contemporary charcoal-noir silk drape illuminated by hand-beaten gold badla motifs—crafted for evening festivities and destination celebrations.",
      images: [
        "/images/sarees/noir-badla.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: true,
      createdAt: "2026-12-08T10:00:00.000Z",
    },
    {
      id: "sar-007",
      sku: "PH-COL-105",
      title: "Antique Mustard Matka Aari Silk",
      slug: "antique-mustard-matka-aari-silk",
      occasion: "Festive",
      brand: "Collectives",
      baseInrPrice: 16800,
      saleInrPrice: 14900,
      color: "Antique Mustard Gold",
      silkType: "Pure Handloom Matka Silk",
      pattern: "Botanical Vines",
      border: "Kashmiri Aari Border",
      blouseType: "Embroidered Unstitched",
      embroideryCraft: "Hand-Worked Kashmiri Aari & Resham Motifs",
      blouseDetails: "80 cm Pure Matka Silk Blouse Piece",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 510,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Dry clean only.",
      description:
        "Sunlit antique mustard matka silk with slubbed handloom character and botanical aari embroidery—perfect for haldi, daytime festivities, and gifting.",
      images: [
        "/images/sarees/mustard-aari.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: false,
      createdAt: "2026-12-09T10:00:00.000Z",
    },

    // === 5 PEACOCK HUE EXCLUSIVES (PREMIUM) ===
    {
      id: "sar-002",
      sku: "PH-EXC-201",
      title: "Ivory Champagne Kasab & Pearl Silk",
      slug: "ivory-champagne-kasab-pearl-silk",
      occasion: "Festive",
      brand: "Exclusives",
      baseInrPrice: 46500,
      saleInrPrice: null,
      color: "Ivory Gold",
      silkType: "Pure Tussar-Gicha Silk Blend",
      pattern: "Botanical Motifs",
      border: "Scalloped Pearl Border",
      blouseType: "Hand-Embroidered",
      embroideryCraft: "Hand-Embroidered Antique Kasab, French Knots & Freshwater Pearls",
      blouseDetails: "80 cm Hand-Embroidered Pure Silk Blouse Piece",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 640,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Professional dry clean only. Avoid direct perfume spray on embroidery.",
      description:
        "A luminous champagne-ivory silk canvas adorned with 140 hours of intricate hand-stitched kasab and freshwater pearl motifs. Crafted under Peacock Hue Exclusives as a singular 1-of-1 statement piece.",
      images: [
        "/images/sarees/ivory-kasab.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: true,
      createdAt: "2026-12-03T10:00:00.000Z",
    },
    {
      id: "sar-004",
      sku: "PH-EXC-202",
      title: "Emerald Zardosi Heritage Drape",
      slug: "emerald-zardosi-heritage-drape",
      occasion: "Festive",
      brand: "Exclusives",
      baseInrPrice: 52000,
      saleInrPrice: null,
      color: "Emerald Green",
      silkType: "Pure Katan Mulberry Silk",
      pattern: "Heirloom Jaal",
      border: "Scalloped Zardosi Border",
      blouseType: "Hand-Embroidered",
      embroideryCraft: "Hand-Worked Dabka, Nakshi & Cutdana Zardosi",
      blouseDetails: "80 cm Richly Embroidered Katan Silk Blouse",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 680,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Dry clean only. Fold with butter paper between motifs.",
      description:
        "Rich emerald katan silk elevated with heirloom-grade dabka and nakshi zardosi along a scalloped pallu—giving royal presence with half the weight of a traditional Kanjivaram.",
      images: [
        "/images/sarees/emerald-zardosi.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: true,
      createdAt: "2026-12-06T10:00:00.000Z",
    },
    {
      id: "sar-008",
      sku: "PH-EXC-203",
      title: "Crimson Ruby Zardosi & Pearl Katan Silk",
      slug: "crimson-ruby-zardosi-pearl-katan-silk",
      occasion: "Festive",
      brand: "Exclusives",
      baseInrPrice: 54500,
      saleInrPrice: 49500,
      color: "Crimson Ruby",
      silkType: "Pure Katan Mulberry Silk",
      pattern: "Royal Mughal Paisley",
      border: "Scalloped Zardosi & Pearl Border",
      blouseType: "Hand-Embroidered",
      embroideryCraft: "160 Hours of Hand-Worked Zardosi, Cutdana & Pearl",
      blouseDetails: "80 cm Heavy Embroidered Katan Silk Blouse",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 710,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Professional dry clean only.",
      description:
        "Regal crimson-ruby Katan silk crafted for wedding receptions and bridesmaids—featuring scalloped antique gold zardosi and pearl borders with effortless fluidity.",
      images: [
        "/images/sarees/crimson-zardosi.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: true,
      createdAt: "2026-12-10T10:00:00.000Z",
    },
    {
      id: "sar-009",
      sku: "PH-EXC-204",
      title: "Sapphire Midnight Kasab Tussar Silk",
      slug: "sapphire-midnight-kasab-tussar-silk",
      occasion: "Festive",
      brand: "Exclusives",
      baseInrPrice: 43500,
      saleInrPrice: null,
      color: "Sapphire Blue",
      silkType: "Pure Tussar-Gicha Silk Blend",
      pattern: "Floral Pallu Tapestry",
      border: "Silver-Gold Kasab Border",
      blouseType: "Hand-Embroidered",
      embroideryCraft: "Hand-Worked Silver-Gold Kasab & Resham Embroidery",
      blouseDetails: "80 cm Pure Tussar Embroidered Blouse Piece",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 610,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Dry clean only.",
      description:
        "Deep sapphire-midnight pure tussar silk illuminated by silver-gold kasab florals across the pallu—a luminous evening statement piece.",
      images: [
        "/images/sarees/sapphire-kasab.jpg",
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "available",
      featured: false,
      createdAt: "2026-12-11T10:00:00.000Z",
    },
    {
      id: "sar-010",
      sku: "PH-EXC-205",
      title: "Royal Zardozi Couture Archive Edition",
      slug: "royal-zardozi-couture-archive-edition",
      occasion: "Festive",
      brand: "Exclusives",
      baseInrPrice: 56000,
      saleInrPrice: null,
      color: "Emerald & Ivory",
      silkType: "Pure Katan Mulberry Silk",
      pattern: "Heirloom Floral Trellis",
      border: "Antique Dabka & Pearl Border",
      blouseType: "Hand-Embroidered",
      embroideryCraft: "Bespoke Dabka, Nakshi & Freshwater Pearl Couture",
      blouseDetails: "80 cm Hand-Embroidered Blouse Piece",
      dimensions: "6.3 metres × 44 inches",
      blouseLength: "80 cm",
      weightGrams: 690,
      allowFallPico: true,
      allowTassels: true,
      careInstructions: "Professional dry clean only.",
      description:
        "Our flagship couture archive creation showcasing close-range heirloom zardozi and pearl handwork—demonstrating the artistry available for custom Exclusives commissions.",
      images: [
        "/images/sarees/zardozi-macro.jpg",
        "/images/sarees/emerald-zardosi.jpg",
        "/images/sarees/detail-weave.svg",
      ],
      status: "sold",
      featured: false,
      createdAt: "2026-11-29T10:00:00.000Z",
    },
  ],
  customers: [
    {
      id: "cust-001",
      name: "Ananya Deshmukh",
      email: "ananya.deshmukh@example.com",
      phone: "+91 98201 44512",
      countryCode: "IN",
      totalOrders: 2,
      lifetimeSpendInr: 76500,
      isVip: true,
      notes: "Prefers Party Wear in Emerald & Ivory tones. Requests fall & pico on all orders.",
      lastOrderAt: "2026-12-10T14:20:00.000Z",
    },
    {
      id: "cust-002",
      name: "Meera Nair",
      email: "meera.nair@example.com",
      phone: "+1 415 890 2311",
      countryCode: "US",
      totalOrders: 1,
      lifetimeSpendInr: 24500,
      isVip: false,
      notes: "San Francisco buyer. Interested in lightweight Casual Wear silks.",
      lastOrderAt: "2026-12-08T19:05:00.000Z",
    },
  ],
  orders: [
    {
      id: "ord-001",
      orderNumber: "PH-2026-1001",
      sareeId: "sar-006",
      sareeSku: "PH-PTY-203",
      sareeTitle: "Noir & Antique Gold Badla Silk",
      sareeImage: "/images/sarees/noir-badla.jpg",
      customerId: "cust-002",
      customerName: "Meera Nair",
      customerEmail: "meera.nair@example.com",
      customerPhone: "+1 415 890 2311",
      shippingAddress: {
        line1: "742 Valencia St, Apt 4B",
        city: "San Francisco",
        state: "CA",
        postalCode: "94110",
        countryCode: "US",
        countryName: "United States",
      },
      currency: "USD",
      amountPaid: 435,
      baseInrPrice: 24500,
      multiplierApplied: 1.5,
      addOnCost: 0,
      shippingCost: 35,
      tailoringOptions: {
        fallPico: true,
        tassels: false,
        blouseStitching: "Unstitched",
        customNotes: "Please finish fall & pico before dispatch.",
        giftMessage: "",
      },
      paymentStatus: "paid",
      razorpayOrderId: "order_demo_1001",
      razorpayPaymentId: "pay_demo_1001",
      fulfilmentStatus: "Shipped",
      tailoringStatus: "Ready for Dispatch",
      enviaAwb: "ENV-US-8849201",
      enviaCarrier: "Aramex Express (via Envia)",
      enviaTrackingUrl: "https://envia.com/tracking?awb=ENV-US-8849201",
      createdAt: "2026-12-08T19:05:00.000Z",
    },
  ],
  b2bLeads: [
    {
      id: "b2b-001",
      companyName: "Aarohi Boutique London",
      contactName: "Kavita Sharma",
      email: "kavita@aarohilondon.co.uk",
      phone: "+44 7700 900123",
      country: "United Kingdom",
      estimatedVolume: "15–20 curated pieces / quarter",
      interest: "Party Wear Hand-Embroidered Pure Silk",
      stage: "Lookbook/Quote Sent",
      followUpDate: "2026-12-20",
      notes: "Requested private video showcase for Mayfair trunk show.",
      createdAt: "2026-12-11T11:30:00.000Z",
    },
    {
      id: "b2b-002",
      companyName: "Zari & Co. Dubai",
      contactName: "Farah Al-Mansoor",
      email: "buying@zaridubai.ae",
      phone: "+971 50 442 8890",
      country: "UAE",
      estimatedVolume: "10–15 pieces / festive season",
      interest: "Premium Range (40k+) Capsule",
      stage: "New Lead",
      followUpDate: "2026-12-18",
      notes: "Reached out via website B2B form.",
      createdAt: "2026-12-14T09:15:00.000Z",
    },
  ],
  messageThreads: [
    {
      id: "msg-001",
      platform: "Instagram DM",
      senderName: "Diya Malhotra",
      handle: "@diya.malhotra",
      sareeSku: "PH-PTY-201",
      countryCode: "GB",
      campaignTag: "IG Reel • Party Wear Kasab",
      status: "Open",
      updatedAt: "2026-12-17T08:45:00.000Z",
      messages: [
        {
          id: "m-1",
          sender: "customer",
          text: "Hi! Saw your reel on the Ivory Champagne Kasab saree (PH-PTY-201). Is it still available for shipping to London with fall & pico?",
          timestamp: "2026-12-17T08:45:00.000Z",
        },
      ],
    },
    {
      id: "msg-002",
      platform: "Instagram DM",
      senderName: "Shruti Iyer",
      handle: "@shruti_iyer",
      sareeSku: "PH-CAS-101",
      countryCode: "IN",
      campaignTag: "IG Story • Casual Mulberry Drop",
      status: "Replied",
      updatedAt: "2026-12-16T18:20:00.000Z",
      messages: [
        {
          id: "m-2",
          sender: "customer",
          text: "Love the Midnight Peacock Resham Silk! Can you add handcrafted tassels before shipping to Bengaluru?",
          timestamp: "2026-12-16T18:10:00.000Z",
        },
        {
          id: "m-3",
          sender: "atelier",
          text: "Yes Shruti! You can select Handcrafted Silk Tassels right on the saree page before checkout. It ships in 3–5 days across India.",
          timestamp: "2026-12-16T18:20:00.000Z",
        },
      ],
    },
    {
      id: "msg-003",
      platform: "Facebook Messenger",
      senderName: "Neha Kulkarni",
      handle: "neha.kulkarni.us",
      sareeSku: "PH-PTY-202",
      countryCode: "US",
      campaignTag: "Meta Ad • NRI Festive Capsule",
      status: "Open",
      updatedAt: "2026-12-17T06:15:00.000Z",
      messages: [
        {
          id: "m-4",
          sender: "customer",
          text: "Hello, how long does delivery take to New Jersey for the Emerald Zardosi saree?",
          timestamp: "2026-12-17T06:15:00.000Z",
        },
      ],
    },
  ],
  notifications: [
    {
      id: "notif-001",
      orderNumber: "PH-2026-1001",
      customerEmail: "meera.nair@example.com",
      customerPhone: "+1 415 890 2311",
      channel: "Email",
      event: "Shipped (Envia AWB)",
      summary: "Dispatched via Aramex Express (ENV-US-8849201)",
      status: "Logged (Demo Mode)",
      sentAt: "2026-12-09T10:15:00.000Z",
    },
  ],
};

function releaseExpiredLocks(db: DatabaseSchema): {
  db: DatabaseSchema;
  changed: boolean;
} {
  const now = Date.now();
  let changed = false;

  db.sarees = db.sarees.map((saree: Saree) => {
    if (
      saree.status === "reserved" &&
      saree.lockedUntil &&
      new Date(saree.lockedUntil).getTime() <= now
    ) {
      changed = true;
      return {
        ...saree,
        status: "available",
        lockedUntil: null,
        lockedBySession: null,
      };
    }
    return saree;
  });

  return { db, changed };
}

let memoryFallbackDb: DatabaseSchema | null = null;

function ensureLocalDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(SEED_DB, null, 2), "utf-8");
      return structuredClone(SEED_DB);
    }
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as DatabaseSchema;
    if (!Array.isArray(parsed.messageThreads)) {
      parsed.messageThreads = structuredClone(SEED_DB.messageThreads);
    }
    if (!Array.isArray(parsed.notifications)) {
      parsed.notifications = structuredClone(SEED_DB.notifications);
    }
    return parsed;
  } catch {
    if (!memoryFallbackDb) {
      memoryFallbackDb = structuredClone(SEED_DB);
    }
    return memoryFallbackDb;
  }
}

function getSupabaseHeaders(supabaseKey: string): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: supabaseKey,
  };
  // Only legacy eyJ... JWT keys should be sent as Bearer tokens; sb_secret_ keys must use apikey only
  if (!supabaseKey.startsWith("sb_")) {
    headers.Authorization = `Bearer ${supabaseKey}`;
  }
  return headers;
}

export async function readDb(): Promise<DatabaseSchema> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const res = await fetch(
        `${supabaseUrl}/rest/v1/peacockhue_store?id=eq.main&select=data`,
        {
          headers: getSupabaseHeaders(supabaseKey),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as { data: DatabaseSchema }[];
        if (rows.length > 0 && rows[0]?.data) {
          const { db, changed } = releaseExpiredLocks(rows[0].data);
          if (changed) await writeDb(db);
          return db;
        }
        // Seed Supabase automatically on first run
        const seeded = structuredClone(SEED_DB);
        await writeDb(seeded);
        return seeded;
      }
    } catch {
      // Fall through to local/memory fallback
    }
  }

  const local = ensureLocalDb();
  const { db, changed } = releaseExpiredLocks(local);
  if (changed) {
    await writeDb(db);
  }
  return db;
}

export async function writeDb(db: DatabaseSchema): Promise<void> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      await fetch(`${supabaseUrl}/rest/v1/peacockhue_store`, {
        method: "POST",
        headers: {
          ...getSupabaseHeaders(supabaseKey),
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates",
        },
        body: JSON.stringify({
          id: "main",
          data: db,
          updated_at: new Date().toISOString(),
        }),
      });
      return;
    } catch {
      // Fall through
    }
  }

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    memoryFallbackDb = db;
  }
}
