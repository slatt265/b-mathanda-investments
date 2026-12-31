import Link from "next/link";
import { CheckCircle2, Target, HeartHandshake, Leaf } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c2542b]">
            About Us
          </p>
          <h1 className="mt-4 display text-4xl font-bold leading-tight tracking-tight text-[#1c2b36] sm:text-5xl">
            A Malawian supplier that treats your event like our own.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-[#1c2b36]/70 sm:text-lg">
            Based in Thyolo, B Mathanda Investments was built on a simple idea:
            make it easy for businesses and families across Malawi to get the
            supplies and catering they need, without the stress.
          </p>
        </div>

        <div className="mt-16 grid items-center gap-12 md:grid-cols-2">
          <div className="space-y-5 text-[#1c2b36]/75">
            <p>
              We started in 2020 supplying stationery and snacks to local
              offices and meetings in Thyolo and Blantyre. Word spread quickly,
              and soon we were being asked to handle soft drinks, biscuits and
              full catering for weddings, church gatherings and corporate events.
            </p>
            <p>
              Today we supply a wide range of products and function catering
              across all of Malawi — from the Southern Region to the Central and
              Northern Regions. Whether it's a small boardroom refreshment in
              Blantyre or a full wedding buffet in Mzuzu, we bring the same care
              and attention to every order.
            </p>
            <p>
              We're proud to be a Malawian-owned, community-focused business.
              Our clients stay with us because we're reliable, reachable, and we
              do what we say we'll do.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-[#c2542b]/10 blur-2xl" />
            <div className="relative rounded-3xl border border-[#e7dfd3] bg-white p-8">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Founded", value: "2020" },
                  { label: "Events supplied", value: "150+" },
                  { label: "Product lines", value: "50+" },
                  { label: "Delivery area", value: "All Malawi" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="display text-2xl font-bold text-[#c2542b]">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-[#1c2b36]/55">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e7dfd3] bg-white/60">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="flourish display text-3xl font-bold text-[#1c2b36]">
            What we stand for
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Reliability",
                text: "If we say it'll be there, it'll be there. Our delivery schedule is built around your event, anywhere in Malawi.",
              },
              {
                icon: HeartHandshake,
                title: "Fair pricing",
                text: "Transparent quotes with no hidden costs. Bulk discounts for larger orders.",
              },
              {
                icon: Leaf,
                title: "Quality stock",
                text: "We only supply products we'd use ourselves — fresh, well-packed and properly stored.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-[#e7dfd3] bg-[#faf7f2] p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c2542b]/10 text-[#c2542b]">
                  <v.icon size={20} />
                </div>
                <h3 className="mt-4 display text-lg font-bold text-[#1c2b36]">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1c2b36]/65">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="flourish display text-3xl font-bold text-[#1c2b36]">
          Where we deliver
        </h2>
        <p className="mt-4 max-w-2xl text-base text-[#1c2b36]/65">
          We supply and deliver across all of Malawi. Whether you're in the
          Southern, Central or Northern Region — we can get your order to you.
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Thyolo",
            "Blantyre",
            "Zomba",
            "Mulanje",
            "Lilongwe",
            "Mangochi",
            "Mzuzu",
            "Nationwide",
          ].map((town) => (
            <div
              key={town}
              className="flex items-center gap-2.5 rounded-xl border border-[#e7dfd3] bg-white px-4 py-3"
            >
              <CheckCircle2 size={16} className="shrink-0 text-[#c2542b]" />
              <span className="text-sm font-medium text-[#1c2b36]">{town}</span>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/order"
            className="inline-flex items-center gap-2 rounded-full bg-[#c2542b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a8461f]"
          >
            View available items
          </Link>
        </div>
      </section>
    </>
  );
}
