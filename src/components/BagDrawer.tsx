"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import type { MultiplierSettings, Saree } from "@/lib/types";
import { calculateDisplayPrice } from "@/lib/pricing";

export function openBagDrawer(tab: "bag" | "favourites" = "bag") {
  window.dispatchEvent(new CustomEvent("ph:open-drawer", { detail: { tab } }));
}

export function BagDrawer({ countryCode }: { countryCode: string }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"bag" | "favourites">("bag");
  const [bagIds, setBagIds] = useState<string[]>([]);
  const [favIds, setFavIds] = useState<string[]>([]);
  const [sarees, setSarees] = useState<Saree[]>([]);
  const [settings, setSettings] = useState<MultiplierSettings | null>(null);

  async function refreshData() {
    setBagIds(JSON.parse(localStorage.getItem("ph_saved_cart") || "[]"));
    setFavIds(JSON.parse(localStorage.getItem("ph_favourites") || "[]"));
    try {
      const res = await fetch("/api/sarees");
      if (res.ok) {
        const data = await res.json();
        setSarees(data.sarees || []);
        setSettings(data.settings || null);
      }
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ tab?: "bag" | "favourites" }>;
      setTab(custom.detail?.tab || "bag");
      setOpen(true);
      refreshData();
    };
    window.addEventListener("ph:open-drawer", handler);
    return () => window.removeEventListener("ph:open-drawer", handler);
  }, []);

  function removeItem(id: string, target: "bag" | "favourites") {
    const key = target === "bag" ? "ph_saved_cart" : "ph_favourites";
    const list: string[] = JSON.parse(localStorage.getItem(key) || "[]");
    const next = list.filter((x) => x !== id);
    localStorage.setItem(key, JSON.stringify(next));
    if (target === "bag") setBagIds(next);
    else setFavIds(next);
  }

  if (!open) return null;

  const activeIds = tab === "bag" ? bagIds : favIds;
  const items = sarees.filter((s) => activeIds.includes(s.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-[#D6C7B2] flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-[#E5DDD0] flex items-center justify-between bg-white">
          <div className="flex gap-2 text-xs">
            <button
              onClick={() => setTab("bag")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium ${
                tab === "bag"
                  ? "bg-[#134E4A] text-white"
                  : "bg-[#F5EFE6] text-[#44403C]"
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Saved Bag ({bagIds.length})
            </button>
            <button
              onClick={() => setTab("favourites")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium ${
                tab === "favourites"
                  ? "bg-[#134E4A] text-white"
                  : "bg-[#F5EFE6] text-[#44403C]"
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              Favourites ({favIds.length})
            </button>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 text-[#57534E] hover:text-[#1C1917]"
            aria-label="Close Drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 text-xs text-[#78716C] space-y-3">
              <p>
                {tab === "bag"
                  ? "Your saved bag is empty."
                  : "No favourite 1-of-1 sarees saved yet."}
              </p>
              <Link
                href="/collectives"
                onClick={() => setOpen(false)}
                className="inline-block px-5 py-2.5 rounded-lg bg-[#134E4A] text-white font-medium"
              >
                Explore Collectives
              </Link>
            </div>
          ) : (
            items.map((s) => {
              const eff =
                s.saleInrPrice && s.saleInrPrice < s.baseInrPrice
                  ? s.saleInrPrice
                  : s.baseInrPrice;
              const price = settings
                ? calculateDisplayPrice(eff, countryCode, settings)
                : { formatted: `₹${eff.toLocaleString("en-IN")}` };

              return (
                <div
                  key={s.id}
                  className="bg-white border border-[#E5DDD0] rounded-xl p-3.5 flex gap-3.5 text-xs"
                >
                  <img
                    src={s.images[0]}
                    alt={s.title}
                    className="w-20 h-24 object-cover rounded-lg shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[10px] uppercase tracking-wider text-[#8C6D46]">
                          {s.brand} • {s.sku}
                        </span>
                        <button
                          onClick={() => removeItem(s.id, tab)}
                          className="text-[#A8A29E] hover:text-red-600"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h4 className="font-serif text-sm text-[#1C1917] mt-0.5">
                        {s.title}
                      </h4>
                      <p className="font-semibold text-[#1C1917] mt-1">
                        {price.formatted}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          s.status === "available"
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {s.status === "available"
                          ? "1-of-1 Available"
                          : s.status.toUpperCase()}
                      </span>
                      <Link
                        href={`/sarees/${s.slug}`}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 text-[#134E4A] font-semibold hover:underline"
                      >
                        {s.status === "available" ? "Order Now" : "View"}{" "}
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-4 border-t border-[#E5DDD0] bg-white text-center">
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="text-xs text-[#134E4A] font-medium hover:underline"
          >
            Open Full Account &amp; Order History →
          </Link>
        </div>
      </div>
    </div>
  );
}
