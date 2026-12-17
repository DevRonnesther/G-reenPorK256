import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  ArrowRight,
  ArrowUpRight,
  ShoppingBasket,
  Flame,
  MessageCircle,
} from "lucide-react";

const BRAND = "Greenpork";
const TAGLINE = "Eat Fresh. Live Happy";
const CITY = "Gulu City";
const PHONE_TEXT = "+256 776 464 823";
const PHONE_HREF = "tel:+256776464823";
const WHATSAPP = "256776464823";
const SUPPORT_EMAIL = "greenporkie@gmail.com";

const COLORS = {
  lime: "#D9FF00",
  red: "#E11D1D",
  wordRed: "#FF8F7A",
  ink: "#111111",
  charcoal: "#2A2A2A",
  muted: "#4A4A4A",
  surface: "#F5F5F5",
  surfaceHover: "#EFEFEF",
  white: "#FFFFFF",
};

const QUICK_CHECKS = [
  {
    id: "wrong-item",
    label: "Wrong or Missing Item",
    window: "Report within 24 hours",
    outcome: "Priority replacement or full refund after quick check.",
    waText: `Hi ${BRAND} (${CITY}), I received a wrong or missing item on my order.`,
  },
  {
    id: "damaged",
    label: "Damaged Packaging",
    window: "Report within 24 hours",
    outcome: "Share a photo with our team for fast resolution or credit.",
    waText: `Hi ${BRAND} (${CITY}), my order arrived with damaged packaging.`,
  },
  {
    id: "cancel",
    label: "Cancel Before Prep",
    window: "Before 8:00 AM",
    outcome: "Free cancellation before kitchen prep starts on delivery day.",
    waText: `Hi ${BRAND} (${CITY}), I need help with an order cancellation.`,
  },
];

const RULES = [
  {
    icon: AlertCircle,
    title: "Perishable Food Items",
    before:
      "Because of food safety and hygiene rules, freshly cooked pork, burgers, pizza, and chicken cannot be returned once handed over.",
    badge: null,
    after: null,
  },
  {
    icon: CheckCircle2,
    title: "Wrong or Damaged Orders",
    before: "Check your bag when it arrives and reach out within ",
    badge: "24 hours",
    after: " if anything is missing, mixed up, or not up to standard.",
  },
  {
    icon: Clock,
    title: "Refund Timeline",
    before:
      "Once a claim is approved, refunds go back to your original payment method or mobile money within ",
    badge: "3–5 business days",
    after: ".",
  },
];

const GUIDELINES = [
  {
    icon: ShieldCheck,
    title: "Food Safety First",
    text: "Every batch of pork, burgers, pizza, and chicken is prepared and packed under clean kitchen practices.",
  },
  {
    icon: Truck,
    title: "Clear Gulu Drop-Offs",
    text: `Add clear landmarks in ${CITY} so riders reach you fast while food is still hot.`,
  },
];

const CONTACTS = [
  {
    icon: Phone,
    label: "Phone Desk",
    value: PHONE_TEXT,
    href: PHONE_HREF,
    tabular: true,
  },
  {
    icon: Mail,
    label: "Email Support",
    value: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    icon: MapPin,
    label: "Service Hub",
    value: `${CITY}, Uganda`,
    href: null,
  },
];

const pillClass =
  "inline-flex items-center justify-center gap-1.5 rounded-full border-0 font-extrabold uppercase tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none";

function SectionBadge({ children }) {
  return (
    <span
      style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
      className="mb-4 inline-flex items-center gap-2 rounded-full border-0 px-4 py-2 text-[11px] font-bold uppercase tracking-wide"
    >
      <Flame size={13} strokeWidth={2.5} />
      <span>{children}</span>
    </span>
  );
}

function RoundIcon({ icon: Icon, large = false }) {
  return (
    <div
      style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
      className={`${large ? "h-14 w-14" : "h-11 w-11"
        } flex shrink-0 items-center justify-center rounded-full border-0`}
    >
      <Icon size={large ? 22 : 18} strokeWidth={2.2} />
    </div>
  );
}

