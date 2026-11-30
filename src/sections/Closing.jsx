// Closing arch: a garland of shapla blooms in as you scroll; share & save-the-date.
import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { T, ARCH, Tx, Button, useLang, useCalm, chime, pick, vines, calendarUrl, Flower } from '../kit.jsx'

function Bloom({ f, grow }) {
  const scale = useTransform(grow, [f.at * 0.9, f.at * 0.9 + 0.12], [0, 1])
  return (
    <motion.div style={{ position: 'absolute', left: `${f.x}%`, top: `${f.y}%`, x: '-50%', y: '-50%', scale }}>
      <Flower size={f.s} />
    </motion.div>
  )
}

const GARLAND = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 21) * Math.PI
  return { x: 50 - Math.cos(a) * 46, y: 52 - Math.sin(a) * 46 + (i % 2) * 3, s: 20 + (i % 3) * 6, at: i / 22 }
})

export default function Closing({ p, utcOffset = '+06:00', background = T.a2, ink = T.paper }) {
  const l = useLang()
  const calm = useCalm()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const grow = useTransform(scrollYProgress, [0.2, 0.9], [calm ? 1 : 0, 1])
  const [url, setUrl] = useState('')
  const [shared, setShared] = useState(false)
  useEffect(() => setUrl(window.location.href.split('#')[0]), [])

  const shareText = pick(l, p.share, p.shareBn)
  const wa = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`.trim())}`
  const flip = { ...T, ink, paper: T.ink }

  // Phones get the native share sheet (WhatsApp, Messenger, Imo…); desktops copy the link.
  const shareNative = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: p.names, text: shareText, url }); return }
      await navigator.clipboard.writeText(url)
      setShared(true); setTimeout(() => setShared(false), 2000)
    } catch {}
  }

  return (
    <section ref={ref} style={{ width: '100%', background, backgroundImage: vines(`${T.paper}30`, T.gold), color: ink, fontFamily: T.body, overflow: 'hidden' }}>
      <div style={{ padding: '110px max(20px, env(safe-area-inset-left)) 118px max(20px, env(safe-area-inset-right))', boxSizing: 'border-box', maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 24 }}>
        <div style={{ position: 'relative', width: 'min(92vw, 460px)', aspectRatio: '1 / 1.05', maxWidth: '100%' }}>
          <svg viewBox="0 0 100 140" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
            <path d={ARCH} fill={T.paper} stroke={T.gold} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {GARLAND.map((f, i) => <Bloom key={i} f={f} grow={grow} />)}
          <div style={{ position: 'absolute', inset: '28% 14% 10%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, color: T.ink }}>
            <Tx en={p.line} bn={p.lineBn} style={{ fontWeight: 700, color: T.a2, fontSize: 15 }} />
            <span style={{ fontFamily: l === 'bn' ? T.bnDisplay : T.display, fontSize: 'clamp(34px, 9vw, 58px)', lineHeight: 1.05 }}>
              <Tx en={p.names} bn={p.namesBn} />
            </span>
            <Tx en={p.dateLine} bn={p.dateLineBn} style={{ fontWeight: 600, fontSize: 15 }} />
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.7, maxWidth: 520 }}><Tx en={p.message} bn={p.messageBn} /></p>
        <p style={{ margin: 0, opacity: 0.85 }}><Tx en={p.families} bn={p.familiesBn} /></p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button t={flip} href={wa}><Tx en="Share on WhatsApp" bn="হোয়াটসঅ্যাপে শেয়ার করুন" /></Button>
          <Button t={flip} variant="ghost" href={calendarUrl(p.calTitle, p.date, p.time, 5, p.calPlace, '', utcOffset)}>
            <Tx en="Save the date" bn="তারিখটি সেভ করুন" />
          </Button>
        </div>
        <button type="button" onClick={() => { chime(0.5); shareNative() }}
          style={{ all: 'unset', cursor: 'pointer', fontWeight: 600, fontSize: 14, textDecoration: 'underline', textUnderlineOffset: 5, textDecorationColor: T.gold, padding: 6 }}>
          <span aria-live="polite">{shared ? <Tx en="Link copied" bn="লিংক কপি হয়েছে" /> : <Tx en="More ways to share" bn="আরও উপায়ে শেয়ার করুন" />}</span>
        </button>
      </div>
      <footer style={{ textAlign: 'center', padding: '0 20px 30px', fontSize: 13, opacity: 0.75 }}>
        <Tx en={p.footer} bn={p.footerBn} />
      </footer>
    </section>
  )
}
