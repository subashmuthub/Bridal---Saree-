export interface BagItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  size?: string;
  quantity: number;
}

export interface SixMoodItem {
  id: string;
  label: string;
  subtitle: string;
  image: string;
  filterTarget: string;
}

export interface LookPiece {
  id: string;
  brandTag: string;
  name: string;
  price: number;
  image: string;
}

export interface LookItem {
  id: string;
  number: number;
  title: string;
  modelImage: string;
  pieces: LookPiece[];
}

export interface SilkCardItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  fullName: string;
  price: number;
  bgColor: string;
  titleColor: string;
  image: string;
  subtitle: string;
}

export type RackCategory =
  | "Silk Sarees"
  | "Half Sarees"
  | "Full-Sleeve Blouses"
  | "Half-Sleeve Blouses"
  | "Checked Sarees"
  | "Zari & Brocade";

export interface RackProduct {
  id: string;
  name: string;
  price: number;
  primaryType: "Silk Sarees" | "Half Sarees" | "Full-Sleeve Blouses" | "Half-Sleeve Blouses";
  tags: RackCategory[];
  image: string;
  backNote: string;
  weaveNote: string;
  availability: { store: string; status: string }[];
}

export interface MuseReelItem {
  id: string;
  reelNumber: string;
  duration: string;
  durationSec: number;
  fabric: string;
  title: string;
  location: string;
  image: string;
  story: string;
}

export interface BridalSareeItem {
  id: string;
  name: string;
  fabricNote: string;
  price: number;
  originalPrice?: number;
  discountTag?: string;
  image: string;
}

export const TICKER_ITEMS = [
  { label: "TRY THE LOOK", text: "Eight Kanjivaram looks, styled head to toe" },
  { label: "PURE ZARI", text: "Silver-core zari woven into every temple border" },
  { label: "THE RACK", text: "Browse the full rail of silks" },
  { label: "BRIDAL", text: "Heirloom bridal silks for the day that matters" },
  { label: "THE LOOMS", text: "Handwoven in Kanchipuram, one saree at a time" },
];

export const SIX_MOODS: SixMoodItem[] = [
  {
    id: "mood-wedding",
    label: "WEDDING EDIT",
    subtitle: "Grand crimson & antique gold brocades",
    image: "/images/moods/mood-1.jpg",
    filterTarget: "#bridal",
  },
  {
    id: "mood-icons",
    label: "KANCHIPURAM ICONS",
    subtitle: "Contrast korvai borders & heritage dyes",
    image: "/images/moods/mood-2.jpg",
    filterTarget: "#pick-a-silk",
  },
  {
    id: "mood-banarasi",
    label: "BANARASI HEIRLOOMS",
    subtitle: "Rich katan silk woven with kadwa motifs",
    image: "/images/moods/mood-3.jpg",
    filterTarget: "#the-rack",
  },
  {
    id: "mood-festive",
    label: "FESTIVE RADIANCE",
    subtitle: "Luminous saffron & marigold mulberry silks",
    image: "/images/moods/mood-4.jpg",
    filterTarget: "#try-the-look",
  },
  {
    id: "mood-zari",
    label: "ZARI SIGNATURES",
    subtitle: "Pure silver-core gold zari temple weaves",
    image: "/images/moods/mood-5.jpg",
    filterTarget: "#the-rack",
  },
  {
    id: "mood-bridal",
    label: "BRIDAL ÉLAN",
    subtitle: "For the muhurtham and every celebration",
    image: "/images/moods/mood-6.jpg",
    filterTarget: "#bridal",
  },
];

