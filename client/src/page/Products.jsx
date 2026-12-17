import React, { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Star,
  Clock,
  ShieldCheck,
  Minus,
  Plus,
  X,
  ShoppingBasket,
  ArrowRight,
  Beef,
  Drumstick,
  Sandwich,
  Pizza as PizzaIcon,
  Trash2,
  Utensils,
  Check,
  Flame,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useCart } from "../components/cart/CartContext";

// ASSETS
import PizzaImg from "../assets/pizza(17).png";
import FreshPork from "../assets/freshporke.png";
import Porkies from "../assets/PremiumPlate.png";
import PorkStake from "../assets/ChatGPT Image Jun 18, 2026, 03_34_25 PM.png";
import BurgerImg from "../assets/Burger.png";
import ChickenImg from "../assets/fullchicken.png";

/* ───────────── CONFIG + DESIGN TOKENS ───────────── */
const WHATSAPP_NUMBER = "256771682802";
const BRAND_NAME = "Greenpork";
const SLOGAN = "Eat Fresh. Live Happy";
const CITY = "Gulu City";
const FREE_DELIVERY_THRESHOLD = 50000;
const DELIVERY_FEE = 5000;
const TAX_RATE = 0.18;
const AUTOPLAY_MS = 5500;

const PALETTE = {
  red: "#E11D1D",
  lime: "#D9FF00",
  deep: "#2E0101",
  ink: "#111111",
  surface: "#F5F5F5",
  white: "#FFFFFF",
  success: "#059669",
};

/* ───────────── HELPERS ───────────── */
const fmt = (v) => Number(v).toLocaleString();
const cx = (...classes) => classes.filter(Boolean).join(" ");

function savePct(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

function getTotals(cartItems) {
  const totalItems = cartItems.reduce((s, i) => s + (i.quantity || 1), 0);
  const subtotal = cartItems.reduce((s, i) => s + i.price * (i.quantity || 1), 0);
  const tax = Math.round(subtotal * TAX_RATE);
  const shipping =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  return { totalItems, subtotal, tax, shipping, total: subtotal + tax + shipping };
}

function buildWhatsAppUrl(items, t) {
  const lines = items.map(
    (it, i) =>
      `${i + 1}. ${it.name} x${it.quantity} - ${fmt(it.price * it.quantity)} UGX`
  );
  const message = [
    `Hello ${BRAND_NAME} (${SLOGAN}), I would like to place an order:`,
    "",
    ...lines,
    "",
    `Subtotal: ${fmt(t.subtotal)} UGX`,
    `Tax (${TAX_RATE * 100}%): ${fmt(t.tax)} UGX`,
    `Delivery: ${t.shipping === 0 ? "FREE" : `${fmt(t.shipping)} UGX`}`,
    `*Total: ${fmt(t.total)} UGX*`,
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const EASE = [0.16, 1, 0.3, 1];
const SPRING = { type: "spring", stiffness: 220, damping: 26 };

const hoverTap = (hover = 1.04, tap = 0.96) => ({
  whileHover: { scale: hover },
  whileTap: { scale: tap },
  transition: SPRING,
});

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20, filter: "blur(6px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: EASE, delay },
  },
  exit: {
    opacity: 0,
    y: -12,
    filter: "blur(6px)",
    transition: { duration: 0.25 },
  },
});

const imageVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir === "right" ? 90 : -90,
    scale: 0.72,
    rotate: dir === "right" ? -8 : 8,
    filter: "blur(10px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir === "right" ? -70 : 70,
    scale: 0.8,
    rotate: dir === "right" ? 6 : -6,
    filter: "blur(10px)",
    transition: { duration: 0.4 },
  }),
};

/* Shared class strings */
const WORD_STYLE =
  "font-display flex flex-col font-black uppercase tracking-[-0.04em]";
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current";
const roundBtn = "flex cursor-pointer items-center justify-center rounded-full border-0";
const pillClass =
  "flex items-center gap-1.5 sm:gap-2 rounded-full border-0 px-3.5 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wide";
const ctrlBtn =
  "flex h-11 items-center justify-center gap-2 rounded-full border-0 text-[11px] font-extrabold uppercase tracking-wide md:h-10 md:text-xs";
const lightBtn = "bg-[#F5F5F5] text-[#111111] transition-colors hover:bg-[#EFEFEF]";

/* ───────────── DATA ───────────── */
const lightLine = "rgba(255,255,255,0.45)";
const darkLine = "rgba(17,17,17,0.35)";

