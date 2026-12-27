"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { items, categories } from "@/data/items";
import ItemCard from "@/components/ItemCard";

export default function OrderPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c2542b]">
          Order
        </p>
        <h1 className="mt-4 display text-4xl font-bold leading-tight tracking-tight text-[#1c2b36] sm:text-5xl">
          Browse what's available
        </h1>
        <p className="mt-4 text-base text-[#1c2b36]/65">
          Find an item, then tap{" "}
          <span className="font-semibold text-[#1c2b36]">Contact Supplier</span>{" "}
          to message us directly on WhatsApp with the item details.
        </p>
      </div>

      {/* Search + filters */}
      <div className="mt-10">
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#1c2b36]/40"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for stationery, drinks, snacks, catering..."
            className="w-full rounded-2xl border border-[#e7dfd3] bg-white py-3.5 pl-11 pr-11 text-sm text-[#1c2b36] placeholder:text-[#1c2b36]/40 focus:border-[#c2542b] focus:outline-none focus:ring-4 focus:ring-[#c2542b]/10"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#1c2b36]/50 hover:bg-[#1c2b36]/5"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === cat
                  ? "bg-[#1c2b36] text-white"
                  : "border border-[#e7dfd3] bg-white text-[#1c2b36]/70 hover:border-[#1c2b36]/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-[#1c2b36]/60">
          {filtered.length} {filtered.length === 1 ? "item" : "items"} found
          {query && (
            <>
              {" "}
              for <span className="font-semibold text-[#1c2b36]">"{query}"</span>
            </>
          )}
        </p>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-dashed border-[#e7dfd3] bg-white/50 p-14 text-center">
          <p className="display text-xl font-bold text-[#1c2b36]">
            No items match your search
          </p>
          <p className="mt-2 text-sm text-[#1c2b36]/60">
            Try a different keyword or clear the filters above.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
            className="mt-6 rounded-full bg-[#c2542b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a8461f]"
          >
            Reset search
          </button>
        </div>
      )}
    </section>
  );
}