export const TRY_THE_LOOKS: LookItem[] = [
  {
    id: "look-1",
    number: 1,
    title: "Royal Purple Temple",
    modelImage: "/images/models/model-purple.png",
    pieces: [
      { id: "l1-saree", brandTag: "NOOLAM · SAREE", name: "Aubergine Kanjivaram with Mayil Border", price: 34500, image: "/images/accessories/saree-thumb-purple.jpg" },
      { id: "l1-blouse", brandTag: "NOOLAM · BLOUSE", name: "Antique Gold Tissue Blouse", price: 4600, image: "/images/accessories/blouse-thumb.jpg" },
      { id: "l1-choker", brandTag: "NOOLAM · CHOKER", name: "Kemp Lakshmi Temple Choker", price: 11200, image: "/images/accessories/choker.jpg" },
      { id: "l1-jhumkas", brandTag: "NOOLAM · JHUMKAS", name: "Bell Temple Jhumkas with Pearls", price: 4800, image: "/images/accessories/jhumkas.jpg" },
      { id: "l1-ottiyanam", brandTag: "NOOLAM · OTTIYANAM", name: "Gajalakshmi Zari Waist Belt", price: 15500, image: "/images/accessories/ottiyanam.jpg" },
      { id: "l1-bangles", brandTag: "NOOLAM · BANGLES", name: "Plum Silk & Gold Kada Stack", price: 3900, image: "/images/accessories/bangles.jpg" },
    ],
  },
  {
    id: "look-2",
    number: 2,
    title: "Emerald Mayil",
    modelImage: "/images/models/model-emerald.png",
    pieces: [
      { id: "l2-saree", brandTag: "NOOLAM · SAREE", name: "Emerald Kanjivaram with Gold Zari Border", price: 33000, image: "/images/accessories/saree-thumb-emerald.jpg" },
      { id: "l2-blouse", brandTag: "NOOLAM · BLOUSE", name: "Mustard Raw Silk Zari Blouse", price: 4400, image: "/images/accessories/blouse-thumb.jpg" },
      { id: "l2-choker", brandTag: "NOOLAM · CHOKER", name: "Temple Gold Coin Choker", price: 10800, image: "/images/accessories/choker.jpg" },
      { id: "l2-jhumkas", brandTag: "NOOLAM · JHUMKAS", name: "Antique Gold Dome Jhumkas", price: 4600, image: "/images/accessories/jhumkas.jpg" },
      { id: "l2-ottiyanam", brandTag: "NOOLAM · OTTIYANAM", name: "Peacock Engraved Gold Ottiyanam", price: 14800, image: "/images/accessories/ottiyanam.jpg" },
      { id: "l2-bangles", brandTag: "NOOLAM · BANGLES", name: "Heritage Nakshi Bangle Set", price: 4200, image: "/images/accessories/bangles.jpg" },
    ],
  },
  {
    id: "look-3",
    number: 3,
    title: "Crimson Muhurtham",
    modelImage: "/images/models/model-maroon.png",
    pieces: [
      { id: "l3-saree", brandTag: "NOOLAM · SAREE", name: "Sindoor Crimson Temple Kanjivaram", price: 38000, image: "/images/accessories/saree-thumb-maroon.jpg" },
      { id: "l3-blouse", brandTag: "NOOLAM · BLOUSE", name: "Bottle Green Embroidered Blouse", price: 4500, image: "/images/accessories/blouse-thumb.jpg" },
      { id: "l3-choker", brandTag: "NOOLAM · CHOKER", name: "Ruby Kemp Bridal Choker", price: 12400, image: "/images/accessories/choker.jpg" },
      { id: "l3-jhumkas", brandTag: "NOOLAM · JHUMKAS", name: "Kundan & Pearl Drop Jhumkas", price: 5100, image: "/images/accessories/jhumkas.jpg" },
      { id: "l3-ottiyanam", brandTag: "NOOLAM · OTTIYANAM", name: "Bridal Temple Gold Ottiyanam", price: 16200, image: "/images/accessories/ottiyanam.jpg" },
      { id: "l3-bangles", brandTag: "NOOLAM · BANGLES", name: "Crimson & Gold Bridal Stack", price: 4400, image: "/images/accessories/bangles.jpg" },
    ],
  },
  {
    id: "look-4",
    number: 4,
    title: "Terracotta Annapakshi",
    modelImage: "/images/models/model-rust.png",
    pieces: [
      { id: "l4-saree", brandTag: "NOOLAM · SAREE", name: "Burnt Rust Silk with Annapakshi Border", price: 31500, image: "/images/accessories/saree-thumb-rust.jpg" },
      { id: "l4-blouse", brandTag: "NOOLAM · BLOUSE", name: "Peacock Teal Contrast Blouse", price: 4100, image: "/images/accessories/blouse-thumb.jpg" },
      { id: "l4-choker", brandTag: "NOOLAM · CHOKER", name: "Coral & Gold Heritage Choker", price: 9800, image: "/images/accessories/choker.jpg" },
      { id: "l4-jhumkas", brandTag: "NOOLAM · JHUMKAS", name: "Filigree Gold Jhumka Pair", price: 4400, image: "/images/accessories/jhumkas.jpg" },
      { id: "l4-ottiyanam", brandTag: "NOOLAM · OTTIYANAM", name: "Lotus Motif Temple Ottiyanam", price: 14500, image: "/images/accessories/ottiyanam.jpg" },
      { id: "l4-bangles", brandTag: "NOOLAM · BANGLES", name: "Teal & Antique Gold Bangles", price: 3600, image: "/images/accessories/bangles.jpg" },
    ],
  },
  {
    id: "look-5",
    number: 5,
    title: "Rani Temple Gold",
    modelImage: "/images/models/model-rani.png",
    pieces: [
      { id: "l5-saree", brandTag: "NOOLAM · SAREE", name: "Kanchi Rani Magenta Korvai Silk", price: 32400, image: "/images/accessories/saree-thumb-rani.jpg" },
      { id: "l5-blouse", brandTag: "NOOLAM · BLOUSE", name: "Emerald Zari Border Blouse", price: 4300, image: "/images/accessories/blouse-thumb.jpg" },
      { id: "l5-choker", brandTag: "NOOLAM · CHOKER", name: "Ruby Spine Temple Choker", price: 10200, image: "/images/accessories/choker.jpg" },
      { id: "l5-jhumkas", brandTag: "NOOLAM · JHUMKAS", name: "Pearl Clustered Gold Jhumkas", price: 4700, image: "/images/accessories/jhumkas.jpg" },
      { id: "l5-ottiyanam", brandTag: "NOOLAM · OTTIYANAM", name: "Temple Gopuram Ottiyanam", price: 15000, image: "/images/accessories/ottiyanam.jpg" },
      { id: "l5-bangles", brandTag: "NOOLAM · BANGLES", name: "Rani & Gold Kangan Stack", price: 3800, image: "/images/accessories/bangles.jpg" },
    ],
  },
  {
    id: "look-6",
    number: 6,
    title: "Palace Indigo",
    modelImage: "/images/models/model-indigo.png",
    pieces: [
      { id: "l6-saree", brandTag: "NOOLAM · SAREE", name: "Indigo Palace Check Kanjivaram", price: 28900, image: "/images/accessories/saree-thumb-indigo.jpg" },
      { id: "l6-blouse", brandTag: "NOOLAM · BLOUSE", name: "Sapphire Raw Silk Blouse", price: 3900, image: "/images/accessories/blouse-thumb.jpg" },
      { id: "l6-choker", brandTag: "NOOLAM · CHOKER", name: "Antique Silver-Gold Choker", price: 9600, image: "/images/accessories/choker.jpg" },
      { id: "l6-jhumkas", brandTag: "NOOLAM · JHUMKAS", name: "Sculpted Peacock Jhumkas", price: 4500, image: "/images/accessories/jhumkas.jpg" },
      { id: "l6-ottiyanam", brandTag: "NOOLAM · OTTIYANAM", name: "Heritage Coin Belt Ottiyanam", price: 14200, image: "/images/accessories/ottiyanam.jpg" },
      { id: "l6-bangles", brandTag: "NOOLAM · BANGLES", name: "Sapphire & Zari Bangle Stack", price: 3700, image: "/images/accessories/bangles.jpg" },
    ],
  },
  {
    id: "look-7",
    number: 7,
    title: "Ivory Elephant",
    modelImage: "/images/models/model-ivory.png",
    pieces: [
      { id: "l7-saree", brandTag: "NOOLAM · SAREE", name: "Ivory Kanjivaram with Elephant Border", price: 32000, image: "/images/accessories/saree-thumb-ivory.jpg" },
      { id: "l7-blouse", brandTag: "NOOLAM · BLOUSE", name: "Dusty Rose Silk Blouse", price: 4200, image: "/images/accessories/blouse-thumb.jpg" },
      { id: "l7-choker", brandTag: "NOOLAM · CHOKER", name: "Pink Stone Temple Choker", price: 9400, image: "/images/accessories/choker.jpg" },
      { id: "l7-jhumkas", brandTag: "NOOLAM · JHUMKAS", name: "Jhumkas with Pearl Drops", price: 4600, image: "/images/accessories/jhumkas.jpg" },
      { id: "l7-ottiyanam", brandTag: "NOOLAM · OTTIYANAM", name: "Elephant Motif Ottiyanam", price: 15000, image: "/images/accessories/ottiyanam.jpg" },
      { id: "l7-bangles", brandTag: "NOOLAM · BANGLES", name: "Gold and Dusty Rose Bangle Stack", price: 3800, image: "/images/accessories/bangles.jpg" },
    ],
  },
  {
    id: "look-8",
    number: 8,
    title: "Champagne Tissue",
    modelImage: "/images/models/model-champagne.png",
    pieces: [
      { id: "l8-saree", brandTag: "NOOLAM · SAREE", name: "Luminous Champagne Tissue Kanjivaram", price: 41800, image: "/images/accessories/saree-thumb-gold.jpg" },
      { id: "l8-blouse", brandTag: "NOOLAM · BLOUSE", name: "Spun Gold Brocade Blouse", price: 4900, image: "/images/accessories/blouse-thumb.jpg" },
      { id: "l8-choker", brandTag: "NOOLAM · CHOKER", name: "Uncut Polki & Pearl Choker", price: 13500, image: "/images/accessories/choker.jpg" },
      { id: "l8-jhumkas", brandTag: "NOOLAM · JHUMKAS", name: "Heritage Chandbali Jhumkas", price: 5400, image: "/images/accessories/jhumkas.jpg" },
      { id: "l8-ottiyanam", brandTag: "NOOLAM · OTTIYANAM", name: "Antique Gold Filigree Belt", price: 16500, image: "/images/accessories/ottiyanam.jpg" },
      { id: "l8-bangles", brandTag: "NOOLAM · BANGLES", name: "Champagne & Pearl Stack", price: 4500, image: "/images/accessories/bangles.jpg" },
    ],
  },
];

