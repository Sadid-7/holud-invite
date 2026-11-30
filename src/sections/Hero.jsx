// Names, blessing and the couple's photo in an arch that tilts toward the cursor.
import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { T, EASE, ARCH, Tx, useLang, useCalm, chime, lattice, Border, ArchFrame, Shapla } from '../kit.jsx'

export default function Hero(p) {
  const bn = useLang() === 'bn'
  const calm = useCalm()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : -120])
  const down = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 60])
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  return (
    <section ref={ref} style={{ position: 'relative', width: '100%', background: T.a1, backgroundImage: lattice(T.gold, 0.22), color: T.paper, fontFamily: T.body, overflow: 'hidden' }}>
      <Border height={24} />
      <style>{`.pb-h{max-width:1160px;margin:0 auto;padding:72px max(20px,env(safe-area-inset-left)) 80px max(20px,env(safe-area-inset-right));display:grid;grid-template-columns:1fr;gap:40px;align-items:center;justify-items:center;text-align:center}@media(min-width:900px){.pb-h{grid-template-columns:1fr 1fr;text-align:left;justify-items:start}}`}</style>
      {[0, 1, 2, 3].map((i) => (
        <motion.div key={i} aria-hidden="true"
          style={{ position: 'absolute', left: ['4%', '82%', '88%', '8%'][i], top: ['20%', '14%', '70%', '78%'][i], y: i % 2 ? up : down, opacity: 0.85 }}
          animate={calm ? undefined : { y: [0, -10, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}>
          <Shapla size={[60, 44, 52, 40][i]} petal={T.a2} deep="#F2A9B6" />
        </motion.div>
      ))}
      <div className="pb-h">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'inherit', position: 'relative', zIndex: 1 }}>
          <motion.span initial={!calm && { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            style={{ color: T.gold, fontWeight: 700, letterSpacing: bn ? 0 : '0.2em', textTransform: 'uppercase', fontSize: 14 }}>
            <Tx en={p.badge} bn={p.badgeBn} />
          </motion.span>
          <motion.h1 initial={!calm && { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1, ease: EASE }}
            style={{ margin: 0, fontFamily: bn ? T.bnDisplay : T.display, fontWeight: 400, fontSize: 'clamp(52px, 14vw, 108px)', lineHeight: 1 }}>
            <Tx en={p.names} bn={p.namesBn} />
          </motion.h1>
          <motion.p initial={!calm && { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            style={{ margin: 0, maxWidth: 440, fontSize: 17, lineHeight: 1.7, opacity: 0.92 }}>
            <Tx en={p.text} bn={p.textBn} />
          </motion.p>
          <motion.div initial={!calm && { opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 }}
            style={{ alignSelf: 'inherit', background: T.a2, borderRadius: 999, padding: '10px 22px', border: `2px solid ${T.gold}`, fontWeight: 700, fontSize: 16 }}>
            <Tx en={p.dateLine} bn={p.dateLineBn} />
          </motion.div>
        </div>
        <motion.div
          style={{ y: down, width: 'min(78vw, 380px)', rotateX: tilt.x, rotateY: tilt.y, transformPerspective: 900, cursor: 'pointer' }}
          initial={!calm && { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1.2, ease: EASE }}
          onPointerMove={(e) => {
            if (calm || e.pointerType !== 'mouse') return
            const r = e.currentTarget.getBoundingClientRect()
            setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -10, y: ((e.clientX - r.left) / r.width - 0.5) * 10 })
          }}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          onTap={() => chime(0.6)}>
          <div style={{ background: T.a2, padding: 12, borderRadius: '50% 50% 8px 8px / 36% 36% 8px 8px' }}>
            <ArchFrame path={ARCH} stroke={T.gold} inset={6}>
              <img src={p.photo?.src} alt={p.photo?.alt || 'The couple'} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </ArchFrame>
          </div>
        </motion.div>
      </div>
      <Border height={24} />
    </section>
  )
}
