// JKit — shared engine for "Jochona" (জোছনা), a Gen-Z Biye template: midnight teal, opal shimmer,
// red-veil accents, hand-drawn scribbles. Language switch, sound, sparkles, tokens and helpers.
// Customers don't edit this file: every section has its own controls in the right panel.
import * as React from "react"
import { useEffect, useState } from "react"
import { RenderTarget } from "framer"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export const J = {
    night: "#071C22",
    teal: "#0E2F36",
    tealSoft: "#174751",
    moon: "#FFF4DA",
    paper: "#FBF7EF",
    ink: "#0B1D22",
    red: "#C3262E",
    redSoft: "#F3C9C6",
    opal: "linear-gradient(115deg,#E9F4F1 0%,#F6DCEB 22%,#DCE6FA 44%,#FBEFD5 66%,#DDF3EA 84%,#F4DCF0 100%)",
    serif: '"Instrument Serif", "Times New Roman", serif',
    sans: '"DM Sans", "Hind Siliguri", system-ui, sans-serif',
    hand: '"Caveat", "Comic Sans MS", cursive',
    bn: '"Hind Siliguri", "Noto Sans Bengali", sans-serif',
    bnDisplay: '"Tiro Bangla", "Hind Siliguri", serif',
    bnHand: '"Atma", "Hind Siliguri", cursive',
}
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
const FONTS = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Caveat:wght@500;700&family=Hind+Siliguri:wght@400;500;600&family=Tiro+Bangla:ital@0;1&family=Atma:wght@500;600&display=swap"

export function useJFonts() {
    useEffect(() => {
        if (typeof document === "undefined" || document.getElementById("j-fonts")) return
        const l = document.createElement("link")
        l.id = "j-fonts"
        l.rel = "stylesheet"
        l.href = FONTS
        document.head.appendChild(l)
        // opal shimmer keyframes, shared by every section
        const s = document.createElement("style")
        s.id = "j-css"
        s.textContent = `@keyframes jopal{0%{background-position:0% 50%}100%{background-position:200% 50%}}.j-opal{background:${J.opal};background-size:200% 100%;animation:jopal 8s linear infinite}@media (prefers-reduced-motion: reduce){.j-opal{animation:none}}`
        document.head.appendChild(s)
    }, [])
}
export function isCanvas() {
    try {
        return RenderTarget.current() === RenderTarget.canvas
    } catch {
        return false
    }
}
export function useCalm() {
    return !!useReducedMotion() || isCanvas()
}
export function useMedia(q: string) {
    const [m, setM] = useState(false)
    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return
        const mq = window.matchMedia(q)
        const on = () => setM(mq.matches)
        on()
        mq.addEventListener ? mq.addEventListener("change", on) : mq.addListener(on)
        return () => (mq.removeEventListener ? mq.removeEventListener("change", on) : mq.removeListener(on))
    }, [q])
    return m
}

