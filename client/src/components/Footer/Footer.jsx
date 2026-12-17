import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Flame,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const BRAND = "Greenpork";
const SLOGAN = "Crave the difference";
const WHATSAPP = "256776464823";
const PHONE_DISPLAY = "+256 776 464 823";
const EMAIL = "greenporkie@gmail.com";

const PALETTE = {
  lime: "#D9FF00",
  red: "#E11D1D",
  ink: "#111111",
  charcoal: "#2A2A2A",
  muted: "#4A4A4A",
  surface: "#F5F5F5",
  surfaceHover: "#EFEFEF",
  white: "#FFFFFF",
};

const EXPLORE_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Return Policy", to: "/returnPolicy" },
];

const MENU_HIGHLIGHTS = [
  { label: "Wood-Smoked Pork", to: "/menu" },
  { label: "Juicy Burgers", to: "/menu" },
  { label: "Loaded Pizza", to: "/menu" },
  { label: "Crispy Chicken", to: "/menu" },
];

const EASE = [0.16, 1, 0.3, 1];
const SPRING = { type: "spring", stiffness: 220, damping: 26 };

const cx = (...classes) => classes.filter(Boolean).join(" ");

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]";

function isKitchenOpen(now = new Date()) {
  const hour = now.getHours();
  return hour >= 10 && hour < 22;
}

export default function Footer() {
  const year = new Date().getFullYear();
  const openNow = isKitchenOpen();

  return (
    <footer className="font-display relative w-full overflow-hidden border-0 bg-[#FFFFFF] px-4 pb-10 pt-12 text-[#111111] lg:px-12 lg:pt-16">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      <div className="mx-auto max-w-7xl space-y-6">
        <div className="grid grid-cols-1 gap-6 rounded-[2.5rem] border-0 bg-[#F5F5F5] p-6 md:p-10 lg:grid-cols-12 lg:p-12">
          {/* BRAND & ORDER CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-0 bg-[#111111] px-4 py-2 text-[11px] font-bold uppercase tracking-wide text-[#D9FF00]">
                <Flame size={13} strokeWidth={2.5} />
                <span>{SLOGAN}</span>
              </div>

              <p
                className="font-black uppercase leading-[0.86] tracking-[-0.04em]"
                style={{
                  color: PALETTE.red,
                  fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                }}
              >
                {BRAND}
              </p>

              <p className="font-body mt-4 max-w-sm text-sm font-semibold leading-relaxed text-[#2A2A2A]">
                Hot pork, burgers, pizza, and chicken served fresh in Gulu City
                for fast delivery and pickup.
              </p>
            </div>

            <div className="space-y-4">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border-0 bg-[#FFFFFF] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                <Clock size={14} strokeWidth={2.4} />
                <span>Mon – Sun · 10:00 AM – 10:00 PM</span>
                <span
                  className="rounded-full border-0 px-2.5 py-0.5 text-[10px] font-black uppercase"
                  style={{
                    backgroundColor: openNow ? PALETTE.lime : PALETTE.ink,
                    color: openNow ? PALETTE.ink : PALETTE.white,
                  }}
                >
                  {openNow ? "Open Now" : "Closed"}
                </span>
              </div>

              <div>
                <motion.a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SPRING}
                  className={cx(
                    "inline-flex items-center gap-2.5 rounded-full border-0 px-6 py-3.5 text-xs font-extrabold uppercase tracking-wide",
                    focusRing
                  )}
                  style={{
                    backgroundColor: PALETTE.lime,
                    color: PALETTE.ink,
                  }}
                >
                  <MessageCircle size={15} strokeWidth={2.4} />
                  <span>Order on WhatsApp</span>
                  <ArrowUpRight size={15} strokeWidth={2.5} />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* NAVIGATION & DIRECT CONTACT */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:pl-6">
            <div className="space-y-4">
              <h2 className="text-[11px] font-black uppercase tracking-widest text-[#4A4A4A]">
                Navigate
              </h2>
              <ul className="space-y-2.5">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className={cx(
                        "group inline-flex items-center gap-1.5 rounded-full border-0 text-sm font-extrabold uppercase tracking-tight text-[#111111] transition-colors hover:text-[#E11D1D]",
                        focusRing
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2.5}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <h2 className="mb-3 text-[11px] font-black uppercase tracking-widest text-[#4A4A4A]">
                  On The Grill
                </h2>
                <ul className="space-y-2">
                  {MENU_HIGHLIGHTS.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className={cx(
                          "font-body inline-block rounded-full border-0 text-xs font-bold uppercase tracking-wider text-[#2A2A2A] transition-colors hover:text-[#111111]",
                          focusRing
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3">
              <h2 className="text-[11px] font-black uppercase tracking-widest text-[#4A4A4A]">
                Gulu City Kitchen
              </h2>

              <a
                href={`tel:+${WHATSAPP}`}
                className={cx(
                  "group flex items-center gap-3.5 rounded-[1.5rem] border-0 bg-[#FFFFFF] p-4 transition-colors hover:bg-[#EFEFEF]",
                  focusRing
                )}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-0 text-[#D9FF00]"
                  style={{ backgroundColor: PALETTE.ink }}
                >
                  <Phone size={16} strokeWidth={2.2} />
                </span>
                <div className="min-w-0">
                  <p className="font-body text-[10px] font-bold uppercase tracking-widest text-[#4A4A4A]">
                    Call or WhatsApp
                  </p>
                  <p className="font-body text-xs font-bold text-[#111111] sm:text-sm">
                    {PHONE_DISPLAY}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className={cx(
                  "group flex items-center gap-3.5 rounded-[1.5rem] border-0 bg-[#FFFFFF] p-4 transition-colors hover:bg-[#EFEFEF]",
                  focusRing
                )}
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-0 text-[#D9FF00]"
                  style={{ backgroundColor: PALETTE.ink }}
                >
                  <Mail size={16} strokeWidth={2.2} />
                </span>
                <div className="min-w-0">
                  <p className="font-body text-[10px] font-bold uppercase tracking-widest text-[#4A4A4A]">
                    Email
                  </p>
                  <p className="font-body break-all text-xs font-bold text-[#111111] sm:text-sm">
                    {EMAIL}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-[1.5rem] border-0 bg-[#FFFFFF] p-4">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-0 text-[#D9FF00]"
                  style={{ backgroundColor: PALETTE.ink }}
                >
                  <MapPin size={16} strokeWidth={2.2} />
                </span>
                <div className="min-w-0">
                  <p className="font-body text-[10px] font-bold uppercase tracking-widest text-[#4A4A4A]">
                    Location
                  </p>
                  <p className="font-body text-xs font-bold text-[#111111] sm:text-sm">
                    Gulu City, Uganda
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM LEGAL ROW */}
        <div className="flex flex-col items-center justify-between gap-3 px-2 text-[10px] font-bold uppercase tracking-widest text-[#2A2A2A] sm:flex-row">
          <p>
            © {year} {BRAND}. {SLOGAN}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/returnPolicy"
              className={cx(
                "rounded-full border-0 transition-colors hover:text-[#E11D1D]",
                focusRing
              )}
            >
              Return Policy
            </Link>
            <Link
              to="/contact"
              className={cx(
                "rounded-full border-0 transition-colors hover:text-[#E11D1D]",
                focusRing
              )}
            >
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}