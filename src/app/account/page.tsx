"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, User, LogOut, Package } from "lucide-react";
import type { Order, Saree } from "@/lib/types";
import { formatMoney } from "@/lib/pricing";

export default function AccountPage() {
  const [user, setUser] = useState<{
    name: string;
    email: string;
    phone: string;
  } | null>(null);
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");

  const [favIds, setFavIds] = useState<string[]>([]);
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [sarees, setSarees] = useState<Saree[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [tab, setTab] = useState<"favourites" | "cart" | "orders" | "profile">("favourites");

  // Saved Blouse Measurements & Multi-Address Book
  const [savedBust, setSavedBust] = useState("");
  const [savedWaist, setSavedWaist] = useState("");
  const [savedSleeve, setSavedSleeve] = useState("");
  const [savedIndiaAddr, setSavedIndiaAddr] = useState("");
  const [savedIntlAddr, setSavedIntlAddr] = useState("");
  const [profileSavedMsg, setProfileSavedMsg] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("ph_customer_user");
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      loadAccountData(parsed.email);
    } else {
      loadAccountData("");
    }

    setFavIds(JSON.parse(localStorage.getItem("ph_favourites") || "[]"));
    setCartIds(JSON.parse(localStorage.getItem("ph_saved_cart") || "[]"));
    const bm = JSON.parse(localStorage.getItem("ph_blouse_profile") || "{}");
    setSavedBust(bm.bust || "");
    setSavedWaist(bm.waist || "");
    setSavedSleeve(bm.sleeve || "");
    setSavedIndiaAddr(bm.indiaAddr || "");
    setSavedIntlAddr(bm.intlAddr || "");
  }, []);

  function saveBlouseAndAddresses(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem(
      "ph_blouse_profile",
      JSON.stringify({
        bust: savedBust,
        waist: savedWaist,
        sleeve: savedSleeve,
        indiaAddr: savedIndiaAddr,
        intlAddr: savedIntlAddr,
      })
    );
    setProfileSavedMsg("Measurements & addresses saved!");
    setTimeout(() => setProfileSavedMsg(""), 3000);
  }

  function handleGdprExport() {
    const payload = {
      user,
      orders,
      blouseProfile: JSON.parse(localStorage.getItem("ph_blouse_profile") || "{}"),
      favourites: favIds,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "peacockhue-my-data.json";
    a.click();
  }

  function handleGdprDelete() {
    localStorage.removeItem("ph_customer_user");
    localStorage.removeItem("ph_blouse_profile");
    localStorage.removeItem("ph_favourites");
    localStorage.removeItem("ph_saved_cart");
    setUser(null);
    setFavIds([]);
    setCartIds([]);
    setOrders([]);
  }

  async function loadAccountData(email: string) {
    const res = await fetch(
      `/api/account?email=${encodeURIComponent(email)}`
    );
    if (res.ok) {
      const data = await res.json();
      setSarees(data.sarees || []);
      setOrders(data.orders || []);
    }
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const profile = {
      name: nameInput || "PeacockHue Patron",
      email: emailInput.trim().toLowerCase(),
      phone: phoneInput,
    };
    localStorage.setItem("ph_customer_user", JSON.stringify(profile));
    setUser(profile);
    loadAccountData(profile.email);
  }

  function handleLogout() {
    localStorage.removeItem("ph_customer_user");
    setUser(null);
    setOrders([]);
  }

  function removeFav(id: string) {
    const next = favIds.filter((x) => x !== id);
    setFavIds(next);
    localStorage.setItem("ph_favourites", JSON.stringify(next));
  }

  function removeCart(id: string) {
    const next = cartIds.filter((x) => x !== id);
    setCartIds(next);
    localStorage.setItem("ph_saved_cart", JSON.stringify(next));
  }

  const favSarees = sarees.filter((s) => favIds.includes(s.id));
  const cartSarees = sarees.filter((s) => cartIds.includes(s.id));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD0] pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#8C6D46]">
            Patron Account
          </span>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl text-[#1C1917]">
            {user ? `Welcome, ${user.name}` : "Sign In, Saved Cart & Favourites"}
          </h1>
        </div>
        {user && (
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#D6C7B2] text-xs hover:bg-[#F3ECE1]"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        )}
      </div>

      {/* Login / Registration Card */}
      {!user && (
        <form
          onSubmit={handleLogin}
          className="bg-white border border-[#E5DDD0] rounded-2xl p-6 sm:p-8 max-w-xl space-y-4 text-xs"
        >
          <div className="flex items-center gap-2 text-[#134E4A] font-semibold uppercase tracking-wider">
            <User className="w-4 h-4" />
            Customer Registration &amp; Login
          </div>
          <p className="text-[#57534E]">
            Sign in or register to view your past 1-of-1 orders, download GST/Export
            invoices, and sync your saved sarees. *(Guest checkout is always
            available without an account.)*
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              required
              placeholder="Full Name *"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
            />
            <input
              required
              type="email"
              placeholder="Email Address *"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
            />
          </div>
          <input
            placeholder="Phone / WhatsApp (optional)"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2.5 bg-[#FAF7F2]"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#134E4A] text-white uppercase tracking-wider font-semibold hover:bg-[#0F3D3E]"
          >
            Continue to My Account
          </button>
        </form>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 text-xs">
        <button
          onClick={() => setTab("favourites")}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium ${
            tab === "favourites"
              ? "bg-[#134E4A] text-white"
              : "bg-white border border-[#E5DDD0]"
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          Favourites ({favSarees.length})
        </button>
        <button
          onClick={() => setTab("cart")}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium ${
            tab === "cart"
              ? "bg-[#134E4A] text-white"
              : "bg-white border border-[#E5DDD0]"
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Saved Bag ({cartSarees.length})
        </button>
        <button
          onClick={() => setTab("orders")}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium ${
            tab === "orders"
              ? "bg-[#134E4A] text-white"
              : "bg-white border border-[#E5DDD0]"
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          My Orders ({orders.length})
        </button>
        <button
          onClick={() => setTab("profile")}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-medium ${
            tab === "profile"
              ? "bg-[#134E4A] text-white"
              : "bg-white border border-[#E5DDD0]"
          }`}
        >
          <User className="w-3.5 h-3.5" />
          Measurements, Addresses &amp; GDPR
        </button>
      </div>

      {/* Tab Content */}
      {tab === "favourites" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs">
          {favSarees.length === 0 ? (
            <p className="text-[#78716C] col-span-full">
              No favourite sarees saved yet.{" "}
              <Link href="/collectives" className="text-[#134E4A] underline">
                Browse Collectives
              </Link>
            </p>
          ) : (
            favSarees.map((s) => (
              <div
                key={s.id}
                className="bg-white border border-[#E5DDD0] rounded-xl p-4 space-y-3"
              >
                <img
                  src={s.images[0]}
                  alt={s.title}
                  className="w-full aspect-[4/5] object-cover rounded-lg"
                />
                <div>
                  <p className="font-serif text-base text-[#1C1917]">{s.title}</p>
                  <p className="text-[#8C6D46]">{s.brand} • {s.sku}</p>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <Link
                    href={`/sarees/${s.slug}`}
                    className="px-3 py-1.5 rounded-lg bg-[#134E4A] text-white font-medium"
                  >
                    View &amp; Order
                  </Link>
                  <button
                    onClick={() => removeFav(s.id)}
                    className="text-[#78716C] hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "cart" && (
        <div className="space-y-3 text-xs">
          {cartSarees.length === 0 ? (
            <p className="text-[#78716C]">
              Your saved bag is empty.{" "}
              <Link href="/collectives" className="text-[#134E4A] underline">
                Explore sarees
              </Link>
            </p>
          ) : (
            cartSarees.map((s) => (
              <div
                key={s.id}
                className="bg-white border border-[#E5DDD0] rounded-xl p-4 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={s.images[0]}
                    alt={s.title}
                    className="w-14 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <p className="font-serif text-base text-[#1C1917]">{s.title}</p>
                    <p className="text-[#78716C]">
                      {s.sku} • {s.status.toUpperCase()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/sarees/${s.slug}`}
                    className="px-4 py-2 rounded-lg bg-[#134E4A] text-white font-medium"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    onClick={() => removeCart(s.id)}
                    className="text-[#78716C] hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "orders" && (
        <div className="space-y-3 text-xs">
          {orders.length === 0 ? (
            <p className="text-[#78716C]">
              {user
                ? "No orders found for this email yet."
                : "Sign in above with the email used at checkout to see your orders."}
            </p>
          ) : (
            orders.map((o) => (
              <div
                key={o.id}
                className="bg-white border border-[#E5DDD0] rounded-xl p-4 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-sm text-[#1C1917]">
                    {o.orderNumber} • {o.sareeTitle}
                  </p>
                  <p className="text-[#57534E]">
                    {formatMoney(o.amountPaid, o.currency)} •{" "}
                    {o.fulfilmentStatus} • AWB: {o.enviaAwb}
                  </p>
                </div>
                <Link
                  href={`/orders/${o.id}/invoice`}
                  className="px-4 py-2 rounded-lg bg-[#134E4A] text-white font-medium"
                >
                  GST / Export Invoice
                </Link>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "profile" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <form
            onSubmit={saveBlouseAndAddresses}
            className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-3"
          >
            <h3 className="font-serif text-xl text-[#1C1917]">
              Saved Blouse Measurements &amp; Multi-Address Book
            </h3>
            {profileSavedMsg && (
              <p className="text-[#134E4A] font-semibold">{profileSavedMsg}</p>
            )}
            <div className="grid grid-cols-3 gap-2">
              <input
                placeholder="Bust (in)"
                value={savedBust}
                onChange={(e) => setSavedBust(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-2.5 py-2 bg-[#FAF7F2]"
              />
              <input
                placeholder="Waist (in)"
                value={savedWaist}
                onChange={(e) => setSavedWaist(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-2.5 py-2 bg-[#FAF7F2]"
              />
              <input
                placeholder="Sleeve (in)"
                value={savedSleeve}
                onChange={(e) => setSavedSleeve(e.target.value)}
                className="border border-[#D6C7B2] rounded-lg px-2.5 py-2 bg-[#FAF7F2]"
              />
            </div>
            <input
              placeholder="Saved India Address (for gifting)"
              value={savedIndiaAddr}
              onChange={(e) => setSavedIndiaAddr(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
            />
            <input
              placeholder="Saved International Address (US/UK/UAE/etc.)"
              value={savedIntlAddr}
              onChange={(e) => setSavedIntlAddr(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3 py-2 bg-[#FAF7F2]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#134E4A] text-white font-semibold"
            >
              Save Profile
            </button>
          </form>

          <div className="bg-white border border-[#E5DDD0] rounded-2xl p-6 space-y-4">
            <h3 className="font-serif text-xl text-[#1C1917]">
              EU / UK GDPR Data Controls
            </h3>
            <p className="text-[#57534E] leading-relaxed">
              Export all your saved PeacockHue data as JSON or permanently clear
              your local browser profile &amp; saved items in one click.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleGdprExport}
                className="px-4 py-2.5 rounded-xl border border-[#134E4A] text-[#134E4A] font-semibold"
              >
                Download My Data (JSON)
              </button>
              <button
                type="button"
                onClick={handleGdprDelete}
                className="px-4 py-2.5 rounded-xl border border-red-300 text-red-700 font-semibold"
              >
                Delete My Saved Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