export const PICK_A_SILK_CARDS: SilkCardItem[] = [
  {
    id: "silk-mysore-floral",
    titleLine1: "MYSORE",
    titleLine2: "FLORAL",
    fullName: "Mysore Floral Silk",
    price: 22400,
    bgColor: "#E57F25",
    titleColor: "#FFFFFF",
    image: "/images/models/model-rust.png",
    subtitle: "Pure Mulberry Silk · Botanical Zari",
  },
  {
    id: "silk-magenta-shot",
    titleLine1: "MAGENTA",
    titleLine2: "SHOT SILK",
    fullName: "Magenta Shot Silk",
    price: 29800,
    bgColor: "#6B26A8",
    titleColor: "#FFFFFF",
    image: "/images/models/model-purple.png",
    subtitle: "Dual-Tone Warp · Temple Gold Border",
  },
  {
    id: "silk-palace-check",
    titleLine1: "PALACE",
    titleLine2: "CHECK",
    fullName: "Palace Check Kanjivaram",
    price: 19900,
    bgColor: "#9F1D2C",
    titleColor: "#FFFFFF",
    image: "/images/models/model-indigo.png",
    subtitle: "Handloom Kattam · Contrast Korvai",
  },
  {
    id: "silk-bengal-garden",
    titleLine1: "BENGAL",
    titleLine2: "GARDEN",
    fullName: "Bengal Garden Silk",
    price: 24600,
    bgColor: "#EDA83B",
    titleColor: "#141210",
    image: "/images/models/model-ivory.png",
    subtitle: "Ivory Tussar-Silk · Floral Kadwa",
  },
  {
    id: "silk-kanchi-rani",
    titleLine1: "KANCHI",
    titleLine2: "RANI",
    fullName: "Kanchi Rani Pattu",
    price: 32400,
    bgColor: "#CA1742",
    titleColor: "#FFFFFF",
    image: "/images/models/model-rani.png",
    subtitle: "Rani Pink · Bottle Green Zari",
  },
  {
    id: "silk-benares-gold",
    titleLine1: "BENARES",
    titleLine2: "GOLD",
    fullName: "Benares Gold Tissue",
    price: 41800,
    bgColor: "#F2BB0A",
    titleColor: "#141210",
    image: "/images/models/model-champagne.png",
    subtitle: "24k Gold Zari · Heirloom Tissue",
  },
  {
    id: "silk-korvai-check",
    titleLine1: "KORVAI",
    titleLine2: "CHECK",
    fullName: "Korvai Emerald Silk",
    price: 18600,
    bgColor: "#1D8E4E",
    titleColor: "#FFFFFF",
    image: "/images/models/model-emerald.png",
    subtitle: "Forest Emerald · Hand-Interlocked",
  },
];

