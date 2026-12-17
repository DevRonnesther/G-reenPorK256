import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Trash2,
  Minus,
  Plus,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
  User,
  MapPin,
  CreditCard,
  ShieldCheck,
  Truck,
  Clock,
  Leaf,
  ShoppingBasket,
} from "lucide-react";
import { useCart } from "../../components/cart/CartContext.jsx";

const BRAND = "Greenpork";
const TAGLINE = "Crave the difference";
const CITY = "Gulu City";
const FREE_DELIVERY_MIN = 50000;
const WHATSAPP = "256776464823";

const C = {
  red: "#E11D1D",
  lime: "#D9FF00",
  ink: "#111111",
  charcoal: "#2A2A2A",
  muted: "#4A4A4A",
  surface: "#F5F5F5",
  surfaceHover: "#EFEFEF",
  white: "#FFFFFF",
};

const CITIES = [
  CITY,
  "Kira",
  "Entebbe",
  "Mukono",
  "Wakiso",
  "Nansana",
  "Makindye",
  "Lubaga",
  "Other",
];

const PERKS = [
  { icon: ShieldCheck, title: "100% Fresh", sub: "Farm Sourced" },
  { icon: Truck, title: "Fast Dispatch", sub: `${CITY} Delivery` },
  { icon: Leaf, title: "Hot & Clean", sub: "Wood-Fired Prep" },
];

const EASE = [0.16, 1, 0.3, 1];
const formatUgx = (val) => Number(val).toLocaleString();

const pillBtn =
  "flex items-center justify-center gap-2 rounded-full border-0 text-xs font-black uppercase tracking-wide transition-transform duration-200 focus-visible:outline-none";