const THEMES = {
  ink: {
    bg: PALETTE.ink,
    word: PALETTE.red,
    fg: PALETTE.white,
    line: lightLine,
    glass: "rgba(255,255,255,0.14)",
    bubble: PALETTE.red,
    accent: PALETTE.lime,
    accentText: PALETTE.ink,
  },
  red: {
    bg: PALETTE.red,
    word: "#FFC2B3",
    fg: PALETTE.white,
    line: lightLine,
    glass: "rgba(17,17,17,0.28)",
    bubble: PALETTE.ink,
    accent: PALETTE.lime,
    accentText: PALETTE.ink,
  },
  deep: {
    bg: PALETTE.deep,
    word: "#7A0F0F",
    fg: PALETTE.white,
    line: lightLine,
    glass: "rgba(255,255,255,0.14)",
    bubble: PALETTE.red,
    accent: PALETTE.lime,
    accentText: PALETTE.ink,
  },
  lime: {
    bg: PALETTE.lime,
    word: "#C4E600",
    fg: PALETTE.ink,
    line: darkLine,
    glass: "rgba(17,17,17,0.10)",
    bubble: PALETTE.red,
    accent: PALETTE.ink,
    accentText: PALETTE.lime,
  },
  white: {
    bg: PALETTE.white,
    word: PALETTE.surface,
    fg: PALETTE.ink,
    line: "rgba(17,17,17,0.25)",
    glass: PALETTE.surface,
    bubble: PALETTE.red,
    accent: PALETTE.lime,
    accentText: PALETTE.ink,
  },
};

const ITEMS = [
  {
    id: 1,
    short: "Burger",
    words: ["CHEESY", "BURGER"],
    category: "burgers",
    name: "Angus Beef Burger",
    image: BurgerImg,
    price: 10000,
    oldPrice: 12000,
    rating: 4.9,
    cookTime: "10 min",
    description:
      "Juicy grilled beef patty with crisp lettuce, double melted cheddar, and our signature smoked pepper sauce.",
    tags: ["100% Angus", "Extra Cheese"],
    ...THEMES.ink,
  },
  /* {
    id: 2,
    short: "Skewers",
    words: ["SMOKY", "PORK"],
    category: "skewers",
    name: "Wood-Fired Pork Skewers",
    image: Porkies,
    price: 15000,
    oldPrice: 18000,
    rating: 4.9,
    cookTime: "12 min",
    description:
      "Succulent, spice-rubbed pork skewers charred over wood fire. Served with fried cassava, kachumbari, and chili dip.",
    tags: ["Extra Cassava", "Farm Fresh"],
    ...THEMES.red,
  }, */
  {
    id: 3,
    short: "Special",
    words: ["ROASTED", "PORK"],
    category: "pork",
    name: "Crispy Pork Belly Roast",
    image: PorkStake,
    price: 6000,
    oldPrice: 8000,
    rating: 4.9,
    cookTime: "15 min",
    description:
      "Crispy skin, tender slow-roasted pork cuts with seasoned cassava strips, fresh salads, and grilled chapati.",
    tags: ["Slow Roasted", "Wood Fired"],
    ...THEMES.red,
  },
  {
    id: 4,
    short: "Pizza",
    words: ["FIRED", "PIZZA"],
    category: "pizza",
    name: "Chicken & Pork Fusion Pizza",
    image: PizzaImg,
    price: 15000,
    oldPrice: 18000,
    rating: 4.8,
    cookTime: "18 min",
    description:
      "Hand-stretched dough topped with pulled wood-fired pork chunks, seasoned chicken slices, and fresh mozzarella.",
    tags: ["Stone-Baked", "Mozzarella"],
    ...THEMES.lime,
  },
  {
    id: 5,
    short: "Chicken",
    words: ["GOLDEN", "CHICKEN"],
    category: "chicken",
    name: "Fire-Roasted Whole Chicken",
    image: ChickenImg,
    price: 55000,
    oldPrice: 78000,
    rating: 4.9,
    cookTime: "25 min",
    description:
      "Farm-fresh whole chicken marinated for 24 hours in Ugandan herbs and roasted over charcoal until golden.",
    tags: ["Fire Roasted", "Farm Fresh"],
    ...THEMES.white,
  },
  {
    id: 6,
    short: "Raw Pork",
    words: ["FARM", "FRESH"],
    category: "raw",
    name: "Fresh Pork Cuts (1kg)",
    image: FreshPork,
    price: 16000,
    oldPrice: 20000,
    rating: 4.9,
    cookTime: "Ready to cook",
    description:
      "Hygienically packaged and vacuum-sealed raw pork chops and ribs straight from certified organic farms.",
    tags: ["100% Organic", "Hygienic"],
    ...THEMES.ink,
  },
];

const SPOTLIGHT_ITEMS = ITEMS.slice(0, 5);

const CATEGORIES = [
  { key: "all", label: "All Items", icon: Utensils },
  { key: "pork", label: "Roasted Pork", icon: Beef },
  { key: "skewers", label: "Pork Skewers", icon: Beef },
  { key: "chicken", label: "Roasted Chicken", icon: Drumstick },
  { key: "burgers", label: "Burgers", icon: Sandwich },
  { key: "pizza", label: "Stone Pizza", icon: PizzaIcon },
  { key: "raw", label: "Raw Pork Cuts", icon: ShieldCheck },
];

const categoryLabel = (key) => CATEGORIES.find((c) => c.key === key)?.label;

/* ───────────── SHARED HOOKS + PIECES ───────────── */

// A short-lived "true" used for confirmations like "Added"
function useFlash(ms = 1500) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!on) return;
    const timer = setTimeout(() => setOn(false), ms);
    return () => clearTimeout(timer);
  }, [on, ms]);

  return [on, () => setOn(true), () => setOn(false)];
}