export const RACK_FILTERS: { label: "All pieces" | RackCategory; count: number }[] = [
  { label: "All pieces", count: 25 },
  { label: "Silk Sarees", count: 9 },
  { label: "Half Sarees", count: 4 },
  { label: "Full-Sleeve Blouses", count: 4 },
  { label: "Half-Sleeve Blouses", count: 8 },
  { label: "Checked Sarees", count: 5 },
  { label: "Zari & Brocade", count: 4 },
];

const DEFAULT_AVAILABILITY = [
  { store: "Chennai · Mylapore Flagship", status: "In Stock · Ready to drape" },
  { store: "Kanchipuram · Gandhi Road Loom House", status: "In Stock · 2 pieces" },
  { store: "Bengaluru · Indiranagar Salon", status: "Available on 48h transfer" },
];

export const RACK_PRODUCTS: RackProduct[] = [
  // 9 Silk Sarees
  {
    id: "rack-saree-1",
    name: "NOOLAM MAGENTA KATTAM SILK",
    price: 24500,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees", "Checked Sarees"],
    image: "/images/rack/saree-1.png",
    backNote: "Rich mustard-gold zari pallu with contrast temple korvai edge.",
    weaveNote: "Handwoven 3-ply mulberry silk with silver-core gold zari.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-saree-2",
    name: "NOOLAM ROYAL COBALT KANJIVARAM",
    price: 29800,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees", "Zari & Brocade"],
    image: "/images/rack/saree-2.png",
    backNote: "Ornate paisley brocade pallu woven in pure gold-dipped silver zari.",
    weaveNote: "Deep midnight cobalt warp finished with temple gopuram border.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-saree-3",
    name: "NOOLAM IVORY LOTUS BUTTA SILK",
    price: 27200,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees"],
    image: "/images/rack/saree-3.png",
    backNote: "Luminous ivory-gold floral pallu with delicate hand-knotted tassels.",
    weaveNote: "Undyed cream mulberry silk scattered with woven gold lotus buttas.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-saree-4",
    name: "NOOLAM HERITAGE TARTAN CHECK",
    price: 21800,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees", "Checked Sarees"],
    image: "/images/rack/saree-4.png",
    backNote: "Warm rust and indigo check transitions into a solid temple-gold pallu.",
    weaveNote: "Classic Kanchipuram madras-check weave in natural vegetable dyes.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-saree-5",
    name: "NOOLAM RANI TEMPLE KORVAI",
    price: 30400,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees", "Zari & Brocade"],
    image: "/images/rack/saree-5.png",
    backNote: "Grand temple-spire korvai border in antique gold across the pallu.",
    weaveNote: "Two-shuttle korvai technique uniting vibrant rani pink and gold.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-saree-6",
    name: "NOOLAM TEMPLE GOLD BROCADE",
    price: 32000,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees", "Zari & Brocade"],
    image: "/images/rack/saree-6.png",
    backNote: "Full antique gold tissue brocade pallu with mango-paisley border.",
    weaveNote: "Signature bridal brocade woven over 18 days on pit looms.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-saree-7",
    name: "NOOLAM SAFFRON STRIPE KATTAM",
    price: 19600,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees", "Checked Sarees"],
    image: "/images/rack/saree-7.png",
    backNote: "Golden-olive horizontal bands closing in an airy zari pallu.",
    weaveNote: "Lightweight festive Kanjivaram ideal for daytime ceremonies.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-saree-8",
    name: "NOOLAM EMERALD MAROON CHECK",
    price: 23400,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees", "Checked Sarees"],
    image: "/images/rack/saree-8.png",
    backNote: "Jewel-toned emerald and maroon checks framed by wide gold borders.",
    weaveNote: "Double-warped Kanchipuram check with traditional rudder motif.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-saree-9",
    name: "NOOLAM ROSEWOOD IVORY CHECK",
    price: 22900,
    primaryType: "Silk Sarees",
    tags: ["Silk Sarees", "Checked Sarees"],
    image: "/images/rack/saree-9.png",
    backNote: "Crisp rosewood-pink and ivory checks with teal selvedge accent.",
    weaveNote: "Crisp handloom silk check finished with hand-twisted fringes.",
    availability: DEFAULT_AVAILABILITY,
  },

  // 4 Half Sarees
  {
    id: "rack-half-1",
    name: "NOOLAM KUMKUM HALF SAREE SET",
    price: 18500,
    primaryType: "Half Sarees",
    tags: ["Half Sarees", "Zari & Brocade"],
    image: "/images/rack/half-1.png",
    backNote: "Pleated crimson silk pavadai paired with a sheer gold-edged voni.",
    weaveNote: "Youthful festive half-saree drape in pure soft-finish Kanjivaram.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-half-2",
    name: "NOOLAM TURQUOISE PEACOCK HALF SAREE",
    price: 17900,
    primaryType: "Half Sarees",
    tags: ["Half Sarees"],
    image: "/images/rack/half-2.png",
    backNote: "Peacock-blue drape with contrast rani temple border along the voni.",
    weaveNote: "Handwoven mulberry silk skirt and airy organza-silk half drape.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-half-3",
    name: "NOOLAM MARIGOLD TEMPLE HALF SAREE",
    price: 19200,
    primaryType: "Half Sarees",
    tags: ["Half Sarees"],
    image: "/images/rack/half-3.png",
    backNote: "Sunlit marigold drape with floral gold zari lattice across the hem.",
    weaveNote: "Soft drape Kanjivaram half saree crafted for sangeet mornings.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-half-4",
    name: "NOOLAM PLUM CORAL HALF SAREE",
    price: 20400,
    primaryType: "Half Sarees",
    tags: ["Half Sarees"],
    image: "/images/rack/half-4.png",
    backNote: "Deep aubergine skirt paired with coral-gold zari voni.",
    weaveNote: "Pure silk-by-silk half saree with traditional temple border.",
    availability: DEFAULT_AVAILABILITY,
  },

  // 4 Full-Sleeve Blouses
  {
    id: "rack-fblouse-1",
    name: "NOOLAM DUSTY ROSE ZARI BLOUSE",
    price: 4200,
    primaryType: "Full-Sleeve Blouses",
    tags: ["Full-Sleeve Blouses"],
    image: "/images/rack/blouse-rose.png",
    backNote: "Sculpted deep U-back with hand-tacked silk dori and gold tassels.",
    weaveNote: "Pure mulberry raw silk with zardosi cuff embroidery.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-fblouse-2",
    name: "NOOLAM SAGE EMERALD FULL BLOUSE",
    price: 4400,
    primaryType: "Full-Sleeve Blouses",
    tags: ["Full-Sleeve Blouses"],
    image: "/images/rack/blouse-sage.png",
    backNote: "Keyhole temple back finished with delicate pearl-and-zari edging.",
    weaveNote: "Hand-loomed raw silk tailored with breathable cotton lining.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-fblouse-3",
    name: "NOOLAM WINE VELVET-SILK BLOUSE",
    price: 4800,
    primaryType: "Full-Sleeve Blouses",
    tags: ["Full-Sleeve Blouses"],
    image: "/images/rack/blouse-wine.png",
    backNote: "Framed boat-back silhouette with antique kasab wrist borders.",
    weaveNote: "Rich wine mulberry silk tailored for bridal evening drapes.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-fblouse-4",
    name: "NOOLAM MIDNIGHT SLATE FULL BLOUSE",
    price: 4300,
    primaryType: "Full-Sleeve Blouses",
    tags: ["Full-Sleeve Blouses"],
    image: "/images/rack/blouse-slate.png",
    backNote: "Tailored high-back closure with hidden hooks and gold piping.",
    weaveNote: "Slate-indigo raw silk that pairs effortlessly with ivory and gold.",
    availability: DEFAULT_AVAILABILITY,
  },

  // 8 Half-Sleeve Blouses
  {
    id: "rack-hblouse-1",
    name: "NOOLAM SAFFRON RAW SILK BLOUSE",
    price: 3600,
    primaryType: "Half-Sleeve Blouses",
    tags: ["Half-Sleeve Blouses"],
    image: "/images/rack/blouse-saffron.png",
    backNote: "Classic deep square back edged with hand-embroidered gold lotus vines.",
    weaveNote: "100% Kanchipuram raw silk with fine aari floral sleeve cuffs.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-hblouse-2",
    name: "NOOLAM RANI PINK AARI BLOUSE",
    price: 3800,
    primaryType: "Half-Sleeve Blouses",
    tags: ["Half-Sleeve Blouses"],
    image: "/images/rack/blouse-rani.png",
    backNote: "Rounded temple back with pure zari scalloped neckline.",
    weaveNote: "Vibrant rani silk with intricate gold floral sleeve borders.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-hblouse-3",
    name: "NOOLAM PEACOCK TEAL ZARI BLOUSE",
    price: 3700,
    primaryType: "Half-Sleeve Blouses",
    tags: ["Half-Sleeve Blouses"],
    image: "/images/rack/blouse-teal.png",
    backNote: "Clean structured back with subtle temple-gold piping.",
    weaveNote: "Rich peacock-teal raw silk with antique zari cuff detailing.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-hblouse-4",
    name: "NOOLAM BLUSH PEARL RAW SILK BLOUSE",
    price: 3900,
    primaryType: "Half-Sleeve Blouses",
    tags: ["Half-Sleeve Blouses"],
    image: "/images/rack/blouse-blush.png",
    backNote: "Soft sweetheart back accented with tiny freshwater pearl clusters.",
    weaveNote: "Soft pastel blush raw silk tailored for ivory and pastel silks.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-hblouse-5",
    name: "NOOLAM BOTTLE GREEN KANCHI BLOUSE",
    price: 3750,
    primaryType: "Half-Sleeve Blouses",
    tags: ["Half-Sleeve Blouses"],
    image: "/images/rack/blouse-green.png",
    backNote: "Traditional round back with braided zari tassels.",
    weaveNote: "Heritage bottle green mulberry silk with woven gold sleeve edge.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-hblouse-6",
    name: "NOOLAM SINDOOR CRIMSON BLOUSE",
    price: 4100,
    primaryType: "Half-Sleeve Blouses",
    tags: ["Half-Sleeve Blouses"],
    image: "/images/rack/blouse-crimson.png",
    backNote: "Bridal square back framed in dense antique zardosi floral vines.",
    weaveNote: "Pure vermilion silk designed to pair with gold and ivory sarees.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-hblouse-7",
    name: "NOOLAM ANTIQUE GOLD TISSUE BLOUSE",
    price: 4500,
    primaryType: "Half-Sleeve Blouses",
    tags: ["Half-Sleeve Blouses"],
    image: "/images/rack/blouse-gold.png",
    backNote: "Luminous tissue-silk back with subtle shimmer and gold piping.",
    weaveNote: "Versatile metallic-gold silk tissue woven for festive layering.",
    availability: DEFAULT_AVAILABILITY,
  },
  {
    id: "rack-hblouse-8",
    name: "NOOLAM IVORY CHANDAN SILK BLOUSE",
    price: 3650,
    primaryType: "Half-Sleeve Blouses",
    tags: ["Half-Sleeve Blouses"],
    image: "/images/rack/blouse-ivory.png",
    backNote: "Minimal temple-cut back with fine gold thread embroidery.",
    weaveNote: "Crisp ivory raw silk lined with soft organic cotton.",
    availability: DEFAULT_AVAILABILITY,
  },
];

