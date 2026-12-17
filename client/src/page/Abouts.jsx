import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  Phone,
  Clock,
  MapPin,
  Users,
  Leaf,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  Flame,
  Zap,
  Star,
  Snowflake,
  Bike,
  UtensilsCrossed,
  CheckCircle2,
  Navigation,
} from "lucide-react";

import Testimonials from "../components/Testimonials";
import { Staff } from "./Staff";
import Gallery from "../components/Gallery";
import BikeImg from "../assets/DeliveryBike.png";

const BRAND = "Greenpork";
const TAGLINE = "Eat Fresh.Live Happy";
const CITY = "Gulu City";
const PHONE = "+256 776 464 823";
const WHATSAPP = "256776464823";

const COLORS = {
  red: "#E11D1D",
  lime: "#D9FF00",
  ink: "#111111",
  surface: "#F5F5F5",
  white: "#FFFFFF",
};

const NAV_SECTIONS = [
  { id: "philosophy", label: "Philosophy" },
  { id: "team", label: "Team" },
  { id: "reviews", label: "Reviews" },
  { id: "gallery", label: "Gallery" },
  { id: "dispatch", label: "Dispatch" },
  { id: "contact", label: "Contact" },
];

const HERO_STATS = [
  { value: "5+", label: "Years Active" },
  { value: "10K+", label: "Orders Served" },
  { value: "4.9", label: "Avg Rating", showStar: true },
  { value: "30m", label: "Fast Delivery" },
];

const SPECIALTIES = [
  {
    id: "pork",
    tab: "Wood-Fired Pork",
    badge: "House Favorite",
    prep: "12–15 Min Grill",
    heading: "Hardwood Smoked & Glazed Cuts",
    description:
      "Farm-raised pork ribs, skewers, and chops finished over wood embers with our house pepper glaze.",
    bullets: ["Traceable farm cuts", "Charcoal sear finish", "Crisp cassava & kachumbari"],
  },
  {
    id: "burgers",
    tab: "Smash Burgers",
    badge: "Hot Off Sear",
    prep: "8–10 Min Sear",
    heading: "Crispy-Edge Patties on Brioche",
    description:
      "Freshly ground patties seared hot for caramelized edges, melted cheese, and house sauce.",
    bullets: ["Fresh ground patties", "Toasted buns", "Signature crave sauce"],
  },
  {
    id: "pizza",
    tab: "Stone-Baked Pizza",
    badge: "Cheesy & Crisp",
    prep: "14–18 Min Bake",
    heading: "Hand-Stretched Dough & Loaded Toppings",
    description:
      "Daily dough baked crisp with rich tomato sauce, mozzarella, pork strips, chicken, and peppers.",
    bullets: ["Cold-proofed dough", "Real mozzarella", "Vented hot boxes"],
  },
  {
    id: "chicken",
    tab: "Crispy Chicken",
    badge: "Golden Crunch",
    prep: "10–12 Min Fry",
    heading: "Spiced Marinade & Crunchy Coating",
    description:
      "Seasoned chicken cooked juicy inside and crunchy outside for quick meals or sharing.",
    bullets: ["Spiced overnight marinade", "Clean frying oil", "Mild or hot glaze"],
  },
];

const CORE_VALUES = [
  {
    icon: Leaf,
    title: "Freshly Prepared",
    body: "Prepared daily across pork skewers, burgers, pizza, and chicken.",
  },
  {
    icon: ShieldCheck,
    title: "Clean & Sealed",
    body: `Packed neatly in ${CITY} and sent straight to your handoff.`,
  },
  {
    icon: Users,
    title: "Gulu Roots",
    body: `Serving ${CITY} every day with reliable food and rider delivery.`,
  },
];

