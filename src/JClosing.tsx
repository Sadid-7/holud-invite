// JClosing — the moon rises as you reach the end of the page, the names glow, and guests can share
// the invite (native share sheet on phones, copy link elsewhere) or save the date.
import * as React from "react"
import { useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useScroll, useTransform } from "framer-motion"
import { J, Moon, Sky, Btn, Scribble, T, gcal, useCalm, useJFonts, useLang } from "./JKit.tsx"

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JClosing(p: any) {
    useJFonts()
    const l = useLang()
    const bn = l === "bn"
    const calm = useCalm()
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
    const moonY = useTransform(scrollYProgress, [0, 1], [260, 0])
    const moonS = useTransform(scrollYProgress, [0, 1], [0.6, 1])
    const glow = useTransform(scrollYProgress, [0.4, 1], [0, 1])
    const [copied, setCopied] = useState(false)
    const share = async () => {
        const url = p.link || (typeof location !== "undefined" ? location.href.split("#")[0] : "")
        try {
            if (navigator.share) return await navigator.share({ title: p.names, text: bn ? p.shareTextBn : p.shareText, url })
            await navigator.clipboard.writeText(url)
            setCopied(true)
            setTimeout(() => setCopied(false), 2200)
        } catch {}
    }
    return (
        <section ref={ref} style={{ position: "relative", width: "100%", minHeight: "100svh", background: `radial-gradient(90% 60% at 50% 100%, ${J.tealSoft}, ${J.teal} 45%, ${J.night})`, color: J.moon, fontFamily: J.sans, overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "110px 20px 60px", boxSizing: "border-box", textAlign: "center" }}>
            <Sky count={70} seed={5} />
            <motion.div style={{ position: "relative", y: calm ? 0 : moonY, scale: calm ? 1 : moonS }}>
                <motion.div style={{ position: "absolute", inset: -80, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,244,218,.35), transparent)", opacity: calm ? 1 : glow }} />
                <Moon size={200} />
            </motion.div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, marginTop: 30 }}>
                <span style={{ fontFamily: bn ? J.bnHand : J.hand, fontSize: 28, color: "#F6DCEB" }}>
                    <T en={p.kicker} bn={p.kickerBn} hand />
                </span>
                <motion.h2 initial={calm ? false : { opacity: 0, letterSpacing: "0.2em" }} whileInView={{ opacity: 1, letterSpacing: "-0.01em" }} viewport={{ once: true }} transition={{ duration: 1.4 }} style={{ margin: 0, fontFamily: bn ? J.bnDisplay : J.serif, fontWeight: 400, fontStyle: bn ? "normal" : "italic", fontSize: bn ? "clamp(44px, 12vw, 88px)" : "clamp(54px, 15vw, 120px)", lineHeight: 0.95, textShadow: "0 0 40px rgba(255,244,218,.35)" }}>
                    <T en={p.names} bn={p.namesBn} />
                </motion.h2>
                <Scribble kind="heart" width={44} color={J.red} />
                <p style={{ margin: "6px 0 0", maxWidth: 440, fontSize: 17, lineHeight: 1.6, opacity: 0.9 }}>
                    <T en={p.text} bn={p.textBn} />
                </p>
                <p lang="ar" dir="rtl" style={{ margin: "6px 0 0", fontSize: 22, opacity: 0.85, fontFamily: '"Amiri", "Noto Naskh Arabic", serif' }}>
                    {p.dua}
                </p>
                <p style={{ margin: 0, fontSize: 13, opacity: 0.7, maxWidth: 380 }}>
                    <T en={p.duaMeaning} bn={p.duaMeaningBn} />
                </p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginTop: 22 }}>
                    <Btn variant="opal" onClick={share}>
                        {copied ? (bn ? "লিংক কপি হয়েছে ✓" : "Link copied ✓") : bn ? "দাওয়াত শেয়ার করুন" : "Share the invite"}
                    </Btn>
                    <Btn variant="ghost" href={gcal(p.names, p.date, p.time, 5, p.place)}>
                        {bn ? "তারিখটা সেভ করুন" : "Save the date"}
                    </Btn>
                </div>
                <p style={{ margin: "44px 0 0", fontSize: 13, opacity: 0.6 }}>
                    <T en={p.footer} bn={p.footerBn} />
                </p>
            </div>
        </section>
    )
}
JClosing.defaultProps = {
    kicker: "with love, from", kickerBn: "ভালোবাসাসহ",
    names: "Nusrat & Tahmid", namesBn: "নুসরাত ও তাহমিদ",
    text: "Thank you for being part of our story. Your presence (and your duas) mean the world to us.", textBn: "আমাদের গল্পের অংশ হওয়ার জন্য ধন্যবাদ। আপনার উপস্থিতি আর দোয়া আমাদের কাছে অনেক কিছু।",
    dua: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا", duaMeaning: "May Allah bless you both and shower His blessings upon you.", duaMeaningBn: "আল্লাহ তোমাদের দুজনকে বরকত দান করুন।",
    shareText: "You're invited to Nusrat & Tahmid's Biye 🌙", shareTextBn: "নুসরাত ও তাহমিদের বিয়েতে আপনার দাওয়াত 🌙",
    link: "", date: "2027-01-17", time: "19:00", place: "Senakunja, Dhaka",
    footer: "The Rahman & Chowdhury families", footerBn: "রহমান ও চৌধুরী পরিবার",
}
addPropertyControls(JClosing, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    names: { type: ControlType.String, title: "Names" }, namesBn: { type: ControlType.String, title: "Names (বাংলা)" },
    text: { type: ControlType.String, title: "Text", displayTextArea: true }, textBn: { type: ControlType.String, title: "Text (বাংলা)", displayTextArea: true },
    dua: { type: ControlType.String, title: "Dua (Arabic)" },
    duaMeaning: { type: ControlType.String, title: "Dua meaning" }, duaMeaningBn: { type: ControlType.String, title: "Meaning (বাংলা)" },
    shareText: { type: ControlType.String, title: "Share text" }, shareTextBn: { type: ControlType.String, title: "Share text (বাংলা)" },
    link: { type: ControlType.String, title: "Share link", placeholder: "Leave empty = this page" },
    date: { type: ControlType.String, title: "Date", placeholder: "YYYY-MM-DD" },
    time: { type: ControlType.String, title: "Time", placeholder: "HH:MM" },
    place: { type: ControlType.String, title: "Place" },
    footer: { type: ControlType.String, title: "Footer" }, footerBn: { type: ControlType.String, title: "Footer (বাংলা)" },
})
