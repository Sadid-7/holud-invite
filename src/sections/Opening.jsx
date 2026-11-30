// Full-screen palki door. Pulling the tassel lifts the curtain and reveals the invite.
import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { T, EASE, Tx, useLang, useCalm, chime, lattice, vines, Shapla } from '../kit.jsx'

export default function Opening(p) {
  const l = useLang()
  const calm = useCalm()
  const [state, setState] = useState('closed') // closed → open → gone
  const btnRef = useRef(null)
  const bn = l === 'bn'
  const lifted = state !== 'closed'

  useEffect(() => { btnRef.current?.focus({ preventScroll: true }) }, [])

  useEffect(() => {
    const root = document.documentElement
    const prev = root.style.overflow
    if (state !== 'gone') root.style.overflow = 'hidden'
    return () => { root.style.overflow = prev }
  }, [state])

  const open = () => {
    if (state !== 'closed') return
    chime(1.8)
    window.dispatchEvent(new CustomEvent('invite-opened'))
    window.scrollTo({ top: 0 })
    if (calm) return setState('gone')
    setState('open')
    setTimeout(() => setState('gone'), 2100)
  }

  // Keyboard: Enter / Space anywhere on the door also pulls the tassel.
  useEffect(() => {
    if (state !== 'closed') return
    const key = (e) => { if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === document.body) { e.preventDefault(); open() } }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })

  return (
    <AnimatePresence>
      {state !== 'gone' && (
        <motion.div key="pb-open" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
          style={{ position: 'fixed', inset: 0, zIndex: 1000, height: '100dvh' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', background: T.a1, backgroundImage: lattice(T.gold, 0.25), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '24px 16px', boxSizing: 'border-box', overflow: 'hidden', fontFamily: T.body, color: T.paper }}>
            <motion.div animate={{ opacity: lifted ? 0 : 1 }}>
              <Tx en={p.kicker} bn={p.kickerBn} style={{ fontFamily: bn ? T.bnDisplay : T.display, fontSize: 26 }} />
            </motion.div>

            <div style={{ position: 'relative', width: 'min(84vw, 400px, calc((100dvh - 260px) / 1.3))', maxWidth: '100%' }}>
              <svg viewBox="0 0 200 70" style={{ width: '100%', display: 'block' }} aria-hidden="true">
                <path d="M8 70 C20 18 180 18 192 70Z" fill={T.a2} />
                <path d="M8 70 C20 18 180 18 192 70" fill="none" stroke={T.gold} strokeWidth="3" />
                <path d="M26 70 C40 34 160 34 174 70" fill="none" stroke={T.gold} strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" />
                <path d="M96 22 C96 6 104 6 104 22Z" fill={T.gold} />
                <circle cx="100" cy="6" r="4" fill={T.gold} />
              </svg>
              <div style={{ position: 'relative', aspectRatio: '1 / 1.12', maxWidth: '100%', background: T.a2, padding: '4%', boxSizing: 'border-box', border: `3px solid ${T.gold}`, borderTop: 0 }}>
                <div style={{ position: 'relative', width: '100%', height: '100%', background: T.paper, overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center', color: T.ink, padding: 16, backgroundImage: vines(`${T.a1}22`, `${T.a2}55`) }}>
                    <Shapla size={54} petal={T.a2} deep={T.a1} />
                    <Tx en={p.event} bn={p.eventBn} style={{ fontFamily: bn ? T.bnDisplay : T.display, fontSize: 28, color: T.a2 }} />
                    <Tx en={p.names} bn={p.namesBn} style={{ fontFamily: bn ? T.bnDisplay : T.display, fontSize: 'clamp(28px, 8vw, 40px)', lineHeight: 1.1 }} />
                    <Tx en={p.dateLine} bn={p.dateLineBn} style={{ fontSize: 14, fontWeight: 600 }} />
                  </div>
                  <motion.div initial={false} animate={lifted ? { scaleY: 0.08, opacity: 0.9 } : { scaleY: 1, opacity: 1 }} transition={{ duration: 1.1, ease: EASE }}
                    onClick={open}
                    style={{ position: 'absolute', inset: 0, transformOrigin: '50% 0%', cursor: 'pointer', background: `repeating-linear-gradient(90deg, ${T.a2} 0 22px, #A92825 22px 26px)` }}>
                    <div style={{ position: 'absolute', inset: 0, backgroundImage: vines(`${T.gold}66`, T.gold) }} />
                    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 26, background: T.gold, backgroundImage: `repeating-linear-gradient(90deg, transparent 0 10px, ${T.a1} 10px 14px)` }} />
                  </motion.div>
                </div>
              </div>
              <div style={{ position: 'absolute', left: '-12%', right: '-12%', top: '32%', height: 10, borderRadius: 6, background: '#8A5A3B', zIndex: -1 }} />
            </div>

            <motion.button ref={btnRef} type="button" onClick={open} aria-label={bn ? 'পর্দা তুলুন' : 'Lift the curtain'}
              animate={lifted ? { opacity: 0 } : { opacity: 1, rotate: [0, 6, -6, 0] }}
              transition={lifted ? { duration: 0.3 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              whileTap={{ scale: 0.9 }} whileHover={{ y: 4 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, border: 0, background: 'transparent', cursor: 'pointer', color: T.paper, fontFamily: T.body, fontWeight: 700, fontSize: 15, transformOrigin: '50% 0%', padding: 6, borderRadius: 16 }}>
              <svg width="34" height="62" viewBox="0 0 34 62" aria-hidden="true">
                <line x1="17" y1="0" x2="17" y2="18" stroke={T.gold} strokeWidth="2" />
                <circle cx="17" cy="22" r="6" fill={T.gold} />
                <path d="M9 28 L25 28 L28 60 L6 60Z" fill={T.gold} />
                <path d="M10 34 v24 M14 34 v24 M18 34 v24 M22 34 v24 M26 34 v24" stroke="#9C7420" strokeWidth="1" />
              </svg>
              <Tx en={p.hint} bn={p.hintBn} />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