/* ---------- language ---------- */
export type Lang = "en" | "bn"
const LK = "j-lang"
let LDEF: Lang = "en"
export function useLang(): Lang {
    const [l, setL] = useState<Lang>(LDEF)
    useEffect(() => {
        try {
            const s = localStorage.getItem(LK) as Lang | null
            if (s === "en" || s === "bn") setL(s)
        } catch {}
        const on = (e: any) => setL(e.detail)
        window.addEventListener(LK, on)
        return () => window.removeEventListener(LK, on)
    }, [])
    return l
}
export function setLang(l: Lang) {
    try {
        localStorage.setItem(LK, l)
    } catch {}
    window.dispatchEvent(new CustomEvent(LK, { detail: l }))
}
export function setDefaultLang(l: Lang) {
    LDEF = l
    try {
        if (!localStorage.getItem(LK)) setLang(l)
    } catch {}
}
export const tr = (l: Lang, en: string, bn?: string) => (l === "bn" && bn ? bn : en)
const BND = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"]
export const num = (l: Lang, s: string | number) => (l === "bn" ? String(s).replace(/\d/g, (d) => BND[+d]) : String(s))
export function T({ en, bn, style, hand }: { en: string; bn?: string; style?: React.CSSProperties; hand?: boolean }) {
    const l = useLang()
    const b = l === "bn" && !!bn
    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.span key={l + (b ? bn : en)} initial={{ opacity: 0, filter: "blur(4px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} lang={b ? "bn" : "en"} style={{ ...style, ...(b && hand ? { fontFamily: J.bnHand } : {}) }}>
                {b ? bn : en}
            </motion.span>
        </AnimatePresence>
    )
}

/* ---------- sound: a soft glass "ting" (synthesised) ---------- */
const SK = "j-sound"
let ctx: AudioContext | null = null
export const soundOn = () => {
    try {
        return localStorage.getItem(SK) !== "off"
    } catch {
        return true
    }
}
export function setSound(on: boolean) {
    try {
        localStorage.setItem(SK, on ? "on" : "off")
    } catch {}
    window.dispatchEvent(new CustomEvent(SK, { detail: on }))
}
export function useSound() {
    const [on, setOn] = useState(true)
    useEffect(() => {
        setOn(soundOn())
        const h = (e: any) => setOn(e.detail)
        window.addEventListener(SK, h)
        return () => window.removeEventListener(SK, h)
    }, [])
    return on
}
export function ting(pitch = 1, vol = 1) {
    if (typeof window === "undefined" || !soundOn() || isCanvas()) return
    try {
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext
        ctx = ctx || new AC()
        const c = ctx!
        if (c.state === "suspended") c.resume()
        const t0 = c.currentTime
        ;[1, 1.5, 2.01].forEach((m, i) => {
            const o = c.createOscillator()
            const g = c.createGain()
            o.type = "sine"
            o.frequency.value = 880 * pitch * m
            g.gain.setValueAtTime(0, t0 + i * 0.03)
            g.gain.linearRampToValueAtTime(0.04 * vol, t0 + i * 0.03 + 0.005)
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.03 + 1.1)
            o.connect(g)
            g.connect(c.destination)
            o.start(t0 + i * 0.03)
            o.stop(t0 + i * 0.03 + 1.2)
        })
    } catch {}
}

