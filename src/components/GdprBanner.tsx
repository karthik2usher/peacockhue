"use client";

import { useEffect, useState } from "react";

export function GdprBanner({ showForRegion }: { showForRegion: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!showForRegion) return;
    const accepted = localStorage.getItem("ph_gdpr_consent");
    if (!accepted) {
      setVisible(true);
    }
  }, [showForRegion]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 bg-[#1C1917] text-[#F5EFE6] border border-[#B08D57]/50 rounded-xl p-4 shadow-2xl">
      <p className="text-xs leading-relaxed text-[#E7E0D6]">
        <strong>EU / UK Privacy Notice (GDPR):</strong> PeacockHue uses
        essential cookies for Geo-IP currency selection and 1-of-1 checkout
        locking.
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <button
          onClick={() => {
            localStorage.setItem("ph_gdpr_consent", "accepted");
            setVisible(false);
          }}
          className="px-4 py-1.5 rounded-md bg-[#B08D57] text-[#1C1917] text-xs font-medium hover:bg-[#C6A26B] transition"
        >
          Accept &amp; Continue
        </button>
      </div>
    </div>
  );
}
