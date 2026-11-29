// JVibe — the dress-code "vibe check". Tap a colour chip to try it on: the fabric swatch swirls into
// that colour and a little caption explains it. Also a gentle "please avoid" line (e.g. bridal red).
import * as React from "react"
import { useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence } from "framer-motion"
import { J, Head, Scribble, T, ting, useCalm, useJFonts, useLang, sectionPad } from "./JKit.tsx"

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JVibe(p: any) {
    useJFonts()
    const l = useLang()
    const bn = l === "bn"
    const calm = useCalm()
    const cols = p.colors?.length ? p.colors : JVibe.defaultProps.colors
    const [k, setK] = useState(0)
    const c = cols[Math.min(k, cols.length - 1)]
    return (
        <section style={{ width: "100%", background: J.paper, color: J.ink, fontFamily: J.sans, overflow: "hidden", ...sectionPad() }}>
            <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 30, textAlign: "center" }}>
                <Head kicker={p.kicker} kickerBn={p.kickerBn} title={p.title} titleBn={p.titleBn} dark={false} />
                <p style={{ margin: 0, maxWidth: 460, fontSize: 17, lineHeight: 1.6, opacity: 0.85 }}>
                    <T en={p.text} bn={p.textBn} />
                </p>
                {/* swatch */}
                <div style={{ position: "relative", width: "min(80vw, 300px)", aspectRatio: "1" }}>
                    <AnimatePresence initial={false}>
                        <motion.div key={k} initial={calm ? { opacity: 0 } : { clipPath: "circle(0% at 50% 50%)", rotate: -30 }} animate={calm ? { opacity: 1 } : { clipPath: "circle(75% at 50% 50%)", rotate: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} style={{ position: "absolute", inset: 0, borderRadius: "42% 58% 55% 45% / 48% 42% 58% 52%", background: `radial-gradient(80% 80% at 30% 25%, rgba(255,255,255,.45), transparent 55%), repeating-linear-gradient(135deg, ${c.color} 0 14px, color-mix(in srgb, ${c.color} 82%, #fff) 14px 16px)`, boxShadow: `0 30px 60px -30px ${c.color}` }} />
                    </AnimatePresence>
                    <motion.span key={"n" + k} initial={calm ? false : { opacity: 0, y: 10, rotate: -6 }} animate={{ opacity: 1, y: 0, rotate: -6 }} transition={{ delay: 0.3 }} style={{ position: "absolute", left: "50%", bottom: -18, transform: "translateX(-50%)", whiteSpace: "nowrap", background: J.ink, color: J.moon, borderRadius: 999, padding: "6px 16px", fontFamily: bn ? J.bnHand : J.hand, fontSize: 24 }}>
                        <T en={c.name} bn={c.nameBn} hand />
                    </motion.span>
                </div>
                <div role="radiogroup" aria-label={bn ? "রঙ বেছে নিন" : "Pick a colour"} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 18 }}>
                    {cols.map((x: any, i: number) => (
                        <motion.button key={i} type="button" role="radio" aria-checked={i === k} aria-label={tr2(l, x)} onClick={() => (setK(i), ting(1 + i * 0.1, 0.5))} whileTap={{ scale: 0.88 }} animate={{ scale: i === k ? 1.12 : 1 }} style={{ width: 52, height: 52, borderRadius: 999, border: i === k ? `3px solid ${J.ink}` : "3px solid transparent", outline: `2px solid ${J.paper}`, outlineOffset: -6, background: x.color, cursor: "pointer", boxShadow: "0 6px 14px -6px rgba(0,0,0,.4)" }} />
                    ))}
                </div>
                <p style={{ margin: 0, minHeight: 50, maxWidth: 420, fontSize: 16, lineHeight: 1.55 }}>
                    <T en={c.note} bn={c.noteBn} />
                </p>
                {p.avoid ? (
                    <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 16, background: "#fff", border: "1.5px dashed rgba(11,29,34,.3)", fontSize: 15 }}>
                        <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: 99, background: J.red, position: "relative", flex: "0 0 auto" }}>
                            <span style={{ position: "absolute", left: -3, right: -3, top: 10, height: 2, background: J.ink, transform: "rotate(-45deg)" }} />
                        </span>
                        <T en={p.avoid} bn={p.avoidBn} />
                    </div>
                ) : null}
                <Scribble kind="stars" width={60} color={J.red} />
            </div>
        </section>
    )
}
const tr2 = (l: string, x: any) => (l === "bn" && x.nameBn ? x.nameBn : x.name)
JVibe.defaultProps = {
    kicker: "vibe check", kickerBn: "ভাইব চেক",
    title: "What to wear", titleBn: "কী পরবেন",
    text: "Think moonlit night: deep teals, soft opal pastels, a little shimmer. Tap a colour to try it on.", textBn: "ভাবুন জোছনা রাত: গাঢ় টিল, নরম প্যাস্টেল, একটু ঝিকিমিকি। রঙে ট্যাপ করে দেখুন।",
    avoid: "Please skip bright red: that one's the bride's 🤍", avoidBn: "টকটকে লাল এড়িয়ে চলুন, ওটা কনের জন্য 🤍",
    colors: [
        { color: "#0E2F36", name: "midnight teal", nameBn: "মাঝরাতের টিল", note: "Our main colour. A jamdani or panjabi in teal = instant main character.", noteBn: "আমাদের মূল রঙ। টিল জামদানি বা পাঞ্জাবি মানেই মেইন ক্যারেক্টার।" },
        { color: "#D9CFF0", name: "opal lilac", nameBn: "ওপাল লাইলাক", note: "Soft, dreamy, great in photos under fairy lights.", noteBn: "নরম, স্বপ্নময়, ফেয়ারি লাইটে ছবিতে দারুণ আসে।" },
        { color: "#F3D9E4", name: "moon blush", nameBn: "চাঁদের গোলাপি", note: "A whisper of pink. Pairs with silver jewellery.", noteBn: "হালকা গোলাপি। রুপার গয়নার সাথে মানায়।" },
        { color: "#F4E7C8", name: "jochona cream", nameBn: "জোছনা ক্রিম", note: "Classic and calm: perfect for the elders (and the uncles).", noteBn: "ক্লাসিক আর শান্ত: মুরুব্বিদের জন্য একদম ঠিক।" },
        { color: "#9FC9BE", name: "sea glass", nameBn: "সি গ্লাস", note: "Fresh mint-green for the cousins' squad.", noteBn: "কাজিন স্কোয়াডের জন্য ফ্রেশ মিন্ট সবুজ।" },
    ],
}
addPropertyControls(JVibe, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    title: { type: ControlType.String, title: "Title" }, titleBn: { type: ControlType.String, title: "Title (বাংলা)" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true }, textBn: { type: ControlType.String, title: "Text (বাংলা)", displayTextArea: true },
    colors: {
        type: ControlType.Array,
        title: "Colours",
        maxCount: 8,
        control: {
            type: ControlType.Object,
            controls: {
                color: { type: ControlType.Color, title: "Colour" },
                name: { type: ControlType.String, title: "Name" }, nameBn: { type: ControlType.String, title: "Name (বাংলা)" },
                note: { type: ControlType.String, title: "Note", displayTextArea: true }, noteBn: { type: ControlType.String, title: "Note (বাংলা)", displayTextArea: true },
            },
        },
    },
    avoid: { type: ControlType.String, title: "Please avoid" }, avoidBn: { type: ControlType.String, title: "Avoid (বাংলা)" },
})
