import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useCart } from "../cart/CartContext";
import {
  Phone,
  Clock,
  ShoppingCart,
  UserCircle,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  X,
  Flame,
  UtensilsCrossed,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import GreenPorkIcon from "../../assets/Greenore01.png";

/* ───────────── CONFIG + DESIGN TOKENS ───────────── */
const BRAND = "Greenpork";
const SLOGAN = "Eat Fresh. Live Happy";
const CITY = "Gulu City";
const PHONE = "256776464823";
const DISPLAY_PHONE = "+256 776 464 823";
const HOURS = "10:00 AM – 10:00 PM";

const PALETTE = {
  red: "#E11D1D",
  lime: "#D9FF00",
  ink: "#111111",
  surface: "#F5F5F5",
  white: "#FFFFFF",
};

const NAV_LINKS = [
  {
    label: "Home",
    to: "/home",
    desc: "Start here & featured picks",
    icon: Flame,
  },
  {
    label: "Menu",
    to: "/Products",
    desc: "Pork cuts, burgers, pizza & chicken",
    icon: UtensilsCrossed,
    featured: true,
  },
  {
    label: "About Us",
    to: "/aboutUs",
    desc: "Our kitchen craft & local sourcing",
    icon: Sparkles,
  },
  {
    label: "Contact",
    to: "/contactUs",
    desc: "Reach the team or book catering",
    icon: MessageSquare,
  },
];

const QUICK_CRAVINGS = [
  { label: "Pork Cuts", query: "pork" },
  { label: "Burgers", query: "burger" },
  { label: "Pizza", query: "pizza" },
  { label: "Chicken", query: "chicken" },
];

const cx = (...classes) => classes.filter(Boolean).join(" ");
const SPRING = { type: "spring", stiffness: 260, damping: 28 };
const EASE = [0.16, 1, 0.3, 1];

const focusRing = "focus-visible:outline-none";
const islandBtn =
  "relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 transition-transform duration-200 hover:scale-105 active:scale-95";

/* ───────────── LOGO ───────────── */
function Logo({ onClick, className = "" }) {
  return (
    <Link
      to="/home"
      onClick={onClick}
      aria-label={BRAND}
      className={cx(
        "flex shrink-0 select-none items-center rounded-full border-0 px-2 py-1 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]",
        focusRing,
        className
      )}
    >
      <img
        src={GreenPorkIcon}
        alt={BRAND}
        className="block h-8 w-auto max-w-[170px] object-contain sm:h-10 md:max-w-[200px]"
      />
    </Link>
  );
}

/* ───────────── NAVBAR ───────────── */
export default function Navbar({ theme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const lastY = useRef(0);
  const menuBtnRef = useRef(null);
  const modalRef = useRef(null);

  const { totalItems = 0 } = useCart() || {};
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const activeTo = NAV_LINKS.find(
    (l) => l.to.toLowerCase() === location.pathname.toLowerCase()
  )?.to;

  const barStyle = theme
    ? {
      backgroundColor: isScrolled ? theme.bg : theme.glass,
      color: theme.fg,
    }
    : {
      backgroundColor: isScrolled
        ? "rgba(255, 255, 255, 0.96)"
        : "rgba(255, 255, 255, 0.84)",
      color: PALETTE.ink,
    };

  const pillSurfaceStyle = (isActive) => {
    if (theme) {
      return isActive
        ? { backgroundColor: theme.accent, color: theme.accentText }
        : { backgroundColor: theme.glass, color: theme.fg };
    }
    return isActive
      ? { backgroundColor: PALETTE.lime, color: PALETTE.ink }
      : { backgroundColor: PALETTE.surface, color: PALETTE.ink };
  };

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 16);
      if (Math.abs(y - lastY.current) > 8 && !isOpen) {
        setHidden(y > lastY.current && y > 140);
        lastY.current = y;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        requestAnimationFrame(() => menuBtnRef.current?.focus());
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    requestAnimationFrame(() => menuBtnRef.current?.focus());
  };

  const handleCravingClick = (query) => {
    setIsOpen(false);
    navigate(`/Products?search=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* FLOATING BORDERLESS HEADER */}
      <motion.header
        animate={{ y: hidden ? "-140%" : 0 }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: EASE }
        }
        onFocusCapture={() => setHidden(false)}
        className="font-display fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-50 px-3 sm:px-6 md:top-4 lg:px-12"
      >
        <div
          // style={barStyle}
          className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border-0 px-2.5 py-1.5 backdrop-blur-md// transition-colors duration-500 sm:px-3.5"
        >
          <Logo />

          {/* Desktop quick links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1.5 md:flex//"
          >
            {NAV_LINKS.map((item) => {
              const isCurrent = activeTo === item.to;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  style={pillSurfaceStyle(isCurrent)}
                  className={cx(
                    "rounded-full border-0 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95",
                    focusRing
                  )}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Profile */}
            <div className="hidden">
            <Link
              to="/register"
              aria-label="Profile and account"
              style={pillSurfaceStyle(
                location.pathname.toLowerCase() === "/register"
              )}
              className={cx(islandBtn, focusRing)}
            >
              <UserCircle size={19} strokeWidth={2.25} />
            </Link>
            </div>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Cart, ${totalItems} items`}
              style={pillSurfaceStyle(
                location.pathname.toLowerCase() === "/cart"
              )}
              className={cx(islandBtn, focusRing)}
            >
              <ShoppingCart size={18} strokeWidth={2.25} />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={shouldReduceMotion ? {} : { scale: 1.35 }}
                  animate={{ scale: 1 }}
                  transition={SPRING}
                  style={{
                    backgroundColor: PALETTE.red,
                    color: PALETTE.white,
                  }}
                  className="font-display absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full border-0 px-1 text-[10px] font-black tabular-nums"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>

            {/* Menu */}
            <button
              ref={menuBtnRef}
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              onClick={() => setIsOpen(true)}
              style={{
                backgroundColor: PALETTE.lime,
                color: PALETTE.ink,
              }}
              className={cx(islandBtn, "group flex-col gap-[3.5px]", focusRing)}
            >
              <span
                className="h-[2px] w-4 rounded-full transition-transform duration-200 group-hover:translate-x-0.5"
                style={{ backgroundColor: PALETTE.ink }}
              />
              <span
                className="h-[2px] w-4 rounded-full transition-transform duration-200 group-hover:scale-x-110"
                style={{ backgroundColor: PALETTE.red }}
              />
              <span
                className="h-[2px] w-4 rounded-full transition-transform duration-200 group-hover:-translate-x-0.5"
                style={{ backgroundColor: PALETTE.ink }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* BORDERLESS BENTO COMMAND MODAL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
            className="font-display fixed inset-0 z-[60] flex items-end justify-center bg-black/65 p-0 backdrop-blur-md sm:items-center sm:p-4 md:p-6"
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.97 }
              }
              transition={{ duration: 0.3, ease: EASE }}
              drag={shouldReduceMotion ? false : "y"}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.35 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 110 || info.velocity.y > 500) close();
              }}
              style={{ backgroundColor: PALETTE.white, color: PALETTE.ink }}
              className="relative flex max-h-[93dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[2rem] border-0 sm:max-h-[90dvh] sm:rounded-[2rem]"
            >
              {/* MOBILE SWIPE HANDLE */}
              <div
                aria-hidden="true"
                className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-black/15 sm:hidden"
              />

              {/* TOP BAR */}
              <div className="flex shrink-0 items-center justify-between gap-3 px-5 pt-3.5 pb-3 sm:px-7 sm:pt-6">
                <div className="flex items-center gap-3">
                  <Logo onClick={close} />
                  <span
                    style={{
                      backgroundColor: PALETTE.surface,
                      color: PALETTE.ink,
                    }}
                    className="hidden rounded-full border-0 px-3 py-1 text-[11px] font-bold uppercase tracking-wider sm:inline-flex"
                  >
                    {SLOGAN}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to="/register"
                    onClick={close}
                    style={{
                      backgroundColor: PALETTE.surface,
                      color: PALETTE.ink,
                    }}
                    className={cx(
                      "flex h-10 items-center gap-2 rounded-full border-0 px-3.5 text-xs font-extrabold uppercase tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95",
                      focusRing
                    )}
                  >
                    <UserCircle size={16} strokeWidth={2.25} />
                    <span>Account</span>
                  </Link>

                  <Link
                    to="/cart"
                    onClick={close}
                    style={{
                      backgroundColor: PALETTE.lime,
                      color: PALETTE.ink,
                    }}
                    className={cx(
                      "flex h-10 items-center gap-2 rounded-full border-0 px-3.5 text-xs font-extrabold uppercase tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95",
                      focusRing
                    )}
                  >
                    <ShoppingCart size={16} strokeWidth={2.5} />
                    <span className="tabular-nums">Cart ({totalItems})</span>
                  </Link>

                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={close}
                    style={{
                      backgroundColor: PALETTE.ink,
                      color: PALETTE.white,
                    }}
                    className={cx(
                      "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 transition-transform duration-200 hover:scale-105 active:scale-95",
                      focusRing
                    )}
                  >
                    <X size={18} strokeWidth={2.5} />
                  </button>
                </div>
              </div>

              {/* BENTO BODY */}
              <div className="grid flex-1 grid-cols-1 gap-3 overflow-y-auto px-5 pb-6 sm:grid-cols-12 sm:px-7 sm:pb-7">
                {/* PRIMARY ROUTE TILES */}
                <div className="grid grid-cols-1 gap-3 sm:col-span-7 sm:grid-cols-2">
                  {NAV_LINKS.map((item) => {
                    const Icon = item.icon;
                    const isCurrent = activeTo === item.to;
                    const isFeatured = Boolean(item.featured);

                    const tileStyle = isFeatured
                      ? { backgroundColor: PALETTE.red, color: PALETTE.white }
                      : isCurrent
                        ? { backgroundColor: PALETTE.lime, color: PALETTE.ink }
                        : {
                          backgroundColor: PALETTE.surface,
                          color: PALETTE.ink,
                        };

                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={close}
                        style={tileStyle}
                        className={cx(
                          "group flex min-h-[112px] flex-col justify-between rounded-[1.5rem] border-0 p-4 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99] sm:min-h-[132px] sm:p-5",
                          focusRing
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            style={{
                              backgroundColor: isFeatured
                                ? PALETTE.lime
                                : isCurrent
                                  ? PALETTE.ink
                                  : PALETTE.white,
                              color: isFeatured
                                ? PALETTE.ink
                                : isCurrent
                                  ? PALETTE.lime
                                  : PALETTE.ink,
                            }}
                            className="flex h-9 w-9 items-center justify-center rounded-full border-0"
                          >
                            <Icon size={17} strokeWidth={2.5} />
                          </span>

                          <ArrowUpRight
                            size={18}
                            strokeWidth={2.5}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>

                        <div>
                          <div className="text-lg font-black uppercase tracking-tight sm:text-xl">
                            {item.label}
                          </div>
                          <p className="font-body mt-0.5 text-xs opacity-80">
                            {item.desc}
                          </p>
                        </div>
                      </NavLink>
                    );
                  })}
                </div>

                {/* CRAVINGS + ORDER INFO COLUMN */}
                <div className="flex flex-col gap-3 sm:col-span-5">
                  <div
                    style={{
                      backgroundColor: PALETTE.lime,
                      color: PALETTE.ink,
                    }}
                    className="flex flex-col justify-between rounded-[1.5rem] border-0 p-4 sm:p-5"
                  >
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider opacity-75">
                        Instant Cravings
                      </div>
                      <div className="mt-1 text-lg font-black uppercase tracking-tight">
                        Jump straight to a dish
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {QUICK_CRAVINGS.map((craving) => (
                        <button
                          key={craving.query}
                          type="button"
                          onClick={() => handleCravingClick(craving.query)}
                          style={{
                            backgroundColor: PALETTE.white,
                            color: PALETTE.ink,
                          }}
                          className={cx(
                            "cursor-pointer rounded-full border-0 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95",
                            focusRing
                          )}
                        >
                          {craving.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: PALETTE.ink,
                      color: PALETTE.white,
                    }}
                    className="flex flex-1 flex-col justify-between rounded-[1.5rem] border-0 p-4 sm:p-5"
                  >
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center gap-2 font-bold uppercase tracking-wide">
                        <MapPin
                          size={15}
                          strokeWidth={2.5}
                          style={{ color: PALETTE.lime }}
                        />
                        <span>{CITY} Kitchen & Delivery</span>
                      </div>
                      <div className="flex items-center gap-2 font-bold uppercase tracking-wide opacity-90">
                        <Clock
                          size={15}
                          strokeWidth={2.5}
                          style={{ color: PALETTE.lime }}
                        />
                        <span className="tabular-nums">{HOURS}</span>
                      </div>
                      <a
                        href={`tel:${PHONE}`}
                        className={cx(
                          "flex items-center gap-2 rounded-full border-0 font-bold uppercase tracking-wide opacity-90 hover:opacity-100",
                          focusRing
                        )}
                      >
                        <Phone
                          size={15}
                          strokeWidth={2.5}
                          style={{ color: PALETTE.lime }}
                        />
                        <span className="tabular-nums">{DISPLAY_PHONE}</span>
                      </a>
                    </div>

                    <Link
                      to="/Products"
                      onClick={close}
                      style={{
                        backgroundColor: PALETTE.lime,
                        color: PALETTE.ink,
                      }}
                      className={cx(
                        "mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border-0 px-4 text-xs font-black uppercase tracking-wide transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]",
                        focusRing
                      )}
                    >
                      <span>Order Full Menu</span>
                      <ArrowRight size={15} strokeWidth={2.5} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}