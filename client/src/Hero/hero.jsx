import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Star,
  Minus,
  Plus,
  ShoppingBasket,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useCart } from "../components/cart/CartContext";

import PizzaImg from "../assets/pizza(17).png";
import FreshPork from "../assets/freshporke.png";
import PorkStake from "../assets/ChatGPT Image Jun 18, 2026, 03_34_25 PM.png";
import BurgerImg from "../assets/Burger.png";
import ChickenImg from "../assets/fullchicken.png";

const BRAND = "Greenpork";
const TAGLINE = "Crave the difference";
const SLIDE_MS = 5500;

const C = {
  red: "#E11D1D",
  lime: "#D9FF00",
  ink: "#111111",
  surface: "#F5F5F5",
  white: "#FFFFFF",
  success: "#059669",
};

const PALETTES = {
  ink: {
    bg: C.ink,
    word: C.red,
    fg: C.white,
    line: "rgba(255,255,255,0.45)",
    glass: "rgba(255,255,255,0.14)",
    bubble: C.red,
    accent: C.lime,
    accentText: C.ink,
  },
  deep: {
    bg: C.red,
    word: C.white,
    fg: C.white,
    line: "rgba(255,255,255,0.45)",
    glass: "rgba(255,255,255,0.14)",
    bubble: C.red,
    accent: C.lime,
    accentText: C.ink,
  },
  lime: {
    bg: C.lime,
    word: "#C4E600",
    fg: C.ink,
    line: "rgba(17,17,17,0.35)",
    glass: "rgba(17,17,17,0.10)",
    bubble: C.red,
    accent: C.ink,
    accentText: C.lime,
  },
  white: {
    bg: C.white,
    word: C.surface,
    fg: C.ink,
    line: "rgba(17,17,17,0.25)",
    glass: C.surface,
    bubble: C.red,
    accent: C.lime,
    accentText: C.ink,
  },
};

const DISHES = [
  {
    id: "pork-skewer",
    short: "Pork",
    words: ["ROASTED", "PORK"],
    name: "Crispy Pork Belly Roast",
    category: "Wood-Fired Pork",
    image: PorkStake,
    price: 6000,
    oldPrice: 8000,
    rating: 4.9,
    cookTime: "12 min",
    tags: ["Extra Cassava", "Salads"],
    ...PALETTES.deep,
  },
  {
    id: "angus-burger",
    short: "Burger",
    words: ["CHEESY", "BURGER"],
    name: "Angus Beef Burger",
    category: "Juicy Burgers",
    image: BurgerImg,
    price: 10000,
    oldPrice: 12000,
    rating: 4.9,
    cookTime: "10 min",
    tags: ["100% Angus", "Extra Cheese"],
    ...PALETTES.ink,
  },
  {
    id: "chicken-pizza",
    short: "Pizza",
    words: ["FIRED", "PIZZA"],
    name: "Stone-Baked Pizza",
    category: "Stone-Baked Pizza",
    image: PizzaImg,
    price: 10000,
    oldPrice: 12000,
    rating: 4.8,
    cookTime: "18 min",
    tags: ["Stone-Baked", "Fresh Mozzarella"],
    ...PALETTES.lime,
  },
  {
    id: "roasted-chicken",
    short: "Chicken",
    words: ["GOLDEN", "CHICKEN"],
    name: "Fire-Roasted Whole Chicken",
    category: "Fire-Roasted Chicken",
    image: ChickenImg,
    price: 55000,
    oldPrice: 78000,
    rating: 4.9,
    cookTime: "25 min",
    tags: ["Fire Roasted", "Farm Fresh"],
    ...PALETTES.white,
  },
  {
    id: "raw-pork",
    short: "Raw Pork",
    words: ["FARM", "FRESH"],
    category: "raw",
    name: "Fresh Pork Cuts (1kg)",
    image: FreshPork,
    price: 16000,
    oldPrice: 20000,
    rating: 4.9,
    cookTime: "Ready to cook",
    tags: ["100% Organic", "Hygienic"],
    ...PALETTES.ink,
  },
];

const EASE = [0.16, 1, 0.3, 1];
const formatNum = (val) => Number(val).toLocaleString();

