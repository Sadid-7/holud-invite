// JEvents — each event is a concert-style ticket. Guests drag the stub down (or tap "tear") to rip
// it off; the stub flies away and the ticket reveals "you're in" with add-to-calendar and map links.
import * as React from "react"
import { useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence } from "framer-motion"
import { J, Head, Star, T, ting, num, gcal, dayMonth, time12, useCalm, useJFonts, useLang, sectionPad } from "./JKit.tsx"

function Ticket({ e, i, l, calm }: any) {
    const [torn, setTorn] = useState(false)
    const bn = l === "bn"
    const tear = () => {
        if (torn) return
        setTorn(true)
        ting(1.5, 0.8)
        try {
            navigator.vibrate?.(20)
        } catch {}
    }
    const hue = i % 2 ? J.redSoft : "#DCEFEA"
    const lab: React.CSSProperties = { fontSize: 11, fontWeight: 700, letterSpacing: bn ? 0 : "0.14em", textTransform: "uppercase", opacity: 0.6 }
    return (
        <motion.article initial={calm ? false : { opacity: 0, y: 50, rotate: i % 2 ? 3 : -3 }} whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.2 : -1.2 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.8, type: "spring", bounce: 0.3 }} style={{ position: "relative", width: "100%", maxWidth: 380, filter: "drop-shadow(0 24px 30px rgba(0,0,0,.35))" }}>
            {/* main body */}
            <div style={{ position: "relative", background: J.paper, color: J.ink, borderRadius: "22px 22px 0 0", padding: "22px 22px 20px", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: `radial-gradient(120% 80% at 100% 0%, ${hue}, transparent 60%)` }} />
                <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                    <span style={{ ...lab, opacity: 0.8, color: J.red }}>{bn ? "প্রবেশপত্র" : "ADMIT ONE"} · {num(l, String(i + 1).padStart(2, "0"))}</span>
                    <Star size={20} color={J.red} />
                </div>
                <h3 style={{ position: "relative", margin: "10px 0 4px", fontFamily: bn ? J.bnDisplay : J.serif, fontStyle: bn ? "normal" : "italic", fontWeight: 400, fontSize: 46, lineHeight: 0.95 }}>
                    <T en={e.title} bn={e.titleBn} />
                </h3>
                <p style={{ position: "relative", margin: 0, fontSize: 15, lineHeight: 1.5, opacity: 0.8 }}>
                    <T en={e.note} bn={e.noteBn} />
                </p>
                <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 18 }}>
                    <div>
                        <div style={lab}>{bn ? "তারিখ" : "Date"}</div>
                        <div style={{ fontWeight: 700, fontSize: 17 }}>{dayMonth(l, e.date)}</div>
                    </div>
                    <div>
                        <div style={lab}>{bn ? "সময়" : "Doors"}</div>
                        <div style={{ fontWeight: 700, fontSize: 17 }}>{time12(l, e.time)}</div>
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                        <div style={lab}>{bn ? "স্থান" : "Venue"}</div>
                        <div style={{ fontWeight: 700, fontSize: 17 }}>
                            <T en={e.place} bn={e.placeBn} />
                        </div>
                    </div>
                </div>
                <AnimatePresence>
                    {torn && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} style={{ position: "relative", display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
                            <a href={gcal(e.calTitle || e.title, e.date, e.time, e.hours, e.place)} target="_blank" rel="noopener" style={{ flex: "1 1 140px", minHeight: 48, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999, background: J.ink, color: J.moon, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
                                {bn ? "ক্যালেন্ডারে রাখুন" : "Add to calendar"}
                            </a>
                            {e.map ? (
                                <a href={e.map} target="_blank" rel="noopener" style={{ flex: "1 1 100px", minHeight: 48, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 999, border: `1.5px solid ${J.ink}`, color: J.ink, fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
                                    {bn ? "ম্যাপ" : "Map"} ↗
                                </a>
                            ) : null}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            {/* perforation */}
            <div aria-hidden="true" style={{ position: "relative", height: 0 }}>
                <div style={{ position: "absolute", left: 14, right: 14, top: -1, borderTop: `2px dashed rgba(11,29,34,.25)`, zIndex: 2 }} />
            </div>
            {/* stub */}
            <div style={{ position: "relative", height: 96 }}>
                <AnimatePresence>
                    {!torn ? (
                        <motion.div
                            key="stub"
                            drag={calm ? false : "y"}
                            dragConstraints={{ top: 0, bottom: 0 }}
                            dragElastic={0.5}
                            onDragEnd={(_, info) => info.offset.y > 50 && tear()}
                            exit={{ y: 260, rotate: i % 2 ? -24 : 24, opacity: 0, transition: { duration: 0.7, ease: [0.5, 0, 0.75, 0] } }}
                            style={{ position: "absolute", inset: 0, background: J.red, color: J.moon, borderRadius: "0 0 22px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", cursor: calm ? "default" : "grab", touchAction: "pan-x", WebkitMaskImage: "radial-gradient(circle 12px at 0 0, transparent 11px, #000 12px), radial-gradient(circle 12px at 100% 0, transparent 11px, #000 12px)", WebkitMaskComposite: "source-in", maskComposite: "intersect" as any }}
                        >
                            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                <span style={{ fontFamily: bn ? J.bnHand : J.hand, fontSize: 26 }}>{bn ? "টেনে ছিঁড়ুন ↓" : "pull to tear ↓"}</span>
                                <span style={{ fontSize: 12, opacity: 0.8 }}>{bn ? "আর নিজের জায়গা পাকা করুন" : "and lock in your spot"}</span>
                            </div>
                            <button type="button" onClick={tear} style={{ minHeight: 44, minWidth: 64, borderRadius: 999, border: `1.5px solid ${J.moon}`, background: "transparent", color: J.moon, fontWeight: 700, fontFamily: J.sans, fontSize: 14, cursor: "pointer" }}>
                                {bn ? "ছিঁড়ুন" : "tear"}
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div key="in" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, type: "spring" }} role="status" style={{ position: "absolute", inset: "8px 0 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: bn ? J.bnHand : J.hand, fontSize: 30, color: J.moon }}>
                            <Star size={18} /> {bn ? "আপনি আছেন!" : "you're in!"} <Star size={18} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.article>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JEvents(p: any) {
    useJFonts()
    const l = useLang()
    const calm = useCalm()
    const list = p.events?.length ? p.events : JEvents.defaultProps.events
    return (
        <section style={{ width: "100%", background: `linear-gradient(${J.teal}, ${J.night})`, color: J.moon, fontFamily: J.sans, overflow: "hidden", ...sectionPad() }}>
            <style>{`.j-ev{display:grid;grid-template-columns:1fr;gap:44px;justify-items:center;max-width:900px;margin:44px auto 0}@media(min-width:820px){.j-ev{grid-template-columns:1fr 1fr}}`}</style>
            <Head kicker={p.kicker} kickerBn={p.kickerBn} title={p.title} titleBn={p.titleBn} />
            <div className="j-ev">
                {list.map((e: any, i: number) => (
                    <Ticket key={i} e={e} i={i} l={l} calm={calm} />
                ))}
            </div>
        </section>
    )
}
JEvents.defaultProps = {
    kicker: "the line-up", kickerBn: "অনুষ্ঠানসূচি",
    title: "Two nights, one forever", titleBn: "দুই আয়োজন, এক চিরকাল",
    events: [
        { title: "Nikah", titleBn: "আকদ / নিকাহ", note: "Close family, the Qazi, and the big Qabul moment. Bring tissues.", noteBn: "কাছের পরিবার, কাজী সাহেব আর সেই 'কবুল'। টিস্যু সাথে রাখবেন।", date: "2027-01-15", time: "16:30", hours: 3, place: "Baitul Mukarram Hall, Dhaka", placeBn: "বায়তুল মোকাররম হল, ঢাকা", map: "https://maps.google.com/?q=Baitul+Mukarram+Dhaka" },
        { title: "Biye Night", titleBn: "বিয়ের রাত", note: "Dinner, kacchi, photo booth and the stage. Dress to match the moon.", noteBn: "ডিনার, কাচ্চি, ফটো বুথ আর স্টেজ। চাঁদের সাথে মিলিয়ে সাজবেন।", date: "2027-01-17", time: "19:00", hours: 4, place: "Senakunja, Dhaka Cantonment", placeBn: "সেনাকুঞ্জ, ঢাকা সেনানিবাস", map: "https://maps.google.com/?q=Senakunja+Dhaka" },
    ],
}
addPropertyControls(JEvents, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    title: { type: ControlType.String, title: "Title" }, titleBn: { type: ControlType.String, title: "Title (বাংলা)" },
    events: {
        type: ControlType.Array,
        title: "Events",
        maxCount: 4,
        control: {
            type: ControlType.Object,
            controls: {
                title: { type: ControlType.String, title: "Name" }, titleBn: { type: ControlType.String, title: "Name (বাংলা)" },
                note: { type: ControlType.String, title: "Note", displayTextArea: true }, noteBn: { type: ControlType.String, title: "Note (বাংলা)", displayTextArea: true },
                date: { type: ControlType.String, title: "Date", placeholder: "YYYY-MM-DD" },
                time: { type: ControlType.String, title: "Time", placeholder: "HH:MM (24h)" },
                hours: { type: ControlType.Number, title: "Hours", min: 1, max: 12, step: 0.5 },
                place: { type: ControlType.String, title: "Venue" }, placeBn: { type: ControlType.String, title: "Venue (বাংলা)" },
                map: { type: ControlType.String, title: "Map link" },
            },
        },
    },
})