export default function ReturnPolicy() {
  const year = new Date().getFullYear();
  const [selectedCheck, setSelectedCheck] = useState(QUICK_CHECKS[0].id);

  const activeCheck =
    QUICK_CHECKS.find((item) => item.id === selectedCheck) || QUICK_CHECKS[0];

  const claimWhatsAppUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    activeCheck.waText
  )}`;

  return (
    <div
      style={{ backgroundColor: COLORS.white, color: COLORS.ink }}
      className="relative min-h-screen w-full overflow-x-clip border-0 font-sans selection:bg-[#D9FF00] selection:text-[#111111]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        body, .font-sans { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* NAVBAR-STYLED FLOATING BAR */}
      <nav
        aria-label="Policy navigation"
        className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 px-3 sm:px-6 md:top-4 lg:px-12"
      >
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.94)",
            color: COLORS.ink,
          }}
          className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border-0 px-3 py-1.5 backdrop-blur-md sm:px-4"
        >
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              to="/home"
              style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}
              className={`${pillClass} h-10 px-4 text-xs`}
            >
              Home
            </Link>
            <Link
              to="/Products"
              style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}
              className={`${pillClass} h-10 px-4 text-xs`}
            >
              Menu
            </Link>
          </div>

          <span className="hidden text-[11px] font-extrabold uppercase tracking-wider opacity-75 md:inline">
            {BRAND} · {TAGLINE}
          </span>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
            className={`${pillClass} h-10 px-4 text-xs`}
          >
            <span>WhatsApp</span>
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </a>
        </div>
      </nav>

      {/* HEADER */}
      <header className="relative mx-auto max-w-7xl px-4 pb-10 pt-24 lg:px-12 lg:pt-32">
        <div className="relative z-10">
          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
              style={{
                color: COLORS.red,
                fontSize: "clamp(4rem, 16vw, 12rem)",
              }}
              className="font-black uppercase leading-[0.82] tracking-[-0.04em]"
            >
              Return <br /> Policy
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }}
              style={{ backgroundColor: COLORS.ink, color: COLORS.white }}
              className="pointer-events-none absolute bottom-[6%] right-[3%] z-20 hidden -rotate-3 rounded-2xl border-0 px-5 py-2.5 text-sm font-extrabold uppercase sm:block lg:right-[22%]"
            >
              24-hour claims window
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } }}
              style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
              className="pointer-events-none absolute right-[3%] top-[8%] z-20 hidden rounded-full border-0 px-5 py-2.5 text-sm font-extrabold uppercase sm:block lg:right-[8%]"
            >
              Refunds in 3–5 days
            </motion.div>
          </div>

          <div className="mt-8 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <p className="font-body max-w-xl text-sm font-semibold leading-relaxed text-[#2A2A2A] md:text-base">
              We keep food fresh and standards high across pork, burgers, pizza,
              and chicken in {CITY}. Here is how returns, cancellations, and
              order issues work.
            </p>

            <Link
              to="/Products"
              style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
              className={`${pillClass} min-h-12 px-6 py-3.5 text-xs`}
            >
              <ShoppingBasket size={14} strokeWidth={2.5} />
              <span>Browse Menu</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="mx-auto max-w-7xl px-4 pb-8 pt-6 lg:px-12">
        {/* INTERACTIVE ISSUE CHECKER */}
        <section
          aria-label="Quick order issue check"
          style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}
          className="mb-12 rounded-[2.5rem] border-0 p-5 sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider">
              Quick Check · What happened with your order?
            </span>
            <span
              style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
              className="rounded-full border-0 px-3 py-1 text-[10px] font-black uppercase tracking-widest tabular-nums"
            >
              {activeCheck.window}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {QUICK_CHECKS.map((item) => {
              const selected = item.id === activeCheck.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedCheck(item.id)}
                  style={
                    selected
                      ? { backgroundColor: COLORS.lime, color: COLORS.ink }
                      : { backgroundColor: COLORS.white, color: COLORS.ink }
                  }
                  className={`${pillClass} cursor-pointer px-4 py-2.5 text-xs`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            style={{ backgroundColor: COLORS.white, color: COLORS.ink }}
            className="mt-4 flex flex-col justify-between gap-4 rounded-[1.75rem] border-0 p-5 sm:flex-row sm:items-center"
          >
            <p className="font-body text-sm font-semibold text-[#2A2A2A]">
              {activeCheck.outcome}
            </p>
            <a
              href={claimWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
              className={`${pillClass} shrink-0 px-5 py-2.5 text-xs`}
            >
              <MessageCircle size={14} strokeWidth={2.4} />
              <span>Report on WhatsApp</span>
            </a>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: RETURNS AND REFUNDS */}
          <section className="lg:col-span-7">
            <div className="mb-8 flex items-center gap-4">
              <RoundIcon icon={CheckCircle2} large />
              <div>
                <p className="font-body text-[10px] font-bold uppercase tracking-widest text-[#4A4A4A]">
                  Section 01
                </p>
                <h2 className="mt-1 text-3xl font-black uppercase leading-none tracking-[-0.04em] text-[#111111] md:text-4xl">
                  Returns &amp; Refunds
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              {RULES.map((rule) => {
                const Icon = rule.icon;
                return (
                  <div
                    key={rule.title}
                    style={{ backgroundColor: COLORS.surface }}
                    className="flex items-start gap-5 rounded-[2.5rem] border-0 p-6 transition-colors duration-300 hover:bg-[#EFEFEF] md:p-8"
                  >
                    <RoundIcon icon={Icon} />
                    <div>
                      <h3 className="mb-2 text-lg font-black uppercase tracking-tight text-[#111111]">
                        {rule.title}
                      </h3>
                      <p className="font-body text-sm font-medium leading-relaxed text-[#2A2A2A]">
                        {rule.before}
                        {rule.badge && (
                          <strong
                            style={{
                              backgroundColor: COLORS.lime,
                              color: COLORS.ink,
                            }}
                            className="rounded-md border-0 px-1.5 py-0.5 font-black tabular-nums"
                          >
                            {rule.badge}
                          </strong>
                        )}
                        {rule.after}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* RIGHT: CANCELLATION + GUIDELINES */}
          <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-5">
            <section
              style={{ backgroundColor: COLORS.ink, color: COLORS.white }}
              className="relative overflow-hidden rounded-[2.5rem] border-0 p-8 md:p-10"
            >
              <div className="relative z-10">
                <div className="mb-6 flex items-center gap-4">
                  <RoundIcon icon={Clock} large />
                  <div>
                    <p
                      style={{ color: COLORS.lime }}
                      className="font-body text-[10px] font-bold uppercase tracking-widest"
                    >
                      Section 02
                    </p>
                    <h2 className="mt-1 text-2xl font-black uppercase leading-none tracking-[-0.04em] text-[#FFFFFF]">
                      Cancellation Policy
                    </h2>
                  </div>
                </div>
                <p className="font-body text-sm font-medium leading-relaxed text-[#FFFFFF]/90">
                  You can cancel before{" "}
                  <strong
                    style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
                    className="rounded-md border-0 px-1.5 py-0.5 font-black tabular-nums"
                  >
                    8:00 AM
                  </strong>{" "}
                  on the day of delivery. Once the kitchen starts cooking your
                  order, we cannot cancel it.
                </p>
              </div>
            </section>

            <section
              style={{ backgroundColor: COLORS.surface }}
              className="space-y-7 rounded-[2.5rem] border-0 p-8 md:p-10"
            >
              {GUIDELINES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4">
                    <RoundIcon icon={Icon} />
                    <div>
                      <h3 className="mb-1.5 text-base font-black uppercase tracking-tight text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="font-body text-xs font-medium leading-relaxed text-[#2A2A2A]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </section>
          </div>
        </div>

        {/* HELP DESK */}
        <section
          style={{ backgroundColor: COLORS.red }}
          className="relative mt-20 overflow-hidden rounded-[2.5rem] border-0 px-6 py-14 md:px-12 md:py-20"
        >
          <div className="relative z-10">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <SectionBadge>Help Desk</SectionBadge>
              <h2
                style={{
                  color: COLORS.wordRed,
                  fontSize: "clamp(2.75rem, 9vw, 6rem)",
                }}
                className="font-black uppercase leading-[0.85] tracking-[-0.04em]"
              >
                Need Delivery <br /> Assistance?
              </h2>
              <p className="font-body mx-auto mt-6 max-w-lg text-sm font-semibold leading-relaxed text-[#FFFFFF] md:text-base">
                Contact our {CITY} team directly for questions about orders,
                refunds, or food quality.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {CONTACTS.map((row) => {
                const Icon = row.icon;
                const cardBody = (
                  <div
                    style={{ backgroundColor: COLORS.white, color: COLORS.ink }}
                    className="flex h-full flex-col justify-between gap-6 rounded-[2rem] border-0 p-6 transition-colors duration-300 hover:bg-[#F5F5F5]"
                  >
                    <RoundIcon icon={Icon} large />
                    <div>
                      <h3 className="font-body mb-2 text-[10px] font-bold uppercase tracking-widest text-[#4A4A4A]">
                        {row.label}
                      </h3>
                      <p
                        className={`break-words text-base font-extrabold leading-tight ${row.tabular ? "tabular-nums" : ""
                          }`}
                      >
                        {row.value}
                      </p>
                    </div>
                  </div>
                );

                return row.href ? (
                  <a
                    key={row.label}
                    href={row.href}
                    className="block rounded-[2rem] border-0 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none"
                  >
                    {cardBody}
                  </a>
                ) : (
                  <div key={row.label}>{cardBody}</div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer
        style={{ backgroundColor: COLORS.white, color: COLORS.ink }}
        className="mt-16 border-0 px-4 py-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-widest text-[#2A2A2A] sm:flex-row">
          <p>
            © {year} {BRAND} · {TAGLINE} · All rights reserved.
          </p>
          <p>Pork · Burgers · Pizza · Chicken · {CITY}</p>
        </div>
      </footer>
    </div>
  );
}