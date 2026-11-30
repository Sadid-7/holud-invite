// Scroll-driven bor-jatri: the groom's horse and the palki cross Old Dhaka as you scroll.
import React, { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion'
import { T, EASE, ARCH, Tx, Heading, useLang, useCalm, chime, Shapla, Palki, Horse, Groom } from '../kit.jsx'

export default function Procession(p) {
  const l = useLang()
  const calm = useCalm()
  const stops = p.stops || []
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22 })
  const travel = useTransform(smooth, [0, 1], ['-95%', '100%'])
  const far = useTransform(smooth, [0, 1], ['0%', '-35%'])
  const near = useTransform(smooth, [0, 1], ['0%', '-15%'])
  const step = useTransform(smooth, (v) => v * 18)
  const [idx, setIdx] = useState(0)
  const [neigh, setNeigh] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(stops.length - 1, Math.max(0, Math.floor(v * stops.length)))
    if (i !== idx) setIdx(i)
  })

  if (calm) {
    return (
      <section style={{ background: T.bg, color: T.ink, fontFamily: T.body, padding: '96px 20px' }}>
        <Heading label={p.label} labelBn={p.labelBn} title={p.title} titleBn={p.titleBn} />
        <ol style={{ maxWidth: 640, margin: '40px auto 0', display: 'flex', flexDirection: 'column', gap: 18, paddingLeft: 22 }}>
          {stops.map((s, i) => (
            <li key={i}>
              <strong><Tx en={s.title} bn={s.titleBn} /></strong>
              <p style={{ margin: '4px 0 0' }}><Tx en={s.text} bn={s.textBn} /></p>
            </li>
          ))}
        </ol>
      </section>
    )
  }

  const cur = stops[idx]
  return (
    <section style={{ width: '100%', background: T.bg, color: T.ink, fontFamily: T.body }}>
      <div style={{ padding: '96px 20px 40px' }}>
        <Heading label={p.label} labelBn={p.labelBn} title={p.title} titleBn={p.titleBn} />
      </div>
      <div ref={ref} style={{ position: 'relative', height: `${stops.length * 85 + 100}vh` }}>
        <div style={{ position: 'sticky', top: 0, height: '100svh', overflow: 'hidden', background: `linear-gradient(180deg, #F6D7A7 0%, #F2B98B 55%, ${T.paper} 56%)` }}>
          <div aria-hidden="true" style={{ position: 'absolute', right: '12%', top: '14%', width: 90, height: 90, borderRadius: '50%', background: T.a2, opacity: 0.85 }} />
          {/* Old Dhaka arches */}
          <motion.div aria-hidden="true" style={{ x: far, position: 'absolute', left: 0, top: '26%', height: '28%', display: 'flex', width: '220%' }}>
            {Array.from({ length: 16 }, (_, i) => (
              <div key={i} style={{ position: 'relative', flex: '0 0 auto', height: '100%', aspectRatio: '100 / 120', background: '#C7553A' }}>
                <svg viewBox="0 0 100 140" preserveAspectRatio="none" style={{ position: 'absolute', left: '14%', width: '72%', top: '14%', height: '86%' }}>
                  <path d={ARCH} fill="#7E2C22" />
                  <path d={ARCH} fill="none" stroke={T.gold} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </svg>
                <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '10%', background: '#B4452F', borderBottom: `3px solid ${T.gold}` }} />
                {i % 3 === 0 && <div style={{ position: 'absolute', left: '50%', top: '-22%', width: 22, height: '26%', marginLeft: -11, background: '#B4452F', borderRadius: '50% 50% 0 0' }} />}
              </div>
            ))}
          </motion.div>
          {/* River with boats */}
          <motion.div aria-hidden="true" style={{ x: near, position: 'absolute', left: 0, top: '56%', height: '8%', width: '140%', background: `repeating-linear-gradient(90deg, ${T.a1} 0 40px, #284C9E 40px 80px)` }}>
            {[10, 38, 66].map((x) => (
              <svg key={x} viewBox="0 0 60 24" style={{ position: 'absolute', left: `${x}%`, top: -14, width: 60 }}>
                <path d="M2 14 Q30 26 58 14 L52 20 Q30 26 8 20Z" fill="#5A3A22" />
                <path d="M30 14 L30 0 L44 12Z" fill={T.paper} />
              </svg>
            ))}
          </motion.div>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '36%', background: T.paper, borderTop: `6px solid ${T.gold}` }} />
          {/* The procession */}
          <motion.div style={{ x: travel, position: 'absolute', left: 0, bottom: '14%', display: 'flex', alignItems: 'flex-end', gap: 10 }}>
            <Palki scale={1.05} step={step} />
            <motion.button key={'h' + neigh} type="button" aria-label={l === 'bn' ? 'ঘোড়া' : "The groom's horse"}
              onClick={() => { chime(0.9); setNeigh((n) => n + 1) }}
              style={{ all: 'unset', cursor: 'pointer' }}
              animate={neigh ? { rotate: [0, -6, 4, 0] } : undefined} transition={{ duration: 0.6 }}>
              <Horse scale={1.2} step={step} rider={<Groom scale={0.8} coat="#E3B95C" />} />
            </motion.button>
          </motion.div>
          {/* Caption for the current moment */}
          <div style={{ position: 'absolute', left: 0, right: 0, top: 'max(72px, env(safe-area-inset-top))', display: 'flex', justifyContent: 'center', padding: '0 14px' }}>
            <AnimatePresence mode="wait">
              {cur && (
                <motion.div key={idx} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.5, ease: EASE }}
                  style={{ background: T.paper, borderRadius: 20, padding: '14px 20px', maxWidth: 460, textAlign: 'center', border: `2px solid ${T.gold}`, boxShadow: '0 18px 40px -24px rgba(0,0,0,.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <Shapla size={28} petal={T.a2} deep={T.a1} />
                  <div style={{ fontFamily: l === 'bn' ? T.bnDisplay : T.display, fontSize: 24, lineHeight: 1.15 }}>
                    <Tx en={cur.title} bn={cur.titleBn} />
                  </div>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}><Tx en={cur.text} bn={cur.textBn} /></p>
                  <div aria-hidden="true" style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                    {stops.map((_, i) => (
                      <span key={i} style={{ width: i === idx ? 18 : 6, height: 6, borderRadius: 3, background: i === idx ? T.a2 : `${T.ink}33`, transition: 'width .3s' }} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
