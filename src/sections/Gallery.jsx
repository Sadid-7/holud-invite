// Arch-framed photos that tilt on hover; tap opens a swipeable lightbox.
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { T, EASE, ARCH, ARCH2, Tx, Heading, ArchFrame, useLang, useCalm, chime, pick, num, lattice } from '../kit.jsx'

function Tilt({ children, calm, delay }) {
  const [r, setR] = useState({ x: 0, y: 0 })
  return (
    <motion.figure initial={!calm && { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      onPointerMove={(e) => {
        if (calm || e.pointerType !== 'mouse') return
        const b = e.currentTarget.getBoundingClientRect()
        setR({ x: ((e.clientY - b.top) / b.height - 0.5) * -10, y: ((e.clientX - b.left) / b.width - 0.5) * 10 })
      }}
      onPointerLeave={() => setR({ x: 0, y: 0 })}
      animate={{ rotateX: r.x, rotateY: r.y }} style={{ margin: 0, transformPerspective: 800 }}>
      {children}
    </motion.figure>
  )
}

function Lightbox({ items, index, setIndex, l }) {
  const close = useCallback(() => setIndex(null), [setIndex])
  const go = useCallback((d) => { setIndex((index + d + items.length) % items.length); chime(0.3) }, [index, items.length, setIndex])
  const closeRef = useRef(null)

  useEffect(() => {
    const prevFocus = document.activeElement
    closeRef.current?.focus()
    const key = (e) => (e.key === 'Escape' ? close() : e.key === 'ArrowRight' ? go(1) : e.key === 'ArrowLeft' ? go(-1) : null)
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); root.style.overflow = prev; prevFocus?.focus?.() }
  }, [go, close])

  const it = items[index]
  const round = { all: 'unset', cursor: 'pointer', width: 48, height: 48, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1.5px solid ${T.paper}`, color: T.paper, fontSize: 22 }
  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer" data-no-bloom initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}
      style={{ position: 'fixed', inset: 0, zIndex: 1500, background: `${T.ink}F2`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: '60px 12px 24px', boxSizing: 'border-box' }}>
      <button ref={closeRef} type="button" onClick={close} aria-label="Close" style={{ ...round, position: 'absolute', top: 16, right: 16 }}>✕</button>
      <AnimatePresence mode="wait" initial={false}>
        <motion.img key={index} src={it.src} alt={it.alt} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, i) => (i.offset.x < -60 ? go(1) : i.offset.x > 60 ? go(-1) : null)}
          onClick={(e) => e.stopPropagation()} draggable={false}
          style={{ maxWidth: '100%', maxHeight: '74vh', borderRadius: 14, objectFit: 'contain', touchAction: 'pan-y', cursor: 'grab' }} />
      </AnimatePresence>
      {it.caption ? <p style={{ margin: 0, color: T.paper, fontWeight: 600 }}>{pick(l, it.caption, it.captionBn)}</p> : null}
      <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', gap: 16, alignItems: 'center', color: T.paper }}>
        <button type="button" style={round} aria-label="Previous photo" onClick={() => go(-1)}>‹</button>
        <span style={{ minWidth: 60, textAlign: 'center' }}>{num(l, index + 1)} / {num(l, items.length)}</span>
        <button type="button" style={round} aria-label="Next photo" onClick={() => go(1)}>›</button>
      </div>
    </motion.div>
  )
}

export default function Gallery({ p, background = T.paper }) {
  const l = useLang()
  const calm = useCalm()
  const items = (p.items || []).map((it) => ({ ...it, alt: it.alt || it.caption || '' }))
  const [open, setOpen] = useState(null)

  return (
    <section id="gallery" style={{ width: '100%', background, backgroundImage: lattice(T.a1, 0.1), color: T.ink, fontFamily: T.body }}>
      <div style={{ padding: '96px max(20px, env(safe-area-inset-left)) 104px max(20px, env(safe-area-inset-right))', boxSizing: 'border-box', maxWidth: 1180, margin: '0 auto' }}>
        <Heading label={p.label} labelBn={p.labelBn} title={p.title} titleBn={p.titleBn} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(46%, 240px), 1fr))', gap: '28px 18px', marginTop: 56 }}>
          {items.map((it, i) => (
            <Tilt key={i} calm={calm} delay={(i % 3) * 0.08}>
              <button type="button" onClick={() => { setOpen(i); chime(0.5) }} aria-label={`Open photo: ${it.caption || i + 1}`}
                style={{ all: 'unset', cursor: 'zoom-in', display: 'block', width: '100%' }}>
                <ArchFrame path={i % 2 ? ARCH2 : ARCH} stroke={T.gold} inset={5}>
                  <img src={it.src} alt={it.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </ArchFrame>
              </button>
              {it.caption ? <p style={{ margin: '12px 0 0', textAlign: 'center', fontSize: 15, fontWeight: 600 }}><Tx en={it.caption} bn={it.captionBn} /></p> : null}
            </Tilt>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && <Lightbox items={items} index={open} setIndex={setOpen} l={l} />}
      </AnimatePresence>
    </section>
  )
}
