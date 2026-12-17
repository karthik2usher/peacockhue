export type Occasion = "Casual Wear" | "Festive";
export type BrandLine = "Collectives" | "Exclusives";
export type SareeStatus = "available" | "reserved" | "sold";
export type CurrencyCode = "INR" | "USD";

export interface Saree {
  id: string;
  sku: string;
  title: string;
  slug: string;
  occasion: Occasion;
  brand: BrandLine;
  baseInrPrice: number;
  saleInrPrice?: number | null;
  color: string;
  silkType: string;
  pattern: string;
  border: string;
  blouseType: string;
  embroideryCraft: string;
  blouseDetails: string;
  dimensions: string;
  blouseLength: string;
  weightGrams: number;
  allowFallPico: boolean;
  allowTassels: boolean;
  careInstructions: string;
  description: string;
  images: string[];
  status: SareeStatus;
  lockedUntil?: string | null;
  lockedBySession?: string | null;
  featured?: boolean;
  createdAt: string;
}

export interface MultiplierSettings {
  inrToUsdRate: number;
  roundingStepUsd: number;
  defaultInternationalMultiplier: number;
  countryMultipliers: Record<string, number>;
  showSoldArchive: boolean;
  fallPicoFeeInr: number;
  tasselsFeeInr: number;
}

export interface TailoringOptions {
  fallPico: boolean;
  tassels: boolean;
  tasselStyle?: "Classic Silk Kuchus" | "Pearl-Drop Tassels" | "Antique Gold Bead Tassels";
  prePleated?: boolean;
  shapewearAddon?: boolean;
  potliAddon?: boolean;
  blouseStitching: "Unstitched" | "Custom Stitching";
  blouseSleeve?: "Cap Sleeve" | "Elbow Sleeve" | "Sleeveless";
  blouseBack?: "Dori Tie-Back" | "Keyhole" | "Classic Closed";
  isGift?: boolean;
  priceFreeGiftSlip?: boolean;
  customNotes: string;
  giftMessage: string;
}

export interface ShippingAddress {
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  countryCode: string;
  countryName: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  sareeId: string;
  sareeSku: string;
  sareeTitle: string;
  sareeImage: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  currency: CurrencyCode;
  amountPaid: number;
  baseInrPrice: number;
  multiplierApplied: number;
  addOnCost: number;
  ddpDutyCost?: number;
  shippingCost: number;
  buyerTaxId?: string;
  riskFlag?: string | null;
  tailoringOptions: TailoringOptions;
  paymentStatus: "pending" | "paid" | "failed";
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  fulfilmentStatus:
    | "Payment Confirmed"
    | "Tailoring Pending"
    | "Packed"
    | "Shipped"
    | "Delivered";
  tailoringStatus:
    | "No Customisation"
    | "Fall-Pico Pending"
    | "Blouse Stitching in Progress"
    | "Ready for Dispatch";
  enviaAwb?: string;
  enviaCarrier?: string;
  enviaTrackingUrl?: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  totalOrders: number;
  lifetimeSpendInr: number;
  isVip: boolean;
  notes: string;
  lastOrderAt: string;
}

export type B2BStage =
  | "New Lead"
  | "Contacted"
  | "Lookbook/Quote Sent"
  | "Negotiation"
  | "Converted"
  | "Closed";

export interface B2BLead {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  estimatedVolume: string;
  interest: string;
  stage: B2BStage;
  followUpDate?: string;
  notes: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: "customer" | "atelier";
  text: string;
  timestamp: string;
}

export interface MessageThread {
  id: string;
  platform: "Instagram DM" | "Facebook Messenger" | "Website Concierge";
  senderName: string;
  handle: string;
  sareeSku?: string;
  countryCode: string;
  campaignTag: string;
  status: "Open" | "Replied" | "Converted";
  messages: ChatMessage[];
  updatedAt: string;
}

export interface NotificationLog {
  id: string;
  orderNumber: string;
  customerEmail: string;
  customerPhone: string;
  channel: "Email" | "WhatsApp" | "SMS";
  event: "Order Confirmed" | "Shipped (Envia AWB)" | "Delivered";
  summary: string;
  status: "Sent (Live)" | "Logged (Demo Mode)";
  sentAt: string;
}

export interface DatabaseSchema {
  sarees: Saree[];
  orders: Order[];
  customers: Customer[];
  b2bLeads: B2BLead[];
  messageThreads: MessageThread[];
  notifications: NotificationLog[];
  settings: MultiplierSettings;
}