const ZONES = [
  { id: "center", name: "Gulu Main / Town Center", eta: "15–20 Min", fee: "2,000 UGX" },
  { id: "pece", name: "Pece & Layibi", eta: "20–25 Min", fee: "3,000 UGX" },
  { id: "senior", name: "Senior Quarters & Bardege", eta: "20–28 Min", fee: "3,000 UGX" },
  { id: "laroo", name: "Laroo & Gulu University", eta: "25–30 Min", fee: "4,000 UGX" },
];

const DISPATCH_STEPS = [
  { num: "01", title: "Order Confirmed", timing: "Instantly", icon: ShieldCheck },
  { num: "02", title: "Packed & Sealed", timing: "Within 10 mins", icon: Snowflake },
  { num: "03", title: "Rider On The Way", timing: "Avg 15 mins", icon: Bike },
];

const CONTACT_DETAILS = [
  { icon: MapPin, label: "Location", value: `${CITY}, Uganda` },
  { icon: Phone, label: "Phone & WhatsApp", value: PHONE, href: `tel:+${WHATSAPP}` },
  { icon: Clock, label: "Hours", value: "Mon – Sun · 10:00 AM – 10:00 PM" },
];

const pillButton =
  "inline-flex items-center justify-center gap-1.5 rounded-full border-0 font-extrabold uppercase tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none";

