// JGallery — photo-booth strips. Photos are printed into tilted strips that slide in as you scroll;
// tap any frame to open it full screen (swipe or arrow keys to browse, Esc to close).
import * as React from "react"
import { useEffect, useState } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence } from "framer-motion"
import { J, Head, Star, T, ting, num, useCalm, useJFonts, useLang, sectionPad, PHOTOS } from "./JKit.tsx"

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 390
 */
export default function JGallery(p: any) {
    useJFonts()
    const l = useLang()
    const bn = l === "bn"
    const calm = useCalm()
    const imgs: { src: string; alt?: string }[] = (p.photos?.length ? p.photos.filter((x: any) => x?.src) : []).concat([])
    const list = imgs.length ? imgs : PHOTOS.map((src) => ({ src, alt: "" }))
    const per = 4
    const strips = Array.from({ length: Math.ceil(list.length / per) }, (_, i) => list.slice(i * per, i * per + per))
    const [open, setOpen] = useState(-1)
    useEffect(() => {
        if (open < 0) return
        const k = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(-1)
            if (e.key === "ArrowRight") setOpen((o) => (o + 1) % list.length)
            if (e.key === "ArrowLeft") setOpen((o) => (o - 1 + list.length) % list.length)
        }
        window.addEventListener("keydown", k)
        return () => window.removeEventListener("keydown", k)
    }, [open, list.length])
    const tilts = [-4, 3, -2, 5]
    return (
        <section style={{ width: "100%", background: `linear-gradient(${J.night}, ${J.teal})`, color: J.moon, fontFamily: J.sans, overflow: "hidden", ...sectionPad() }}>
            <Head kicker={p.kicker} kickerBn={p.kickerBn} title={p.title} titleBn={p.titleBn} />
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "40px 16px", maxWidth: 1000, margin: "50px auto 0" }}>
                {strips.map((s, si) => (
                    <motion.div key={si} initial={calm ? false : { opacity: 0, y: 80, rotate: 0 }} whileInView={{ opacity: 1, y: 0, rotate: tilts[si % 4] }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ type: "spring", bounce: 0.35, duration: 1, delay: si * 0.12 }} style={{ background: "#FFFDF7", padding: "10px 10px 0", boxSizing: "border-box", width: "min(calc(50vw - 36px), 200px)", boxShadow: "0 30px 40px -20px rgba(0,0,0,.6)", display: "flex", flexDirection: "column", gap: 10 }}>
                        {s.map((im, ii) => {
                            const idx = si * per + ii
                            return (
                                <motion.button key={ii} type="button" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} onClick={() => (setOpen(idx), ting(1.3, 0.5))} aria-label={(bn ? "ছবি খুলুন " : "Open photo ") + num(l, idx + 1)} style={{ all: "unset", cursor: "pointer", display: "block", aspectRatio: "4 / 3", overflow: "hidden", background: J.tealSoft }}>
                                    <img src={im.src} alt={im.alt || ""} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: p.mono ? "grayscale(1) contrast(1.1)" : undefined }} />
                                </motion.button>
                            )
                        })}
                        <div style={{ textAlign: "center", fontFamily: bn ? J.bnHand : J.hand, fontSize: 20, color: J.ink, padding: "4px 0 12px" }}>
                            <T en={p.caption} bn={p.captionBn} hand /> {num(l, si + 1)}
                        </div>
                    </motion.div>
                ))}
            </div>
            <p style={{ textAlign: "center", margin: "44px 0 0", fontFamily: bn ? J.bnHand : J.hand, fontSize: 24 }}>
                <T en={p.hashtagLine} bn={p.hashtagLineBn} hand /> <strong style={{ color: "#F6DCEB" }}>{p.hashtag}</strong>
            </p>
            <AnimatePresence>
                {open >= 0 && (
                    <motion.div key="lb" role="dialog" aria-modal="true" aria-label={bn ? "ছবি" : "Photo viewer"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(-1)} style={{ position: "fixed", inset: 0, zIndex: 2000, background: "rgba(7,28,34,.92)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
                        <motion.img
                            key={open}
                            src={list[open].src}
                            alt={list[open].alt || ""}
                            initial={{ scale: 0.9, opacity: 0, rotate: -3 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(_, i) => Math.abs(i.offset.x) > 60 && setOpen((o) => (o + (i.offset.x < 0 ? 1 : -1) + list.length) % list.length)}
                            onClick={(e) => e.stopPropagation()}
                            style={{ maxWidth: "100%", maxHeight: "82vh", borderRadius: 10, border: "10px solid #FFFDF7", boxShadow: "0 30px 60px rgba(0,0,0,.5)", touchAction: "pan-y" }}
                        />
                        <button type="button" onClick={() => setOpen(-1)} aria-label={bn ? "বন্ধ করুন" : "Close"} style={{ position: "absolute", top: 16, right: 16, width: 48, height: 48, borderRadius: 99, border: 0, background: J.moon, color: J.ink, fontSize: 22, cursor: "pointer" }}>
                            ×
                        </button>
                        <div style={{ position: "absolute", bottom: 20, display: "flex", alignItems: "center", gap: 8, color: J.moon, fontWeight: 700 }}>
                            <Star size={12} /> {num(l, open + 1)} / {num(l, list.length)} <Star size={12} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
JGallery.defaultProps = {
    kicker: "photo dump", kickerBn: "ছবির ঝুলি",
    title: "Us, in strips", titleBn: "আমাদের মুহূর্ত",
    caption: "strip no.", captionBn: "স্ট্রিপ",
    hashtagLine: "post yours with", hashtagLineBn: "আপনার ছবি দিন এই হ্যাশট্যাগে",
    hashtag: "#NusTahUnderTheMoon",
    mono: false,
}
addPropertyControls(JGallery, {
    kicker: { type: ControlType.String, title: "Kicker" }, kickerBn: { type: ControlType.String, title: "Kicker (বাংলা)" },
    title: { type: ControlType.String, title: "Title" }, titleBn: { type: ControlType.String, title: "Title (বাংলা)" },
    photos: { type: ControlType.Array, title: "Photos", maxCount: 16, control: { type: ControlType.ResponsiveImage } },
    mono: { type: ControlType.Boolean, title: "Black & white" },
    caption: { type: ControlType.String, title: "Strip caption" }, captionBn: { type: ControlType.String, title: "Caption (বাংলা)" },
    hashtagLine: { type: ControlType.String, title: "Hashtag line" }, hashtagLineBn: { type: ControlType.String, title: "Hashtag line (বাংলা)" },
    hashtag: { type: ControlType.String, title: "Hashtag" },
})
