// JControls — floating EN / বাং switch and sound toggle, plus a sparkle trail that follows the
// cursor (desktop) or bursts where guests tap (phone). Place once: Position Fixed, top-right, z-index 10.
import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { J, Star, useJFonts, useLang, setLang, setDefaultLang, useSound, setSound, ting, isCanvas } from "./JKit.tsx"

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function JControls(p: any) {
    useJFonts()
    const l = useLang()
    const sound = useSound()
    const canvas = isCanvas()
    const calm = useReducedMotion()
    const [sparks, setSparks] = useState<{ id: number; x: number; y: number; r: number }[]>([])
    const last = useRef(0)
    useEffect(() => setDefaultLang(p.defaultLang), [p.defaultLang])
    useEffect(() => {
        if (!p.sparkles || canvas || calm) return
        let n = 0
        const add = (x: number, y: number, burst: number) => {
            const items = Array.from({ length: burst }, () => ({ id: ++n + Math.random(), x: x + (Math.random() - 0.5) * 30, y: y + (Math.random() - 0.5) * 30, r: Math.random() * 180 }))
            setSparks((s) => [...s.slice(-18), ...items])
            items.forEach((it) => setTimeout(() => setSparks((s) => s.filter((k) => k.id !== it.id)), 900))
        }
        const move = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return
            const now = performance.now()
            if (now - last.current < 70) return
            last.current = now
            add(e.clientX, e.clientY, 1)
        }
        const down = (e: PointerEvent) => {
            if ((e.target as HTMLElement).closest("input,textarea,[data-no-spark]")) return
            add(e.clientX, e.clientY, 5)
        }
        window.addEventListener("pointermove", move, { passive: true })
        window.addEventListener("pointerdown", down, { passive: true })
        return () => {
            window.removeEventListener("pointermove", move)
            window.removeEventListener("pointerdown", down)
        }
    }, [p.sparkles, canvas, calm])
    const pill: React.CSSProperties = { position: "relative", minWidth: 44, height: 40, border: 0, borderRadius: 999, background: "transparent", cursor: "pointer", fontFamily: J.sans, fontWeight: 700, fontSize: 14, padding: "0 12px" }
    return (
        <>
            <div data-no-spark style={{ display: "inline-flex", alignItems: "center", gap: 2, padding: 4, borderRadius: 999, background: "rgba(7,28,34,.55)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", border: "1px solid rgba(255,244,218,.25)" }}>
                {(["en", "bn"] as const).map((k) => (
                    <button key={k} type="button" aria-pressed={l === k} onClick={() => (setLang(k), ting(k === "bn" ? 1.33 : 1, 0.6))} style={{ ...pill, color: l === k ? J.ink : J.moon, fontFamily: k === "bn" ? J.bn : J.sans }}>
                        {l === k && <motion.span layoutId="j-lang" className="j-opal" style={{ position: "absolute", inset: 0, borderRadius: 999 }} transition={{ type: "spring", stiffness: 500, damping: 34 }} />}
                        <span style={{ position: "relative" }}>{k === "en" ? "EN" : "বাং"}</span>
                    </button>
                ))}
                <button type="button" aria-pressed={sound} aria-label={sound ? "Mute sounds" : "Turn sounds on"} onClick={() => (setSound(!sound), !sound && setTimeout(() => ting(1.5), 20))} style={{ ...pill, width: 40, padding: 0, color: J.moon, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                        <path d="M3 7 H6 L10 3 V15 L6 11 H3 Z" fill={J.moon} />
                        {sound ? <path d="M12.5 6 C14 7.5 14 10.5 12.5 12 M14.5 4 C17 6.5 17 11.5 14.5 14" stroke={J.moon} strokeWidth="1.4" fill="none" strokeLinecap="round" /> : <path d="M12 6 L17 12 M17 6 L12 12" stroke={J.moon} strokeWidth="1.4" strokeLinecap="round" />}
                    </svg>
                </button>
            </div>
            {!canvas && (
                <div aria-hidden="true" style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 3000 }}>
                    <AnimatePresence>
                        {sparks.map((s) => (
                            <motion.div key={s.id} initial={{ opacity: 1, scale: 0.4, rotate: s.r }} animate={{ opacity: 0, scale: 1, y: 22, rotate: s.r + 90 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} style={{ position: "absolute", left: s.x - 7, top: s.y - 7 }}>
                                <Star size={14} color={Math.random() > 0.5 ? J.moon : "#F6DCEB"} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </>
    )
}
JControls.defaultProps = { defaultLang: "en", sparkles: true }
addPropertyControls(JControls, {
    defaultLang: { type: ControlType.Enum, title: "First language", options: ["en", "bn"], optionTitles: ["English", "বাংলা"] },
    sparkles: { type: ControlType.Boolean, title: "Sparkle trail" },
})