// Quantity + "Added" state for any product with an order button
function useOrder(product, onAdd) {
  const [qty, setQty] = useState(1);
  const [added, flash, resetFlash] = useFlash();

  useEffect(() => {
    setQty(1);
    resetFlash();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  function order() {
    if (!product) return;
    onAdd(product, qty);
    flash();
  }

  return { qty, setQty, added, order };
}

function Stepper({ value, onMinus, onPlus, btnClass, iconSize = 13, className }) {
  return (
    <div className={cx("flex items-center", className)}>
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={onMinus}
        className={cx(roundBtn, focusRing, btnClass)}
      >
        <Minus size={iconSize} strokeWidth={3} />
      </button>
      <span
        aria-live="polite"
        className="font-display w-6 text-center text-xs font-black tabular-nums"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={onPlus}
        className={cx(roundBtn, focusRing, btnClass)}
      >
        <Plus size={iconSize} strokeWidth={3} />
      </button>
    </div>
  );
}

function FloatTag({ children, bg, color = PALETTE.white, className, ...motionProps }) {
  return (
    <motion.div
      className={cx(
        "font-display pointer-events-none absolute z-20 border-0 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wide sm:px-4 sm:py-2 sm:text-[11px] lg:text-xs",
        className
      )}
      style={{ backgroundColor: bg, color }}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}

// Cook time + rating pills, with optional extras (price, discount…)
function MetaPills({ item, className, children }) {
  const outline = {
    boxShadow: `inset 0 0 0 1px ${item.line}`,
    color: item.fg,
  };
  return (
    <div className={cx("font-display flex flex-wrap items-center gap-1.5 sm:gap-3", className)}>
      {children}
      <span className={pillClass} style={outline}>
        <Clock size={13} strokeWidth={2.5} /> {item.cookTime}
      </span>
      <span className={pillClass} style={outline}>
        <Star size={13} strokeWidth={2.5} fill="currentColor" /> {item.rating}
      </span>
    </div>
  );
}

/* ───────────── FULL-SCREEN PRODUCT MODAL ───────────── */
function ProductModal({ product, isLiked, onLike, onClose, onAddToCart }) {
  const { qty, setQty, added, order } = useOrder(product, onAddToCart);

  useEffect(() => {
    if (!product) return;

    const onKeyDown = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const discount = savePct(product.price, product.oldPrice);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 grid h-[100dvh] w-screen overflow-y-auto bg-[#FFFFFF] text-[#111111] lg:grid-cols-12 lg:overflow-hidden"
    >
      {/* Left: product stage */}
      <div
        className="relative flex min-h-[52dvh] flex-col justify-between overflow-hidden p-5 sm:p-8 lg:col-span-7 lg:h-[100dvh] lg:min-h-0 lg:p-12"
        style={{ backgroundColor: product.bg, color: product.fg }}
      >
        <div
          aria-hidden="true"
          className={cx(
            WORD_STYLE,
            "pointer-events-none absolute inset-0 items-center justify-center text-center leading-[0.82]"
          )}
          style={{ color: product.word, fontSize: "clamp(4rem, 15vw, 13rem)" }}
        >
          <span>{product.words[0]}</span>
          <span>{product.words[1]}</span>
        </div>

        <div className="relative z-10 min-h-[2.25rem]">
          {discount > 0 && (
            <span
              className="font-display rounded-full px-4 py-2 text-[11px] font-black uppercase tracking-wide"
              style={{ backgroundColor: product.accent, color: product.accentText }}
            >
              Save {discount}%
            </span>
          )}
        </div>

        <div className="relative z-10 my-auto flex flex-1 items-center justify-center py-4">
          <motion.img
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            src={product.image}
            alt={product.name}
            className="h-64 w-auto max-w-[95%] object-contain lg:h-[76vh]"
          />
          <FloatTag
            bg={product.bubble}
            className="bottom-2 left-1 -rotate-3 rounded-2xl sm:left-4 lg:bottom-4 lg:left-6"
          >
            {product.tags[0]}
          </FloatTag>
          <FloatTag
            bg={product.accent}
            color={product.accentText}
            className="right-1 top-2 rotate-3 rounded-full sm:right-4 lg:right-6 lg:top-4"
          >
            {product.tags[1]}
          </FloatTag>
        </div>

        <MetaPills item={product} className="relative z-10">
          {discount > 0 && (
            <span
              className={pillClass}
              style={{ backgroundColor: product.accent, color: product.accentText }}
            >
              Was {fmt(product.oldPrice)} UGX
            </span>
          )}
        </MetaPills>
      </div>

      {/* Right: details + order */}
      <div className="flex flex-col justify-between bg-[#FFFFFF] p-5 sm:p-8 lg:col-span-5 lg:h-[100dvh] lg:overflow-y-auto lg:p-12">
        <div>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={isLiked}
              onClick={() => onLike(product.id)}
              className={cx(
                roundBtn,
                focusRing,
                "h-11 w-11 bg-[#F5F5F5] transition-colors hover:bg-[#D9FF00]"
              )}
            >
              <Heart
                size={17}
                strokeWidth={2.25}
                className={isLiked ? "fill-[#E11D1D] text-[#E11D1D]" : "text-[#111111]"}
              />
            </button>

            <button
              type="button"
              autoFocus
              aria-label="Close"
              onClick={onClose}
              className={cx(
                roundBtn,
                focusRing,
                "fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-20 h-11 w-11 bg-[#111111] text-[#FFFFFF] ring-2 ring-[#FFFFFF] transition-opacity hover:opacity-85 lg:static"
              )}
            >
              <X size={18} strokeWidth={2.5} />
            </button>
          </div>

          <h2
            id="product-modal-title"
            className="font-display mt-6 text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] sm:text-5xl"
          >
            {product.name}
          </h2>

          <p className="font-body mt-5 max-w-prose text-sm font-medium leading-relaxed text-[#2A2A2A] sm:text-base">
            {product.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#F5F5F5] p-4">
              <span className="font-display block text-[10px] font-bold uppercase tracking-wider text-[#4A4A4A]">
                Prep / Status
              </span>
              <span className="font-display mt-1 block text-base font-black uppercase">
                {product.cookTime}
              </span>
            </div>
            <div className="rounded-2xl bg-[#F5F5F5] p-4">
              <span className="font-display block text-[10px] font-bold uppercase tracking-wider text-[#4A4A4A]">
                Customer Rating
              </span>
              <span className="font-display mt-1 inline-flex items-center gap-1.5 text-base font-black">
                <Star size={14} strokeWidth={0} fill={PALETTE.red} />
                {product.rating} / 5.0
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-[#F5F5F5] p-5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#4A4A4A]">
                Unit Price
              </span>
              <div className="flex items-baseline gap-2.5">
                {discount > 0 && (
                  <span className="text-xs font-semibold tabular-nums text-[#4A4A4A] line-through">
                    {fmt(product.oldPrice)} UGX
                  </span>
                )}
                <span className="font-display text-2xl font-black tabular-nums">
                  {fmt(product.price)} UGX
                </span>
              </div>
            </div>
            <p className="font-body mt-2 text-xs font-medium text-[#4A4A4A]">
              Freshly prepared in {CITY} · {BRAND_NAME}
            </p>
          </div>
        </div>

        <div className="sticky bottom-0 z-10 -mx-5 mt-8 flex flex-col gap-3 bg-[#FFFFFF] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:-mx-8 sm:flex-row sm:items-center sm:px-8 lg:static lg:mx-0 lg:p-0">
          <Stepper
            value={qty}
            onMinus={() => setQty(Math.max(1, qty - 1))}
            onPlus={() => setQty(qty + 1)}
            iconSize={15}
            btnClass="h-9 w-9 bg-[#FFFFFF] text-[#111111]"
            className="h-14 justify-between rounded-2xl bg-[#F5F5F5] px-4 sm:w-40"
          />

          <motion.button
            type="button"
            onClick={order}
            {...hoverTap(1.02, 0.98)}
            className={cx(
              "font-display flex h-14 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-2xl border-0 px-6 text-xs font-black uppercase tracking-wider sm:text-sm",
              focusRing
            )}
            style={{
              backgroundColor: added ? PALETTE.success : PALETTE.lime,
              color: added ? PALETTE.white : PALETTE.ink,
            }}
          >
            {added ? <Check size={18} strokeWidth={3} /> : <ShoppingBasket size={18} strokeWidth={2.5} />}
            <span className="tabular-nums">
              {added ? "Added to Order" : `Order now · ${fmt(product.price * qty)} UGX`}
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ───────────── HERO / SPOTLIGHT BANNER ───────────── */
function ArrowBtn({ label, onClick, Icon, slide, className }) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      {...hoverTap(1.1, 0.9)}
      className={cx(roundBtn, focusRing, className)}
      style={{ backgroundColor: slide.glass, color: slide.fg }}
    >
      <Icon size={18} strokeWidth={2.5} />
    </motion.button>
  );
}

function SpotlightBanner({
  slide,
  direction,
  current,
  total,
  onPrev,
  onNext,
  onGoTo,
  onAddToCart,
  onViewDetails,
  setIsPaused,
}) {
  const { qty, setQty, added, order } = useOrder(slide, onAddToCart);
  const touchStartX = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const discount = savePct(slide.price, slide.oldPrice);
  const outline = { boxShadow: `inset 0 0 0 1px ${slide.line}`, color: slide.fg };

  function handleTouchEnd(e) {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < 45) return;
    if (diff < 0) onNext();
    else onPrev();
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured gallery"
      className="relative flex min-h-[100dvh] w-full select-none flex-col justify-between overflow-x-clip px-4 pt-24 pb-[max(1.25rem,env(safe-area-inset-bottom))] transition-colors duration-700 sm:px-6 md:min-h-[100dvh] md:overflow-hidden md:pb-6 lg:px-12"
      style={{ backgroundColor: slide.bg }}
      // Pause while a mouse is over it, or while a control has focus (e.g. changing quantity)
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setIsPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slide counter */}
      <div className="relative z-20 flex w-full justify-end md:justify-center">
        <span
          className="font-display rounded-full px-3 py-2 text-[10px] font-extrabold tabular-nums tracking-wider"
          style={{ backgroundColor: slide.glass, color: slide.fg }}
        >
          {String(current + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Stage */}
      <div
        className="relative z-10 my-auto flex min-h-0 flex-1 flex-col items-center justify-center py-2 md:flex-row md:py-0"
        aria-live="polite"
      >
        <AnimatePresence mode="wait">
          <motion.h1
            key={`words-${slide.id}`}
            {...fadeUp(0.05)}
            className={cx(
              WORD_STYLE,
              "pointer-events-none absolute inset-x-0 top-12 items-start text-left leading-[0.84] md:inset-0 md:items-center md:justify-center md:text-center md:leading-[0.82]"
            )}
            style={{ color: slide.word, fontSize: "clamp(3.35rem, 18vw, 16rem)" }}
          >
            <span>{slide.words[0]}</span>
            <span>{slide.words[1]}</span>
          </motion.h1>
        </AnimatePresence>

        <div className="relative flex w-full flex-1 items-center justify-center pt-6 md:h-full md:pt-0">
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={slide.id}
              custom={direction}
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative z-10 flex h-[41dvh] max-h-[400px] w-full items-center justify-center sm:h-[45dvh] sm:max-h-[450px] md:h-[50dvh] md:max-h-none lg:h-[60dvh]"
            >
              <motion.img
                src={slide.image}
                alt={slide.name}
                animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none h-full max-w-[92vw] object-contain md:max-w-[80vw] lg:max-w-[48rem]"
              />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <FloatTag
              key={`bubble-${slide.id}`}
              bg={slide.bubble}
              {...fadeUp(0.3)}
              className="bottom-2 left-1 -rotate-3 rounded-2xl sm:left-4 md:bottom-[14%] md:left-[8%] lg:bottom-[18%] lg:left-[22%] lg:px-5 lg:py-2.5 lg:text-sm"
            >
              {slide.tags[0]}
            </FloatTag>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <FloatTag
              key={`badge-${slide.id}`}
              bg={slide.accent}
              color={slide.accentText}
              {...fadeUp(0.4)}
              className="right-1 top-8 rotate-3 rounded-full sm:right-4 md:right-[8%] md:top-[52%] md:rotate-0 lg:right-[22%] lg:top-[55%] lg:px-5 lg:py-2.5 lg:text-sm"
            >
              {slide.tags[1]}
            </FloatTag>
          </AnimatePresence>
        </div>

        <ArrowBtn
          label="Previous"
          onClick={onPrev}
          Icon={ChevronLeft}
          slide={slide}
          className="absolute left-0 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 md:flex lg:h-11 lg:w-11"
        />
        <ArrowBtn
          label="Next"
          onClick={onNext}
          Icon={ChevronRight}
          slide={slide}
          className="absolute right-0 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 md:flex lg:h-11 lg:w-11"
        />
      </div>

      {/* Controls */}
      <div className="relative z-20 mx-auto flex w-full max-w-lg flex-col items-center gap-2.5 md:max-w-none md:gap-3">
        <div className="flex w-full flex-col gap-2.5 md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-3">
          <MetaPills item={slide} className="w-full md:contents">
            {discount > 0 && (
              <span
                className={pillClass}
                style={{ backgroundColor: slide.accent, color: slide.accentText }}
              >
                Save {discount}%
                <s className="font-semibold tabular-nums opacity-65">
                  {fmt(slide.oldPrice * qty)}
                </s>
              </span>
            )}
          </MetaPills>

          <div
            className="font-display flex w-full items-center gap-1.5 md:contents"
            style={{ color: slide.fg }}
          >
            <Stepper
              value={qty}
              onMinus={() => setQty(Math.max(1, qty - 1))}
              onPlus={() => setQty(qty + 1)}
              btnClass="h-9 w-9"
              className="h-11 shrink-0 rounded-full px-1.5 md:h-10"
            />

            <motion.button
              type="button"
              onClick={order}
              {...hoverTap()}
              className={cx(ctrlBtn, "flex-1 px-4 md:flex-none", focusRing)}
              style={{
                backgroundColor: added ? PALETTE.success : slide.accent,
                color: added ? PALETTE.white : slide.accentText,
              }}
            >
              {added ? <Check size={14} strokeWidth={3} /> : <ShoppingBasket size={14} strokeWidth={2.5} />}
              <span className="truncate tabular-nums">
                {added ? "Added" : `Order · ${fmt(slide.price * qty)} UGX`}
              </span>
            </motion.button>

            <motion.button
              type="button"
              aria-label={`View ${slide.name} details`}
              onClick={() => onViewDetails(slide)}
              {...hoverTap()}
              className={cx(ctrlBtn, "w-11 shrink-0 md:w-auto md:px-4", focusRing)}
              style={outline}
            >
              <span className="hidden md:inline">Details</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </motion.button>
          </div>
        </div>

        {/* Slide picker */}
        <div className="flex w-full items-center gap-1.5 md:w-auto">
          <ArrowBtn
            label="Previous"
            onClick={onPrev}
            Icon={ChevronLeft}
            slide={slide}
            className="h-11 w-11 shrink-0 md:hidden"
          />

          <div
            role="tablist"
            aria-label="Choose a dish"
            className="font-display grid flex-1 grid-cols-5 gap-1 md:flex md:flex-initial md:items-center md:justify-center md:gap-2"
          >
            {SPOTLIGHT_ITEMS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === current}
                onClick={() => onGoTo(i)}
                className={cx(
                  "cursor-pointer truncate rounded-full border-0 px-1.5 py-3 text-center text-[10px] font-bold uppercase tracking-wide transition-colors duration-300 sm:text-[10px] md:px-3.5 md:py-1.5",
                  focusRing
                )}
                style={
                  i === current
                    ? { backgroundColor: slide.fg, color: slide.bg }
                    : { backgroundColor: "transparent", boxShadow: `inset 0 0 0 1px ${slide.line}`, color: slide.fg }
                }
              >
                {item.short}
              </button>
            ))}
          </div>

          <ArrowBtn
            label="Next"
            onClick={onNext}
            Icon={ChevronRight}
            slide={slide}
            className="h-11 w-11 shrink-0 md:hidden"
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────── PRODUCT CARD ───────────── */
function ProductCard({ item, cartCount, isLiked, onAdd, onLike, onView }) {
  const discount = savePct(item.price, item.oldPrice);
  const [added, flash] = useFlash(1200);

  function handleAdd() {
    onAdd(item, 1);
    flash();
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } }}
      className="group relative flex w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-[#F5F5F5] sm:rounded-3xl"
    >
      <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-20 flex items-start justify-between gap-2 sm:inset-x-3.5 sm:top-3.5">
        {discount > 0 ? (
          <span className="font-display rounded-full bg-[#E11D1D] px-2 py-0.5 text-[9px] font-black uppercase tracking-wide text-[#FFFFFF] sm:px-2.5 sm:py-1 sm:text-[10px]">
            Save {discount}%
          </span>
        ) : (
          <span />
        )}

        <button
          type="button"
          aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={isLiked}
          onClick={() => onLike(item.id)}
          className={cx(
            roundBtn,
            "pointer-events-auto h-10 w-10 shrink-0 bg-[#FFFFFF] text-[#111111] transition-transform hover:scale-105 active:scale-95",
            focusRing
          )}
        >
          <Heart
            size={15}
            strokeWidth={2.25}
            className={isLiked ? "fill-[#E11D1D] text-[#E11D1D]" : "transition-colors"}
          />
        </button>
      </div>

      <button
        type="button"
        aria-label={`View ${item.name} details`}
        onClick={() => onView(item)}
        className={cx(
          "relative flex aspect-square w-full cursor-pointer items-center justify-center overflow-hidden border-0 bg-[#F5F5F5] p-4 text-[#111111] transition-colors duration-300 group-hover:bg-[#EFEFEF] sm:aspect-[4/3] sm:p-6",
          focusRing
        )}
      >
        <img
          src={item.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="relative z-10 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />

        <div className="absolute inset-x-2.5 bottom-2.5 z-20 flex flex-wrap items-center gap-1 sm:inset-x-3.5 sm:bottom-3 sm:gap-1.5">
          <span
            className="font-display max-w-full truncate rounded-lg px-2 py-0.5 text-[8px] font-black uppercase tracking-wide text-[#FFFFFF] sm:rounded-xl sm:px-2.5 sm:py-1 sm:text-[9px]"
            style={{ backgroundColor: item.bubble }}
          >
            {item.tags[0]}
          </span>
          <span
            className="font-display hidden max-w-full truncate rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wide sm:inline-block"
            style={{ backgroundColor: item.accent, color: item.accentText }}
          >
            {item.tags[1]}
          </span>
        </div>
      </button>

      <div className="flex flex-grow flex-col justify-between p-3 sm:p-5">
        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex items-center justify-between gap-1.5">
            <span className="font-display truncate text-[9px] font-bold uppercase tracking-wider text-[#4A4A4A] sm:text-[10px]">
              {categoryLabel(item.category)} · {CITY}
            </span>
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#111111] px-1.5 py-0.5 text-[#FFFFFF] sm:px-2">
              <Star size={10} strokeWidth={0} fill={PALETTE.lime} />
              <span className="font-display text-[9px] font-black sm:text-[10px]">
                {item.rating}
              </span>
            </div>
          </div>

          <h3 className="font-display line-clamp-2 text-[13px] font-black uppercase leading-snug tracking-tight sm:text-base">
            <button
              type="button"
              onClick={() => onView(item)}
              className={cx(
                "cursor-pointer border-0 bg-transparent p-0 text-left uppercase text-[#111111] transition-colors hover:text-[#E11D1D]",
                focusRing
              )}
            >
              {item.name}
            </button>
          </h3>

          <p className="font-body line-clamp-2 hidden text-xs font-medium leading-relaxed text-[#2A2A2A] sm:block">
            {item.description}
          </p>
        </div>

        <div className="mt-3 flex items-end justify-between gap-1.5 pt-2 sm:mt-4 sm:pt-3">
          <div className="min-w-0">
            {discount > 0 && (
              <span className="block truncate text-[10px] font-semibold text-[#4A4A4A] line-through sm:text-[11px]">
                {fmt(item.oldPrice)} UGX
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="font-display truncate text-[15px] font-black tracking-tight sm:text-xl">
                {fmt(item.price)}
              </span>
              <span className="font-display shrink-0 text-[9px] font-bold uppercase text-[#4A4A4A] sm:text-[10px]">
                UGX
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {cartCount > 0 && (
              <span
                title="In your bag"
                className="font-display flex h-7 min-w-[1.75rem] items-center justify-center rounded-full bg-[#D9FF00] px-1.5 text-[11px] font-black text-[#111111] sm:h-8 sm:min-w-[2rem] sm:text-xs"
              >
                {cartCount}
              </span>
            )}

            <motion.button
              type="button"
              aria-label={`Add ${item.name} to bag`}
              onClick={handleAdd}
              {...hoverTap(1.08, 0.92)}
              className={cx(roundBtn, "h-10 w-10", focusRing)}
              style={{
                backgroundColor: added ? PALETTE.success : PALETTE.ink,
                color: added ? PALETTE.white : PALETTE.lime,
              }}
            >
              {added ? <Check size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={2.75} />}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ───────────── FLOATING CART ───────────── */
function CartLine({ item, onAdd, onDecrease, onRemove }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <img
        src={item.image}
        alt={item.name}
        className="h-12 w-12 flex-shrink-0 rounded-xl bg-[#F5F5F5] object-contain p-1"
      />
      <div className="min-w-0 flex-grow">
        <h4 className="font-display truncate text-xs font-black uppercase text-[#111111]">
          {item.name}
        </h4>
        <span className="text-[11px] font-semibold text-[#4A4A4A]">
          {fmt(item.price)} UGX
        </span>
      </div>

      <div className="flex flex-shrink-0 items-center gap-1">
        <Stepper
          value={item.quantity}
          onMinus={() => onDecrease(item.id)}
          onPlus={() => onAdd(item, 1)}
          iconSize={10}
          btnClass={cx("h-9 w-9", lightBtn)}
          className="text-[#111111]"
        />
        <button
          type="button"
          aria-label={`Remove ${item.name}`}
          onClick={() => onRemove(item.id)}
          className={cx(roundBtn, focusRing, "ml-1 h-9 w-9 text-[#E11D1D] hover:bg-[#F5F5F5]")}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}

function FloatingPillCart({ cartItems, totals, onAdd, onDecrease, onRemove }) {
  const [expanded, setExpanded] = useState(false);
  const { totalItems, subtotal, tax, shipping, total } = totals;
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const lastImage = cartItems.length > 0 ? cartItems[cartItems.length - 1].image : null;

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e) => e.key === "Escape" && setExpanded(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  const rows = [
    ["Subtotal", `${fmt(subtotal)} UGX`],
    [`Tax (${TAX_RATE * 100}%)`, `${fmt(tax)} UGX`],
    ["Delivery", shipping === 0 ? "FREE" : `${fmt(shipping)} UGX`],
  ];

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:right-6">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={SPRING}
            className="mb-3 flex max-h-[75dvh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl bg-[#FFFFFF] text-[#111111] sm:mb-4 sm:w-96 sm:max-w-none"
          >
            <div className="flex items-center justify-between bg-[#111111] p-4 text-[#FFFFFF]">
              <div className="flex items-center gap-2">
                <ShoppingBasket size={18} strokeWidth={2.5} style={{ color: PALETTE.lime }} />
                <span className="font-display text-sm font-black uppercase tracking-wide">
                  Your Order ({totalItems})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className={cx(
                  "font-display cursor-pointer rounded-full border-0 bg-[#FFFFFF]/15 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/25",
                  focusRing
                )}
              >
                Close
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="p-8 text-center">
                <p className="font-display text-sm font-black uppercase">Your bag is empty</p>
                <p className="font-body mt-1 text-xs font-medium text-[#4A4A4A]">
                  Add pork, burgers, pizza, or chicken to start an order.
                </p>
              </div>
            ) : (
              <>
                <div className="bg-[#F5F5F5] px-4 py-3 text-[11px] font-semibold">
                  <p>
                    {remaining === 0 ? (
                      <span className="font-bold">Unlocked free {CITY} delivery</span>
                    ) : (
                      <>
                        Add <strong className="font-black">{fmt(remaining)} UGX</strong> for free delivery
                      </>
                    )}
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#FFFFFF]">
                    <div
                      className="h-full rounded-full bg-[#111111] transition-all duration-500"
                      style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%` }}
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-4">
                  {cartItems.map((item) => (
                    <CartLine
                      key={item.id}
                      item={item}
                      onAdd={onAdd}
                      onDecrease={onDecrease}
                      onRemove={onRemove}
                    />
                  ))}
                </div>

                <div className="space-y-2 bg-[#F5F5F5] p-4">
                  {rows.map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between text-xs font-medium text-[#4A4A4A]">
                      <span>{label}</span>
                      <span className="font-bold tabular-nums text-[#111111]">{value}</span>
                    </div>
                  ))}
                  <div className="font-display flex items-center justify-between pt-2 text-sm font-black uppercase">
                    <span>Total</span>
                    <span className="tabular-nums">{fmt(total)} UGX</span>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() =>
                      window.open(buildWhatsAppUrl(cartItems, totals), "_blank", "noopener")
                    }
                    {...hoverTap(1.02, 0.98)}
                    className={cx(
                      "font-display mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-0 bg-[#D9FF00] text-xs font-black uppercase tracking-wider text-[#111111]",
                      focusRing
                    )}
                  >
                    <span>Order on WhatsApp</span>
                    <ArrowRight size={15} strokeWidth={2.5} />
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        {...hoverTap(1.05, 0.95)}
        aria-label={`Toggle order bag with ${totalItems} items`}
        className={cx(
          "font-display flex cursor-pointer items-center gap-3 rounded-full border-0 bg-[#111111] px-4 py-3 text-xs font-black uppercase tracking-wide text-[#FFFFFF]",
          focusRing
        )}
      >
        {lastImage ? (
          <img src={lastImage} alt="" className="h-7 w-7 rounded-full bg-[#F5F5F5] object-contain p-0.5" />
        ) : (
          <ShoppingBasket size={16} strokeWidth={2.5} style={{ color: PALETTE.lime }} />
        )}
        {/* Re-keyed on count so it pops whenever something is added */}
        <motion.span
          key={totalItems}
          initial={{ scale: 1.25 }}
          animate={{ scale: 1 }}
          transition={SPRING}
          className="tabular-nums"
        >
          {totalItems === 0 ? "Your bag" : `${totalItems} · ${fmt(total)} UGX`}
        </motion.span>
      </motion.button>
    </div>
  );
}

/* ───────────── PAGE ───────────── */
export default function Products({ onSelectProduct }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("right");
  const [isPaused, setIsPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [likedIds, setLikedIds] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const {
    cartItems = [],
    addToCart = () => { },
    decreaseQuantity = () => { },
    removeFromCart = () => { },
  } = useCart() || {};

  const totalSlides = SPOTLIGHT_ITEMS.length;

  function goNext() {
    setDirection("right");
    setCurrent((prev) => (prev + 1) % totalSlides);
  }

  function goPrev() {
    setDirection("left");
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  }

  function goTo(index) {
    if (index === current) return;
    setDirection(index > current ? "right" : "left");
    setCurrent(index);
  }

  // One timer per slide: any manual change restarts the countdown
  useEffect(() => {
    if (isPaused || selectedProduct || shouldReduceMotion) return;
    const timer = setTimeout(goNext, AUTOPLAY_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, isPaused, selectedProduct, shouldReduceMotion]);

  function handleToggleLike(id) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  }

  function handleViewDetails(item) {
    setSelectedProduct(item);
    if (typeof onSelectProduct === "function") onSelectProduct(item);
  }

  const filteredItems =
    activeCategory === "all"
      ? ITEMS
      : ITEMS.filter((item) => item.category === activeCategory);

  const totals = getTotals(cartItems);

  return (
    <div className="font-display min-h-[100dvh] w-full bg-[#FFFFFF] text-[#111111] selection:bg-[#D9FF00] selection:text-[#111111]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      <SpotlightBanner
        slide={SPOTLIGHT_ITEMS[current]}
        direction={direction}
        current={current}
        total={totalSlides}
        onPrev={goPrev}
        onNext={goNext}
        onGoTo={goTo}
        onAddToCart={addToCart}
        onViewDetails={handleViewDetails}
        setIsPaused={setIsPaused}
      />

      {/* pb-28 keeps the last row clear of the floating cart */}
      <section className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 md:pb-32 md:pt-24 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#D9FF00]">
              <Flame size={13} strokeWidth={2.5} />
              {BRAND_NAME} · {SLOGAN}
            </span>
            <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] sm:text-5xl">
              Full Menu
            </h2>
          </div>

          {/* Scrolls sideways on phones, wraps on larger screens */}
          <div
            role="group"
            aria-label="Filter menu"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map(({ key, label, icon: CatIcon }) => {
              const isActive = activeCategory === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(key)}
                  className={cx(
                    "flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border-0 px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition-colors",
                    focusRing,
                    isActive ? "bg-[#111111] text-[#D9FF00]" : lightBtn
                  )}
                >
                  <CatIcon size={14} strokeWidth={2.5} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const inCart = cartItems.find((c) => c.id === item.id);
            return (
              <ProductCard
                key={item.id}
                item={item}
                cartCount={inCart ? inCart.quantity || 1 : 0}
                isLiked={likedIds.includes(item.id)}
                onAdd={addToCart}
                onLike={handleToggleLike}
                onView={handleViewDetails}
              />
            );
          })}
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        isLiked={selectedProduct ? likedIds.includes(selectedProduct.id) : false}
        onLike={handleToggleLike}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <FloatingPillCart
        cartItems={cartItems}
        totals={totals}
        onAdd={addToCart}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
      />
    </div>
  );
}