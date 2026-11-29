// JCountdown — a moon that slowly fills up as the wedding gets closer (new moon when you announce,
// full moon on the day), with ticking days / hours / minutes / seconds and an "add to calendar" button.
import * as React from "react"
import { useEffect, useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence } from "framer-motion"
import { J, Moon, Sky, Head, Btn, T, num, gcal, useCalm, useJFonts, useLang, sectionPad } from "./JKit.tsx"

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JCountdown(p: any) {
    useJFonts()
    const l = useLang()
    const bn = l === "bn"
    const calm = useCalm()
    const target = new Date(`${p.date}T${p.time || "16:00"}:00+06:00`).getTime()
    const from = new Date(`${p.announced}T00:00:00+06:00`).getTime()
    const [now, setNow] = useState(() => Date.now())
    useEffect(() => {
        const t = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(t)
    }, [])
    const left = Math.max(0, target - now)
    const fill = isFinite(from) && target > from ? Math.min(1, Math.max(0.08, 1 - left / (target - from))) : 0.5
    const parts = [
        { v: Math.floor(left / 864e5), en: "days", bn: "দিন" },
        { v: Math.floor(left / 36e5) % 24, en: "hrs", bn: "ঘণ্টা" },
        { v: Math.floor(left / 6e4) % 60, en: "min", bn: "মিনিট" },
        { v: Math.floor(left / 1e3) % 60, en: "sec", bn: "সেকেন্ড" },
    ]
    const done = left === 0
    return (
        <section style={{ position: "relative", width: "100%", background: J.night, color: J.moon, fontFamily: J.sans, overflow: "hidden", ...sectionPad() }}>
            <Sky count={36} seed={3} />
            <div style={{ position: "relative", maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 34, textAlign: "center" }}>
                <Head kicker={p.kicker} kickerBn={p.kickerBn} title={done ? p.doneTitle : p.title} titleBn={done ? p.doneTitleBn : p.titleBn} />
                <motion.div initial={calm ? false : { scale: 0.7, opacity: 0, rotate: -20 }} whileInView={{ scale: 1, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, type: "spring", bounce: 0.3 }} style={{ position: "relative" }}>
                    <Moon size={190} fill={fill} />
                    <span style={{ position: "absolute", left: "100%", top: 10, whiteSpace: "nowrap", fontFamily: bn ? J.bnHand : J.hand, fontSize: 22, color: "#F6DCEB", transform: "rotate(8deg)", marginLeft: -16 }}>
                        {num(l, Math.round(fill * 100))}% {bn ? "ভরা" : "full"}
                    </span>
                </motion.div>
                <div role="timer" aria-live="off" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 10, width: "100%", maxWidth: 520 }}>
                    {parts.map((x, i) => (
                        <div key={i} style={{ borderRadius: 18, padding: "16px 4px 12px", background: "rgba(255,244,218,.06)", border: "1px solid rgba(255,244,218,.16)", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                            <div style={{ height: 46, overflow: "hidden", position: "relative", width: "100%" }}>
                                <AnimatePresence mode="popLayout" initial={false}>
                                    <motion.span key={x.v} initial={calm ? false : { y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: 0.35 }} style={{ display: "block", fontFamily: J.serif, fontSize: 44, lineHeight: "46px", fontVariantNumeric: "tabular-nums" }}>
                                        {num(l, String(x.v).padStart(2, "0"))}
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: bn ? 0 : "0.12em", textTransform: "uppercase", opacity: 0.75 }}>{bn ? x.bn : x.en}</span>
                        </div>
                    ))}
                </div>
                <p style={{ margin: 0, fontFamily: bn ? J.bnHand : J.hand, fontSize: 24, opacity: 0.9 }}>
                    <T en={p.caption} bn={p.captionBn} hand />
                </p>
                <Btn variant="opal" href={gcal(p.calTitle, p.date, p.time, 6, p.calPlace)}>
                    ✦ <T en="Add to my calendar" bn="ক্যালেন্ডারে যোগ করুন" />
                </Btn>
            </div>
        </section>
    )
}
JCountdown.defaultProps = {
    kicker: "the countdown is on", kickerBn: "গোনা শুরু",
    title: "Until the moon is full", titleBn: "পূর্ণিমা আসতে বাকি",
    doneTitle: "Tonight's the night!", doneTitleBn: "আজই সেই রাত!",
    caption: "the moon fills up a little more every day", captionBn: "প্রতিদিন চাঁদটা একটু একটু করে ভরে উঠছে",
    date: "2027-01-17", time: "16:00", announced: "2026-10-01",
    calTitle: "Nusrat & Tahmid's Biye", calPlace: "Dhaka",
}
addPropertyControls(JCountdown, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    title: { type: ControlType.String, title: "Title" }, titleBn: { type: ControlType.String, title: "Title (বাংলা)" },
    doneTitle: { type: ControlType.String, title: "On the day" }, doneTitleBn: { type: ControlType.String, title: "On the day (বাংলা)" },
    caption: { type: ControlType.String, title: "Caption" }, captionBn: { type: ControlType.String, title: "Caption (বাংলা)" },
    date: { type: ControlType.String, title: "Wedding date", placeholder: "YYYY-MM-DD" },
    time: { type: ControlType.String, title: "Start time", placeholder: "HH:MM (24h)" },
    announced: { type: ControlType.String, title: "Moon starts empty on", placeholder: "YYYY-MM-DD" },
    calTitle: { type: ControlType.String, title: "Calendar title" },
    calPlace: { type: ControlType.String, title: "Calendar place" },
})
