// Live countdown in four arches; digits roll as they change.
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { T, EASE, Tx, Heading, Button, ArchFrame, useLang, useCalm, num, vines, calendarUrl } from '../kit.jsx'

const UNITS = [['Days', 'দিন'], ['Hours', 'ঘণ্টা'], ['Minutes', 'মিনিট'], ['Seconds', 'সেকেন্ড']]

export default function Countdown({ p, utcOffset = '+06:00', background = T.a1, ink = T.paper }) {
  const l = useLang()
  const calm = useCalm()
  const target = new Date(`${p.date}T${p.time || '00:00'}:00${utcOffset}`).getTime()
  const read = () => {
    const ms = Math.max(0, target - Date.now())
    return { done: ms <= 0, v: [Math.floor(ms / 864e5), Math.floor((ms / 36e5) % 24), Math.floor((ms / 6e4) % 60), Math.floor((ms / 1e3) % 60)] }
  }
  const [s, set] = useState(read)
  useEffect(() => {
    set(read())
    const id = setInterval(() => set(read()), 1000)
    return () => clearInterval(id)
  }, [target])

  const flip = { ...T, ink, paper: T.ink }
  return (
    <section id="countdown" style={{ width: '100%', background, backgroundImage: vines(`${T.paper}33`, T.gold), color: ink, fontFamily: T.body }}>
      <style>{`.mk-cd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;width:100%;max-width:820px}@media(min-width:700px){.mk-cd{grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}}`}</style>
      <div style={{ padding: '88px max(20px, env(safe-area-inset-left)) 96px max(20px, env(safe-area-inset-right))', boxSizing: 'border-box', maxWidth: 1000, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34, textAlign: 'center' }}>
        <Heading label={p.label} labelBn={p.labelBn} title={s.done ? p.done : p.title} titleBn={s.done ? p.doneBn : p.titleBn} color={ink} />
        {!s.done && (
          <div className="mk-cd" role="timer" aria-label={`${s.v[0]} days left`}>
            {s.v.map((v, i) => {
              const txt = num(l, String(v).padStart(2, '0'))
              return (
                <motion.div key={i} initial={!calm && { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}>
                  <ArchFrame stroke={T.gold} fill={T.paper} inset={5}>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: '22%', color: T.ink, gap: 6 }}>
                      <span style={{ fontFamily: T.display, fontSize: 'clamp(44px, 11vw, 74px)', lineHeight: 1, fontVariantNumeric: 'tabular-nums', height: '1em', overflow: 'hidden', display: 'inline-block' }}>
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span key={txt} initial={!calm && { y: '-100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={calm ? undefined : { y: '100%', opacity: 0 }}
                            transition={{ duration: 0.45, ease: EASE }} style={{ display: 'inline-block' }}>
                            {txt}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      <Tx en={UNITS[i][0]} bn={UNITS[i][1]} style={{ fontSize: 13, fontWeight: 600, letterSpacing: l === 'bn' ? 0 : '0.18em', textTransform: 'uppercase', color: T.a2 }} />
                    </div>
                  </ArchFrame>
                </motion.div>
              )
            })}
          </div>
        )}
        <Button t={flip} variant="ghost" href={calendarUrl(p.calTitle, p.date, p.time, 5, p.calPlace, '', utcOffset)}>
          <Tx en="Add to calendar" bn="ক্যালেন্ডারে যোগ করুন" />
        </Button>
      </div>
    </section>
  )
}
