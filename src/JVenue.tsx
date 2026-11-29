// JVenue — where to go. A "tap to load" map (keeps the page fast and doesn't load Google until the
// guest asks), big directions / call buttons, and little handwritten tips (parking, prayer room…).
import * as React from "react"
import { useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion } from "framer-motion"
import { J, Head, Btn, Moon, Star, T, useCalm, useJFonts, useLang, sectionPad, EASE } from "./JKit.tsx"

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JVenue(p: any) {
    useJFonts()
    const l = useLang()
    const bn = l === "bn"
    const calm = useCalm()
    const [map, setMap] = useState(false)
    const q = encodeURIComponent(p.query || p.name)
    const tips = p.tips?.length ? p.tips : []
    return (
        <section style={{ position: "relative", width: "100%", background: J.night, color: J.moon, fontFamily: J.sans, overflow: "hidden", ...sectionPad() }}>
            <div style={{ maxWidth: 980, margin: "0 auto", display: "flex", flexDirection: "column", gap: 36 }}>
                <Head kicker={p.kicker} kickerBn={p.kickerBn} title={p.title} titleBn={p.titleBn} />
                <style>{`.j-v{display:grid;grid-template-columns:1fr;gap:22px}@media(min-width:860px){.j-v{grid-template-columns:1.2fr 1fr;align-items:stretch}}`}</style>
                <div className="j-v">
                    <motion.div initial={calm ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }} style={{ position: "relative", borderRadius: 26, overflow: "hidden", minHeight: 320, border: "1px solid rgba(255,244,218,.2)", background: `radial-gradient(60% 60% at 50% 40%, ${J.tealSoft}, ${J.teal})` }}>
                        {map ? (
                            <iframe title={bn ? "ভেন্যুর ম্যাপ" : "Venue map"} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, filter: "saturate(.8)" }} />
                        ) : (
                            <button type="button" onClick={() => setMap(true)} style={{ position: "absolute", inset: 0, width: "100%", border: 0, background: "transparent", color: J.moon, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, fontFamily: J.sans }}>
                                {/* doodled map */}
                                <svg viewBox="0 0 300 200" width="80%" style={{ position: "absolute", inset: "auto", opacity: 0.35 }} aria-hidden="true">
                                    <path d="M0 150 C60 120 90 170 150 130 S240 60 300 90" stroke={J.moon} strokeWidth="3" fill="none" strokeDasharray="2 10" strokeLinecap="round" />
                                    <path d="M40 0 C60 60 30 120 70 200 M210 0 C190 70 250 130 230 200" stroke={J.moon} strokeWidth="1.5" fill="none" opacity=".6" />
                                </svg>
                                <motion.div animate={calm ? undefined : { y: [0, -10, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} style={{ position: "relative" }}>
                                    <svg width="54" height="70" viewBox="0 0 54 70" aria-hidden="true">
                                        <path d="M27 68 C27 68 2 40 2 25 A25 25 0 0 1 52 25 C52 40 27 68 27 68Z" fill={J.red} />
                                        <circle cx="27" cy="25" r="10" fill={J.moon} />
                                    </svg>
                                </motion.div>
                                <span style={{ position: "relative", fontWeight: 700, fontSize: 15, padding: "10px 18px", borderRadius: 999, background: "rgba(7,28,34,.6)" }}>{bn ? "ম্যাপ দেখতে ট্যাপ করুন" : "Tap to load the map"}</span>
                            </button>
                        )}
                    </motion.div>
                    <motion.div initial={calm ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE, delay: 0.1 }} style={{ position: "relative", borderRadius: 26, padding: 26, background: J.paper, color: J.ink, display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
                        <div style={{ position: "absolute", right: -30, top: -30, opacity: 0.9 }}>
                            <Moon size={110} glow={false} />
                        </div>
                        <span style={{ fontFamily: J.hand, fontSize: 24, color: J.red }}>{bn ? "ঠিকানা" : "the spot"}</span>
                        <h3 style={{ margin: 0, fontFamily: bn ? J.bnDisplay : J.serif, fontStyle: bn ? "normal" : "italic", fontWeight: 400, fontSize: 40, lineHeight: 1, position: "relative", maxWidth: "85%" }}>
                            <T en={p.name} bn={p.nameBn} />
                        </h3>
                        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, opacity: 0.85 }}>
                            <T en={p.address} bn={p.addressBn} />
                        </p>
                        <ul style={{ listStyle: "none", padding: 0, margin: "4px 0", display: "flex", flexDirection: "column", gap: 8 }}>
                            {tips.map((t: any, i: number) => (
                                <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 15, lineHeight: 1.45 }}>
                                    <Star size={14} color={J.red} style={{ marginTop: 4, flex: "0 0 auto" }} />
                                    <T en={t.text} bn={t.textBn} />
                                </li>
                            ))}
                        </ul>
                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "auto" }}>
                            <Btn dark={false} href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} style={{ flex: "1 1 160px" }}>
                                {bn ? "রাস্তা দেখুন" : "Get directions"} ↗
                            </Btn>
                            {p.phone ? (
                                <Btn dark={false} variant="ghost" href={`tel:${p.phone.replace(/[^\d+]/g, "")}`} style={{ flex: "1 1 120px" }}>
                                    {bn ? "কল করুন" : "Call us"}
                                </Btn>
                            ) : null}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
JVenue.defaultProps = {
    kicker: "pull up!", kickerBn: "চলে আসুন!",
    title: "Where it's happening", titleBn: "কোথায় হচ্ছে",
    name: "Senakunja", nameBn: "সেনাকুঞ্জ",
    address: "Dhaka Cantonment, Dhaka 1206. Enter through the Kurmitola gate.", addressBn: "ঢাকা সেনানিবাস, ঢাকা ১২০৬। কুর্মিটোলা গেট দিয়ে ঢুকবেন।",
    query: "Senakunja Dhaka Cantonment",
    phone: "+880 1700 000000",
    tips: [
        { text: "Free parking inside: show this invite at the gate", textBn: "ভেতরে ফ্রি পার্কিং: গেটে এই দাওয়াত দেখান" },
        { text: "Prayer room on the ground floor for Maghrib & Isha", textBn: "মাগরিব ও এশার জন্য নিচতলায় নামাজের ঘর" },
        { text: "Traffic is wild after 6, leave early 🙏", textBn: "৬টার পর জ্যাম ভয়ংকর, আগে বের হবেন 🙏" },
    ],
}
addPropertyControls(JVenue, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    title: { type: ControlType.String, title: "Title" }, titleBn: { type: ControlType.String, title: "Title (বাংলা)" },
    name: { type: ControlType.String, title: "Venue" }, nameBn: { type: ControlType.String, title: "Venue (বাংলা)" },
    address: { type: ControlType.String, title: "Address", displayTextArea: true }, addressBn: { type: ControlType.String, title: "Address (বাংলা)", displayTextArea: true },
    query: { type: ControlType.String, title: "Map search", placeholder: "Name + area, or lat,lng" },
    phone: { type: ControlType.String, title: "Phone" },
    tips: {
        type: ControlType.Array,
        title: "Tips",
        maxCount: 5,
        control: { type: ControlType.Object, controls: { text: { type: ControlType.String, title: "Tip" }, textBn: { type: ControlType.String, title: "Tip (বাংলা)" } } },
    },
})