function SectionTitle({ id, eyebrow, icon: Icon, lines, sectionRef, children }) {
  return (
    <section
      id={id}
      ref={sectionRef}
      style={{ backgroundColor: COLORS.white }}
      className="scroll-mt-24 border-0 px-4 py-16 sm:px-6 md:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 md:mb-14">
          <span
            style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border-0 px-4 py-2 text-[11px] font-bold uppercase tracking-wide"
          >
            {Icon && <Icon size={13} strokeWidth={2.5} />}
            {eyebrow}
          </span>
          <h2
            style={{ fontSize: "clamp(2.75rem, 9vw, 7rem)", color: COLORS.ink }}
            className="flex flex-col font-black uppercase leading-[0.85] tracking-[-0.04em]"
          >
            {lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function About() {
  const currentYear = new Date().getFullYear();
  const heroRef = useRef(null);
  const dispatchRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [selectedTab, setSelectedTab] = useState("pork");
  const [selectedZone, setSelectedZone] = useState("center");
  const [currentSection, setCurrentSection] = useState("philosophy");

  const activeSpecialty =
    SPECIALTIES.find((item) => item.id === selectedTab) || SPECIALTIES[0];
  const activeZone =
    ZONES.find((item) => item.id === selectedZone) || ZONES[0];

  const hourNow = new Date().getHours();
  const isOpen = hourNow >= 10 && hourNow < 22;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrentSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    for (const sec of NAV_SECTIONS) {
      const node = document.getElementById(sec.id);
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroFade = useTransform(heroScroll, [0, 0.8], [1, 0]);

  const { scrollYProgress: dispatchScroll } = useScroll({
    target: dispatchRef,
    offset: ["start end", "end start"],
  });
  const bikeOffset = useTransform(dispatchScroll, [0, 1], ["-10%", "10%"]);

  const whatsappZoneLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Hi ${BRAND}, I'd like to order for delivery to ${activeZone.name} (${CITY}).`
  )}`;

  return (
    <div
      style={{ backgroundColor: COLORS.white, color: COLORS.ink }}
      className="relative min-h-[100dvh] w-full overflow-x-clip border-0 font-sans selection:bg-[#D9FF00] selection:text-[#111111]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        body, .font-sans { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* TOP CAPSULE BAR */}
      <nav
        aria-label="Page navigation"
        className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 px-3 sm:px-6 md:top-4 lg:px-12"
      >
        <div
          style={{ backgroundColor: "rgba(255,255,255,0.94)", color: COLORS.ink }}
          className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border-0 px-3 py-1.5 backdrop-blur-md sm:px-4"
        >
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              to="/home"
              style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}
              className={`${pillButton} h-10 px-4 text-xs`}
            >
              Home
            </Link>
            <Link
              to="/Products"
              style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}
              className={`${pillButton} h-10 px-4 text-xs`}
            >
              Menu
            </Link>
          </div>

          <span
            style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}
            className="hidden items-center gap-2 rounded-full border-0 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider md:inline-flex"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: isOpen ? COLORS.red : COLORS.ink }}
            />
            {isOpen ? "Grill Open Now" : "Opens 10:00 AM"} · {CITY}
          </span>

          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
            className={`${pillButton} h-10 px-4 text-xs`}
          >
            <span>Order</span>
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        ref={heroRef}
        style={{ backgroundColor: COLORS.white }}
        className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden border-0 px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 sm:px-6 lg:px-12 lg:pt-32"
      >
        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center">
          <motion.h1
            style={{
              color: COLORS.red,
              fontSize: "clamp(3.35rem, 18vw, 16rem)",
              ...(prefersReduced ? {} : { opacity: heroFade }),
            }}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
            className="flex flex-col items-center text-center font-black uppercase leading-[0.82] tracking-[-0.04em]"
          >
            <span>BOLD</span>
            <span>CRAFT</span>
          </motion.h1>

          <span
            style={{ backgroundColor: COLORS.ink, color: COLORS.white }}
            className="pointer-events-none absolute bottom-[8%] left-[3%] z-20 -rotate-3 rounded-2xl border-0 px-4 py-2 text-[11px] font-extrabold uppercase tracking-wide lg:bottom-[12%] lg:left-[18%] lg:px-5 lg:py-2.5 lg:text-xs"
          >
            {CITY}, Uganda
          </span>

          <span
            style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
            className="pointer-events-none absolute right-[3%] top-[16%] z-20 rotate-3 rounded-full border-0 px-4 py-2 text-[11px] font-extrabold uppercase tracking-wide lg:right-[18%] lg:rotate-0 lg:px-5 lg:py-2.5 lg:text-xs"
          >
            {TAGLINE}
          </span>
        </div>

        <div className="relative z-20 flex flex-col items-center gap-3.5">
          <p className="font-body max-w-2xl text-center text-sm font-semibold leading-relaxed md:text-base">
            {BRAND} makes pork, burgers, pizza, and chicken in {CITY} so you
            can{" "}
            <strong
              style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
              className="rounded-full px-2.5 py-0.5 font-black"
            >
              {TAGLINE}
            </strong>{" "}
            every time you eat.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {HERO_STATS.map((stat, idx) => (
              <span
                key={stat.label}
                style={{
                  backgroundColor: idx === 0 ? COLORS.surface : COLORS.lime,
                  color: COLORS.ink,
                }}
                className={`${pillButton} px-4 py-2.5 text-[11px] font-bold sm:text-xs`}
              >
                {stat.showStar && (
                  <Star size={13} strokeWidth={2.5} fill="currentColor" />
                )}
                <span>
                  <b className="font-black tabular-nums">{stat.value}</b>{" "}
                  {stat.label}
                </span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {NAV_SECTIONS.map((item) => {
              const active = currentSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  style={
                    active
                      ? { backgroundColor: COLORS.ink, color: COLORS.lime }
                      : { backgroundColor: COLORS.surface, color: COLORS.ink }
                  }
                  className={`${pillButton} px-3.5 py-1.5 text-[10px]`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY & SPECIALTIES */}
      <SectionTitle
        id="philosophy"
        eyebrow="Our Philosophy"
        icon={Flame}
        lines={["Built on", "Purity & Craft"]}
      >
        <div
          style={{ backgroundColor: COLORS.surface }}
          className="rounded-[2.5rem] border-0 p-5 sm:p-8 md:p-10"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" role="tablist">
              {SPECIALTIES.map((item) => {
                const isSelected = item.id === activeSpecialty.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTab(item.id)}
                    style={
                      isSelected
                        ? { backgroundColor: COLORS.lime, color: COLORS.ink }
                        : { backgroundColor: COLORS.white, color: COLORS.ink }
                    }
                    className={`${pillButton} cursor-pointer px-4 py-2.5 text-xs`}
                  >
                    <UtensilsCrossed size={13} strokeWidth={2.4} />
                    {item.tab}
                  </button>
                );
              })}
            </div>

            <span
              style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
              className="rounded-full border-0 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest tabular-nums"
            >
              {activeSpecialty.prep}
            </span>
          </div>

          <div
            style={{ backgroundColor: COLORS.white }}
            className="grid gap-6 rounded-[2rem] border-0 p-6 md:grid-cols-12 md:items-center md:p-8"
          >
            <div className="space-y-3 md:col-span-7">
              <span
                style={{ backgroundColor: COLORS.red, color: COLORS.white }}
                className="inline-block rounded-full border-0 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider"
              >
                {activeSpecialty.badge}
              </span>
              <h3 className="text-2xl font-black uppercase leading-tight sm:text-3xl">
                {activeSpecialty.heading}
              </h3>
              <p className="font-body text-sm font-medium leading-relaxed opacity-85 sm:text-base">
                {activeSpecialty.description}
              </p>
            </div>

            <div className="space-y-2.5 md:col-span-5">
              {activeSpecialty.bullets.map((point) => (
                <div
                  key={point}
                  style={{ backgroundColor: COLORS.surface }}
                  className="flex items-center gap-3 rounded-2xl border-0 px-4 py-3"
                >
                  <CheckCircle2
                    size={16}
                    strokeWidth={2.5}
                    style={{ color: COLORS.red }}
                    className="shrink-0"
                  />
                  <span className="text-xs font-extrabold uppercase tracking-wide">
                    {point}
                  </span>
                </div>
              ))}

              <Link
                to="/Products"
                style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
                className={`${pillButton} min-h-12 w-full px-6 py-3 text-xs`}
              >
                <span>See {activeSpecialty.tab}</span>
                <ArrowRight size={14} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-3 md:gap-6">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                style={{ backgroundColor: COLORS.surface }}
                className="rounded-[2rem] border-0 p-6"
              >
                <div
                  style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-0"
                >
                  <Icon size={18} strokeWidth={2.2} />
                </div>
                <h3 className="mb-2 mt-5 text-lg font-black uppercase">
                  {val.title}
                </h3>
                <p className="font-body text-sm font-medium leading-relaxed opacity-85">
                  {val.body}
                </p>
              </div>
            );
          })}
        </div>
      </SectionTitle>

      {/* TEAM */}
      <SectionTitle
        id="team"
        eyebrow="Leadership"
        icon={Users}
        lines={["Meet Our", "Team"]}
      >
        <div
          style={{ backgroundColor: COLORS.surface }}
          className="rounded-[2.5rem] border-0 p-5 md:p-10"
        >
          <Staff />
        </div>
      </SectionTitle>

      {/* REVIEWS */}
      <SectionTitle
        id="reviews"
        eyebrow="Endorsements"
        icon={Star}
        lines={["Client", "Reviews"]}
      >
        <div
          style={{ backgroundColor: COLORS.surface }}
          className="rounded-[2.5rem] border-0 p-5 md:p-10"
        >
          <Testimonials />
        </div>
      </SectionTitle>

      {/* GALLERY */}
      <SectionTitle
        id="gallery"
        eyebrow="Gallery"
        icon={Flame}
        lines={["Inside The", "Kitchen"]}
      >
        <div
          style={{ backgroundColor: COLORS.surface }}
          className="rounded-[2.5rem] border-0 p-3 sm:p-4 md:p-6"
        >
          <Gallery />
        </div>
      </SectionTitle>

      {/* DISPATCH */}
      <SectionTitle
        id="dispatch"
        sectionRef={dispatchRef}
        eyebrow="Logistics"
        icon={Bike}
        lines={["Swift & Fresh", "Dispatch"]}
      >
        <div
          style={{ backgroundColor: COLORS.surface }}
          className="grid overflow-hidden rounded-[2.5rem] border-0 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:p-12 lg:col-span-7 lg:p-14">
            <div className="space-y-3">
              <span
                style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
                className="inline-flex items-center gap-2 rounded-full border-0 px-4 py-2 text-[11px] font-bold uppercase tracking-wide"
              >
                <Zap size={13} strokeWidth={2.5} />
                Fast {CITY} Delivery
              </span>
              <h3 className="flex flex-col text-4xl font-black uppercase leading-[0.88] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                <span>Hot &amp; Fresh</span>
                <span>To Your Doorstep</span>
              </h3>
              <p className="font-body max-w-xl text-sm font-medium leading-relaxed opacity-85 sm:text-base">
                Pick your area in {CITY} to check rider ETA and delivery fee.
              </p>
            </div>

            <div
              style={{ backgroundColor: COLORS.white }}
              className="rounded-[1.75rem] border-0 p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                <Navigation
                  size={14}
                  strokeWidth={2.5}
                  style={{ color: COLORS.red }}
                />
                <span>{CITY} Zones</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedZone(z.id)}
                    style={
                      z.id === activeZone.id
                        ? { backgroundColor: COLORS.lime, color: COLORS.ink }
                        : { backgroundColor: COLORS.surface, color: COLORS.ink }
                    }
                    className={`${pillButton} cursor-pointer px-3.5 py-2 text-[10px]`}
                  >
                    {z.name}
                  </button>
                ))}
              </div>

              <div
                style={{ backgroundColor: COLORS.ink, color: COLORS.white }}
                className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-0 px-4 py-3.5"
              >
                <span className="text-sm font-black uppercase">
                  {activeZone.name}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
                    className="rounded-full border-0 px-3 py-1 text-[11px] font-black uppercase tabular-nums"
                  >
                    {activeZone.eta}
                  </span>
                  <span
                    style={{ backgroundColor: "rgba(255,255,255,0.14)" }}
                    className="rounded-full border-0 px-3 py-1 text-[11px] font-black uppercase tabular-nums"
                  >
                    {activeZone.fee}
                  </span>
                </div>
              </div>
            </div>

            <ol className="space-y-2.5">
              {DISPATCH_STEPS.map((step, index) => {
                const Icon = step.icon;
                const isFinal = index === DISPATCH_STEPS.length - 1;
                return (
                  <li
                    key={step.title}
                    style={{ backgroundColor: COLORS.white }}
                    className="flex items-center justify-between gap-3 rounded-[1.5rem] border-0 p-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        style={{
                          backgroundColor: isFinal ? COLORS.lime : COLORS.ink,
                          color: isFinal ? COLORS.ink : COLORS.lime,
                        }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-0"
                      >
                        <Icon size={16} strokeWidth={2.5} />
                      </div>
                      <div>
                        <span className="block text-[10px] font-black uppercase tracking-widest opacity-60 tabular-nums">
                          {step.num}
                        </span>
                        <span className="text-sm font-extrabold uppercase tracking-wide">
                          {step.title}
                        </span>
                      </div>
                    </div>
                    <span
                      style={{ backgroundColor: COLORS.surface }}
                      className="shrink-0 rounded-full border-0 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest tabular-nums"
                    >
                      {step.timing}
                    </span>
                  </li>
                );
              })}
            </ol>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappZoneLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
                className={`${pillButton} min-h-12 px-6 py-3 text-xs`}
              >
                <span>Order to {activeZone.name.split(" ")[0]}</span>
                <ArrowRight size={14} strokeWidth={2.5} />
              </a>
              <a
                href={`tel:+${WHATSAPP}`}
                style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
                className={`${pillButton} min-h-12 px-6 py-3 text-xs`}
              >
                <Phone size={14} strokeWidth={2.5} />
                <span>Call Us</span>
              </a>
            </div>
          </div>

          <div
            style={{ backgroundColor: COLORS.ink }}
            className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[2rem] border-0 p-6 sm:p-8 md:min-h-[480px] lg:col-span-5 lg:m-3 lg:p-8"
          >
            <div
              style={{ backgroundColor: COLORS.red }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-96 sm:w-96"
            />
            <div className="relative z-20 flex items-center justify-between">
              <span
                style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
                className="rounded-full border-0 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest tabular-nums"
              >
                {activeZone.eta} ETA
              </span>
              <span
                style={{ color: COLORS.white }}
                className="text-[10px] font-black uppercase tracking-widest tabular-nums"
              >
                01 → 02 → 03
              </span>
            </div>
            <motion.img
              style={prefersReduced ? {} : { x: bikeOffset }}
              src={BikeImg}
              alt={`${BRAND} delivery rider`}
              loading="lazy"
              className="pointer-events-none relative z-10 my-auto w-full max-w-sm self-center object-contain sm:max-w-md"
            />
            <p
              style={{ color: COLORS.white }}
              className="relative z-20 text-xs font-extrabold uppercase tracking-wider"
            >
              {BRAND} Rider Fleet · {CITY}
            </p>
          </div>
        </div>
      </SectionTitle>

      {/* CONTACT */}
      <SectionTitle
        id="contact"
        eyebrow="Location"
        icon={MapPin}
        lines={["Direct", "Contact"]}
      >
        <div className="grid items-stretch gap-4 md:gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            {CONTACT_DETAILS.map((row) => {
              const Icon = row.icon;
              const Wrapper = row.href ? "a" : "div";
              return (
                <Wrapper
                  key={row.label}
                  {...(row.href ? { href: row.href } : {})}
                  style={{ backgroundColor: COLORS.surface, color: COLORS.ink }}
                  className="group flex items-center gap-4 rounded-[2rem] border-0 p-5 transition-transform duration-200 hover:scale-[1.01] focus-visible:outline-none md:p-6"
                >
                  <div
                    style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-0"
                  >
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-body mb-1 text-[10px] font-bold uppercase tracking-widest opacity-70">
                      {row.label}
                    </p>
                    <p className="text-sm font-extrabold leading-tight tabular-nums md:text-base">
                      {row.value}
                    </p>
                  </div>
                  {row.href && (
                    <ArrowRight
                      size={16}
                      strokeWidth={2.5}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  )}
                </Wrapper>
              );
            })}

            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: COLORS.lime, color: COLORS.ink }}
              className="flex items-center justify-between gap-4 rounded-[2rem] border-0 p-5 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none md:p-6"
            >
              <div>
                <p className="font-body mb-1 text-[10px] font-extrabold uppercase tracking-widest">
                  Fastest way to order
                </p>
                <p className="text-lg font-black uppercase tracking-tight md:text-xl">
                  Chat on WhatsApp
                </p>
              </div>
              <span
                style={{ backgroundColor: COLORS.ink, color: COLORS.lime }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-0"
              >
                <ArrowRight size={18} strokeWidth={2.5} />
              </span>
            </a>
          </div>

          <div
            style={{ backgroundColor: COLORS.surface }}
            className="aspect-[4/3] overflow-hidden rounded-[2.5rem] border-0 p-2 lg:aspect-auto lg:h-full lg:min-h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps?q=Gulu,Uganda&output=embed"
              className="h-full w-full rounded-[2rem] border-0"
              loading="lazy"
              title={`${BRAND} ${CITY} location`}
            />
          </div>
        </div>
      </SectionTitle>

      {/* FOOTER */}
      <footer
        style={{ backgroundColor: COLORS.white, color: COLORS.ink }}
        className="border-0 px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 sm:px-6 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-widest opacity-85 sm:flex-row">
          <p>
            © {currentYear} {BRAND} · {TAGLINE} · All rights reserved.
          </p>
          <Link
            to="/returnPolicy"
            className="rounded-full border-0 px-3 py-2.5 transition-colors hover:text-[#E11D1D] focus-visible:outline-none"
          >
            Return Policy
          </Link>
        </div>
      </footer>
    </div>
  );
}