function getDiscount(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

const slideMotion = {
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

function NavArrow({ label, onClick, Icon, theme, className = "" }) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      style={{ backgroundColor: theme.glass, color: theme.fg }}
      className={`flex cursor-pointer items-center justify-center rounded-full border-0 transition-transform focus-visible:outline-none ${className}`}
    >
      <Icon size={18} strokeWidth={2.5} />
    </motion.button>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("right");
  const [paused, setPaused] = useState(false);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const touchX = useRef(null);
  const reducedMotion = useReducedMotion();
  const { addToCart = () => { } } = useCart() || {};

  const dish = DISHES[index];
  const discount = getDiscount(dish.price, dish.oldPrice);
  const outlineStyle = {
    boxShadow: `inset 0 0 0 1px ${dish.line}`,
    color: dish.fg,
  };

  useEffect(() => {
    setQty(1);
    setAdded(false);
  }, [dish.id]);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(t);
  }, [added]);

  function goNext() {
    setDirection("right");
    setIndex((i) => (i + 1) % DISHES.length);
  }

  function goPrev() {
    setDirection("left");
    setIndex((i) => (i === 0 ? DISHES.length - 1 : i - 1));
  }

  function selectSlide(nextIndex) {
    if (nextIndex === index) return;
    setDirection(nextIndex > index ? "right" : "left");
    setIndex(nextIndex);
  }

  function handleAdd() {
    addToCart({
      id: dish.id,
      name: dish.name,
      category: dish.category,
      price: dish.price,
      image: dish.image,
      quantity: qty,
    });
    setAdded(true);
  }

  useEffect(() => {
    if (paused || added || qty > 1 || reducedMotion) return;
    const timer = setTimeout(goNext, SLIDE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, added, qty, reducedMotion]);

  useEffect(() => {
    function onKeyDown(e) {
      const tag = e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onTouchEnd(e) {
    if (touchX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) goNext();
    else goPrev();
  }

  const pillCls =
    "flex items-center gap-1.5 sm:gap-2 rounded-full border-0 px-3.5 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wide";
  const actionCls =
    "flex h-11 items-center justify-center gap-2 rounded-full border-0 text-[11px] font-extrabold uppercase tracking-wide md:h-10 md:text-xs focus-visible:outline-none";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured dishes"
      style={{ backgroundColor: dish.bg }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
      className="relative flex min-h-[100dvh] w-full select-none flex-col justify-between overflow-x-clip border-0 px-4 pt-24 pb-[max(1.25rem,env(safe-area-inset-bottom))] transition-colors duration-700 sm:px-6 md:overflow-hidden md:pb-6 lg:px-12"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* COUNTER */}
      <div className="relative z-20 flex w-full justify-end md:justify-center">
        <span
          style={{ backgroundColor: dish.glass, color: dish.fg }}
          className="font-display rounded-full border-0 px-3 py-2 text-[10px] font-extrabold tabular-nums tracking-wider"
        >
          {String(index + 1).padStart(2, "0")}/
          {String(DISHES.length).padStart(2, "0")}
        </span>
      </div>

      {/* MAIN STAGE */}
      <div
        aria-live="polite"
        className="relative z-10 my-auto flex min-h-0 flex-1 flex-col items-center justify-center py-2 md:flex-row md:py-0"
      >
        <AnimatePresence mode="wait">
          <motion.h1
            key={`title-${dish.id}`}
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.65, ease: EASE, delay: 0.05 },
            }}
            exit={{ opacity: 0, y: -12, filter: "blur(6px)", transition: { duration: 0.25 } }}
            style={{
              color: dish.word,
              fontSize: "clamp(3.35rem, 18vw, 16rem)",
            }}
            className="font-display pointer-events-none absolute inset-x-0 top-12 flex flex-col items-start text-left font-black uppercase leading-[0.84] tracking-[-0.04em] md:inset-0 md:items-center md:justify-center md:text-center md:leading-[0.82]"
          >
            <span>{dish.words[0]}</span>
            <span>{dish.words[1]}</span>
          </motion.h1>
        </AnimatePresence>

        <div className="relative flex w-full flex-1 items-center justify-center pt-6 md:h-full md:pt-0">
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={dish.id}
              custom={direction}
              variants={slideMotion}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative z-10 flex h-[41dvh] max-h-[400px] w-full items-center justify-center sm:h-[45dvh] sm:max-h-[450px] md:h-[50dvh] md:max-h-none lg:h-[60dvh]"
            >
              <motion.img
                src={dish.image}
                alt={dish.name}
                animate={reducedMotion ? {} : { y: [0, -8, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none h-full max-w-[92vw] object-contain md:max-w-[80vw] lg:max-w-[48rem]"
              />
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`tag-a-${dish.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              style={{ backgroundColor: dish.bubble, color: C.white }}
              className="font-display pointer-events-none absolute bottom-2 left-1 z-20 -rotate-3 rounded-2xl border-0 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wide sm:left-4 sm:px-4 sm:py-2 sm:text-[11px] md:bottom-[14%] md:left-[8%] lg:bottom-[18%] lg:left-[22%] lg:px-5 lg:py-2.5 lg:text-sm"
            >
              {dish.tags[0]}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`tag-b-${dish.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              style={{ backgroundColor: dish.accent, color: dish.accentText }}
              className="font-display pointer-events-none absolute right-1 top-8 z-20 rotate-3 rounded-full border-0 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wide sm:right-4 sm:px-4 sm:py-2 sm:text-[11px] md:right-[8%] md:top-[52%] md:rotate-0 lg:right-[22%] lg:top-[55%] lg:px-5 lg:py-2.5 lg:text-sm"
            >
              {dish.tags[1]}
            </motion.div>
          </AnimatePresence>
        </div>

        <NavArrow
          label="Previous dish"
          onClick={goPrev}
          Icon={ChevronLeft}
          theme={dish}
          className="absolute left-0 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 md:flex lg:h-11 lg:w-11"
        />
        <NavArrow
          label="Next dish"
          onClick={goNext}
          Icon={ChevronRight}
          theme={dish}
          className="absolute right-0 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 md:flex lg:h-11 lg:w-11"
        />
      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-20 mx-auto flex w-full max-w-lg flex-col items-center gap-2.5 md:max-w-none md:gap-3">
        <div className="flex w-full flex-col gap-2.5 md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-3">
          <div className="font-display flex w-full flex-wrap items-center gap-1.5 sm:gap-3 md:contents">
            {discount > 0 && (
              <span
                style={{ backgroundColor: dish.accent, color: dish.accentText }}
                className={pillCls}
              >
                Save {discount}%
                <s className="font-semibold tabular-nums opacity-65">
                  {formatNum(dish.oldPrice * qty)}
                </s>
              </span>
            )}
            <span className={pillCls} style={outlineStyle}>
              <Clock size={13} strokeWidth={2.5} /> {dish.cookTime}
            </span>
            <span className={pillCls} style={outlineStyle}>
              <Star size={13} strokeWidth={2.5} fill="currentColor" />{" "}
              {dish.rating}
            </span>
          </div>

          <div
            style={{ color: dish.fg }}
            className="font-display flex w-full items-center gap-1.5 md:contents"
          >
            <div className="flex h-11 shrink-0 items-center rounded-full px-1.5 md:h-10">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 focus-visible:outline-none"
              >
                <Minus size={13} strokeWidth={3} />
              </button>
              <span
                aria-live="polite"
                className="w-6 text-center text-xs font-black tabular-nums"
              >
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 focus-visible:outline-none"
              >
                <Plus size={13} strokeWidth={3} />
              </button>
            </div>

            <motion.button
              type="button"
              onClick={handleAdd}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                backgroundColor: added ? C.success : dish.accent,
                color: added ? C.white : dish.accentText,
              }}
              className={`${actionCls} flex-1 px-4 md:flex-none`}
            >
              {added ? (
                <Check size={14} strokeWidth={3} />
              ) : (
                <ShoppingBasket size={14} strokeWidth={2.5} />
              )}
              <span className="truncate tabular-nums">
                {added
                  ? "Added"
                  : `Order · ${formatNum(dish.price * qty)} UGX`}
              </span>
            </motion.button>

            <Link
              to="/Products"
              aria-label="Browse full menu"
              style={outlineStyle}
              className={`${actionCls} w-11 shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95 md:w-auto md:px-4`}
            >
              <span className="hidden md:inline">Menu</span>
              <ArrowRight size={14} strokeWidth={2.5} />
            </Link>
          </div>
        </div>

        {/* DISH TABS */}
        <div className="flex w-full items-center gap-1.5 md:w-auto">
          <NavArrow
            label="Previous dish"
            onClick={goPrev}
            Icon={ChevronLeft}
            theme={dish}
            className="h-11 w-11 shrink-0 md:hidden"
          />

          <div
            role="tablist"
            aria-label="Choose a dish"
            className="font-display grid flex-1 grid-cols-4 gap-1 md:flex md:flex-initial md:items-center md:justify-center md:gap-2"
          >
            {DISHES.map((item, idx) => {
              const active = idx === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectSlide(idx)}
                  style={
                    active
                      ? { backgroundColor: dish.fg, color: dish.bg }
                      : {
                        backgroundColor: "transparent",
                        boxShadow: `inset 0 0 0 1px ${dish.line}`,
                        color: dish.fg,
                      }
                  }
                  className="cursor-pointer truncate rounded-full border-0 px-1.5 py-3 text-center text-[10px] font-bold uppercase tracking-wide transition-colors duration-300 focus-visible:outline-none md:px-3.5 md:py-1.5"
                >
                  {item.short}
                </button>
              );
            })}
          </div>

          <NavArrow
            label="Next dish"
            onClick={goNext}
            Icon={ChevronRight}
            theme={dish}
            className="h-11 w-11 shrink-0 md:hidden"
          />
        </div>

        <Link
          to="/returnPolicy"
          style={{ color: dish.fg }}
          className="rounded-full border-0 px-2 py-2 text-[10px] font-bold uppercase tracking-widest opacity-80 transition-opacity hover:opacity-100 focus-visible:outline-none"
        >
          © {new Date().getFullYear()} {BRAND} · {TAGLINE} · Return Policy
        </Link>
      </div>
    </section>
  );
}