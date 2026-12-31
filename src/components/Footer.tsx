import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[#e7dfd3] bg-[#1c2b36] text-[#faf7f2]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c2542b] display text-xl font-bold">
                B
              </div>
              <div>
                <p className="display text-xl font-bold">Mathanda Investments</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c2542b]">
                  Supplies & Catering
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#faf7f2]/70">
              Supplying stationery, soft drinks, snacks, biscuits and complete
              function catering across all of Malawi — based in Thyolo, for
              meetings, weddings and every occasion in between.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#c2542b]">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#faf7f2]/75">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/order" className="hover:text-white">Order</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#c2542b]">
              Reach Us
            </p>
            <ul className="space-y-3 text-sm text-[#faf7f2]/75">
              <li className="flex gap-2.5">
                <Phone size={15} className="mt-0.5 shrink-0 text-[#c2542b]" />
                <a href="tel:+265894121212" className="hover:text-white">0894 121 212</a>
              </li>
              <li className="flex gap-2.5">
                <Mail size={15} className="mt-0.5 shrink-0 text-[#c2542b]" />
                <a
                  href="mailto:mathandabenard3@gmail.com"
                  className="hover:text-white break-all"
                >
                  mathandabenard3@gmail.com
                </a>
              </li>
              <li className="flex gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#c2542b]" />
                <span>Thyolo, Southern Region, Malawi</span>
              </li>
              <li className="flex gap-2.5">
                <Clock size={15} className="mt-0.5 shrink-0 text-[#c2542b]" />
                <span>Mon–Fri 8:00–17:00 · Sat 9:00–13:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#faf7f2]/50 sm:flex-row">
          <p>© {new Date().getFullYear()} B Mathanda Investments. All rights reserved.</p>
          <p>Stationery · Soft Drinks · Snacks · Biscuits · Function Catering · Malawi-wide</p>
        </div>
      </div>
    </footer>
  );
}
