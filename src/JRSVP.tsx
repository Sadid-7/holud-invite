// JRSVP — a real RSVP form: name, phone, "I'll be there / can't make it", guest count, a song request
// for the DJ and a note. Sends to Formspree, Google Sheets or any webhook (set it in the right panel).
// It never pretends to send: if no endpoint is set, guests see a clear message and the WhatsApp link.
// On success, a burst of stars and an opal "see you there" card.
import * as React from "react"
import { useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence } from "framer-motion"
import { J, Head, Btn, Star, T, ting, num, useCalm, useJFonts, useLang, sectionPad } from "./JKit.tsx"

function Burst() {
    const n = 18
    return (
        <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "40%", pointerEvents: "none" }}>
            {Array.from({ length: n }, (_, i) => {
                const a = (i / n) * Math.PI * 2
                const d = 90 + (i % 3) * 40
                return (
                    <motion.div key={i} initial={{ x: 0, y: 0, scale: 0, opacity: 1 }} animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d, scale: [0, 1.2, 0.6], opacity: [1, 1, 0], rotate: 180 }} transition={{ duration: 1.3, ease: "easeOut" }} style={{ position: "absolute", left: -9, top: -9 }}>
                        <Star size={18} color={i % 3 === 0 ? J.red : i % 3 === 1 ? "#D9CFF0" : J.moon} />
                    </motion.div>
                )
            })}
        </div>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JRSVP(p: any) {
    useJFonts()
    const l = useLang()
    const bn = l === "bn"
    const calm = useCalm()
    const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle")
    const [err, setErr] = useState("")
    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")
    const [att, setAtt] = useState<"" | "yes" | "no">("")
    const [guests, setGuests] = useState(1)
    const [song, setSong] = useState("")
    const [msg, setMsg] = useState("")
    const [touched, setTouched] = useState(false)
    const valid = name.trim().length > 1 && att !== ""
    const submit = async (e: React.FormEvent) => {
        e.preventDefault()
        setTouched(true)
        if (!valid) return
        if (!p.endpoint) {
            setState("error")
            setErr(bn ? "অনলাইন RSVP এখনো চালু হয়নি। নিচের হোয়াটসঅ্যাপে জানান।" : "Online RSVP isn't connected yet. Please reply on WhatsApp below.")
            return
        }
        setState("sending")
        const data = { name: name.trim(), phone: phone.trim(), attending: att === "yes" ? "Yes" : "No", guests: att === "yes" ? guests : 0, song: song.trim(), message: msg.trim(), event: p.event, submittedAt: new Date().toISOString() }
        try {
            if (p.provider === "sheets") {
                await fetch(p.endpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(Object.entries(data).map(([k, v]) => [k, String(v)])) })
            } else {
                const r = await fetch(p.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
                if (!r.ok) throw new Error(String(r.status))
            }
            setState("done")
            ting(1.5, 1)
            setTimeout(() => ting(2, 0.8), 160)
        } catch {
            setState("error")
            setErr(bn ? "পাঠানো যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন, অথবা হোয়াটসঅ্যাপে জানান।" : "We couldn't send your reply. Check your connection and try again, or reply on WhatsApp.")
        }
    }
    const wa = p.whatsapp ? `https://wa.me/${p.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Assalamu alaikum! RSVP for ${p.event}: ${name || "[name]"}, ${att === "no" ? "can't make it" : `coming with ${guests} guest${guests > 1 ? "s" : ""}`}.${song ? ` Song request: ${song}` : ""}`)}` : ""
    const field: React.CSSProperties = { width: "100%", boxSizing: "border-box", minHeight: 54, padding: "14px 16px", background: "#fff", border: "1.5px solid rgba(11,29,34,.18)", borderRadius: 16, color: J.ink, fontFamily: J.sans, fontSize: 16, outline: "none" }
    const lab: React.CSSProperties = { display: "block", fontFamily: bn ? J.bnHand : J.hand, fontSize: 22, color: J.red, marginBottom: 4 }
    const chip = (on: boolean): React.CSSProperties => ({ flex: 1, minHeight: 56, borderRadius: 16, border: `1.5px solid ${on ? J.ink : "rgba(11,29,34,.18)"}`, background: on ? J.ink : "#fff", color: on ? J.moon : J.ink, fontFamily: J.sans, fontWeight: 700, fontSize: 15, cursor: "pointer" })
    return (
        <section style={{ width: "100%", background: J.paper, color: J.ink, fontFamily: J.sans, ...sectionPad() }}>
            <style>{`.j-r :focus-visible{outline:2.5px solid ${J.red};outline-offset:2px}.j-r input:focus,.j-r textarea:focus{border-color:${J.ink}}.j-r ::placeholder{color:${J.ink};opacity:.4}`}</style>
            <div className="j-r" style={{ maxWidth: 560, margin: "0 auto", display: "flex", flexDirection: "column", gap: 26 }}>
                <Head kicker={p.kicker} kickerBn={p.kickerBn} title={p.title} titleBn={p.titleBn} dark={false} />
                <p style={{ margin: 0, textAlign: "center", fontSize: 16, lineHeight: 1.6, opacity: 0.85 }}>
                    <T en={p.intro} bn={p.introBn} />
                </p>
                <div style={{ position: "relative" }}>
                    <AnimatePresence mode="wait">
                        {state === "done" ? (
                            <motion.div key="done" initial={{ opacity: 0, scale: 0.9, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: -1 }} role="status" className="j-opal" style={{ position: "relative", borderRadius: 26, padding: "48px 24px", textAlign: "center", display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
                                {!calm && <Burst />}
                                <span style={{ fontFamily: bn ? J.bnHand : J.hand, fontSize: 30, color: J.red }}>{att === "yes" ? (bn ? "ইয়েস!!" : "yay!!") : bn ? "মিস করবো" : "we'll miss you"}</span>
                                <h3 style={{ margin: 0, fontFamily: bn ? J.bnDisplay : J.serif, fontStyle: bn ? "normal" : "italic", fontWeight: 400, fontSize: 40, lineHeight: 1 }}>
                                    {att === "yes" ? <T en={p.yesTitle} bn={p.yesTitleBn} /> : <T en={p.noTitle} bn={p.noTitleBn} />}
                                </h3>
                                <p style={{ margin: 0, fontSize: 15 }}>{bn ? `ধন্যবাদ, ${name.trim()}।` : `Thank you, ${name.trim()}.`}</p>
                            </motion.div>
                        ) : (
                            <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} style={{ display: "flex", flexDirection: "column", gap: 18, background: "rgba(14,47,54,.05)", borderRadius: 26, padding: "24px 18px" }}>
                                <label>
                                    <span style={lab}>{bn ? "আপনার নাম *" : "your name *"}</span>
                                    <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder={bn ? "যেমন: রাফি আহমেদ" : "e.g. Rafi Ahmed"} aria-invalid={touched && name.trim().length < 2} style={{ ...field, borderColor: touched && name.trim().length < 2 ? J.red : undefined }} />
                                </label>
                                <label>
                                    <span style={lab}>{bn ? "ফোন" : "phone"}</span>
                                    <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" style={field} />
                                </label>
                                <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                                    <legend style={lab}>{bn ? "আসছেন তো? *" : "you coming? *"}</legend>
                                    <div style={{ display: "flex", gap: 10 }}>
                                        <motion.button type="button" whileTap={{ scale: 0.95 }} aria-pressed={att === "yes"} onClick={() => (setAtt("yes"), ting(1.4, 0.6))} style={chip(att === "yes")}>
                                            {bn ? "অবশ্যই আসছি 🌙" : "wouldn't miss it 🌙"}
                                        </motion.button>
                                        <motion.button type="button" whileTap={{ scale: 0.95 }} aria-pressed={att === "no"} onClick={() => (setAtt("no"), ting(0.9, 0.5))} style={chip(att === "no")}>
                                            {bn ? "পারছি না 🥲" : "can't make it 🥲"}
                                        </motion.button>
                                    </div>
                                    {touched && !att ? <p style={{ margin: "6px 0 0", fontSize: 13, color: J.red }}>{bn ? "একটি বেছে নিন" : "Pick one"}</p> : null}
                                </fieldset>
                                <AnimatePresence initial={false}>
                                    {att === "yes" && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden", display: "flex", flexDirection: "column", gap: 18 }}>
                                            <div>
                                                <span style={lab}>{bn ? "মোট কতজন (আপনিসহ)" : "how many of you (incl. you)"}</span>
                                                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                                                    <button type="button" aria-label={bn ? "কমান" : "Fewer"} onClick={() => setGuests((g) => Math.max(1, g - 1))} style={{ ...chip(false), flex: "0 0 56px" }}>−</button>
                                                    <span aria-live="polite" style={{ minWidth: 40, textAlign: "center", fontFamily: J.serif, fontSize: 40 }}>{num(l, guests)}</span>
                                                    <button type="button" aria-label={bn ? "বাড়ান" : "More"} onClick={() => setGuests((g) => Math.min(p.maxGuests || 6, g + 1))} style={{ ...chip(false), flex: "0 0 56px" }}>+</button>
                                                </div>
                                            </div>
                                            {p.askSong ? (
                                                <label>
                                                    <span style={lab}>{bn ? "একটা গানের অনুরোধ 🎶" : "song request for the night 🎶"}</span>
                                                    <input value={song} onChange={(e) => setSong(e.target.value)} placeholder={bn ? "যে গানে নাচবেন" : "the one that gets you dancing"} style={field} />
                                                </label>
                                            ) : null}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                                <label>
                                    <span style={lab}>{bn ? "দোয়া বা কিছু বলার থাকলে" : "a note or dua for us"}</span>
                                    <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={3} style={{ ...field, resize: "vertical", minHeight: 100 }} />
                                </label>
                                {state === "error" ? (
                                    <p role="alert" style={{ margin: 0, padding: "12px 14px", borderRadius: 14, background: "rgba(195,38,46,.08)", color: J.red, fontSize: 14, lineHeight: 1.5 }}>
                                        {err}
                                    </p>
                                ) : null}
                                <Btn type="submit" dark={false} disabled={state === "sending"} style={{ width: "100%" }}>
                                    {state === "sending" ? (bn ? "পাঠানো হচ্ছে…" : "Sending…") : bn ? "RSVP পাঠান ✦" : "Send my RSVP ✦"}
                                </Btn>
                                {wa ? (
                                    <a href={wa} target="_blank" rel="noopener" style={{ textAlign: "center", fontSize: 14, fontWeight: 700, color: J.ink }}>
                                        {bn ? "অথবা হোয়াটসঅ্যাপে জানান →" : "or reply on WhatsApp →"}
                                    </a>
                                ) : null}
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    )
}
JRSVP.defaultProps = {
    kicker: "rsvp, bestie", kickerBn: "জানিয়ে দিন",
    title: "Are you coming?", titleBn: "আসছেন তো?",
    intro: "Please reply by 31 December so the kacchi count is right.", introBn: "৩১ ডিসেম্বরের মধ্যে জানান, যাতে কাচ্চির হিসাব ঠিক থাকে।",
    yesTitle: "See you under the moon", yesTitleBn: "চাঁদের নিচে দেখা হবে",
    noTitle: "Keep us in your duas", noTitleBn: "দোয়ায় রাখবেন",
    event: "Nusrat & Tahmid - Biye",
    provider: "formspree", endpoint: "", whatsapp: "", maxGuests: 6, askSong: true,
}
addPropertyControls(JRSVP, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    title: { type: ControlType.String, title: "Title" }, titleBn: { type: ControlType.String, title: "Title (বাংলা)" },
    intro: { type: ControlType.String, title: "Intro", displayTextArea: true }, introBn: { type: ControlType.String, title: "Intro (বাংলা)", displayTextArea: true },
    yesTitle: { type: ControlType.String, title: "Thanks (coming)" }, yesTitleBn: { type: ControlType.String, title: "Thanks (বাংলা)" },
    noTitle: { type: ControlType.String, title: "Thanks (not coming)" }, noTitleBn: { type: ControlType.String, title: "Not coming (বাংলা)" },
    event: { type: ControlType.String, title: "Event label" },
    provider: { type: ControlType.Enum, title: "Send to", options: ["formspree", "sheets", "webhook"], optionTitles: ["Formspree (email)", "Google Sheets", "Webhook (JSON)"] },
    endpoint: { type: ControlType.String, title: "Endpoint URL", placeholder: "https://formspree.io/f/…" },
    whatsapp: { type: ControlType.String, title: "WhatsApp number", placeholder: "8801XXXXXXXXX" },
    maxGuests: { type: ControlType.Number, title: "Max guests", min: 1, max: 20, step: 1 },
    askSong: { type: ControlType.Boolean, title: "Song request" },
})
