// JStory — "how it started": the couple's story as a chat thread. Each bubble shows a typing
// indicator first, then pops in as guests scroll down, with a soft "ting". Edit the messages in the
// right panel: who sent it (left / right), the text in English and Bangla, and a timestamp.
import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useInView } from "framer-motion"
import { J, Head, T, ting, useCalm, useJFonts, useLang, sectionPad, PHOTOS } from "./JKit.tsx"

function Bubble({ m, me, calm, l }: any) {
    const ref = useRef<HTMLDivElement>(null)
    const seen = useInView(ref, { once: true, margin: "0px 0px -18% 0px" })
    const [shown, setShown] = useState(calm)
    useEffect(() => {
        if (!seen || shown) return
        const t = setTimeout(() => (setShown(true), ting(me ? 1.33 : 1.12, 0.35)), 650 + Math.min(900, (m.text || "").length * 8))
        return () => clearTimeout(t)
    }, [seen])
    const bg = me ? J.red : "#FFFFFF"
    const fg = me ? J.moon : J.ink
    return (
        <div ref={ref} style={{ display: "flex", flexDirection: "column", alignItems: me ? "flex-end" : "flex-start", gap: 4, minHeight: 44 }}>
            {m.date ? <div style={{ alignSelf: "center", fontSize: 12, fontWeight: 700, color: "rgba(11,29,34,.5)", margin: "14px 0 6px", letterSpacing: "0.06em" }}>{l === "bn" && m.dateBn ? m.dateBn : m.date}</div> : null}
            {!shown ? (
                seen && (
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ background: bg, borderRadius: 20, padding: "14px 16px", display: "flex", gap: 5 }} aria-hidden="true">
                        {[0, 1, 2].map((i) => (
                            <motion.span key={i} animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} style={{ width: 7, height: 7, borderRadius: 9, background: fg }} />
                        ))}
                    </motion.div>
                )
            ) : (
                <motion.div initial={calm ? false : { opacity: 0, scale: 0.6, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 24 }} style={{ transformOrigin: me ? "100% 100%" : "0% 100%", maxWidth: "82%", background: bg, color: fg, borderRadius: me ? "20px 20px 6px 20px" : "20px 20px 20px 6px", padding: "11px 15px", fontSize: 16, lineHeight: 1.45, boxShadow: "0 2px 0 rgba(11,29,34,.08)" }}>
                    <T en={m.text} bn={m.textBn} />
                    {m.time ? <div style={{ fontSize: 11, opacity: 0.65, marginTop: 3, textAlign: "right" }}>{m.time}{me ? " ✓✓" : ""}</div> : null}
                </motion.div>
            )}
        </div>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JStory(p: any) {
    useJFonts()
    const l = useLang()
    const calm = useCalm()
    const msgs = p.messages?.length ? p.messages : JStory.defaultProps.messages
    return (
        <section style={{ width: "100%", background: J.paper, color: J.ink, fontFamily: J.sans, ...sectionPad() }}>
            <div style={{ maxWidth: 460, margin: "0 auto", display: "flex", flexDirection: "column", gap: 34 }}>
                <Head kicker={p.kicker} kickerBn={p.kickerBn} title={p.title} titleBn={p.titleBn} dark={false} />
                <div style={{ borderRadius: 34, background: "#E9EEEA", border: `6px solid ${J.ink}`, overflow: "hidden", boxShadow: "0 30px 60px -40px rgba(11,29,34,.6)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 16px", background: J.teal, color: J.moon, position: "sticky", top: 0 }}>
                        <img src={p.avatar?.src || PHOTOS[1]} alt="" style={{ width: 38, height: 38, borderRadius: 99, objectFit: "cover" }} />
                        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
                            <strong style={{ fontSize: 15 }}>
                                <T en={p.chatName} bn={p.chatNameBn} />
                            </strong>
                            <span style={{ fontSize: 12, opacity: 0.75 }}>
                                <T en={p.status} bn={p.statusBn} />
                            </span>
                        </div>
                    </div>
                    <div role="log" aria-label={l === "bn" ? "আমাদের গল্প" : "Our story as a chat"} style={{ padding: "12px 12px 22px", display: "flex", flexDirection: "column", gap: 8, backgroundImage: "radial-gradient(rgba(11,29,34,.06) 1px, transparent 1px)", backgroundSize: "16px 16px" }}>
                        {msgs.map((m: any, i: number) => (
                            <Bubble key={i} m={m} me={m.side === "right"} calm={calm} l={l} />
                        ))}
                    </div>
                </div>
                <p style={{ margin: 0, textAlign: "center", fontFamily: l === "bn" ? J.bnHand : J.hand, fontSize: 24, color: J.red }}>
                    <T en={p.outro} bn={p.outroBn} hand />
                </p>
            </div>
        </section>
    )
}
JStory.defaultProps = {
    kicker: "how it started", kickerBn: "যেভাবে শুরু",
    title: "Our story, unedited", titleBn: "আমাদের গল্প, আনকাট",
    chatName: "Tahmid 🌙", chatNameBn: "তাহমিদ 🌙", status: "online · typing forever", statusBn: "অনলাইন · সারাজীবন টাইপ করছে",
    outro: "and now? we're on the same family group chat 😭", outroBn: "আর এখন? একই ফ্যামিলি গ্রুপে 😭",
    messages: [
        { side: "left", date: "MARCH 2021", dateBn: "মার্চ ২০২১", text: "hi! you dropped your notes in the library 📚", textBn: "হাই! লাইব্রেরিতে তোমার নোট পড়ে ছিল 📚", time: "4:12 PM" },
        { side: "right", text: "omg thank you!! I'd literally fail without those", textBn: "আল্লাহ, ধন্যবাদ!! ওগুলো ছাড়া তো ফেল করতাম", time: "4:13 PM" },
        { side: "left", text: "cha khaben? tong er dokane?", textBn: "চা খাবেন? টং-এর দোকানে?", time: "4:15 PM" },
        { side: "left", date: "2 YEARS LATER", dateBn: "২ বছর পর", text: "ammu wants to meet your family. like, officially.", textBn: "আম্মু তোমার পরিবারের সাথে দেখা করতে চায়। মানে, অফিশিয়ালি।", time: "9:40 PM" },
        { side: "right", text: "WAIT. are you serious", textBn: "দাঁড়াও। সত্যি বলছো?", time: "9:40 PM" },
        { side: "right", date: "THIS YEAR", dateBn: "এই বছর", text: "okay it's real now. we have a date 🌕", textBn: "আচ্ছা এবার সত্যি। তারিখ ঠিক 🌕", time: "11:59 PM" },
        { side: "left", text: "see you at the Nikah, future wife 🤍", textBn: "নিকাহতে দেখা হবে, হবু বউ 🤍", time: "12:00 AM" },
    ],
}
addPropertyControls(JStory, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    title: { type: ControlType.String, title: "Title" }, titleBn: { type: ControlType.String, title: "Title (বাংলা)" },
    chatName: { type: ControlType.String, title: "Chat name" }, chatNameBn: { type: ControlType.String, title: "Chat name (বাংলা)" },
    status: { type: ControlType.String, title: "Status" }, statusBn: { type: ControlType.String, title: "Status (বাংলা)" },
    avatar: { type: ControlType.ResponsiveImage, title: "Avatar" },
    messages: {
        type: ControlType.Array,
        title: "Messages",
        control: {
            type: ControlType.Object,
            controls: {
                side: { type: ControlType.Enum, title: "From", options: ["left", "right"], optionTitles: ["Left (them)", "Right (me)"], displaySegmentedControl: true },
                date: { type: ControlType.String, title: "Date divider" }, dateBn: { type: ControlType.String, title: "Divider (বাংলা)" },
                text: { type: ControlType.String, title: "Text", displayTextArea: true }, textBn: { type: ControlType.String, title: "Text (বাংলা)", displayTextArea: true },
                time: { type: ControlType.String, title: "Time" },
            },
        },
    },
    outro: { type: ControlType.String, title: "Outro" }, outroBn: { type: ControlType.String, title: "Outro (বাংলা)" },
})