/* ---------- ornaments ---------- */
export function Star({ size = 16, color = J.moon, style }: { size?: number; color?: string; style?: React.CSSProperties }) {
    return (
        <svg viewBox="-10 -10 20 20" width={size} height={size} style={style} aria-hidden="true">
            <path d="M0 -10 C1 -2 2 -1 10 0 C2 1 1 2 0 10 C-1 2 -2 1 -10 0 C-2 -1 -1 -2 0 -10Z" fill={color} />
        </svg>
    )
}
/** Hand-drawn scribble shapes, drawn on when they enter view. */
export function Scribble({ kind = "underline", color = J.red, width = 160, style, delay = 0 }: { kind?: "underline" | "circle" | "heart" | "arrow" | "stars"; color?: string; width?: number; style?: React.CSSProperties; delay?: number }) {
    const calm = useCalm()
    const paths: Record<string, { vb: string; d: string[] }> = {
        underline: { vb: "0 0 200 30", d: ["M4 18 C40 8 80 26 120 14 S180 10 196 16", "M20 24 C70 18 120 26 170 20"] },
        circle: { vb: "0 0 200 90", d: ["M100 6 C40 4 6 26 8 48 C10 74 60 86 110 84 C170 82 196 60 192 38 C188 16 140 2 84 10"] },
        heart: { vb: "0 0 60 56", d: ["M30 50 C8 34 2 20 10 10 C18 2 28 6 30 16 C32 6 44 0 52 10 C60 22 50 36 30 50 Z"] },
        arrow: { vb: "0 0 120 60", d: ["M6 50 C30 20 70 10 108 18", "M94 6 L110 18 L94 30"] },
        stars: { vb: "0 0 60 40", d: ["M12 4 L14 14 L24 16 L14 18 L12 28 L10 18 L0 16 L10 14 Z", "M44 18 L45 24 L51 25 L45 26 L44 32 L43 26 L37 25 L43 24 Z"] },
    }
    const p = paths[kind]
    return (
        <svg viewBox={p.vb} width={width} style={{ overflow: "visible", ...style }} aria-hidden="true">
            {p.d.map((d, i) => (
                <motion.path key={i} d={d} fill="none" stroke={color} strokeWidth={kind === "heart" || kind === "stars" ? 2.5 : 3} strokeLinecap="round" strokeLinejoin="round" initial={calm ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.25 }} />
            ))}
        </svg>
    )
}
/** Night sky full of twinkling stars (CSS only, cheap). */
export function Sky({ count = 40, seed = 1 }: { count?: number; seed?: number }) {
    const calm = useCalm()
    const stars = Array.from({ length: count }, (_, i) => {
        const r = (k: number) => Math.abs(Math.sin((i + 1) * k * seed))
        return { x: r(12.9) * 100, y: r(78.2) * 100, s: 1 + r(3.3) * 2.4, d: r(5.1) * 4 }
    })
    return (
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
            {stars.map((s, i) => (
                <motion.span key={i} animate={calm ? undefined : { opacity: [0.2, 1, 0.2] }} transition={{ duration: 2.5 + s.d, repeat: Infinity, delay: s.d }} style={{ position: "absolute", left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, borderRadius: "50%", background: J.moon, boxShadow: `0 0 ${s.s * 3}px ${J.moon}` }} />
            ))}
        </div>
    )
}
/** The moon (full), with soft craters; `fill` 0..1 lights it from left to right (a "phase"). */
export function Moon({ size = 160, fill = 1, glow = true }: { size?: number; fill?: number; glow?: boolean }) {
    const id = React.useId().replace(/:/g, "")
    const shift = (1 - Math.max(0, Math.min(1, fill))) * 2 * 50 // shadow offset
    return (
        <svg viewBox="-50 -50 100 100" width={size} height={size} style={{ overflow: "visible", filter: glow ? `drop-shadow(0 0 ${size / 6}px rgba(255,244,218,.55))` : undefined }} aria-hidden="true">
            <defs>
                <radialGradient id={`mg${id}`} cx="35%" cy="35%">
                    <stop offset="0%" stopColor="#FFFBEF" />
                    <stop offset="100%" stopColor="#F2E2BC" />
                </radialGradient>
                <clipPath id={`mc${id}`}>
                    <circle r="46" />
                </clipPath>
            </defs>
            <circle r="46" fill={`url(#mg${id})`} />
            <g fill="#E6D3A6" opacity=".55">
                <circle cx="-14" cy="-10" r="8" />
                <circle cx="16" cy="12" r="11" />
                <circle cx="-8" cy="22" r="5" />
                <circle cx="20" cy="-20" r="4" />
            </g>
            {fill < 1 && (
                <g clipPath={`url(#mc${id})`}>
                    <circle r="47" cx={-shift - 2} fill={J.night} opacity=".88" />
                </g>
            )}
        </svg>
    )
}

