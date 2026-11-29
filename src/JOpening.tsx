// JOpening — "hold the moon". Guests press and hold the moon; a ring fills, the phone vibrates lightly,
// and when full the moon flips into an opal invitation card before the page appears.
// Keyboard: hold Space or Enter. Reduced motion: a single tap opens it.
// Place once: Position Fixed, full viewport, z-index 9.
import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence } from "framer-motion"
import { J, Moon, Sky, Star, T, ting, isCanvas, useCalm, useJFonts, useLang } from "./JKit.tsx"

const HOLD_MS = 1200

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 * @framerIntrinsicWidth 390
 */
export default function JOpening(p: any) {
    useJFonts()
    const l = useLang()
    const bn = l === "bn"
    const canvas = isCanvas()
    const calm = useCalm()
    const [prog, setProg] = useState(0)
    const [stage, setStage] = useState<"closed" | "flip" | "gone">("closed")
    const raf = useRef<number>()
    const start = useRef(0)
    const btn = useRef<HTMLButtonElement>(null)
    useEffect(() => {
        if (canvas) return
        const h = document.documentElement
        const prev = h.style.overflow
        if (stage !== "gone") h.style.overflow = "hidden"
        return () => {
            h.style.overflow = prev
        }
    }, [stage, canvas])
    useEffect(() => {
        if (!canvas) btn.current?.focus({ preventScroll: true })
    }, [])
    const finish = () => {
        cancelAnimationFrame(raf.current!)
        setProg(1)
        ting(1.5, 1.2)
        try {
            navigator.vibrate?.(30)
            window.dispatchEvent(new CustomEvent("invite-opened"))
        } catch {}
        window.scrollTo({ top: 0 })
        if (calm) return setStage("gone")
        setStage("flip")
        setTimeout(() => setStage("gone"), 1900)
    }
    const down = () => {
        if (stage !== "closed") return
        if (calm) return finish()
        start.current = performance.now()
        let lastTick = 0
        const loop = () => {
            const v = Math.min(1, (performance.now() - start.current) / HOLD_MS)
            setProg(v)
            const step = Math.floor(v * 4)
            if (step > lastTick) {
                lastTick = step
                ting(1 + step * 0.12, 0.35)
            }
            if (v >= 1) finish()
            else raf.current = requestAnimationFrame(loop)
        }
        raf.current = requestAnimationFrame(loop)
    }
    const up = () => {
        if (stage !== "closed") return
        cancelAnimationFrame(raf.current!)
        setProg(0)
    }
    const C = 2 * Math.PI * 92
    const flipped = stage !== "closed"
    const scene = (
        <div style={{ position: "relative", width: "100%", height: "100%", background: `radial-gradient(120% 80% at 50% 30%, ${J.tealSoft} 0%, ${J.teal} 45%, ${J.night} 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, overflow: "hidden", fontFamily: J.sans, color: J.moon, padding: "24px 16px", boxSizing: "border-box" }}>
            <Sky count={60} />
            <motion.div animate={{ opacity: flipped ? 0 : 1 }} style={{ position: "relative", textAlign: "center", display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontFamily: bn ? J.bnHand : J.hand, fontSize: 28, color: "#F6DCEB" }}>
                    <T en={p.kicker} bn={p.kickerBn} hand />
                </span>
                <span style={{ fontFamily: bn ? J.bnDisplay : J.serif, fontStyle: bn ? "normal" : "italic", fontSize: "clamp(40px, 11vw, 64px)", lineHeight: 1 }}>
                    <T en={p.names} bn={p.namesBn} />
                </span>
            </motion.div>
            <div style={{ position: "relative", width: 220, height: 220, perspective: 1000 }}>
                <motion.div animate={{ rotateY: flipped ? 180 : 0, scale: flipped ? 1.15 : 1 }} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
                    {/* front: the moon with progress ring */}
                    <motion.button
                        ref={btn}
                        type="button"
                        aria-label={bn ? "চাঁদটি চেপে ধরে রাখুন" : "Press and hold the moon to open"}
                        onPointerDown={down}
                        onPointerUp={up}
                        onPointerLeave={up}
                        onPointerCancel={up}
                        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && (e.preventDefault(), down())}
                        onKeyUp={(e) => (e.key === " " || e.key === "Enter") && up()}
                        onContextMenu={(e) => e.preventDefault()}
                        animate={{ scale: 1 - prog * 0.06 }}
                        style={{ position: "absolute", inset: 0, border: 0, background: "transparent", cursor: "pointer", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", touchAction: "none", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none", borderRadius: "50%" }}
                    >
                        <svg viewBox="0 0 220 220" width="220" height="220" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
                            <circle cx="110" cy="110" r="92" fill="none" stroke="rgba(255,244,218,.18)" strokeWidth="3" />
                            <circle cx="110" cy="110" r="92" fill="none" stroke="url(#jring)" strokeWidth="4" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - prog)} transform="rotate(-90 110 110)" />
                            <defs>
                                <linearGradient id="jring" x1="0" x2="1">
                                    <stop offset="0%" stopColor="#F6DCEB" />
                                    <stop offset="50%" stopColor="#DCE6FA" />
                                    <stop offset="100%" stopColor="#FBEFD5" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <motion.div animate={calm ? undefined : { y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ position: "absolute", inset: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Moon size={150} />
                        </motion.div>
                    </motion.button>
                    {/* back: opal card */}
                    <div className="j-opal" style={{ position: "absolute", inset: -20, borderRadius: 26, transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, color: J.ink, textAlign: "center", boxShadow: "0 30px 60px -30px rgba(0,0,0,.6)" }}>
                        <Star size={22} color={J.red} />
                        <span style={{ fontFamily: J.hand, fontSize: 24, color: J.red }}>
                            <T en={p.cardKicker} bn={p.cardKickerBn} hand />
                        </span>
                        <span style={{ fontFamily: bn ? J.bnDisplay : J.serif, fontStyle: bn ? "normal" : "italic", fontSize: 34, lineHeight: 1 }}>
                            <T en={p.names} bn={p.namesBn} />
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: bn ? 0 : "0.12em" }}>
                            <T en={p.date} bn={p.dateBn} />
                        </span>
                    </div>
                </motion.div>
            </div>
            <motion.div animate={{ opacity: flipped ? 0 : 1 }} style={{ position: "relative", textAlign: "center", fontWeight: 700, fontSize: 15 }}>
                {prog > 0 && prog < 1 ? (
                    <span>{bn ? "আরেকটু…" : "keep holding…"}</span>
                ) : (
                    <T en={p.hint} bn={p.hintBn} />
                )}
            </motion.div>
        </div>
    )
    if (canvas) return <div style={{ width: "100%", height: "100%", minHeight: 720 }}>{scene}</div>
    return (
        <AnimatePresence>
            {stage !== "gone" && (
                <motion.div key="j-open" exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }} transition={{ duration: 0.8 }} style={{ position: "fixed", inset: 0, zIndex: 1000, height: "100dvh" }}>
                    {scene}
                </motion.div>
            )}
        </AnimatePresence>
    )
}
JOpening.defaultProps = {
    kicker: "you're invited to", kickerBn: "আপনার দাওয়াত",
    names: "Nusrat & Tahmid", namesBn: "নুসরাত ও তাহমিদ",
    cardKicker: "it's official!", cardKickerBn: "অবশেষে!",
    date: "17 · 01 · 2027", dateBn: "১৭ · ০১ · ২০২৭",
    hint: "Press & hold the moon", hintBn: "চাঁদটি চেপে ধরে রাখুন",
}
addPropertyControls(JOpening, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    names: { type: ControlType.String, title: "Names" }, namesBn: { type: ControlType.String, title: "Names (বাংলা)" },
    cardKicker: { type: ControlType.String, title: "Card line" }, cardKickerBn: { type: ControlType.String, title: "Card line (বাংলা)" },
    date: { type: ControlType.String, title: "Date" }, dateBn: { type: ControlType.String, title: "Date (বাংলা)" },
    hint: { type: ControlType.String, title: "Hint" }, hintBn: { type: ControlType.String, title: "Hint (বাংলা)" },
})
