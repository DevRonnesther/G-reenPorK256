import React, { useEffect, useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import greenPorkIcon from "../assets/logopig.png";

const BRAND = "Greenpork";
const TAGLINE = "Crave the difference";
const CITY = "Gulu City";

const DEFAULT_ROUTE = "/login";
const DEFAULT_MS = 3000;
const FADE_OUT_MS = 350;

const C = {
    red: "#E11D1D",
    lime: "#D9FF00",
    ink: "#111111",
    surface: "#F5F5F5",
    white: "#FFFFFF",
};

const EASE = [0.16, 1, 0.3, 1];

export default function GreenSplash({
    redirectTo = DEFAULT_ROUTE,
    durationMs = DEFAULT_MS,
    allowSkip = true,
    onComplete,
}) {
    const navigate = useNavigate();
    const reducedMotion = useReducedMotion();

    const [leaving, setLeaving] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(Math.max(0, Math.ceil(durationMs / 1000)));

    const leavingRef = useRef(false);
    const startedAtRef = useRef(Date.now());
    const completeRef = useRef(onComplete);
    completeRef.current = onComplete;

    const goNext = useCallback(() => {
        completeRef.current?.();
        navigate(redirectTo, { replace: true });
    }, [navigate, redirectTo]);

    const startLeave = useCallback(() => {
        if (leavingRef.current) return;
        leavingRef.current = true;

        if (reducedMotion) {
            goNext();
            return;
        }
        setLeaving(true);
    }, [goNext, reducedMotion]);

    useEffect(() => {
        if (durationMs <= 0) {
            goNext();
            return;
        }
        startedAtRef.current = Date.now();
        const timer = setTimeout(startLeave, durationMs);
        return () => clearTimeout(timer);
    }, [durationMs, startLeave, goNext]);

    useEffect(() => {
        if (durationMs <= 0 || leaving) return;
        const tick = setInterval(() => {
            const elapsed = Math.min(durationMs, Date.now() - startedAtRef.current);
            setSecondsLeft(Math.max(0, Math.ceil((durationMs - elapsed) / 1000)));
        }, 100);
        return () => clearInterval(tick);
    }, [durationMs, leaving]);

    useEffect(() => {
        if (!leaving) return;
        const timer = setTimeout(goNext, FADE_OUT_MS);
        return () => clearTimeout(timer);
    }, [leaving, goNext]);

    useEffect(() => {
        if (!allowSkip) return;
        function onKey(e) {
            const tag = e.target?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA") return;
            if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
                e.preventDefault();
                startLeave();
            }
        }
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [allowSkip, startLeave]);

    const fadeOutSec = FADE_OUT_MS / 1000;

    return (
        <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: leaving ? 0 : 1 }}
            transition={{
                duration: reducedMotion ? 0.1 : leaving ? fadeOutSec : 0.45,
                ease: EASE,
            }}
            onClick={allowSkip ? startLeave : undefined}
            aria-label={`${BRAND} splash screen`}
            aria-busy={!leaving}
            style={{ backgroundColor: C.white, color: C.ink }}
            className={`fixed inset-0 z-50 flex min-h-[100dvh] w-full select-none flex-col justify-between overflow-hidden border-0 px-4 pt-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] font-body sm:px-6 md:pb-6 lg:px-12 ${allowSkip ? "cursor-pointer" : ""
                }`}
        >
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        .font-display { font-family: 'Archivo', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
      `}</style>

            {/* TOP PILL */}
            <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.05 } }}
                className="relative z-20 flex w-full items-center justify-between md:justify-center"
            >
                <span
                    style={{ backgroundColor: C.surface, color: C.ink }}
                    className="font-display rounded-full border-0 px-3.5 py-2 text-[10px] font-extrabold uppercase tabular-nums tracking-wider"
                >
                    {BRAND} · {durationMs > 0 ? `${secondsLeft}s` : "READY"}
                </span>
            </motion.div>

            {/* CENTER STAGE */}
            <div className="relative z-10 my-auto flex min-h-0 flex-1 flex-col items-center justify-center py-2">
                <div
                    aria-hidden="true"
                    style={{ color: C.surface, fontSize: "clamp(3.35rem, 18vw, 16rem)" }}
                    className="font-display pointer-events-none absolute inset-x-0 top-10 flex flex-col items-start text-left font-black uppercase leading-[0.84] tracking-[-0.04em] md:inset-0 md:items-center md:justify-center md:text-center md:leading-[0.82]"
                >
                    <motion.span
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.08 } }}
                    >
                        GREEN
                    </motion.span>
                    <motion.span
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.16 } }}
                    >
                        PORK
                    </motion.span>
                </div>

                <div className="relative flex w-full flex-1 items-center justify-center pt-6 md:h-full md:pt-0">
                    {!reducedMotion && (
                        <motion.div
                            aria-hidden="true"
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={
                                leaving
                                    ? { opacity: 0, scale: 1.25 }
                                    : { opacity: [0.45, 0.85, 0.45], scale: [0.92, 1.06, 0.92] }
                            }
                            transition={
                                leaving
                                    ? { duration: fadeOutSec, ease: EASE }
                                    : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                            }
                            style={{ backgroundColor: C.surface }}
                            className="pointer-events-none absolute h-48 w-48 rounded-full border-0 sm:h-64 sm:w-64 lg:h-80 lg:w-80"
                        />
                    )}

                    <motion.div
                        initial={
                            reducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.68, y: 24, rotate: -6 }
                        }
                        animate={
                            reducedMotion
                                ? { opacity: leaving ? 0 : 1 }
                                : leaving
                                    ? { opacity: 0, scale: 1.12, y: -12 }
                                    : { opacity: 1, scale: 1, y: 0, rotate: 0 }
                        }
                        transition={
                            leaving
                                ? { duration: fadeOutSec, ease: EASE }
                                : { type: "spring", stiffness: 220, damping: 19 }
                        }
                        className="relative z-10 flex h-[38dvh] max-h-[360px] w-full items-center justify-center sm:h-[44dvh] sm:max-h-[420px] lg:h-[52dvh]"
                    >
                        <motion.img
                            src={greenPorkIcon}
                            alt={`${BRAND} logo`}
                            draggable={false}
                            animate={reducedMotion ? {} : { y: [0, -8, 0], rotate: [-1.5, 1.5, -1.5] }}
                            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                            className="pointer-events-none h-full max-w-[82vw] object-contain will-change-transform lg:max-w-[36rem]"
                        />
                    </motion.div>

                    <motion.div
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay: 0.28 } }}
                        style={{ backgroundColor: C.red, color: C.white }}
                        className="font-display pointer-events-none absolute bottom-2 left-1 z-20 -rotate-3 rounded-2xl border-0 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wide sm:left-4 sm:px-4 sm:py-2 sm:text-[11px] md:bottom-[14%] md:left-[10%] lg:bottom-[18%] lg:left-[24%] lg:px-5 lg:py-2.5 lg:text-xs"
                    >
                        {CITY}
                    </motion.div>

                    <motion.div
                        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay: 0.38 } }}
                        style={{ backgroundColor: C.lime, color: C.ink }}
                        className="font-display pointer-events-none absolute right-1 top-6 z-20 rotate-3 rounded-full border-0 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wide sm:right-4 sm:px-4 sm:py-2 sm:text-[11px] md:right-[10%] md:top-[52%] md:rotate-0 lg:right-[24%] lg:top-[54%] lg:px-5 lg:py-2.5 lg:text-xs"
                    >
                        {TAGLINE}
                    </motion.div>
                </div>
            </div>

            {/* BOTTOM BAR */}
            <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE, delay: 0.22 } }}
                className="relative z-20 mx-auto flex w-full max-w-sm flex-col items-center gap-3"
            >
                {allowSkip && (
                    <motion.button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            startLeave();
                        }}
                        whileHover={reducedMotion ? undefined : { scale: 1.04 }}
                        whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                        style={{ backgroundColor: C.ink, color: C.lime }}
                        className="font-display flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-5 text-xs font-extrabold uppercase tracking-wide focus-visible:outline-none md:h-10"
                    >
                        Tap or press Enter to skip
                    </motion.button>
                )}

                {durationMs > 0 && (
                    <div
                        aria-hidden="true"
                        style={{ backgroundColor: C.surface }}
                        className="h-1.5 w-full overflow-hidden rounded-full border-0"
                    >
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: leaving ? 1 : 1 }}
                            transition={{ duration: leaving ? fadeOutSec : durationMs / 1000, ease: "linear" }}
                            style={{ backgroundColor: C.red }}
                            className="h-full origin-left rounded-full border-0"
                        />
                    </div>
                )}
            </motion.div>
        </motion.main>
    );
}