export const MUSE_FILM_COLUMNS = {
  left: [
    "/images/moods/mood-1.jpg",
    "/images/moods/mood-4.jpg",
    "/images/film/lifestyle-1.jpg",
    "/images/moods/mood-5.jpg",
  ],
  right: [
    "/images/film/lifestyle-2.jpg",
    "/images/moods/mood-2.jpg",
    "/images/film/lifestyle-3.jpg",
    "/images/moods/mood-6.jpg",
  ],
};

export const MUSE_REELS: MuseReelItem[] = [
  {
    id: "reel-1",
    reelNumber: "REEL 01",
    duration: "0:16",
    durationSec: 16,
    fabric: "TISSUE KANJIVARAM",
    title: "Ponni Kanjivaram",
    location: "Lamp room, Kanchipuram",
    image: "/images/reels/reel-1.jpg",
    story: "Shot at dusk inside a traditional brass-lamp courtyard in Kanchipuram as tissue gold catches oil-lamp warmth.",
  },
  {
    id: "reel-2",
    reelNumber: "REEL 02",
    duration: "0:31",
    durationSec: 31,
    fabric: "HAND-BLOCK COTTON",
    title: "Marina Morning",
    location: "Mylapore to the sea",
    image: "/images/reels/reel-2.jpg",
    story: "Dawn walks from Kapaleeshwarar temple streets to the salty breeze of Marina Beach in featherlight handloom drapes.",
  },
  {
    id: "reel-3",
    reelNumber: "REEL 03",
    duration: "0:17",
    durationSec: 17,
    fabric: "BANARASI KATAN",
    title: "Kaali Banarasi",
    location: "Studio, Varanasi red",
    image: "/images/reels/reel-3.jpg",
    story: "Midnight katan silk gleaming with pure kadwa gold motifs under dramatic crimson studio light.",
  },
  {
    id: "reel-4",
    reelNumber: "REEL 04",
    duration: "0:15",
    durationSec: 15,
    fabric: "KANJIVARAM SILK",
    title: "Pachai Pattu",
    location: "The bride's chamber",
    image: "/images/reels/reel-4.jpg",
    story: "Quiet morning moments before the muhurtham — luminous turmeric-gold silk and jasmine strands.",
  },
  {
    id: "reel-5",
    reelNumber: "REEL 05",
    duration: "0:38",
    durationSec: 38,
    fabric: "GEORGETTE SILK",
    title: "Galli Sindoor",
    location: "Old-city lanes",
    image: "/images/reels/reel-5.jpg",
    story: "Fluid sindoor-red silk flowing effortlessly through sunlit heritage alleyways and carved wooden doorways.",
  },
];

