// JHero — the couple on a holographic "trading card" that tilts toward your finger or mouse, with a
// rainbow foil sheen that follows it. Hand-drawn scribbles ("finally!!", hearts, arrows) and a red
// veil (ghomta) ribbon across the corner. Tap the card to flip it and read a note on the back.
import * as React from "react"
import { useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { J, Sky, Moon, Scribble, Star, T, ting, useCalm, useJFonts, useLang, EASE, PHOTOS } from "./JKit.tsx"

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JHero(p: any) {
    useJFonts()
    const l = useLang()
    const bn = l === "bn"
    const calm = useCalm()
    const mx = useMotionValue(0.5)
    const my = useMotionValue(0.5)
    const rx = useSpring(useTransform(my, [0, 1], [12, -12]), { stiffness: 150, damping: 15 })
    const ry = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 150, damping: 15 })
    const sheenX = useTransform(mx, [0, 1], ["0%", "100%"])
    const sheen = useTransform(sheenX, (x) => `linear-gradient(120deg, transparent 20%, rgba(255,255,255,.0) 30%, rgba(246,220,235,.55) ${x}, rgba(220,230,250,.5) calc(${x} + 8%), transparent 70%)`)
    const [flip, setFlip] = useState(false)
    const src = p.photo?.src || PHOTOS[0]
    const move = (e: React.PointerEvent) => {
        if (calm) return
        const b = (e.currentTarget as HTMLElement).getBoundingClientRect()
        mx.set((e.clientX - b.left) / b.width)
        my.set((e.clientY - b.top) / b.height)
    }
    return (
        <section style={{ position: "relative", width: "100%", background: `radial-gradient(100% 70% at 50% 0%, ${J.tealSoft}, ${J.teal} 50%, ${J.night})`, color: J.moon, fontFamily: J.sans, overflow: "hidden" }}>
            <Sky count={50} seed={2} />
            <style>{`.j-h{position:relative;max-width:1120px;margin:0 auto;padding:110px max(20px,env(safe-area-inset-left)) 90px max(20px,env(safe-area-inset-right));display:grid;grid-template-columns:1fr;gap:44px;align-items:center;justify-items:center;text-align:center}@media(min-width:900px){.j-h{grid-template-columns:1.05fr .95fr;text-align:left;justify-items:start}}.j-doodle{left:-14px;top:-54px}@media(min-width:900px){.j-doodle{left:-60px;top:60px}}`}</style>
            <div style={{ position: "absolute", right: "-40px", top: "60px", opacity: 0.9 }}>
                <Moon size={140} />
            </div>
            <div className="j-h">
                <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "inherit", position: "relative" }}>
                    <motion.span initial={calm ? false : { opacity: 0, rotate: -8 }} animate={{ opacity: 1, rotate: -4 }} transition={{ delay: 0.3 }} style={{ fontFamily: J.hand, fontSize: 30, color: "#F6DCEB", display: "inline-block" }}>
                        <T en={p.kicker} bn={p.kickerBn} hand />
                    </motion.span>
                    <motion.h1 initial={calm ? false : { opacity: 0, y: 30, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ delay: 0.45, duration: 1, ease: EASE }} style={{ margin: 0, fontFamily: bn ? J.bnDisplay : J.serif, fontWeight: 400, fontStyle: bn ? "normal" : "italic", fontSize: bn ? "clamp(52px, 14vw, 104px)" : "clamp(64px, 18vw, 140px)", lineHeight: 0.86, letterSpacing: "-0.02em" }}>
                        <T en={p.first} bn={p.firstBn} />
                        <span style={{ display: "block", fontFamily: bn ? J.bnHand : J.hand, fontStyle: "normal", fontSize: bn ? "0.5em" : "0.6em", lineHeight: bn ? 1.1 : 0.8, color: J.red, transform: "rotate(-8deg)" }}>{bn ? "ও" : "&"}</span>
                        <T en={p.second} bn={p.secondBn} />
                    </motion.h1>
                    <div style={{ marginTop: -6 }}>
                        <Scribble kind="underline" width={220} color={J.red} delay={1} />
                    </div>
                    <motion.p initial={calm ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} style={{ margin: 0, maxWidth: 420, fontSize: 17, lineHeight: 1.65, opacity: 0.9 }}>
                        <T en={p.text} bn={p.textBn} />
                    </motion.p>
                    <motion.div initial={calm ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="j-opal" style={{ alignSelf: "inherit", color: J.ink, borderRadius: 999, padding: "10px 20px", fontWeight: 700, fontSize: 15 }}>
                        <T en={p.dateLine} bn={p.dateLineBn} />
                    </motion.div>
                </div>

                {/* holo card */}
                <div style={{ position: "relative", perspective: 1000 }}>
                    <motion.div className="j-doodle" style={{ position: "absolute", zIndex: 3, rotate: -14 }} initial={calm ? false : { opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6 }}>
                        <span style={{ fontFamily: bn ? J.bnHand : J.hand, fontSize: 30, color: J.moon }}>
                            <T en={p.doodle} bn={p.doodleBn} hand />
                        </span>
                        <Scribble kind="arrow" width={80} color={J.moon} delay={1.7} style={{ display: "block", transform: "rotate(30deg)" }} />
                    </motion.div>
                    <motion.div style={{ position: "absolute", right: -24, bottom: 40, zIndex: 3 }} animate={calm ? undefined : { rotate: [0, 12, 0], scale: [1, 1.1, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>
                        <Scribble kind="heart" width={50} color={J.red} delay={1.9} />
                    </motion.div>
                    <motion.button
                        type="button"
                        aria-label={bn ? "কার্ডটি উল্টান" : "Flip the card"}
                        onPointerMove={move}
                        onPointerLeave={() => (mx.set(0.5), my.set(0.5))}
                        onClick={() => (setFlip((f) => !f), ting(1.2, 0.7))}
                        initial={calm ? false : { opacity: 0, y: 60, rotate: 6 }}
                        animate={{ opacity: 1, y: 0, rotate: 0, rotateY: flip ? 180 : 0 }}
                        transition={{ duration: 0.9, ease: EASE }}
                        style={{ all: "unset", cursor: "pointer", display: "block", position: "relative", width: "min(76vw, 330px)", aspectRatio: "0.7", rotateX: calm ? 0 : rx, rotateY: calm ? undefined : ry, transformStyle: "preserve-3d" } as any}
                    >
                        {/* front */}
                        <div style={{ position: "absolute", inset: 0, borderRadius: 22, padding: 10, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", boxShadow: "0 40px 60px -30px rgba(0,0,0,.7)" }} className="j-opal">
                            <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 14, overflow: "hidden" }}>
                                <img src={src} alt={p.photo?.alt || "The couple"} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                                <motion.div style={{ position: "absolute", inset: 0, background: sheen, mixBlendMode: "screen" }} />
                                {/* red veil ribbon */}
                                <div style={{ position: "absolute", top: 18, right: -36, width: 160, transform: "rotate(35deg)", background: J.red, color: J.moon, textAlign: "center", fontFamily: J.hand, fontSize: 20, padding: "2px 0", boxShadow: "0 4px 10px rgba(0,0,0,.3)" }}>
                                    <T en={p.ribbon} bn={p.ribbonBn} hand />
                                </div>
                                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "40px 14px 12px", background: "linear-gradient(transparent, rgba(7,28,34,.85))", color: J.moon, display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontWeight: 700, fontSize: 13 }}>
                                    <span>{bn ? "দুর্লভ কার্ড" : "RARE CARD"} ✦ 1/1</span>
                                    <Star size={18} />
                                </div>
                            </div>
                        </div>
                        {/* back */}
                        <div style={{ position: "absolute", inset: 0, borderRadius: 22, transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: J.paper, color: J.ink, padding: 26, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, textAlign: "left", backgroundImage: "repeating-linear-gradient(transparent 0 30px, rgba(11,29,34,.08) 30px 31px)" }}>
                            <span style={{ fontFamily: J.hand, fontSize: 28, color: J.red }}>{bn ? "একটি চিরকুট" : "a little note"}</span>
                            <p style={{ margin: 0, fontFamily: bn ? J.bnHand : J.hand, fontSize: 24, lineHeight: 1.25 }}>
                                <T en={p.note} bn={p.noteBn} hand />
                            </p>
                            <Scribble kind="heart" width={40} color={J.red} />
                        </div>
                    </motion.button>
                    <p style={{ margin: "14px 0 0", textAlign: "center", fontFamily: J.hand, fontSize: 20, opacity: 0.8 }}>{bn ? "ট্যাপ করে উল্টান ↻" : "tap to flip ↻"}</p>
                </div>
            </div>
        </section>
    )
}
JHero.defaultProps = {
    kicker: "save the night!", kickerBn: "রাতটা রেখে দিন!",
    first: "Nusrat", firstBn: "নুসরাত",
    second: "Tahmid", secondBn: "তাহমিদ",
    text: "Two families, one moonlit night, and a lot of biryani. We're getting married and we want you there.", textBn: "দুই পরিবার, এক জোছনা রাত আর অনেক বিরিয়ানি। আমাদের বিয়ে, আপনাকে চাই-ই চাই।",
    dateLine: "Sun, 17 Jan 2027 · Dhaka", dateLineBn: "রবিবার, ১৭ জানুয়ারি ২০২৭ · ঢাকা",
    doodle: "finally!!", doodleBn: "অবশেষে!!",
    ribbon: "lal ghomta era", ribbonBn: "লাল ঘোমটা",
    note: "5 years of 'ki koro?' texts later… we said Qabul. See you under the moon.", noteBn: "পাঁচ বছরের 'কী করো?' মেসেজের পর… কবুল বললাম। চাঁদের নিচে দেখা হচ্ছে।",
}
addPropertyControls(JHero, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    first: { type: ControlType.String, title: "First name" }, firstBn: { type: ControlType.String, title: "First name (বাংলা)" },
    second: { type: ControlType.String, title: "Second name" }, secondBn: { type: ControlType.String, title: "Second name (বাংলা)" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true }, textBn: { type: ControlType.String, title: "Text (বাংলা)", displayTextArea: true },
    dateLine: { type: ControlType.String, title: "Date line" }, dateLineBn: { type: ControlType.String, title: "Date line (বাংলা)" },
    doodle: { type: ControlType.String, title: "Doodle" }, doodleBn: { type: ControlType.String, title: "Doodle (বাংলা)" },
    ribbon: { type: ControlType.String, title: "Ribbon" }, ribbonBn: { type: ControlType.String, title: "Ribbon (বাংলা)" },
    note: { type: ControlType.String, title: "Card back note", displayTextArea: true }, noteBn: { type: ControlType.String, title: "Note (বাংলা)", displayTextArea: true },
    photo: { type: ControlType.ResponsiveImage, title: "Photo" },
})
