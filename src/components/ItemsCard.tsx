"use client";

import { Item } from "@/data/items";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "27123456789"; // change to real number (no + or spaces)

export default function ItemCard({ item }: { item: Item }) {
  const message = encodeURIComponent(
    `Hi B Mathanda Investments, I'm interested in ordering: ${item.name} (${item.price} / ${item.unit}). Could you please assist me?`
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <article className="group relative flex flex-col rounded-2xl border border-[#e7dfd3] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c2542b]/40 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)]">
      {item.tag && (
        <span className="absolute right-4 top-4 rounded-full bg-[#c2542b]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#c2542b]">
          {item.tag}
        </span>
      )}

      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#c2542b]">
        {item.category}
      </p>

      <h3 className="mt-2 pr-16 display text-lg font-bold leading-snug text-[#1c2b36]">
        {item.name}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#1c2b36]/65">
        {item.description}
      </p>

      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="display text-xl font-bold text-[#1c2b36]">{item.price}</span>
        <span className="text-xs text-[#1c2b36]/50">/ {item.unit}</span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#1c2b36] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#25D366]"
      >
        <MessageCircle size={16} />
        Contact Supplier
      </a>
    </article>
  );
}