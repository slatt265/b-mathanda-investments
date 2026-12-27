import Link from "next/link";
import { ArrowRight, Truck, PackageCheck, Sparkles, Users } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7dfd3] bg-white px-4 py-1.5 text-xs font-medium text-[#1c2b36]/70">
                <Sparkles size={13} className="text-[#c2542b]" />
                Since 2020 · Thyolo, Malawi
              </span>

              <h1 className="mt-6 display text-4xl font-bold leading-[1.1] tracking-tight text-[#1c2b36] sm:text-5xl lg:text-6xl">
                Everything your
                <span className="relative mx-2 inline-block">
                  <span className="relative z-10 text-[#c2542b]">event</span>
                  <span className="absolute bottom-1 left-0 z-0 h-3 w-full rounded bg-[#c2542b]/15" />
                </span>
                needs — delivered.
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#1c2b36]/70 sm:text-lg">
                B Mathanda Investments supplies stationery, soft drinks, snacks,
                biscuits and full catering for meetings, weddings and functions —
                delivering <strong className="text-[#1c2b36]">across all of Malawi</strong>.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/order"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c2542b] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a8461f] hover:shadow-md"
                >
                  Browse items
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1c2b36]/20 bg-white px-6 py-3 text-sm font-semibold text-[#1c2b36] transition hover:border-[#1c2b36]/40"
                >
                  Request a quote
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#e7dfd3] pt-8">
                <div>
                  <p className="display text-2xl font-bold text-[#1c2b36]">150+</p>
                  <p className="mt-1 text-xs text-[#1c2b36]/60">Events supplied</p>
                </div>
                <div>
                  <p className="display text-2xl font-bold text-[#1c2b36]">50+</p>
                  <p className="mt-1 text-xs text-[#1c2b36]/60">Product lines</p>
                </div>
                <div>
                  <p className="display text-2xl font-bold text-[#1c2b36]">All Malawi</p>
                  <p className="mt-1 text-xs text-[#1c2b36]/60">Nationwide delivery</p>
                </div>
              </div>
            </div>

            {/* Decorative visual */}
            <div className="relative">
              <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#c2542b]/10 blur-3xl" />
              <div className="relative rounded-3xl border border-[#e7dfd3] bg-white p-8 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.15)]">
                <div className="flex items-center justify-between">
                  <p className="display text-sm font-semibold text-[#1c2b36]/70">
                    What we supply
                  </p>
                  <span className="rounded-full bg-[#c2542b]/10 px-2.5 py-1 text-[10px] font-semibold text-[#c2542b]">
                    MALAWI-WIDE
                  </span>
                </div>
                <div className="mt-6 space-y-4">
                  {[
                    { label: "Stationery", val: "Notebooks · Pens · Files" },
                    { label: "Soft Drinks", val: "Coke · Fanta · Juice · Water" },
                    { label: "Snacks", val: "Chips · Nuts · Popcorn" },
                    { label: "Biscuits", val: "Marie · Cookies · Trays" },
                    { label: "Catering", val: "Platters · Buffets · Tea stations" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between border-b border-[#e7dfd3] pb-3 last:border-0 last:pb-0"
                    >
                      <span className="text-sm font-semibold text-[#1c2b36]">
                        {row.label}
                      </span>
                      <span className="text-xs text-[#1c2b36]/55">{row.val}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 flex items-center gap-2 text-xs text-[#1c2b36]/55">
                  <Truck size={13} className="text-[#c2542b]" />
                  Delivering to Blantyre, Lilongwe, Mzuzu, Zomba & beyond
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="border-y border-[#e7dfd3] bg-white/60">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="flourish mx-auto inline-block display text-3xl font-bold text-[#1c2b36]">
              Why choose us
            </h2>
            <p className="mt-6 text-base text-[#1c2b36]/65">
              We make event supply simple, reliable and tailored to your budget.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Truck, title: "Nationwide delivery", text: "We supply and deliver across all of Malawi — from Thyolo to Mzuzu." },
              { icon: PackageCheck, title: "Bulk pricing", text: "Fair, competitive rates with discounts on bulk orders." },
              { icon: Users, title: "Event-ready", text: "From boardroom meetings to 200-guest weddings — we scale." },
              { icon: Sparkles, title: "Fresh stock", text: "Quality checked products, chilled on request." },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-[#e7dfd3] bg-[#faf7f2] p-6 transition hover:border-[#c2542b]/30"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c2542b]/10 text-[#c2542b]">
                  <f.icon size={20} />
                </div>
                <h3 className="mt-4 display text-lg font-bold text-[#1c2b36]">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1c2b36]/65">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE STRIP */}
      <section className="border-b border-[#e7dfd3] bg-[#1c2b36] py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="display text-xl font-bold text-[#faf7f2]">
                Serving all of Malawi
              </p>
              <p className="mt-1 text-sm text-[#faf7f2]/65">
                Thyolo · Blantyre · Zomba · Lilongwe · Mzuzu · Mangochi · and beyond
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-[#faf7f2] transition hover:border-[#c2542b] hover:text-[#c2542b]"
            >
              Ask about delivery
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-[#1c2b36] px-8 py-14 text-center sm:px-14">
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#c2542b]/25 blur-3xl" />
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#c2542b]/15 blur-3xl" />
          <div className="relative">
            <h2 className="display text-3xl font-bold text-[#faf7f2] sm:text-4xl">
              Planning an event?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#faf7f2]/70 sm:text-base">
              Tell us what you need and we'll put together a package that fits
              your guest count and budget — wherever you are in Malawi.
            </p>
            <Link
              href="/order"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#c2542b] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#a8461f]"
            >
              Start ordering
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}