import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Flame,
  Sparkles,
} from "lucide-react";

const BRAND = "Greenpork";
const TAGLINE = "Crave the difference";
const CITY = "Gulu City";

const C = {
  red: "#E11D1D",
  lime: "#D9FF00",
  ink: "#111111",
  surface: "#F5F5F5",
  white: "#FFFFFF",
};

const EASE = [0.16, 1, 0.3, 1];

const pillBtn =
  "inline-flex items-center justify-center gap-2 rounded-full border-0 text-xs font-black uppercase tracking-wide transition-transform duration-200 focus-visible:outline-none";

const inputCls =
  "h-12 w-full rounded-2xl border-0 bg-[#FFFFFF] px-4 py-3 font-body text-sm font-semibold text-[#111111] placeholder-[#111111]/55 outline-none transition-colors focus:bg-[#D9FF00]/35 focus-visible:outline-none";

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function switchMode(nextMode) {
    setMode(nextMode);
    setErrorMsg("");
  }

  function fillSampleAccount() {
    setMode("login");
    setEmail("customer@greenpork.ug");
    setPassword("Crave2026!");
    setErrorMsg("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    if (mode === "signup" && name.trim().length < 2) {
      setErrorMsg("Enter your name so we know who to greet.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Enter a valid email address.");
      return;
    }
    if (password.trim().length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      navigate("/Products");
    }, 350);
  }

  return (
    <div
      style={{ backgroundColor: C.white, color: C.ink }}
      className="relative min-h-[100dvh] w-full overflow-x-clip border-0 px-4 pb-10 pt-24 font-sans selection:bg-[#D9FF00] selection:text-[#111111] sm:px-6 lg:px-12 lg:pt-28"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        body, .font-sans { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* TOP BAR */}
      <nav
        aria-label="Auth navigation"
        className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-40 px-3 sm:px-6 md:top-4 lg:px-12"
      >
        <div
          style={{ backgroundColor: C.white, color: C.ink }}
          className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border-0 px-3 py-1.5 sm:px-4"
        >
          <Link
            to="/home"
            style={{ backgroundColor: C.surface, color: C.ink }}
            className={`${pillBtn} h-10 px-4 hover:scale-105 active:scale-95`}
          >
            <ArrowLeft size={14} strokeWidth={2.5} />
            <span>Home</span>
          </Link>

          <span
            style={{ backgroundColor: C.lime, color: C.ink }}
            className="hidden rounded-full border-0 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-wider sm:inline-flex"
          >
            {BRAND} · {TAGLINE}
          </span>

          <Link
            to="/Products"
            style={{ backgroundColor: C.lime, color: C.ink }}
            className={`${pillBtn} h-10 px-4 hover:scale-105 active:scale-95`}
          >
            <span>Menu</span>
            <ArrowRight size={14} strokeWidth={2.5} />
          </Link>
        </div>
      </nav>

      {/* MAIN GRID */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
        {/* LEFT BRAND PANEL (60% Ink / 30% Red / 10% Lime) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }}
          style={{ backgroundColor: C.ink, color: C.white }}
          className="flex flex-col justify-between gap-8 rounded-[2.5rem] border-0 p-6 sm:p-10 lg:col-span-6 lg:p-12"
        >
          <div>
            <span
              style={{ backgroundColor: C.lime, color: C.ink }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border-0 px-4 py-2 text-[11px] font-black uppercase tracking-wide"
            >
              <Flame size={13} strokeWidth={2.5} style={{ color: C.red }} />
              <span>{CITY} · Fast Ordering</span>
            </span>

            <h1
              style={{
                color: C.red,
                fontSize: "clamp(3.2rem, 8.5vw, 6.75rem)",
              }}
              className="flex flex-col font-black uppercase leading-[0.84] tracking-[-0.04em]"
            >
              <span>SIGN IN.</span>
              <span style={{ color: C.lime }}>EAT BOLD.</span>
            </h1>

            <p className="font-body mt-6 max-w-md text-sm font-medium leading-relaxed text-[#FFFFFF] sm:text-base">
              Save your spot for fresh pork, burgers, pizza, and chicken in{" "}
              {CITY}. {TAGLINE} every time you order.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span
              style={{ backgroundColor: C.red, color: C.white }}
              className="rounded-full border-0 px-4 py-2 text-[10px] font-black uppercase tracking-widest"
            >
              Pork · Burgers · Pizza · Chicken
            </span>

            <button
              type="button"
              onClick={fillSampleAccount}
              style={{ backgroundColor: C.lime, color: C.ink }}
              className={`${pillBtn} cursor-pointer px-4 py-2.5 hover:scale-105 active:scale-95`}
            >
              <Sparkles size={13} strokeWidth={2.5} />
              <span>Fill Test Login</span>
            </button>
          </div>
        </motion.div>

        {/* RIGHT FORM PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: EASE, delay: 0.08 },
          }}
          style={{ backgroundColor: C.surface, color: C.ink }}
          className="flex flex-col justify-center rounded-[2.5rem] border-0 p-6 sm:p-10 lg:col-span-6 lg:p-12"
        >
          {/* MODE SWITCH */}
          <div className="mb-7 flex items-center gap-2">
            <button
              type="button"
              onClick={() => switchMode("login")}
              style={
                mode === "login"
                  ? { backgroundColor: C.ink, color: C.lime }
                  : { backgroundColor: C.white, color: C.ink }
              }
              className={`${pillBtn} h-10 cursor-pointer px-5 hover:scale-105 active:scale-95`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => switchMode("signup")}
              style={
                mode === "signup"
                  ? { backgroundColor: C.ink, color: C.lime }
                  : { backgroundColor: C.white, color: C.ink }
              }
              className={`${pillBtn} h-10 cursor-pointer px-5 hover:scale-105 active:scale-95`}
            >
              Create Account
            </button>
          </div>

          <h2 className="text-3xl font-black uppercase tracking-tight text-[#111111] sm:text-4xl">
            {mode === "login" ? "Welcome Back" : "Join Greenpork"}
          </h2>
          <p className="font-body mt-1.5 text-sm font-semibold text-[#111111]">
            {mode === "login"
              ? "Enter your details to jump straight to the menu."
              : "Set up an account in seconds for quick orders."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]"
                >
                  <User size={14} strokeWidth={2.5} style={{ color: C.red }} />
                  <span>Your Name</span>
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Lubangaber Ronnie"
                  className={inputCls}
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]"
              >
                <Mail size={14} strokeWidth={2.5} style={{ color: C.red }} />
                <span>Email</span>
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputCls}
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="mb-2 flex cursor-pointer items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]"
              >
                <Lock size={14} strokeWidth={2.5} style={{ color: C.red }} />
                <span>Password</span>
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPass ? "text" : "password"}
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className={`${inputCls} pr-12`}
                />
                <button
                  type="button"
                  aria-label={showPass ? "Hide password" : "Show password"}
                  onClick={() => setShowPass((prev) => !prev)}
                  style={{ color: C.ink }}
                  className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 transition-colors hover:bg-[#D9FF00] focus-visible:outline-none"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                style={{ color: C.red }}
                className="text-xs font-extrabold tracking-tight"
              >
                {errorMsg}
              </p>
            )}

            <div className="pt-2">
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ backgroundColor: C.lime, color: C.ink }}
                className={`${pillBtn} h-12 w-full cursor-pointer px-6 disabled:opacity-60`}
              >
                <span>
                  {submitting
                    ? "Signing In..."
                    : mode === "login"
                      ? "Continue to Menu"
                      : "Create & Continue"}
                </span>
                <ArrowRight size={15} strokeWidth={2.75} />
              </motion.button>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-extrabold">
            <Link
              to="/Products"
              style={{ color: C.red }}
              className="underline underline-offset-4 transition-colors hover:text-[#111111] focus-visible:outline-none"
            >
              Skip &amp; browse as guest
            </Link>

            <Link
              to="/returnPolicy"
              style={{ color: C.ink }}
              className="transition-colors hover:text-[#E11D1D] focus-visible:outline-none"
            >
              Return Policy
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}