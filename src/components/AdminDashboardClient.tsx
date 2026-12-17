"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatMoney } from "@/lib/pricing";
import {
  Plus,
  Trash2,
  Crown,
  Package,
  Users,
  Building2,
  Globe,
  BarChart3,
  ExternalLink,
  MessageSquare,
  Send,
  Search,
} from "lucide-react";
import type {
  B2BLead,
  B2BStage,
  Customer,
  MessageThread,
  MultiplierSettings,
  NotificationLog,
  Order,
  Saree,
} from "@/lib/types";

type TabId =
  | "overview"
  | "cms"
  | "orders"
  | "messages"
  | "crm"
  | "b2b"
  | "multipliers";

export function AdminDashboardClient({
  initialRole = "owner",
  adminEmail = "owner@peacockhue.com",
  initialSarees,
  initialOrders,
  initialCustomers,
  initialB2BLeads,
  initialMessages,
  initialNotifications,
  initialSettings,
}: {
  initialRole?: "owner" | "staff";
  adminEmail?: string;
  initialSarees: Saree[];
  initialOrders: Order[];
  initialCustomers: Customer[];
  initialB2BLeads: B2BLead[];
  initialMessages: MessageThread[];
  initialNotifications: NotificationLog[];
  initialSettings: MultiplierSettings;
}) {
  const router = useRouter();
  const [role] = useState<"owner" | "staff">(initialRole);
  const [tab, setTab] = useState<TabId>("overview");

  const [sarees, setSarees] = useState<Saree[]>(initialSarees);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [b2bLeads, setB2BLeads] = useState<B2BLead[]>(initialB2BLeads);
  const [threads, setThreads] = useState<MessageThread[]>(initialMessages);
  const [notifications] = useState<NotificationLog[]>(initialNotifications);
  const [settings, setSettings] = useState<MultiplierSettings>(initialSettings);
  const [toast, setToast] = useState("");

  // Location-based order filters
  const [orderCountryFilter, setOrderCountryFilter] = useState("All");
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");
  const [orderSearch, setOrderSearch] = useState("");

  // Instagram / Meta CRM Messaging state
  const [activeThreadId, setActiveThreadId] = useState(
    initialMessages[0]?.id || ""
  );
  const [replyText, setReplyText] = useState("");
  const [platformFilter, setPlatformFilter] = useState("All");

  // New Saree Form State (aligned with Peacock Hue MoM)
  const [title, setTitle] = useState("");
  const [sku, setSku] = useState("");
  const [occasion, setOccasion] = useState<"Casual Wear" | "Festive">(
    "Festive"
  );
  const [brand, setBrand] = useState<"Collectives" | "Exclusives">(
    "Collectives"
  );
  const [baseInrPrice, setBaseInrPrice] = useState("18500");
  const [saleInrPrice, setSaleInrPrice] = useState("");
  const [silkType, setSilkType] = useState("Pure Mulberry Silk");
  const [pattern, setPattern] = useState("Floral Vine");
  const [border, setBorder] = useState("Zari & Resham Border");
  const [blouseType, setBlouseType] = useState("Embroidered Unstitched");
  const [weightGrams, setWeightGrams] = useState("520");
  const [allowFallPico, setAllowFallPico] = useState(true);
  const [allowTassels, setAllowTassels] = useState(true);
  const [embroideryCraft, setEmbroideryCraft] = useState(
    "Hand-worked Resham & Zardozi"
  );
  const [color, setColor] = useState("Peacock Teal");
  const [description, setDescription] = useState("");
  const [imageList, setImageList] = useState<string[]>([
    "/images/sarees/teal-resham.jpg",
    "/images/sarees/detail-weave.svg",
  ]);
  const [newImageUrl, setNewImageUrl] = useState("");

  async function handleMultipleFilesUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      if (res.ok) {
        const data = await res.json();
        if (data.url) {
          setImageList((prev) => [...prev, data.url]);
        }
      }
    }
    notify(`Uploaded ${files.length} image(s) to cloud storage!`);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  // Analytics calculations
  const totalRevenueInr = orders.reduce((sum, o) => sum + o.baseInrPrice, 0);
  const availableCount = sarees.filter((s) => s.status === "available").length;
  const soldCount = sarees.filter((s) => s.status === "sold").length;
  const vipCount = customers.filter((c) => c.isVip).length;

  async function handleAddSaree(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/sarees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        sku: sku || undefined,
        occasion,
        brand,
        baseInrPrice: Number(baseInrPrice),
        saleInrPrice: saleInrPrice ? Number(saleInrPrice) : null,
        silkType,
        pattern,
        border,
        blouseType,
        weightGrams: Number(weightGrams || 520),
        allowFallPico,
        allowTassels,
        embroideryCraft,
        color,
        description,
        images: imageList,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setSarees([data.saree, ...sarees]);
      setTitle("");
      setSku("");
      setDescription("");
      setImageList(["/images/sarees/teal-resham.jpg"]);
      notify("1-of-1 Saree with multiple images published!");
    }
  }

  async function handleToggleSareeStatus(saree: Saree) {
    const nextStatus = saree.status === "sold" ? "available" : "sold";
    const res = await fetch(`/api/sarees/${saree.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus, lockedUntil: null }),
    });
    if (res.ok) {
      const data = await res.json();
      setSarees(sarees.map((s) => (s.id === saree.id ? data.saree : s)));
      notify(`Updated ${saree.sku} to ${nextStatus}`);
    }
  }

  async function handleDeleteSaree(id: string) {
    const res = await fetch(`/api/sarees/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSarees(sarees.filter((s) => s.id !== id));
      notify("Saree removed from catalog.");
    }
  }

  async function handleOrderUpdate(
    id: string,
    updates: Partial<Pick<Order, "fulfilmentStatus" | "tailoringStatus">>
  ) {
    const res = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...updates }),
    });
    if (res.ok) {
      const data = await res.json();
      setOrders(orders.map((o) => (o.id === id ? data.order : o)));
      notify("Order & tailoring status updated.");
    }
  }

  async function handleLeadUpdate(
    id: string,
    updates: Partial<Pick<B2BLead, "stage" | "notes" | "followUpDate">>
  ) {
    const res = await fetch("/api/crm", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "b2b", id, ...updates }),
    });
    if (res.ok) {
      const data = await res.json();
      setB2BLeads(b2bLeads.map((l) => (l.id === id ? data.lead : l)));
      notify("B2B lead updated in CRM.");
    }
  }

  async function handleCustomerUpdate(
    id: string,
    updates: Partial<Pick<Customer, "isVip" | "notes">>
  ) {
    const res = await fetch("/api/crm", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "customer", id, ...updates }),
    });
    if (res.ok) {
      const data = await res.json();
      setCustomers(customers.map((c) => (c.id === id ? data.customer : c)));
      notify("Customer CRM profile saved.");
    }
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      const data = await res.json();
      setSettings(data.settings);
      notify("Geo-IP multipliers & archive settings saved!");
    }
  }

  async function handleEnviaWebhookTest(awb: string, status: "IN_TRANSIT" | "DELIVERED") {
    const res = await fetch("/api/webhooks/envia", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trackingNumber: awb, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setOrders(orders.map((o) => (o.id === data.order.id ? data.order : o)));
      notify(`Envia Webhook processed: ${awb} → ${data.order.fulfilmentStatus}`);
    }
  }

  async function handleSendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!activeThreadId || !replyText.trim()) return;
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ threadId: activeThreadId, text: replyText }),
    });
    if (res.ok) {
      const data = await res.json();
      setThreads(threads.map((t) => (t.id === data.thread.id ? data.thread : t)));
      setReplyText("");
      notify("Reply sent to Instagram / Meta thread!");
    }
  }

  async function handleSimulateIncomingIgDm() {
    const res = await fetch("/api/webhooks/meta", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        platform: "Instagram DM",
        senderName: "Aishwarya Rao",
        handle: "@aishwarya.rao",
        sareeSku: "PH-PTY-201",
        countryCode: "AE",
        campaignTag: "IG Ad • Dubai Festive Silk",
        text: "Hi! Does PH-PTY-201 ship to Dubai? Would love to order with fall & pico!",
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setThreads([data.thread, ...threads]);
      setActiveThreadId(data.thread.id);
      notify("Simulated incoming Instagram DM via Meta Webhook!");
    }
  }

  async function handleThreadStatus(
    threadId: string,
    status: MessageThread["status"]
  ) {
    const res = await fetch("/api/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ threadId, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setThreads(threads.map((t) => (t.id === data.thread.id ? data.thread : t)));
      notify(`Conversation marked as ${status}`);
    }
  }

  const filteredOrders = orders.filter((o) => {
    if (
      orderCountryFilter !== "All" &&
      o.shippingAddress.countryCode !== orderCountryFilter
    )
      return false;
    if (orderStatusFilter !== "All" && o.fulfilmentStatus !== orderStatusFilter)
      return false;
    if (orderSearch.trim()) {
      const q = orderSearch.toLowerCase();
      const hay =
        `${o.orderNumber} ${o.customerName} ${o.sareeSku} ${o.enviaAwb || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const filteredThreads = threads.filter(
    (t) => platformFilter === "All" || t.platform === platformFilter
  );
  const activeThread =
    threads.find((t) => t.id === activeThreadId) || filteredThreads[0];

  const tabs: { id: TabId; label: string; icon: React.ReactNode; ownerOnly?: boolean }[] = [
    { id: "overview", label: "Analytics", icon: <BarChart3 className="w-4 h-4" /> },
    { id: "cms", label: "CMS & 75 SKUs", icon: <Package className="w-4 h-4" /> },
    { id: "orders", label: "Orders & Location", icon: <ExternalLink className="w-4 h-4" /> },
    { id: "messages", label: "IG & Meta CRM", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "crm", label: "Customer CRM", icon: <Users className="w-4 h-4" /> },
    { id: "b2b", label: "B2B Pipeline", icon: <Building2 className="w-4 h-4" /> },
    {
      id: "multipliers",
      label: "Geo-IP Multipliers",
      icon: <Globe className="w-4 h-4" />,
      ownerOnly: true,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header + Role Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD0] pb-6">
        <div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C6D46]">
            PeacockHue Backend Control Center
          </span>
          <h1 className="font-serif text-3xl text-[#1C1917]">
            CMS, Custom CRM &amp; Global Pricing
          </h1>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="px-3 py-1.5 rounded-full bg-[#F5EFE6] border border-[#D6C7B2] text-[#134E4A] font-medium">
            {adminEmail} ({role.toUpperCase()})
          </span>
          <button
            onClick={handleLogout}
            className="px-3.5 py-1.5 rounded-lg border border-[#D6C7B2] hover:bg-[#F3ECE1]"
          >
            Sign Out
          </button>
        </div>
      </div>

      {toast && (
        <div className="p-3 rounded-lg bg-[#134E4A] text-white text-xs font-medium">
          {toast}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs
          .filter((t) => !t.ownerOnly || role === "owner")
          .map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition ${
                tab === t.id
                  ? "bg-[#134E4A] text-white"
                  : "bg-white border border-[#E5DDD0] text-[#44403C] hover:bg-[#F3ECE1]"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {tab === "overview" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6">
            <span className="text-xs text-[#8C6D46] uppercase tracking-wider">
              Order Volume (Base INR)
            </span>
            <p className="mt-2 font-serif text-3xl text-[#1C1917]">
              ₹{totalRevenueInr.toLocaleString("en-IN")}
            </p>
            <p className="mt-1 text-xs text-[#78716C]">{orders.length} Paid Orders</p>
          </div>
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6">
            <span className="text-xs text-[#8C6D46] uppercase tracking-wider">
              1-of-1 Inventory
            </span>
            <p className="mt-2 font-serif text-3xl text-[#1C1917]">
              {availableCount} Live
            </p>
            <p className="mt-1 text-xs text-[#78716C]">{soldCount} Sold / Archived</p>
          </div>
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6">
            <span className="text-xs text-[#8C6D46] uppercase tracking-wider">
              CRM Customers
            </span>
            <p className="mt-2 font-serif text-3xl text-[#1C1917]">
              {customers.length}
            </p>
            <p className="mt-1 text-xs text-[#134E4A] font-medium">
              {vipCount} VIP Repeat Buyers
            </p>
          </div>
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6">
            <span className="text-xs text-[#8C6D46] uppercase tracking-wider">
              B2B Pipeline
            </span>
            <p className="mt-2 font-serif text-3xl text-[#1C1917]">
              {b2bLeads.length}
            </p>
            <p className="mt-1 text-xs text-[#78716C]">Active Boutique Inquiries</p>
          </div>
        </div>
      )}

      {/* TAB 2: CMS & INVENTORY */}
      {tab === "cms" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleAddSaree}
            className="lg:col-span-5 bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-3 text-xs h-fit"
          >
            <h2 className="font-serif text-xl text-[#1C1917] flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#134E4A]" />
              Add New 1-of-1 Saree
            </h2>
            <input
              required
              placeholder="Saree Title (e.g., Royal Indigo Gicha Silk)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="SKU (optional)"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
              <input
                required
                type="number"
                placeholder="Base INR Price"
                value={baseInrPrice}
                onChange={(e) => setBaseInrPrice(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Sale INR Price (optional)"
                value={saleInrPrice}
                onChange={(e) => setSaleInrPrice(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
              <input
                type="number"
                placeholder="Weight (grams)"
                value={weightGrams}
                onChange={(e) => setWeightGrams(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={occasion}
                onChange={(e) =>
                  setOccasion(e.target.value as "Casual Wear" | "Festive")
                }
                className="border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              >
                <option value="Casual Wear">Casual Wear</option>
                <option value="Festive">Festive</option>
              </select>
              <select
                value={brand}
                onChange={(e) =>
                  setBrand(e.target.value as "Collectives" | "Exclusives")
                }
                className="border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              >
                <option value="Collectives">Peacock Hue Collectives</option>
                <option value="Exclusives">Peacock Hue Exclusives</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Pattern (e.g. Floral Vine)"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
              <input
                placeholder="Border (e.g. Scalloped Zari)"
                value={border}
                onChange={(e) => setBorder(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
            </div>
            <input
              placeholder="Blouse Type (e.g. Embroidered Unstitched)"
              value={blouseType}
              onChange={(e) => setBlouseType(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
            />
            <div className="flex flex-wrap gap-4 py-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowFallPico}
                  onChange={(e) => setAllowFallPico(e.target.checked)}
                  className="accent-[#134E4A] w-4 h-4"
                />
                Enable Falls &amp; Pico
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowTassels}
                  onChange={(e) => setAllowTassels(e.target.checked)}
                  className="accent-[#134E4A] w-4 h-4"
                />
                Enable Tassels
              </label>
            </div>
            <input
              placeholder="Silk Type"
              value={silkType}
              onChange={(e) => setSilkType(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
            />
            <input
              placeholder="Embroidery Craft"
              value={embroideryCraft}
              onChange={(e) => setEmbroideryCraft(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
            />
            <input
              placeholder="Colour"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
            />
            <textarea
              rows={3}
              placeholder="Craftsmanship description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
            />

            {/* Multi-Image Uploader & URL List */}
            <div className="border border-[#E5DDD0] rounded-xl p-3 bg-[#FAF7F2] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#1C1917]">
                  Saree Images ({imageList.length})
                </span>
                <label className="cursor-pointer px-2.5 py-1 rounded bg-[#134E4A] text-white text-[10px]">
                  + Upload Files
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleMultipleFilesUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <div className="flex gap-1.5">
                <input
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="Or paste image URL..."
                  className="flex-1 bg-white border border-[#D6C7B2] rounded px-2 py-1 text-[11px]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newImageUrl.trim()) {
                      setImageList([...imageList, newImageUrl.trim()]);
                      setNewImageUrl("");
                    }
                  }}
                  className="px-2.5 py-1 rounded bg-[#1C1917] text-white text-[10px]"
                >
                  Add URL
                </button>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {imageList.map((img, i) => (
                  <div key={i} className="relative w-12 h-14 rounded overflow-hidden border border-[#D6C7B2]">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setImageList(imageList.filter((_, idx) => idx !== i))
                      }
                      className="absolute top-0 right-0 bg-black/70 text-white text-[9px] px-1"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#134E4A] text-white uppercase tracking-wider font-semibold hover:bg-[#0F3D3E]"
            >
              Publish 1-of-1 Saree
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {sarees.map((s) => (
              <div
                key={s.id}
                className="bg-white border border-[#E5DDD0] rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={s.images[0]}
                    alt={s.title}
                    className="w-12 h-14 object-cover rounded-md"
                  />
                  <div>
                    <p className="font-serif text-base text-[#1C1917]">{s.title}</p>
                    <p className="text-[#78716C]">
                      {s.sku} • {s.brand} • {s.occasion} • ₹
                      {(s.saleInrPrice || s.baseInrPrice).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleSareeStatus(s)}
                    className={`px-3 py-1.5 rounded-full font-medium ${
                      s.status === "available"
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-stone-100 text-stone-700 border border-stone-300"
                    }`}
                  >
                    {s.status.toUpperCase()}
                  </button>
                  <button
                    onClick={() => handleDeleteSaree(s.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete Saree"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS & LOCATION FILTERS + ENVIA WEBHOOK */}
      {tab === "orders" && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-4 flex flex-wrap items-center gap-3 text-xs">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#8C6D46] absolute left-3 top-2.5" />
              <input
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search order #, buyer, SKU, or Envia AWB..."
                className="w-full pl-9 pr-3 py-2 bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg"
              />
            </div>

            <select
              value={orderCountryFilter}
              onChange={(e) => setOrderCountryFilter(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-3 py-2 font-medium"
            >
              <option value="All">All Locations (India + Global)</option>
              <option value="IN">India (INR)</option>
              <option value="US">United States (USD)</option>
              <option value="CA">Canada (USD)</option>
              <option value="GB">United Kingdom (USD)</option>
              <option value="AE">UAE (USD)</option>
              <option value="EU">European Union (USD)</option>
              <option value="AU">Australia (USD)</option>
              <option value="NZ">New Zealand (USD)</option>
            </select>

            <select
              value={orderStatusFilter}
              onChange={(e) => setOrderStatusFilter(e.target.value)}
              className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-3 py-2"
            >
              <option value="All">All Fulfilment Statuses</option>
              <option>Payment Confirmed</option>
              <option>Tailoring Pending</option>
              <option>Packed</option>
              <option>Shipped</option>
              <option>Delivered</option>
            </select>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="bg-white border border-[#E5DDD0] rounded-2xl p-10 text-center text-xs text-[#78716C]">
              No orders match this location or status filter.
            </div>
          ) : (
            filteredOrders.map((o) => (
              <div
                key={o.id}
                className="bg-white border border-[#E5DDD0] rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[#1C1917]">
                      {o.orderNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F3ECE1] text-[#8C6D46] text-[10px] font-semibold">
                      {o.shippingAddress.countryName} ({o.currency})
                    </span>
                  </div>
                  <p className="text-[#57534E] mt-0.5">
                    {o.sareeTitle} ({o.sareeSku})
                  </p>
                  <p className="text-[#78716C] mt-1">
                    Buyer: {o.customerName} • {o.shippingAddress.city}
                  </p>
                  <p className="text-[#134E4A] font-medium mt-1">
                    Envia AWB: {o.enviaAwb} ({o.enviaCarrier})
                  </p>
                  {o.riskFlag && (
                    <p className="mt-1 inline-block px-2 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-semibold">
                      Review: {o.riskFlag}
                    </p>
                  )}
                  {(o.ddpDutyCost || 0) > 0 && (
                    <p className="text-[10px] text-[#57534E] mt-1">
                      DDP Prepaid Duty: {formatMoney(o.ddpDutyCost || 0, o.currency)}
                    </p>
                  )}
                  {o.buyerTaxId && (
                    <p className="text-[10px] text-[#57534E]">
                      Buyer Tax ID: {o.buyerTaxId}
                    </p>
                  )}
                  {o.enviaAwb && (
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() =>
                          handleEnviaWebhookTest(o.enviaAwb!, "IN_TRANSIT")
                        }
                        className="px-2 py-1 rounded border border-[#D6C7B2] text-[10px] hover:bg-[#F3ECE1]"
                      >
                        Webhook: Shipped
                      </button>
                      <button
                        onClick={() =>
                          handleEnviaWebhookTest(o.enviaAwb!, "DELIVERED")
                        }
                        className="px-2 py-1 rounded border border-[#D6C7B2] text-[10px] hover:bg-[#F3ECE1]"
                      >
                        Webhook: Delivered
                      </button>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-[#8C6D46] mb-1">Fulfilment</label>
                  <select
                    value={o.fulfilmentStatus}
                    onChange={(e) =>
                      handleOrderUpdate(o.id, {
                        fulfilmentStatus: e.target.value as Order["fulfilmentStatus"],
                      })
                    }
                    className="w-full border border-[#D6C7B2] rounded-lg px-2.5 py-2 bg-[#FAF7F2]"
                  >
                    <option>Payment Confirmed</option>
                    <option>Tailoring Pending</option>
                    <option>Packed</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-[#8C6D46] mb-1">
                    Tailoring Track
                  </label>
                  <select
                    value={o.tailoringStatus}
                    onChange={(e) =>
                      handleOrderUpdate(o.id, {
                        tailoringStatus: e.target.value as Order["tailoringStatus"],
                      })
                    }
                    className="w-full border border-[#D6C7B2] rounded-lg px-2.5 py-2 bg-[#FAF7F2]"
                  >
                    <option>No Customisation</option>
                    <option>Fall-Pico Pending</option>
                    <option>Blouse Stitching in Progress</option>
                    <option>Ready for Dispatch</option>
                  </select>
                </div>

                <div className="lg:col-span-2 text-right">
                  <Link
                    href={`/orders/${o.id}/invoice`}
                    className="inline-block px-3.5 py-2 rounded-lg bg-[#134E4A] text-white font-medium"
                  >
                    GST / Export Invoice
                  </Link>
                </div>
              </div>
            ))
          )}

          {/* Customer Notification Dispatch Trail */}
          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-5 space-y-3 text-xs">
            <h3 className="font-serif text-lg text-[#1C1917]">
              Customer Notification Log (Email, SMS &amp; WhatsApp Triggers)
            </h3>
            <div className="space-y-2">
              {notifications.slice(0, 6).map((n) => (
                <div
                  key={n.id}
                  className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[#FAF7F2] border border-[#EAE2D6]"
                >
                  <div>
                    <span className="font-semibold text-[#1C1917]">
                      {n.orderNumber}
                    </span>{" "}
                    • <span className="text-[#134E4A]">{n.channel}</span> •{" "}
                    <span>{n.event}</span>
                    <p className="text-[#57534E] text-[11px]">{n.summary}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#D6C7B2] text-[10px]">
                    {n.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: INSTAGRAM MARKETING & META CRM INBOX */}
      {tab === "messages" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
          <div className="lg:col-span-5 bg-white border border-[#E5DDD0] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F3ECE1]">
              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-1.5"
              >
                <option value="All">All Channels</option>
                <option value="Instagram DM">Instagram DMs</option>
                <option value="Facebook Messenger">Facebook Messenger</option>
              </select>
              <button
                onClick={handleSimulateIncomingIgDm}
                className="px-3 py-1.5 rounded-lg bg-[#134E4A] text-white font-medium"
              >
                + Simulate IG DM
              </button>
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto">
              {filteredThreads.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveThreadId(t.id)}
                  className={`w-full text-left p-3 rounded-xl border transition ${
                    activeThread?.id === t.id
                      ? "bg-[#F5EFE6] border-[#134E4A]"
                      : "bg-[#FAF7F2] border-[#EAE2D6] hover:border-[#D6C7B2]"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-[#1C1917]">
                      {t.senderName} ({t.handle})
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#D6C7B2] text-[10px]">
                      {t.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#8C6D46] mt-1">
                    {t.platform} • {t.campaignTag}
                  </p>
                  <p className="text-[#57534E] mt-1 line-clamp-1">
                    {t.messages[t.messages.length - 1]?.text}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5DDD0] rounded-2xl p-5 flex flex-col justify-between min-h-[460px]">
            {activeThread ? (
              <>
                <div className="border-b border-[#F3ECE1] pb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-lg text-[#1C1917]">
                      {activeThread.senderName} ({activeThread.handle})
                    </h3>
                    <p className="text-[#8C6D46]">
                      {activeThread.platform} • Campaign:{" "}
                      <strong>{activeThread.campaignTag}</strong>
                      {activeThread.sareeSku && ` • SKU: ${activeThread.sareeSku}`}
                    </p>
                  </div>
                  <select
                    value={activeThread.status}
                    onChange={(e) =>
                      handleThreadStatus(
                        activeThread.id,
                        e.target.value as MessageThread["status"]
                      )
                    }
                    className="bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-2.5 py-1.5"
                  >
                    <option>Open</option>
                    <option>Replied</option>
                    <option>Converted</option>
                  </select>
                </div>

                <div className="flex-1 py-4 space-y-3 overflow-y-auto max-h-[300px]">
                  {activeThread.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3 rounded-xl max-w-[85%] ${
                        m.sender === "atelier"
                          ? "ml-auto bg-[#134E4A] text-white"
                          : "bg-[#F5EFE6] text-[#1C1917]"
                      }`}
                    >
                      <p className="leading-relaxed">{m.text}</p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSendReply}
                  className="pt-3 border-t border-[#F3ECE1] flex gap-2"
                >
                  <input
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Reply directly to Instagram / Meta DM from CRM..."
                    className="flex-1 bg-[#FAF7F2] border border-[#D6C7B2] rounded-lg px-3 py-2.5"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-lg bg-[#134E4A] text-white font-medium inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send
                  </button>
                </form>
              </>
            ) : (
              <div className="m-auto text-[#78716C]">
                Select a conversation to view &amp; reply.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CUSTOMER CRM */}
      {tab === "crm" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {customers.map((c) => (
            <div
              key={c.id}
              className="bg-white border border-[#E5DDD0] rounded-2xl p-5 space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-lg text-[#1C1917] flex items-center gap-2">
                    {c.name}
                    {c.isVip && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#8C6D46] text-[10px] font-semibold">
                        <Crown className="w-3 h-3" /> VIP
                      </span>
                    )}
                  </h3>
                  <p className="text-[#57534E]">
                    {c.email} • {c.phone} ({c.countryCode})
                  </p>
                </div>
                <button
                  onClick={() => handleCustomerUpdate(c.id, { isVip: !c.isVip })}
                  className="px-2.5 py-1 rounded-md border border-[#D6C7B2] hover:bg-[#F3ECE1]"
                >
                  {c.isVip ? "Remove VIP" : "Mark VIP"}
                </button>
              </div>
              <p className="text-[#134E4A] font-medium">
                Orders: {c.totalOrders} • Lifetime Spend: ₹
                {c.lifetimeSpendInr.toLocaleString("en-IN")}
              </p>
              <textarea
                rows={2}
                defaultValue={c.notes}
                onBlur={(e) =>
                  handleCustomerUpdate(c.id, { notes: e.target.value })
                }
                placeholder="CRM preferences & tailoring notes..."
                className="w-full border border-[#D6C7B2] rounded-lg p-2.5 bg-[#FAF7F2]"
              />
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: B2B PIPELINE */}
      {tab === "b2b" && (
        <div className="space-y-4">
          {b2bLeads.map((l) => (
            <div
              key={l.id}
              className="bg-white border border-[#E5DDD0] rounded-2xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs"
            >
              <div className="lg:col-span-5">
                <h3 className="font-serif text-lg text-[#1C1917]">
                  {l.companyName}
                </h3>
                <p className="text-[#57534E]">
                  {l.contactName} • {l.email} • {l.country}
                </p>
                <p className="text-[#134E4A] mt-1">
                  Volume: {l.estimatedVolume} • {l.interest}
                </p>
              </div>
              <div className="lg:col-span-3">
                <label className="block text-[#8C6D46] mb-1">
                  Pipeline Stage
                </label>
                <select
                  value={l.stage}
                  onChange={(e) =>
                    handleLeadUpdate(l.id, { stage: e.target.value as B2BStage })
                  }
                  className="w-full border border-[#D6C7B2] rounded-lg px-2.5 py-2 bg-[#FAF7F2]"
                >
                  <option>New Lead</option>
                  <option>Contacted</option>
                  <option>Lookbook/Quote Sent</option>
                  <option>Negotiation</option>
                  <option>Converted</option>
                  <option>Closed</option>
                </select>
              </div>
              <div className="lg:col-span-4">
                <label className="block text-[#8C6D46] mb-1">
                  CRM Follow-Up Notes
                </label>
                <textarea
                  rows={2}
                  defaultValue={l.notes}
                  onBlur={(e) =>
                    handleLeadUpdate(l.id, { notes: e.target.value })
                  }
                  className="w-full border border-[#D6C7B2] rounded-lg p-2 bg-[#FAF7F2]"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 6: GEO-IP MULTIPLIERS (OWNER ONLY) */}
      {tab === "multipliers" && role === "owner" && (
        <form
          onSubmit={handleSaveSettings}
          className="bg-white border border-[#E5DDD0] rounded-2xl p-6 max-w-3xl space-y-5 text-xs"
        >
          <h2 className="font-serif text-2xl text-[#1C1917]">
            Geo-IP Price Multiplier &amp; Exchange Rate Engine
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[#57534E] mb-1">
                INR to USD Rate (₹ per $1)
              </label>
              <input
                type="number"
                step="0.5"
                value={settings.inrToUsdRate}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    inrToUsdRate: Number(e.target.value),
                  })
                }
                className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
            </div>
            <div>
              <label className="block text-[#57534E] mb-1">
                USD Rounding Step ($)
              </label>
              <input
                type="number"
                value={settings.roundingStepUsd}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    roundingStepUsd: Number(e.target.value),
                  })
                }
                className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
            </div>
            <div>
              <label className="block text-[#57534E] mb-1">
                Default Int&apos;l Multiplier
              </label>
              <input
                type="number"
                step="0.05"
                value={settings.defaultInternationalMultiplier}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    defaultInternationalMultiplier: Number(e.target.value),
                  })
                }
                className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {Object.entries(settings.countryMultipliers).map(([code, val]) => (
              <div key={code}>
                <label className="block text-[#57534E] mb-1">
                  {code} Multiplier (x)
                </label>
                <input
                  type="number"
                  step="0.05"
                  value={val}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      countryMultipliers: {
                        ...settings.countryMultipliers,
                        [code]: Number(e.target.value),
                      },
                    })
                  }
                  className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#F3ECE1]">
            <div>
              <label className="block text-[#57534E] mb-1">
                Fall &amp; Pico Additional Charge (Base INR ₹)
              </label>
              <input
                type="number"
                value={settings.fallPicoFeeInr ?? 750}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    fallPicoFeeInr: Number(e.target.value),
                  })
                }
                className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
            </div>
            <div>
              <label className="block text-[#57534E] mb-1">
                Handcrafted Tassels (Kuchus) Additional Charge (Base INR ₹)
              </label>
              <input
                type="number"
                value={settings.tasselsFeeInr ?? 1200}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    tasselsFeeInr: Number(e.target.value),
                  })
                }
                className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.showSoldArchive}
              onChange={(e) =>
                setSettings({ ...settings, showSoldArchive: e.target.checked })
              }
              className="accent-[#134E4A] w-4 h-4"
            />
            Show Sold Sarees in Public &quot;Sold Archive&quot; Gallery
          </label>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#134E4A] text-white uppercase tracking-wider font-semibold hover:bg-[#0F3D3E]"
          >
            Save Multiplier Settings
          </button>
        </form>
      )}
    </div>
  );
}
