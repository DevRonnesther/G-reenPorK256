import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  Send,
  Clock,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  Flame,
  Check,
  UtensilsCrossed,
} from "lucide-react";

/* ───────────── CONFIG + DESIGN TOKENS ───────────── */
const BRAND = "Greenpork";
const SLOGAN = "Eat Fresh. Live Happy";
const CITY = "Gulu City";
const WHATSAPP = "256776464823";
const PHONE_DISPLAY = "+256 776 464 823";
const EMAIL = "greenporkie@gmail.com";

const PALETTE = {
  red: "#E11D1D",
  lime: "#D9FF00",
  ink: "#111111",
  surface: "#F5F5F5",
  white: "#FFFFFF",
  success: "#059669",
};

const TOPICS = [
  { id: "Order", hint: "Which dishes, quantity, and delivery area in Gulu City?" },
  { id: "Catering", hint: "Event date, estimated headcount, and menu preferences..." },
  { id: "Feedback", hint: "Tell us about your food, rider speed, or kitchen experience..." },
  { id: "Other", hint: "Write your question or note for the Greenpork team..." },
];

const INFO = [
  {
    icon: Phone,
    label: "Phone & WhatsApp",
    value: PHONE_DISPLAY,
    href: `tel:+${WHATSAPP}`,
    tabular: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: `${CITY}, Uganda`,
  },
  {
    icon: UtensilsCrossed,
    label: "Kitchen & Menu",
    value: "Pork, Burgers, Pizza & Chicken · Delivery & Pickup",
  },
  {
    icon: Clock,
    label: "Operating Hours",
    value: "Mon – Sun · 10:00 AM – 10:00 PM",
    tabular: true,
  },
];

const FIELDS = [
  {
    name: "firstName",
    label: "First name",
    placeholder: "John",
    autoComplete: "given-name",
    rules: { required: "First name is required" },
  },
  {
    name: "lastName",
    label: "Last name",
    placeholder: "Doe",
    autoComplete: "family-name",
    rules: { required: "Last name is required" },
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "johndoe@gmail.com",
    autoComplete: "email",
    rules: {
      required: "Email is required",
      pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        message: "Enter a valid email",
      },
    },
  },
  {
    name: "phone",
    label: "Phone / WhatsApp",
    type: "tel",
    placeholder: "+256 7XX XXX XXX",
    autoComplete: "tel",
    rules: {},
  },
];

/* ───────────── HELPERS ───────────── */
const EASE = [0.16, 1, 0.3, 1];
const SPRING = { type: "spring", stiffness: 220, damping: 26 };

const cx = (...classes) => classes.filter(Boolean).join(" ");

const hoverTap = (hover = 1.03, tap = 0.97) => ({
  whileHover: { scale: hover },
  whileTap: { scale: tap },
  transition: SPRING,
});

const focusRing = "focus-visible:outline-none";
const surfaceCard = "rounded-[2rem] border-0 transition-colors duration-300";
const iconChip = "flex shrink-0 items-center justify-center rounded-full border-0";
const pillBtn =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-full border-0 px-4 font-display text-xs font-extrabold uppercase tracking-wide transition-transform duration-200 hover:scale-105 active:scale-95";
const btnClass =
  "font-display inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-6 py-3 text-xs font-extrabold uppercase tracking-wide";
const labelClass =
  "font-display mb-2.5 block text-[11px] font-bold uppercase tracking-wider";
const inputClass =
  "font-body w-full rounded-2xl border-0 px-5 py-4 text-base font-semibold outline-none transition-colors";

function buildWaUrl(topic = "Order") {
  const text = encodeURIComponent(
    `Hi ${BRAND} (${CITY}), I have a ${topic.toLowerCase()} inquiry.`
  );
  return `https://wa.me/${WHATSAPP}?text=${text}`;
}