export const BRIDAL_COLLECTION: BridalSareeItem[] = [
  {
    id: "bridal-1",
    name: "Mandapam Maroon Korvai",
    fabricNote: "Kanchipuram · Antique gold border",
    price: 36800,
    image: "/images/bridal/bridal-1.jpg",
  },
  {
    id: "bridal-2",
    name: "Sindoor Temple Pattu",
    fabricNote: "Pure Mulberry · Double zari border",
    price: 34200,
    originalPrice: 37200,
    discountTag: "-8%",
    image: "/images/bridal/bridal-2.jpg",
  },
  {
    id: "bridal-3",
    name: "Vasantham Bridal Scarlet",
    fabricNote: "Katan Brocade · Floral pallu",
    price: 39500,
    image: "/images/bridal/bridal-3.jpg",
  },
  {
    id: "bridal-4",
    name: "Manjal Kalyanam Pattu",
    fabricNote: "Pattu · Red-gold pallu",
    price: 27300,
    image: "/images/bridal/bridal-4.jpg",
  },
  {
    id: "bridal-5",
    name: "Madurai Sage & Plum Korvai",
    fabricNote: "Two-tone Silk · Temple pallu",
    price: 28800,
    originalPrice: 32000,
    discountTag: "-10%",
    image: "/images/bridal/bridal-5.jpg",
  },
  {
    id: "bridal-6",
    name: "Kalyani Coral & Indigo",
    fabricNote: "Korvai Silk · Peacock zari",
    price: 31400,
    image: "/images/bridal/bridal-6.jpg",
  },
  {
    id: "bridal-7",
    name: "Swarna Tissue Muhurtham",
    fabricNote: "Tissue Zari · Champagne gold",
    price: 38900,
    originalPrice: 44200,
    discountTag: "-12%",
    image: "/images/bridal/bridal-7.jpg",
  },
];

export function formatINR(amount: number, withDecimals = false): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(amount);
}
