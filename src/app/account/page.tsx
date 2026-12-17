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
  const [tab, setTab] = useState<"favourites" | "cart" | "orders">("favourites");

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
  }, []);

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
      </div>

      {/* Tab Content */}
      {tab === "favourites" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs">
          {favSarees.length === 0 ? (
            <p className="text-[#78716C] col-span-full">
              No favourite sarees saved yet.{" "}
              <Link href="/collections" className="text-[#134E4A] underline">
                Browse collections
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
              <Link href="/collections" className="text-[#134E4A] underline">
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
    </div>
  );
}
