// Arch-topped cards for each function; tapping a card rings its bells.
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { T, EASE, Tx, Heading, Bells, useLang, useCalm, chime, lattice, vines, dayMonth, clock, calendarUrl } from '../kit.jsx'

function Card({ e, i, l, calm, utcOffset }) {
  const [ring, setRing] = useState(false)
  const color = [T.a1, T.a2, T.a3][i % 3]
  return (
    <motion.article
      initial={!calm && { opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      onTap={() => { setRing(true); chime(0.6); setTimeout(() => setRing(false), 800) }}
      style={{ background: T.paper, borderRadius: '140px 140px 18px 18px', overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column',
        boxShadow: e.highlight ? `0 0 0 3px ${T.gold}, 0 30px 50px -30px rgba(0,0,0,.5)` : '0 24px 40px -30px rgba(0,0,0,.45)' }}>
      <div style={{ position: 'relative', height: 150, background: color, backgroundImage: vines(`${T.paper}55`, T.gold), display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 16 }}>
        <div style={{ position: 'absolute', top: 18, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
          <Bells width={130} ringing={ring} />
        </div>
        <div style={{ background: T.paper, color: T.ink, borderRadius: 999, padding: '8px 16px', display: 'flex', gap: 8, alignItems: 'baseline', fontWeight: 700 }}>
          <span style={{ fontFamily: T.display, fontSize: 26 }}>{dayMonth(l, e.date)}</span>
        </div>
      </div>
      <div style={{ padding: '18px 20px 22px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <h3 style={{ margin: 0, fontFamily: l === 'bn' && e.nameBn ? T.bnDisplay : T.display, fontWeight: 400, fontSize: 30, lineHeight: 1.1, color: T.ink }}>
          <Tx en={e.name} bn={e.nameBn} />
        </h3>
        <div style={{ fontSize: 15, fontWeight: 600, color: T.a2 }}>
          <Tx en={`${e.weekday} · ${clock('en', e.time)}`} bn={`${e.weekdayBn || ''} · ${clock('bn', e.time)}`} />
        </div>
        <div style={{ fontSize: 15 }}><Tx en={e.venue} bn={e.venueBn} /></div>
        {e.description ? <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, opacity: 0.85 }}><Tx en={e.description} bn={e.descriptionBn} /></p> : null}
        <a href={calendarUrl(e.name, e.date, e.time, e.hours, e.venue, e.description, utcOffset)} target="_blank" rel="noopener"
          onClick={(ev) => { ev.stopPropagation(); chime(0.5) }}
          style={{ marginTop: 'auto', paddingTop: 8, color: T.ink, fontWeight: 600, fontSize: 14, textUnderlineOffset: 5, textDecorationColor: T.gold }}>
          <Tx en="+ Add to calendar" bn="+ ক্যালেন্ডারে যোগ করুন" />
        </a>
      </div>
    </motion.article>
  )
}

export default function Events({ p, utcOffset = '+06:00' }) {
  const l = useLang()
  const calm = useCalm()
  return (
    <section id="events" style={{ width: '100%', background: T.bg, backgroundImage: lattice(T.a3, 0.12), color: T.ink, fontFamily: T.body }}>
      <div style={{ padding: '96px max(20px, env(safe-area-inset-left)) 104px max(20px, env(safe-area-inset-right))', boxSizing: 'border-box', maxWidth: 1180, margin: '0 auto' }}>
        <Heading label={p.label} labelBn={p.labelBn} title={p.title} titleBn={p.titleBn} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22, marginTop: 56 }}>
          {p.events.map((e, i) => <Card key={i} e={e} i={i} l={l} calm={calm} utcOffset={utcOffset} />)}
        </div>
      </div>
    </section>
  )
}
