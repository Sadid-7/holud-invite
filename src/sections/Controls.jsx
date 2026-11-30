// Floating EN / বাং switch, bell-sound toggle, and flowers that bloom wherever you tap.
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { T, EASE, useLang, setLang, useSound, setSound, chime, useCalm, Flower } from '../kit.jsx'

export default function Controls({ bloom = true }) {
  const l = useLang()
  const sound = useSound()
  const calm = useCalm()
  const [blooms, setBlooms] = useState([])

  useEffect(() => { document.documentElement.lang = l }, [l])

  useEffect(() => {
    if (!bloom || calm) return
    let n = 0
    const down = (e) => {
      if (e.target.closest('input,textarea,select,[data-no-bloom]')) return
      const id = ++n + Date.now()
      setBlooms((b) => [...b.slice(-6), { id, x: e.clientX, y: e.clientY }])
      setTimeout(() => setBlooms((b) => b.filter((x) => x.id !== id)), 1400)
    }
    window.addEventListener('pointerdown', down, { passive: true })
    return () => window.removeEventListener('pointerdown', down)
  }, [bloom, calm])

  const btn = { minWidth: 44, height: 40, border: 0, borderRadius: 999, cursor: 'pointer', fontFamily: T.body, fontSize: 14, fontWeight: 600, padding: '0 12px' }

  return (
    <>
      <div data-no-bloom style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: 4, borderRadius: 999, background: T.paper, boxShadow: '0 10px 30px -14px rgba(0,0,0,.45)', border: `1px solid ${T.gold}` }}>
        <div role="group" aria-label="Language" style={{ display: 'flex', gap: 2, position: 'relative' }}>
          {['en', 'bn'].map((k) => (
            <button key={k} type="button" aria-pressed={l === k} onClick={() => { setLang(k); chime(0.5) }}
              style={{ ...btn, position: 'relative', background: 'transparent', color: l === k ? T.paper : T.ink, fontFamily: k === 'bn' ? T.bnBody : T.body }}>
              {l === k && (
                <motion.span layoutId="mk-lang-pill" transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                  style={{ position: 'absolute', inset: 0, background: T.ink, borderRadius: 999, zIndex: 0 }} />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{k === 'en' ? 'EN' : 'বাং'}</span>
            </button>
          ))}
        </div>
        <button type="button" aria-pressed={sound} aria-label={sound ? 'Turn bell sounds off' : 'Turn bell sounds on'}
          onClick={() => { setSound(!sound); if (!sound) setTimeout(() => chime(0.8), 30) }}
          style={{ ...btn, width: 40, padding: 0, background: 'transparent', color: T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
            <path d="M9 2 C5 2 4 6 4 9 L4 13 L2 15 L16 15 L14 13 L14 9 C14 6 13 2 9 2Z" fill={sound ? T.gold : 'none'} stroke={T.ink} strokeWidth="1.4" />
            <circle cx="9" cy="17.5" r="1.8" fill={T.ink} />
            {!sound && <line x1="2" y1="2" x2="16" y2="18" stroke={T.ink} strokeWidth="1.6" />}
          </svg>
        </button>
      </div>
      <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 2000 }}>
        <AnimatePresence>
          {blooms.map((b) => (
            <motion.div key={b.id} initial={{ scale: 0, rotate: -90, opacity: 1 }} animate={{ scale: 1, rotate: 0, opacity: [1, 1, 0], y: -26 }}
              exit={{ opacity: 0 }} transition={{ duration: 1.3, ease: EASE }} style={{ position: 'absolute', left: b.x - 15, top: b.y - 15 }}>
              <Flower size={30} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}
