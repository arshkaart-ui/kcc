import { SITE, isPlaceholder } from "@/data/site";
import { formatINR } from "@/data/menu";
import type { CartEntry } from "@/components/cart/CartProvider";

export type OrderDetails = {
  name: string;
  phone: string;
  fulfilment: "Delivery" | "Pickup";
  address: string;
  note: string;
  payment: "Cash on delivery" | "UPI on delivery";
};

export const EMPTY_ORDER: OrderDetails = {
  name: "",
  phone: "",
  fulfilment: "Delivery",
  address: "",
  note: "",
  payment: "Cash on delivery",
};

export function whatsappHref(text: string) {
  return `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

export function telHref() {
  return `tel:${SITE.phone.dial}`;
}

/** Itemised order text that gets pre-filled into WhatsApp. */
export function buildOrderMessage(entries: CartEntry[], subtotal: number, details: OrderDetails) {
  const isDelivery = details.fulfilment === "Delivery";
  const lines: string[] = [];

  lines.push(`New order — ${SITE.name}`);
  lines.push("");
  lines.push(`*Name:* ${details.name.trim()}`);
  lines.push(`*Phone:* ${details.phone.trim()}`);
  lines.push(`*Type:* ${details.fulfilment}`);
  if (isDelivery && details.address.trim()) {
    lines.push(`*Address:* ${details.address.trim()}`);
  }
  lines.push(`*Payment:* ${details.payment}`);
  if (details.note.trim()) lines.push(`*Note:* ${details.note.trim()}`);
  lines.push("");
  lines.push("*Order items*");

  entries.forEach((entry, index) => {
    lines.push(
      `${index + 1}. ${entry.item.name} (${entry.variantLabel}) x ${entry.qty} — ${formatINR(
        entry.lineTotal,
      )}`,
    );
  });

  lines.push("");
  lines.push(`*Items:* ${entries.reduce((sum, e) => sum + e.qty, 0)}`);
  lines.push(`*Item total:* ${formatINR(subtotal)}`);
  // Only mention the delivery charge once the shop has filled it in.
  if (isDelivery && !isPlaceholder(SITE.delivery.charge)) {
    lines.push(`*Delivery charge:* ${SITE.delivery.charge}`);
    lines.push(`*Total payable:* ${formatINR(subtotal)} + delivery`);
  }
  lines.push("");
  lines.push(
    `Sent from the KCC website · ${new Date().toLocaleString("en-IN", {
      timeZone: SITE.hours.timezone,
      dateStyle: "medium",
      timeStyle: "short",
    })} IST`,
  );

  return lines.join("\n");
}