const fieldCls =
  "h-12 w-full rounded-2xl border-0 bg-[#FFFFFF] px-4 py-3 font-body text-sm font-medium text-[#111111] placeholder-[#4A4A4A]/65 outline-none transition-colors focus:bg-[#EFEFEF] focus-visible:outline-none";

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    subtotal,
    shipping,
    tax,
    total,
  } = useCart();

  const [details, setDetails] = useState({
    fullName: "",
    phone: "",
    city: CITY,
    address: "",
    paymentMethod: "Cash on Delivery",
    notes: "",
  });

  const [blurred, setBlurred] = useState({
    fullName: false,
    phone: false,
    address: false,
  });

  function updateField(e) {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  }

  function markBlurred(name) {
    setBlurred((prev) => ({ ...prev, [name]: true }));
  }

  const canCheckout =
    details.fullName.trim().length > 1 &&
    details.phone.trim().length >= 9 &&
    details.address.trim().length > 3;

  const whatsappUrl = useMemo(() => {
    if (!cartItems.length) return null;

    const itemLines = cartItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} x${item.quantity} - ${formatUgx(
            item.price * item.quantity
          )} UGX`
      )
      .join("\n");

    const text = [
      `Hello ${BRAND} (${TAGLINE}), I want to place an order:`,
      "",
      "CUSTOMER",
      `Name: ${details.fullName}`,
      `Phone: ${details.phone}`,
      `City: ${details.city}`,
      `Address: ${details.address}`,
      `Payment: ${details.paymentMethod}`,
      `Notes: ${details.notes || "None"}`,
      "",
      "ITEMS",
      itemLines,
      "",
      `Subtotal: ${formatUgx(subtotal)} UGX`,
      `Tax (18%): ${formatUgx(tax)} UGX`,
      `Delivery: ${shipping === 0 ? "FREE" : `${formatUgx(shipping)} UGX`}`,
      `Total: ${formatUgx(total)} UGX`,
    ].join("\n");

    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }, [cartItems, details, subtotal, tax, shipping, total]);

  const freeLeft = Math.max(0, FREE_DELIVERY_MIN - subtotal);
  const deliveryText = shipping === 0 ? "FREE" : `${formatUgx(shipping)} UGX`;

  function renderSubmit(compact = false) {
    if (!canCheckout) {
      return (
        <div className="w-full text-center">
          <div
            className={`${pillBtn} w-full cursor-not-allowed select-none bg-[#EFEFEF] text-[#4A4A4A] ${compact ? "px-4 py-3 text-[11px]" : "h-12 px-6"
              }`}
          >
            <ShoppingBasket size={compact ? 14 : 16} strokeWidth={2.5} />
            <span>Checkout Locked</span>
          </div>
          {!compact && (
            <p className="mt-2 font-body text-[10px] font-semibold uppercase tracking-widest text-[#FFFFFF]/70">
              Fill required delivery fields to unlock
            </p>
          )}
        </div>
      );
    }

    return (
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        style={{ backgroundColor: C.lime, color: C.ink }}
        className={`group ${pillBtn} w-full cursor-pointer ${compact ? "px-4 py-3 text-[11px]" : "h-12 px-6"
          }`}
      >
        <ShoppingBasket size={compact ? 14 : 16} strokeWidth={2.5} />
        <span>{compact ? "Order" : "Order on WhatsApp"}</span>
        <ArrowRight
          size={compact ? 14 : 15}
          strokeWidth={2.75}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </motion.a>
    );
  }

  if (!cartItems.length) {
    return (
      <section
        style={{ backgroundColor: C.white, color: C.ink }}
        className="relative flex min-h-[100dvh] w-full select-none flex-col items-center justify-center overflow-hidden border-0 px-4 pb-8 pt-10"
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
          body, .font-sans { font-family: 'Archivo', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
        `}</style>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }}
          style={{ color: C.surface, fontSize: "clamp(4.5rem, 18vw, 15rem)" }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center font-black uppercase leading-[0.82] tracking-[-0.04em]"
        >
          <span>EMPTY</span>
          <span>BAG</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE } }}
          style={{ backgroundColor: C.ink, color: C.white }}
          className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-0"
        >
          <ShoppingBag size={38} strokeWidth={2.2} style={{ color: C.lime }} />
        </motion.div>

        <span
          style={{ backgroundColor: C.ink, color: C.white }}
          className="pointer-events-none absolute bottom-[18%] left-[8%] z-20 -rotate-3 rounded-2xl border-0 px-4 py-2 text-[11px] font-extrabold uppercase lg:bottom-[22%] lg:left-[24%] lg:px-5 lg:py-2.5 lg:text-sm"
        >
          Bag is empty
        </span>

        <span
          style={{ backgroundColor: C.lime, color: C.ink }}
          className="pointer-events-none absolute right-[8%] top-[28%] z-20 rounded-full border-0 px-4 py-2 text-[11px] font-extrabold uppercase lg:right-[24%] lg:px-5 lg:py-2.5 lg:text-sm"
        >
          {BRAND} · {TAGLINE}
        </span>

        <div className="relative z-20 mt-14 flex flex-col items-center gap-5 text-center">
          <p className="font-body max-w-xs text-sm font-medium leading-relaxed text-[#2A2A2A]">
            Nothing in your bag yet. Check out our pork, burgers, pizza, and
            chicken in {CITY}.
          </p>
          <Link
            to="/Products"
            style={{ backgroundColor: C.ink, color: C.white }}
            className={`${pillBtn} cursor-pointer px-8 py-4 hover:scale-105 active:scale-95`}
          >
            <ArrowLeft size={14} strokeWidth={3} style={{ color: C.lime }} />
            <span>Browse Menu</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div
      style={{ backgroundColor: C.white, color: C.ink }}
      className="relative min-h-screen select-none border-0 pb-28 font-sans selection:bg-[#D9FF00] selection:text-[#111111] lg:pb-16"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        body, .font-sans { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .cart-scroll::-webkit-scrollbar { width: 4px; }
        .cart-scroll::-webkit-scrollbar-track { background: transparent; }
        .cart-scroll::-webkit-scrollbar-thumb { background: rgba(17,17,17,0.16); border-radius: 99px; }
      `}</style>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-28 lg:px-12">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#111111] sm:text-6xl md:text-7xl">
              Checkout
            </h1>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#4A4A4A] tabular-nums">
              {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} ready ·{" "}
              {CITY}
            </p>
          </div>

          <Link
            to="/Products"
            className={`${pillBtn} bg-[#F5F5F5] px-5 py-3 text-[#111111] hover:scale-105 hover:bg-[#EFEFEF] active:scale-95`}
          >
            <ArrowLeft size={14} strokeWidth={2.75} />
            <span>Continue Shopping</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* DELIVERY FORM */}
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-3xl border-0 bg-[#F5F5F5] p-5 sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A4A4A]">
                    Step 01 · Dispatch Info
                  </span>
                  <h2 className="mt-1 text-2xl font-black uppercase tracking-tight text-[#111111]">
                    Delivery Details
                  </h2>
                </div>
                <span
                  style={{ backgroundColor: C.lime, color: C.ink }}
                  className="rounded-full border-0 px-3 py-1 text-[10px] font-black uppercase tracking-wide"
                >
                  {details.city}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="space-y-1">
                  <label
                    htmlFor="fullName"
                    className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]"
                  >
                    <User size={14} strokeWidth={2.5} style={{ color: C.red }} />
                    <span>Full Name</span>
                    <span style={{ color: C.red }}>*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={details.fullName}
                    onChange={updateField}
                    onBlur={() => markBlurred("fullName")}
                    placeholder="e.g. John Doe"
                    className={`${fieldCls} ${blurred.fullName && details.fullName.trim().length < 2
                        ? "bg-[#E11D1D]/15"
                        : ""
                      }`}
                  />
                  {blurred.fullName && details.fullName.trim().length < 2 && (
                    <p
                      style={{ color: C.red }}
                      className="mt-1.5 text-[11px] font-bold tracking-tight"
                    >
                      Please enter your full name.
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="phone"
                    className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]"
                  >
                    <Clock size={14} strokeWidth={2.5} style={{ color: C.red }} />
                    <span>Phone Number</span>
                    <span style={{ color: C.red }}>*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={details.phone}
                    onChange={updateField}
                    onBlur={() => markBlurred("phone")}
                    placeholder="e.g. 0776464823"
                    className={`${fieldCls} ${blurred.phone && details.phone.trim().length < 9
                        ? "bg-[#E11D1D]/15"
                        : ""
                      }`}
                  />
                  {blurred.phone && details.phone.trim().length < 9 && (
                    <p
                      style={{ color: C.red }}
                      className="mt-1.5 text-[11px] font-bold tracking-tight"
                    >
                      Please enter a valid phone number.
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="city"
                    className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]"
                  >
                    <MapPin
                      size={14}
                      strokeWidth={2.5}
                      style={{ color: C.red }}
                    />
                    <span>Region / City</span>
                  </label>
                  <select
                    id="city"
                    name="city"
                    value={details.city}
                    onChange={updateField}
                    className={`${fieldCls} cursor-pointer`}
                  >
                    {CITIES.map((city) => (
                      <option
                        key={city}
                        value={city}
                        className="bg-[#FFFFFF] text-[#111111]"
                      >
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="paymentMethod"
                    className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]"
                  >
                    <CreditCard
                      size={14}
                      strokeWidth={2.5}
                      style={{ color: C.red }}
                    />
                    <span>Payment Method</span>
                  </label>
                  <select
                    id="paymentMethod"
                    name="paymentMethod"
                    value={details.paymentMethod}
                    onChange={updateField}
                    className={`${fieldCls} cursor-pointer`}
                  >
                    <option
                      value="Cash on Delivery"
                      className="bg-[#FFFFFF] text-[#111111]"
                    >
                      Cash on Delivery
                    </option>
                    <option
                      value="Mobile Money (MTN/Airtel)"
                      className="bg-[#FFFFFF] text-[#111111]"
                    >
                      Mobile Money
                    </option>
                  </select>
                </div>

                <div className="space-y-1 md:col-span-2">
                  <label
                    htmlFor="address"
                    className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]"
                  >
                    <MapPin
                      size={14}
                      strokeWidth={2.5}
                      style={{ color: C.red }}
                    />
                    <span>Delivery Address</span>
                    <span style={{ color: C.red }}>*</span>
                  </label>
                  <input
                    id="address"
                    type="text"
                    name="address"
                    value={details.address}
                    onChange={updateField}
                    onBlur={() => markBlurred("address")}
                    placeholder="Street name, landmark, or plot number"
                    className={`${fieldCls} ${blurred.address && details.address.trim().length <= 3
                        ? "bg-[#E11D1D]/15"
                        : ""
                      }`}
                  />
                  {blurred.address && details.address.trim().length <= 3 && (
                    <p
                      style={{ color: C.red }}
                      className="mt-1.5 text-[11px] font-bold tracking-tight"
                    >
                      Please provide a clear delivery address.
                    </p>
                  )}
                </div>

                <div className="space-y-1 md:col-span-2">
                  <label
                    htmlFor="notes"
                    className="mb-2 block cursor-pointer text-xs font-extrabold uppercase tracking-wider text-[#111111]"
                  >
                    Delivery Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows="2"
                    value={details.notes}
                    onChange={updateField}
                    placeholder="e.g. Extra chili dip, call on arrival..."
                    className="w-full resize-none rounded-2xl border-0 bg-[#FFFFFF] px-4 py-3 font-body text-sm font-medium text-[#111111] placeholder-[#4A4A4A]/65 outline-none transition-colors focus:bg-[#EFEFEF] focus-visible:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PERKS.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={perk.title}
                    className="flex items-center gap-3 rounded-2xl border-0 bg-[#F5F5F5] p-4"
                  >
                    <div
                      style={{ color: C.red }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-0 bg-[#FFFFFF]"
                    >
                      <Icon size={16} strokeWidth={2.5} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-black uppercase tracking-wide text-[#111111]">
                        {perk.title}
                      </p>
                      <p className="truncate font-body text-[11px] font-medium text-[#4A4A4A]">
                        {perk.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ORDER SUMMARY */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="flex flex-col overflow-hidden rounded-3xl border-0 bg-[#FFFFFF]"
            >
              <div
                style={{ backgroundColor: C.ink, color: C.white }}
                className="flex items-center justify-between border-0 p-4"
              >
                <div className="flex items-center gap-2">
                  <ShoppingBasket
                    size={18}
                    strokeWidth={2.5}
                    style={{ color: C.lime }}
                  />
                  <span className="text-sm font-black uppercase tracking-wide tabular-nums">
                    Order Summary ({cartItems.length})
                  </span>
                </div>

                <Link
                  to="/Products"
                  className="cursor-pointer rounded-full border-0 bg-[#FFFFFF]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/25 focus-visible:outline-none"
                >
                  Menu
                </Link>
              </div>

              <div className="border-0 bg-[#F5F5F5] px-4 py-2.5 text-[11px] font-semibold text-[#111111]">
                {freeLeft === 0 ? (
                  <span className="font-bold text-[#111111]">
                    Unlocked free delivery
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="font-black text-[#111111] tabular-nums">
                      {formatUgx(freeLeft)} UGX
                    </strong>{" "}
                    for free delivery
                  </span>
                )}
              </div>

              <div className="cart-scroll max-h-64 flex-1 divide-y divide-[#EFEFEF] overflow-y-auto px-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-xl border-0 bg-[#F5F5F5] object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-xs font-black uppercase text-[#111111]">
                        {item.name}
                      </h4>
                      <span className="text-[11px] font-semibold text-[#4A4A4A] tabular-nums">
                        {formatUgx(item.price)} UGX
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => decreaseQuantity(item.id)}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 bg-[#F5F5F5] text-[#111111] transition-colors hover:bg-[#EFEFEF] focus-visible:outline-none sm:h-6 sm:w-6"
                      >
                        <Minus size={10} strokeWidth={3} />
                      </button>
                      <span className="w-5 text-center text-xs font-black tabular-nums text-[#111111]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => increaseQuantity(item.id)}
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 bg-[#F5F5F5] text-[#111111] transition-colors hover:bg-[#EFEFEF] focus-visible:outline-none sm:h-6 sm:w-6"
                      >
                        <Plus size={10} strokeWidth={3} />
                      </button>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => removeFromCart(item.id)}
                        className="ml-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-0 text-[#E11D1D] transition-colors hover:bg-[#F5F5F5] focus-visible:outline-none sm:h-6 sm:w-6"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-0 bg-[#F5F5F5] p-4">
                <div className="flex items-center justify-between text-xs font-medium text-[#4A4A4A]">
                  <span>Subtotal</span>
                  <span className="font-bold tabular-nums text-[#111111]">
                    {formatUgx(subtotal)} UGX
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-[#4A4A4A]">
                  <span>Tax (18%)</span>
                  <span className="font-bold tabular-nums text-[#111111]">
                    {formatUgx(tax)} UGX
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-[#4A4A4A]">
                  <span>Delivery</span>
                  <span className="font-black tabular-nums text-[#111111]">
                    {deliveryText}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 text-sm font-black uppercase text-[#111111]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatUgx(total)} UGX</span>
                </div>

                <div className="pt-2">{renderSubmit(false)}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* MOBILE STICKY BAR */}
      <div className="fixed bottom-4 left-4 right-4 z-30 lg:hidden">
        <div className="flex items-center justify-between gap-3 rounded-full border-0 bg-[#111111] px-4 py-2.5 text-[#FFFFFF]">
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF]/70 tabular-nums">
              {cartItems.length} Item{cartItems.length !== 1 ? "s" : ""}
            </span>
            <span className="text-xs font-black tabular-nums text-[#FFFFFF]">
              {formatUgx(total)} UGX
            </span>
          </div>

          <div className="w-40">{renderSubmit(true)}</div>
        </div>
      </div>
    </div>
  );
}