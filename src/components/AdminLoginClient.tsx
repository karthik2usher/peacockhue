"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock } from "lucide-react";

export function AdminLoginClient() {
  const router = useRouter();
  const [email, setEmail] = useState("owner@peacockhue.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Login failed.");
      return;
    }
    router.refresh();
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white border border-[#D6C7B2] rounded-2xl p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#134E4A]/10 text-[#134E4A] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-3xl text-[#1C1917]">
            PeacockHue Studio Login
          </h1>
          <p className="text-xs text-[#57534E]">
            Protected CMS, Custom CRM &amp; Geo-IP Pricing Console
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="block text-[#57534E] mb-1">Studio Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
            />
          </div>
          <div>
            <label className="block text-[#57534E] mb-1">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter studio password"
              className="w-full border border-[#D6C7B2] rounded-lg px-3.5 py-2.5 bg-[#FAF7F2]"
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#134E4A] text-white uppercase tracking-[0.16em] font-semibold hover:bg-[#0F3D3E] transition flex items-center justify-center gap-2"
          >
            <Lock className="w-3.5 h-3.5" />
            {loading ? "Signing In..." : "Sign In to Atelier"}
          </button>
        </form>

        <div className="bg-[#FAF7F2] border border-[#E5DDD0] rounded-xl p-3.5 text-[11px] text-[#57534E] space-y-1">
          <p className="font-semibold text-[#1C1917]">Demo Credentials:</p>
          <p>
            <strong>Owner:</strong> <code>owner@peacockhue.com</code> /{" "}
            <code>peacockhue2027</code>
          </p>
          <p>
            <strong>Staff:</strong> <code>staff@peacockhue.com</code> /{" "}
            <code>staff2027</code>
          </p>
        </div>
      </div>
    </div>
  );
}
