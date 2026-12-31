"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";

const WHATSAPP_NUMBER = "265894121212";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setSent(false), 5000);
  };

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi B Mathanda Investments, I'd like to enquire about your products and catering."
  )}`;

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c2542b]">
          Contact Us
        </p>
        <h1 className="mt-4 display text-4xl font-bold leading-tight tracking-tight text-[#1c2b36] sm:text-5xl">
          Let's talk about your event.
        </h1>
        <p className="mt-4 text-base text-[#1c2b36]/65">
          Based in Thyolo, delivering across all of Malawi. Send us a message
          and we'll get back to you within two business hours.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="h-full rounded-3xl bg-[#1c2b36] p-8 text-[#faf7f2]">
            <h2 className="display text-xl font-bold">Reach us directly</h2>
            <p className="mt-2 text-sm text-[#faf7f2]/60">
              Prefer to talk? We're available during business hours.
            </p>

            <ul className="mt-8 space-y-6">
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-[#c2542b]" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#faf7f2]/50">
                    Phone
                  </p>
                  <a
                    href="tel:+265894121212"
                    className="mt-1 block text-sm hover:text-[#c2542b]"
                  >
                    0894 121 212
                  </a>
                </div>
              </li>

              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-[#c2542b]" />
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-[#faf7f2]/50">
                    Email
                  </p>
                  <a
                    href="mailto:mathandabenard3@gmail.com"
                    className="mt-1 block text-sm break-all hover:text-[#c2542b]"
                  >
                    mathandabenard3@gmail.com
                  </a>
                </div>
              </li>

              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#c2542b]" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#faf7f2]/50">
                    Address
                  </p>
                  <p className="mt-1 text-sm">Thyolo, Southern Region, Malawi</p>
                  <p className="text-xs text-[#faf7f2]/60">
                    Delivering across all of Malawi
                  </p>
                </div>
              </li>

              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-[#c2542b]" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#faf7f2]/50">
                    Hours
                  </p>
                  <p className="mt-1 text-sm">Mon–Fri 8:00–17:00</p>
                  <p className="text-sm">Sat 9:00–13:00</p>
                </div>
              </li>
            </ul>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebe5a]"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#e7dfd3] bg-white p-8 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.15)]"
          >
            <h2 className="display text-xl font-bold text-[#1c2b36]">
              Send us a message
            </h2>
            <p className="mt-1 text-sm text-[#1c2b36]/60">
              Tell us what you need and we'll put a quote together — anywhere in
              Malawi.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1c2b36]/70"
                >
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Benard Mathanda"
                  className="mt-2 w-full rounded-xl border border-[#e7dfd3] bg-[#faf7f2] px-4 py-3 text-sm focus:border-[#c2542b] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#c2542b]/10"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1c2b36]/70"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[#e7dfd3] bg-[#faf7f2] px-4 py-3 text-sm focus:border-[#c2542b] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#c2542b]/10"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1c2b36]/70"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="0894 121 212"
                    className="mt-2 w-full rounded-xl border border-[#e7dfd3] bg-[#faf7f2] px-4 py-3 text-sm focus:border-[#c2542b] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#c2542b]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1c2b36]/70"
                >
                  Delivery town / district
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="e.g. Blantyre, Lilongwe, Mzuzu..."
                  className="mt-2 w-full rounded-xl border border-[#e7dfd3] bg-[#faf7f2] px-4 py-3 text-sm focus:border-[#c2542b] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#c2542b]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1c2b36]/70"
                >
                  What do you need?
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="e.g. I need stationery for 20 people and snacks for a meeting in Blantyre on Friday..."
                  className="mt-2 w-full resize-none rounded-xl border border-[#e7dfd3] bg-[#faf7f2] px-4 py-3 text-sm focus:border-[#c2542b] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#c2542b]/10"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#c2542b] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#a8461f]"
            >
              <Send size={16} />
              Send message
            </button>

            {sent && (
              <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
                Thanks! Your message has been received. We'll be in touch shortly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