/* ---------- shared UI ---------- */
export function Btn({ children, onClick, href, variant = "solid", style, type, disabled, dark = true }: { children: React.ReactNode; onClick?: () => void; href?: string; variant?: "solid" | "ghost" | "opal"; style?: React.CSSProperties; type?: "button" | "submit"; disabled?: boolean; dark?: boolean }) {
    const s: React.CSSProperties = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        minHeight: 52,
        padding: "0 22px",
        borderRadius: 999,
        fontFamily: J.sans,
        fontWeight: 700,
        fontSize: 15,
        textDecoration: "none",
        cursor: disabled ? "default" : "pointer",
        border: variant === "ghost" ? `1.5px solid ${dark ? J.moon : J.ink}` : "0",
        background: variant === "solid" ? (dark ? J.moon : J.ink) : variant === "opal" ? undefined : "transparent",
        color: variant === "solid" ? (dark ? J.ink : J.moon) : variant === "opal" ? J.ink : dark ? J.moon : J.ink,
        opacity: disabled ? 0.6 : 1,
        WebkitTapHighlightColor: "transparent",
        ...style,
    }
    const p: any = { whileHover: { y: -2, scale: 1.02 }, whileTap: { scale: 0.95 }, onClick: () => (ting(1.2, 0.7), onClick && onClick()), style: s, className: variant === "opal" ? "j-opal" : undefined }
    return href ? (
        <motion.a href={href} target="_blank" rel="noopener" {...p}>
            {children}
        </motion.a>
    ) : (
        <motion.button type={type || "button"} disabled={disabled} {...p}>
            {children}
        </motion.button>
    )
}
/** Section heading: handwritten kicker + big editorial serif title with a drawn underline. */
export function Head({ kicker, kickerBn, title, titleBn, dark = true, align = "center" }: { kicker?: string; kickerBn?: string; title: string; titleBn?: string; dark?: boolean; align?: "center" | "left" }) {
    const l = useLang()
    const calm = useCalm()
    const bn = l === "bn" && !!titleBn
    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start", textAlign: align, gap: 4, color: dark ? J.moon : J.ink }}>
            {kicker ? (
                <span style={{ fontFamily: J.hand, fontSize: 26, color: J.red, transform: "rotate(-3deg)", display: "inline-block" }}>
                    <T en={kicker} bn={kickerBn} hand />
                </span>
            ) : null}
            <motion.h2 initial={calm ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }} style={{ margin: 0, fontFamily: bn ? J.bnDisplay : J.serif, fontWeight: 400, fontStyle: bn ? "normal" : "italic", fontSize: bn ? "clamp(36px, 9vw, 64px)" : "clamp(44px, 11vw, 84px)", lineHeight: 0.98, letterSpacing: "-0.01em", textWrap: "balance" as any }}>
                <T en={title} bn={titleBn} />
            </motion.h2>
            <Scribble kind="underline" color={J.red} width={150} />
        </div>
    )
}
export const sectionPad = (v = 96) => ({ padding: `${v}px max(20px, env(safe-area-inset-left)) ${v + 8}px max(20px, env(safe-area-inset-right))`, boxSizing: "border-box" as const })
export function gcal(title: string, date: string, time: string, hours: number, place: string, off = "+06:00") {
    try {
        const s = new Date(`${date}T${time || "12:00"}:00${off}`)
        const e = new Date(s.getTime() + (hours || 3) * 3600e3)
        const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")
        return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${f(s)}/${f(e)}`, location: place }).toString()}`
    } catch {
        return "#"
    }
}
const MEN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const MBN = ["জানু", "ফেব্রু", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টে", "অক্টো", "নভে", "ডিসে"]
export const dayMonth = (l: Lang, d: string) => {
    const [, m, day] = (d || "").split("-").map(Number)
    return day ? (l === "bn" ? `${num(l, day)} ${MBN[m - 1]}` : `${day} ${MEN[m - 1]}`) : ""
}
export const time12 = (l: Lang, t: string) => {
    if (!t) return ""
    const [h, m] = t.split(":").map(Number)
    const s = `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""}`
    return l === "bn" ? `${h < 12 ? "সকাল" : h < 17 ? "দুপুর" : h < 19 ? "সন্ধ্যা" : "রাত"} ${num(l, s)}টা` : `${s} ${h >= 12 ? "PM" : "AM"}`
}
const U = (i: string) => `https://images.unsplash.com/photo-${i}?auto=format&fit=crop&w=900&q=70`
export const PHOTOS = [U("1760080839561-6b1228ed2e60"), U("1564846792592-b50b90d601a2"), U("1705059215278-9c156bfe777b"), U("1767824122846-aba83bbfb716"), U("1575343661961-396d02abf317"), U("1652943055585-0b932b58b7ea"), U("1493728695749-5a3603bd6908"), U("1767790692459-cdd99cec473c")]
