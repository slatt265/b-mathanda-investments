"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/order", label: "Order" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7dfd3] bg-[#faf7f2]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1c2b36] text-[#faf7f2] display text-xl font-bold shadow-sm transition-transform group-hover:-rotate-3">
            B
          </div>
          <div className="leading-tight">
            <p className="display text-lg font-bold tracking-tight text-[#1c2b36]">
              Mathanda
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#c2542b]">
              Investments
            </p>
          </div>
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors ${
                  active
                    ? "text-[#c2542b]"
                    : "text-[#1c2b36]/70 hover:text-[#1c2b36]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 h-[2px] w-full rounded-full bg-[#c2542b]" />
                )}
              </Link>
            );
          })}
          <Link
            href="/order"
            className="rounded-full bg-[#c2542b] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a8461f] hover:shadow-md"
          >
            Place Order
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-[#1c2b36] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-[#e7dfd3] bg-[#faf7f2] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  pathname === link.href
                    ? "bg-[#c2542b]/10 text-[#c2542b]"
                    : "text-[#1c2b36]/80 hover:bg-[#1c2b36]/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}