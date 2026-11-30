// Venue details, directions, copy-address, and a map that loads on tap.
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { T, EASE, ARCH2, Tx, Heading, Button, ArchFrame, useCalm, chime, lattice, vines } from '../kit.jsx'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older phones / non-secure contexts
    try {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.cssText = 'position:fixed;opacity:0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

export default function Venue({ p, background = T.a3, ink = T.paper }) {
  const calm = useCalm()
  const [map, setMap] = useState(false)
  const [copied, setCopied] = useState(false)
  const query = p.mapsQuery || `${p.venue}, ${p.address}`
  const directions = p.mapsLink || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`
  const flip = { ...T, ink, paper: T.ink }

  return (
    <section id="venue" style={{ width: '100%', background, color: ink, fontFamily: T.body, backgroundImage: lattice(T.paper, 0.1) }}>
      <style>{`.mk-v{display:grid;grid-template-columns:1fr;gap:40px;align-items:center}@media(min-width:900px){.mk-v{grid-template-columns:1fr 1fr;gap:72px}}`}</style>
      <div className="mk-v" style={{ padding: '96px max(20px, env(safe-area-inset-left)) 104px max(20px, env(safe-area-inset-right))', boxSizing: 'border-box', maxWidth: 1120, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <Heading label={p.label} labelBn={p.labelBn} title={p.venue} titleBn={p.venueBn} color={ink} align="left" />
          <address style={{ fontStyle: 'normal', fontSize: 18, lineHeight: 1.7 }}><Tx en={p.address} bn={p.addressBn} /></address>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 28px', fontSize: 16, fontWeight: 600 }}>
            <Tx en={p.dateLine} bn={p.dateLineBn} />
            <Tx en={p.timeLine} bn={p.timeLineBn} />
          </div>
          {p.note ? <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, opacity: 0.85 }}><Tx en={p.note} bn={p.noteBn} /></p> : null}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
            <Button t={flip} href={directions}><Tx en="Get directions" bn="পথ নির্দেশনা" /></Button>
            <Button t={flip} variant="ghost" onClick={async () => {
              if (await copyText(`${p.venue}, ${p.address}`)) { setCopied(true); setTimeout(() => setCopied(false), 2000) }
            }}>
              <span aria-live="polite">{copied ? <Tx en="Copied" bn="কপি হয়েছে" /> : <Tx en="Copy address" bn="ঠিকানা কপি করুন" />}</span>
            </Button>
          </div>
        </div>
        <motion.div initial={!calm && { opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }}
          style={{ width: 'min(100%, 420px)', justifySelf: 'center' }}>
          <ArchFrame path={ARCH2} stroke={T.gold} fill={T.paper} inset={8}>
            {map ? (
              <iframe title={`Map: ${p.venue}`} src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`} loading="lazy"
                style={{ border: 0, width: '100%', height: '100%' }} />
            ) : (
              <motion.button type="button" onClick={() => { setMap(true); chime(0.5) }} whileHover="hover"
                style={{ all: 'unset', cursor: 'pointer', position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, background: T.paper, backgroundImage: vines(`${T.a3}40`, T.a2), color: T.ink }}>
                <motion.svg width="54" height="64" viewBox="0 0 54 64" aria-hidden="true" variants={{ hover: { y: [0, -10, 0], transition: { duration: 0.6 } } }}>
                  <path d="M27 2 C42 2 52 13 52 27 C52 44 27 62 27 62 C27 62 2 44 2 27 C2 13 12 2 27 2Z" fill={T.a2} />
                  <circle cx="27" cy="26" r="9" fill={T.paper} />
                </motion.svg>
                <span style={{ background: T.paper, padding: '10px 16px', borderRadius: 999, fontWeight: 600, border: `1px solid ${T.gold}` }}>
                  <Tx en="Tap to load the map" bn="মানচিত্র দেখতে ট্যাপ করুন" />
                </span>
              </motion.button>
            )}
          </ArchFrame>
        </motion.div>
      </div>
    </section>
  )
}