/* ───────────── SHARED PIECES ───────────── */
function Fade({ children, delay = 0, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={
        reduce ? { opacity: 0 } : { opacity: 0, y: 20, filter: "blur(6px)" }
      }
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: { duration: 0.65, ease: EASE, delay },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function InfoRow({ icon: Icon, label, value, href, tabular }) {
  const Tag = href ? "a" : "div";
  return (
    <Tag
      {...(href && { href })}
      style={{ backgroundColor: PALETTE.surface, color: PALETTE.ink }}
      className={cx(
        "group flex items-center gap-4 p-4 transition-transform duration-200 hover:scale-[1.01] sm:p-5",
        surfaceCard,
        href && focusRing
      )}
    >
      <div
        className={cx(iconChip, "h-11 w-11 sm:h-12 sm:w-12")}
        style={{ backgroundColor: PALETTE.ink, color: PALETTE.lime }}
      >
        <Icon size={18} strokeWidth={2.2} />
      </div>
      <div className="min-w-0 flex-1">
        <p
          className="font-body mb-0.5 text-[10px] font-bold uppercase tracking-widest opacity-70"
          style={{ color: PALETTE.ink }}
        >
          {label}
        </p>
        <p
          className={cx(
            "font-display break-words text-sm font-extrabold leading-tight md:text-base",
            tabular && "tabular-nums"
          )}
          style={{ color: PALETTE.ink }}
        >
          {value}
        </p>
      </div>
      {href && (
        <ArrowRight
          size={16}
          strokeWidth={2.5}
          className="shrink-0 transition-transform group-hover:translate-x-1"
          style={{ color: PALETTE.ink }}
        />
      )}
    </Tag>
  );
}

function Field({
  id,
  label,
  error,
  reg,
  as: Tag = "input",
  className,
  ...props
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass} style={{ color: PALETTE.ink }}>
        {label}
      </label>
      <Tag
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        style={{
          backgroundColor: error ? "#FFF1F1" : PALETTE.white,
          color: PALETTE.ink,
        }}
        className={cx(inputClass, focusRing, className)}
        {...props}
        {...reg}
      />
      {error && (
        <p
          id={`${id}-error`}
          className="font-body mt-1.5 text-xs font-bold"
          style={{ color: PALETTE.red }}
        >
          {error.message}
        </p>
      )}
    </div>
  );
}

async function sendMessage(data) {
  console.log("Sending contact form:", data);
  await new Promise((resolve) => setTimeout(resolve, 800));
}

/* ───────────── PAGE ───────────── */
export default function Contact() {
  const year = new Date().getFullYear();
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    watch,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { topic: "Order" }, mode: "onTouched" });

  const selectedTopic = watch("topic") || "Order";
  const activeTopicObj =
    TOPICS.find((item) => item.id === selectedTopic) || TOPICS[0];
  const waHref = buildWaUrl(selectedTopic);

  async function onSubmit(data) {
    setSubmitError("");

    if (data.website) {
      setSent(true);
      return;
    }

    try {
      await sendMessage(data);
      setSent(true);
      reset({ topic: "Order" });
    } catch {
      setSubmitError(
        "Something went wrong. Please try again or chat with us on WhatsApp."
      );
    }
  }

  return (
    <div
      className="font-display relative min-h-[100dvh] w-full overflow-x-clip selection:bg-[#D9FF00] selection:text-[#111111]"
      style={{ backgroundColor: PALETTE.white, color: PALETTE.ink }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* NAVBAR-STYLED FLOATING QUICK BAR */}
      <nav
        aria-label="Contact quick actions"
        className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 px-3 sm:px-6 md:top-4 lg:px-12"
      >
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            color: PALETTE.ink,
          }}
          className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border-0 px-3 py-1.5 backdrop-blur-md sm:px-4"
        >
          <Link
            to="/home"
            style={{ backgroundColor: PALETTE.surface, color: PALETTE.ink }}
            className={cx(pillBtn, focusRing)}
          >
            <span>Home</span>
          </Link>

          <span className="hidden text-[11px] font-extrabold uppercase tracking-wider opacity-75 sm:inline">
            {BRAND} · {CITY}
          </span>

          <div className="flex items-center gap-2">
            <Link
              to="/Products"
              style={{ backgroundColor: PALETTE.surface, color: PALETTE.ink }}
              className={cx(pillBtn, focusRing)}
            >
              <span>Menu</span>
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: PALETTE.lime, color: PALETTE.ink }}
              className={cx(pillBtn, focusRing)}
            >
              <span>WhatsApp</span>
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 md:pb-24 lg:px-12 lg:pt-32">
        {/* HEADER */}
        <header className="relative mb-12 md:mb-16">
          <Fade>
            <span
              className="mb-5 inline-flex items-center gap-2 rounded-full border-0 px-4 py-2 text-[11px] font-bold uppercase tracking-wide"
              style={{ backgroundColor: PALETTE.ink, color: PALETTE.lime }}
            >
              <Flame size={13} strokeWidth={2.5} />
              <span>
                Contact {BRAND} · {SLOGAN}
              </span>
            </span>
          </Fade>

          <Fade delay={0.05}>
            <h1
              className="flex flex-col font-black uppercase leading-[0.82] tracking-[-0.04em]"
              style={{
                color: PALETTE.red,
                fontSize: "clamp(4rem, 16vw, 12rem)",
              }}
            >
              <span>Let&apos;s</span>
              <span>Talk</span>
            </h1>
          </Fade>

          <Fade
            delay={0.25}
            className="font-display absolute bottom-[6%] right-[3%] z-20 hidden -rotate-3 sm:block lg:right-[18%]"
          >
            <span
              className="inline-block rounded-2xl border-0 px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide"
              style={{ backgroundColor: PALETTE.lime, color: PALETTE.ink }}
            >
              {SLOGAN} · {CITY}
            </span>
          </Fade>

          <Fade delay={0.15}>
            <p
              className="font-body mt-6 max-w-lg text-sm font-semibold leading-relaxed opacity-85 md:text-base"
              style={{ color: PALETTE.ink }}
            >
              Serving pork, burgers, pizza, and chicken in {CITY}. Reach out
              for orders, catering, or feedback.
            </p>
          </Fade>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: direct contact */}
          <div className="space-y-3 lg:sticky lg:top-24 lg:col-span-5">
            {INFO.map((item, i) => (
              <Fade key={item.label} delay={0.08 + i * 0.05}>
                <InfoRow {...item} />
              </Fade>
            ))}

            <Fade delay={0.35} className="pt-2">
              <motion.a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                {...hoverTap(1.02, 0.98)}
                style={{ backgroundColor: PALETTE.lime, color: PALETTE.ink }}
                className={cx(
                  "flex items-center justify-between gap-4 rounded-[2rem] border-0 p-5 md:p-6",
                  focusRing
                )}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cx(iconChip, "h-12 w-12")}
                    style={{ backgroundColor: PALETTE.ink, color: PALETTE.lime }}
                  >
                    <MessageCircle size={20} strokeWidth={2.3} />
                  </span>
                  <div>
                    <p className="font-body mb-1 text-[10px] font-extrabold uppercase tracking-widest">
                      Instant {selectedTopic} chat
                    </p>
                    <p className="text-lg font-black uppercase tracking-tight">
                      Chat on WhatsApp
                    </p>
                  </div>
                </div>
                <ArrowRight size={18} strokeWidth={2.5} className="shrink-0" />
              </motion.a>
            </Fade>
          </div>

          {/* RIGHT: form */}
          <Fade delay={0.2} className="lg:col-span-7">
            <div
              className="rounded-[2.5rem] border-0 p-5 sm:p-6 md:p-10"
              style={{ backgroundColor: PALETTE.surface }}
            >
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    role="status"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1, transition: SPRING }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <div
                      className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border-0"
                      style={{
                        backgroundColor: PALETTE.success,
                        color: PALETTE.white,
                      }}
                    >
                      <Check size={30} strokeWidth={3} />
                    </div>
                    <h2 className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] md:text-5xl">
                      Message sent
                    </h2>
                    <p
                      className="font-body mt-4 max-w-sm text-sm font-medium leading-relaxed opacity-85"
                      style={{ color: PALETTE.ink }}
                    >
                      Thanks for reaching out to {BRAND} in {CITY}. We&apos;ll
                      reply shortly. For instant orders, message us on WhatsApp.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <motion.a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        {...hoverTap()}
                        style={{
                          backgroundColor: PALETTE.lime,
                          color: PALETTE.ink,
                        }}
                        className={cx(btnClass, focusRing)}
                      >
                        <span>Open WhatsApp</span>
                        <ArrowRight size={14} strokeWidth={2.5} />
                      </motion.a>
                      <button
                        type="button"
                        onClick={() => setSent(false)}
                        style={{
                          backgroundColor: PALETTE.ink,
                          color: PALETTE.lime,
                        }}
                        className={cx(
                          btnClass,
                          "transition-opacity hover:opacity-90",
                          focusRing
                        )}
                      >
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="form" exit={{ opacity: 0 }}>
                    <div className="mb-8">
                      <h2 className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] md:text-5xl">
                        Send a Message
                      </h2>
                      <p
                        className="font-body mt-3 text-sm font-medium leading-relaxed opacity-75"
                        style={{ color: PALETTE.ink }}
                      >
                        Pick a topic and fill in the fields below—our {CITY}{" "}
                        team responds quickly.
                      </p>
                    </div>

                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      className="relative space-y-6"
                      noValidate
                    >
                      <fieldset className="border-0 p-0">
                        <legend
                          className={labelClass}
                          style={{ color: PALETTE.ink }}
                        >
                          What is this about?
                        </legend>
                        <div className="flex flex-wrap gap-2">
                          {TOPICS.map((t) => {
                            const isSelected = selectedTopic === t.id;
                            return (
                              <label key={t.id} className="cursor-pointer">
                                <input
                                  type="radio"
                                  value={t.id}
                                  className="sr-only"
                                  {...register("topic")}
                                />
                                <span
                                  className={cx(
                                    "block rounded-full border-0 px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wide transition-transform duration-200 hover:scale-105",
                                    focusRing
                                  )}
                                  style={
                                    isSelected
                                      ? {
                                        backgroundColor: PALETTE.lime,
                                        color: PALETTE.ink,
                                      }
                                      : {
                                        backgroundColor: PALETTE.white,
                                        color: PALETTE.ink,
                                      }
                                  }
                                >
                                  {t.id}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="grid gap-5 sm:grid-cols-2">
                        {FIELDS.map(({ name, rules, ...field }) => (
                          <Field
                            key={name}
                            id={name}
                            error={errors[name]}
                            reg={register(name, rules)}
                            {...field}
                          />
                        ))}
                      </div>

                      <Field
                        as="textarea"
                        id="message"
                        label="Message"
                        rows={5}
                        placeholder={activeTopicObj.hint}
                        className="resize-none"
                        error={errors.message}
                        reg={register("message", {
                          required: "Message is required",
                          minLength: {
                            value: 10,
                            message: "Use at least 10 characters",
                          },
                        })}
                      />

                      {/* Honeypot */}
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        className="absolute -left-[9999px] h-0 w-0 opacity-0"
                        {...register("website")}
                      />

                      {submitError && (
                        <p
                          role="alert"
                          className="font-body rounded-2xl border-0 px-5 py-3 text-xs font-bold"
                          style={{
                            backgroundColor: PALETTE.white,
                            color: PALETTE.red,
                          }}
                        >
                          {submitError}
                        </p>
                      )}

                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        {...hoverTap()}
                        style={{
                          backgroundColor: PALETTE.lime,
                          color: PALETTE.ink,
                        }}
                        className={cx(
                          btnClass,
                          "w-full px-8 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto",
                          focusRing
                        )}
                      >
                        <span>
                          {isSubmitting
                            ? "Sending…"
                            : `Send ${selectedTopic} Message`}
                        </span>
                        <Send size={14} strokeWidth={2.5} />
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Fade>
        </div>
      </div>

      {/* FOOTER */}
      <footer
        className="border-0 px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 sm:px-6 lg:px-12"
        style={{ backgroundColor: PALETTE.white }}
      >
        <div
          className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-widest opacity-85 sm:flex-row"
          style={{ color: PALETTE.ink }}
        >
          <p>
            © {year} {BRAND} · {SLOGAN} · All rights reserved.
          </p>
          <Link
            to="/returnPolicy"
            className={cx(
              "rounded-full border-0 px-3 py-2.5 transition-colors hover:text-[#E11D1D]",
              focusRing
            )}
          >
            Return Policy
          </Link>
        </div>
      </footer>
    </div>
  );
}