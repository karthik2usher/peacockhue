import Link from "next/link";
import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import { formatMoney } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export default async function OrderInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = await readDb();
  const order = db.orders.find((o) => o.id === id || o.orderNumber === id);
  if (!order) notFound();

  const isExport = order.shippingAddress.countryCode !== "IN";

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white border border-[#D6C7B2] rounded-2xl p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap justify-between items-start border-b border-[#E5DDD0] pb-6">
          <div>
            <h1 className="font-serif text-3xl text-[#1C1917]">PEACOCKHUE</h1>
            <p className="text-xs text-[#57534E] mt-1">
              {isExport
                ? "Zero-Rated Export Tax Invoice (LUT)"
                : "GST Tax Invoice (HSN: 50072010)"}
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="font-semibold text-sm">{order.orderNumber}</p>
            <p className="text-[#57534E]">
              Date: {new Date(order.createdAt).toLocaleDateString()}
            </p>
            <p className="text-[#134E4A] font-medium">
              Razorpay ID: {order.razorpayPaymentId || order.razorpayOrderId}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <h2 className="uppercase tracking-wider text-[#8C6D46] font-semibold mb-1">
              Billed &amp; Shipped To
            </h2>
            <p className="font-semibold text-[#1C1917]">{order.customerName}</p>
            <p>{order.shippingAddress.line1}</p>
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
              {order.shippingAddress.postalCode}
            </p>
            <p className="font-medium">{order.shippingAddress.countryName}</p>
            {order.buyerTaxId && (
              <p className="text-[#134E4A] font-medium mt-1">
                Buyer Tax ID: {order.buyerTaxId}
              </p>
            )}
            <p className="text-[#57534E] mt-1">{order.customerEmail}</p>
          </div>
          <div>
            <h2 className="uppercase tracking-wider text-[#8C6D46] font-semibold mb-1">
              Envia Logistics &amp; Tracking
            </h2>
            <p>Carrier: {order.enviaCarrier || "Pending"}</p>
            <p>AWB: {order.enviaAwb || "Generating"}</p>
            <p>Fulfilment: {order.fulfilmentStatus}</p>
            <p>Tailoring: {order.tailoringStatus}</p>
          </div>
        </div>

        <table className="w-full text-xs border-t border-b border-[#E5DDD0]">
          <thead>
            <tr className="text-left text-[#8C6D46] uppercase">
              <th className="py-3">Item (1-of-1 Pure Silk)</th>
              <th className="py-3">HSN</th>
              <th className="py-3 text-right">Amount ({order.currency})</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-[#F3ECE1]">
              <td className="py-3">
                <p className="font-medium text-[#1C1917]">{order.sareeTitle}</p>
                <p className="text-[#78716C]">SKU: {order.sareeSku}</p>
              </td>
              <td className="py-3">50072010</td>
              <td className="py-3 text-right">
                {formatMoney(
                  order.amountPaid -
                    order.shippingCost -
                    (order.addOnCost || 0) -
                    (order.ddpDutyCost || 0),
                  order.currency
                )}
              </td>
            </tr>
            {(order.addOnCost || 0) > 0 && (
              <tr className="border-t border-[#F3ECE1]">
                <td className="py-3">
                  Tailoring &amp; Finishing Add-Ons (
                  {[
                    order.tailoringOptions?.fallPico ? "Fall & Pico" : null,
                    order.tailoringOptions?.tassels
                      ? order.tailoringOptions?.tasselStyle || "Handcrafted Tassels"
                      : null,
                    order.tailoringOptions?.prePleated ? "Pre-Pleated Drape" : null,
                    order.tailoringOptions?.shapewearAddon ? "Shapewear Petticoat" : null,
                    order.tailoringOptions?.potliAddon ? "Silk Potli" : null,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                  )
                </td>
                <td className="py-3">—</td>
                <td className="py-3 text-right">
                  {formatMoney(order.addOnCost || 0, order.currency)}
                </td>
              </tr>
            )}
            {(order.ddpDutyCost || 0) > 0 && (
              <tr className="border-t border-[#F3ECE1]">
                <td className="py-3">Prepaid Import Duties (DDP)</td>
                <td className="py-3">—</td>
                <td className="py-3 text-right">
                  {formatMoney(order.ddpDutyCost || 0, order.currency)}
                </td>
              </tr>
            )}
            <tr className="border-t border-[#F3ECE1]">
              <td className="py-3">Envia Shipping ({order.enviaCarrier})</td>
              <td className="py-3">—</td>
              <td className="py-3 text-right">
                {order.shippingCost === 0
                  ? "Complimentary"
                  : formatMoney(order.shippingCost, order.currency)}
              </td>
            </tr>
          </tbody>
        </table>

        <div className="flex justify-between items-center text-sm font-semibold">
          <span>
            Total Paid ({isExport ? "0% Export GST • LUT" : "Incl. 5% Silk GST"})
          </span>
          <span className="text-lg">
            {formatMoney(order.amountPaid, order.currency)}
          </span>
        </div>

        <div className="pt-4 border-t border-[#E5DDD0] text-[11px] text-[#57534E] space-y-1">
          <p>
            <strong>Single-Edition Authenticity:</strong> Pure silk, hand-embroidered
            one-design-one-colour piece ({order.sareeSku}). Verified at{" "}
            <Link href={`/track?order=${order.orderNumber}`} className="text-[#134E4A] underline">
              /track
            </Link>
            .
          </p>
          {order.tailoringOptions?.priceFreeGiftSlip && (
            <p className="text-[#134E4A] font-medium">
              Gift Dispatch Note: Physical parcel packed with a price-free keepsake slip.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
