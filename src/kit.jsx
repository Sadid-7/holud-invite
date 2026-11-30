// Shared look, language, sound and drawings used by every section.
import React, { useEffect, useId, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, useReducedMotion } from 'framer-motion'

// ── Theme ────────────────────────────────────────────────────────────────────
export const T = {
  id: 'pb',
  bg: '#FBF2E2',
  paper: '#FFF9EE',
  ink: '#16204A',
  soft: '#EBDDC4',
  a1: '#1E3A8A', // lapis
  a2: '#C8302E', // red
  a3: '#2E8A74', // green
  gold: '#D4A437',
  display: '"Yeseva One", Georgia, serif',
  body: '"Hind Siliguri", system-ui, sans-serif',
  bnDisplay: '"Galada", "Hind Siliguri", serif',
  bnBody: '"Hind Siliguri", system-ui, sans-serif',
}

export const EASE = [0.22, 1, 0.36, 1]
export const ARCH = 'M0 140 L0 58 C0 52 4 48 8 47 C7 38 12 31 20 30 C21 20 28 14 36 15 C39 6 45 2 50 0 C55 2 61 6 64 15 C72 14 79 20 80 30 C88 31 93 38 92 47 C96 48 100 52 100 58 L100 140 Z'
export const ARCH2 = 'M0 140 L0 50 C0 24 28 14 42 8 C47 6 49 3 50 0 C51 3 53 6 58 8 C72 14 100 24 100 50 L100 140 Z'
export const pad = (n = 96) => ({
  padding: `${n}px max(20px, env(safe-area-inset-left)) ${n + 8}px max(20px, env(safe-area-inset-right))`,
  boxSizing: 'border-box',
})

// ── Language (English / বাংলা) ───────────────────────────────────────────────
const LANG_KEY = 'mk-lang'
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
export const pick = (lang, en, bn) => (lang === 'bn' && bn ? bn : en)
export const num = (lang, v) => (lang === 'bn' ? String(v).replace(/\d/g, (d) => BN_DIGITS[+d]) : String(v))
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const MONTHS_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']

function readLang() {
  try {
    const v = localStorage.getItem(LANG_KEY)
    if (v === 'en' || v === 'bn') return v
  } catch {}
  return 'en'
}

export function setLang(l) {
  try { localStorage.setItem(LANG_KEY, l) } catch {}
  window.dispatchEvent(new CustomEvent(LANG_KEY, { detail: l }))
  document.documentElement.lang = l === 'bn' ? 'bn' : 'en'
}

export function useLang() {
  const [l, set] = useState(readLang)
  useEffect(() => {
    const on = (e) => set(e.detail)
    window.addEventListener(LANG_KEY, on)
    return () => window.removeEventListener(LANG_KEY, on)
  }, [])
  return l
}

// Calm = the visitor asked their device for reduced motion.
export const useCalm = () => !!useReducedMotion()

// Text that cross-fades when the language changes.
export function Tx({ en, bn, as = 'span', style }) {
  const l = useLang()
  const text = pick(l, en, bn)
  const C = motion[as] || motion.span
  return (
    <AnimatePresence mode="wait" initial={false}>
      <C key={l + text} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.25 }} style={style} lang={l === 'bn' && bn ? 'bn' : 'en'}>
        {text}
      </C>
    </AnimatePresence>
  )
}

// ── Bell sounds (generated, no audio files) ──────────────────────────────────
const SOUND_KEY = 'mk-sound'
let ctx = null
export const soundOn = () => { try { return localStorage.getItem(SOUND_KEY) !== 'off' } catch { return true } }
export function setSound(on) {
  try { localStorage.setItem(SOUND_KEY, on ? 'on' : 'off') } catch {}
  window.dispatchEvent(new CustomEvent(SOUND_KEY, { detail: on }))
}
export function useSound() {
  const [on, set] = useState(soundOn)
  useEffect(() => {
    const h = (e) => set(e.detail)
    window.addEventListener(SOUND_KEY, h)
    return () => window.removeEventListener(SOUND_KEY, h)
  }, [])
  return on
}
export function chime(strength = 1) {
  if (!soundOn()) return
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    ctx ||= new AC()
    if (ctx.state === 'suspended') ctx.resume()
    const now = ctx.currentTime
    ;[2093, 2637, 3136, 2349].slice(0, 2 + Math.round(strength)).forEach((f, i) => {
      const t = now + i * 0.045 + Math.random() * 0.02
      const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain()
      o1.type = o2.type = 'sine'
      o1.frequency.value = f * (1 + (Math.random() - 0.5) * 0.02)
      o2.frequency.value = o1.frequency.value * 2.76
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(0.05 * strength, t + 0.004)
      g.gain.exponentialRampToValueAtTime(1e-4, t + 0.9)
      o1.connect(g); o2.connect(g); g.connect(ctx.destination)
      o1.start(t); o2.start(t); o1.stop(t + 1); o2.stop(t + 1)
    })
  } catch {}
}

// ── Patterns ─────────────────────────────────────────────────────────────────
const svgUrl = (s) => `url("data:image/svg+xml;utf8,${encodeURIComponent(s)}")`
export const lattice = (c, o = 0.14) => svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><g fill='none' stroke='${c}' stroke-opacity='${o}' stroke-width='1.2'><path d='M24 0 L48 24 L24 48 L0 24 Z'/><circle cx='24' cy='24' r='8'/><circle cx='0' cy='0' r='8'/><circle cx='48' cy='0' r='8'/><circle cx='0' cy='48' r='8'/><circle cx='48' cy='48' r='8'/></g></svg>`)
export const vines = (c, dot) => svgUrl(`<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><path d='M0 32 Q16 16 32 32 T64 32 M32 0 Q48 16 32 32 T32 64' fill='none' stroke='${c}' stroke-width='1.1'/><circle cx='32' cy='32' r='3' fill='${dot}'/><circle cx='0' cy='0' r='3' fill='${dot}'/><circle cx='64' cy='0' r='3' fill='${dot}'/><circle cx='0' cy='64' r='3' fill='${dot}'/><circle cx='64' cy='64' r='3' fill='${dot}'/></svg>`)

// ── Arch frame (clips its children to a Mughal arch) ────────────────────────
export function ArchFrame({ path = ARCH, children, stroke, fill = 'none', inset = 6, style }) {
  const id = useId().replace(/:/g, '')
  return (
    <div style={{ position: 'relative', aspectRatio: '100 / 140', maxWidth: '100%', ...style }}>
      <svg viewBox="0 0 100 140" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
        <defs>
          <clipPath id={`ac${id}`} clipPathUnits="objectBoundingBox">
            <path d={path} transform="scale(0.01 0.0071428)" />
          </clipPath>
        </defs>
        <path d={path} fill={fill} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, clipPath: `url(#ac${id})` }}>{children}</div>
      <svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"
        style={{ position: 'absolute', inset: -inset, width: `calc(100% + ${inset * 2}px)`, height: `calc(100% + ${inset * 2}px)`, pointerEvents: 'none', overflow: 'visible' }}>
        <path d={path} fill="none" stroke={stroke} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

// ── Embroidered border strip ────────────────────────────────────────────────
export function Border({ height: h = 22, style }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg width="100%" height={h} style={{ display: 'block', ...style }} aria-hidden="true">
      <defs>
        <pattern id={`ib${id}`} width="56" height={h} patternUnits="userSpaceOnUse">
          <path d={`M0 ${h / 2} C14 ${h / 2 - 8} 14 ${h / 2 + 8} 28 ${h / 2} S42 ${h / 2 - 8} 56 ${h / 2}`} fill="none" stroke={T.a3} strokeWidth="1.4" />
          <circle cx="14" cy={h / 2 - 5} r="3.2" fill={T.a1} />
          <circle cx="14" cy={h / 2 - 5} r="1.2" fill={T.gold} />
          <circle cx="42" cy={h / 2 + 5} r="3.2" fill={T.a2} />
          <circle cx="42" cy={h / 2 + 5} r="1.2" fill={T.gold} />
          <path d={`M26 ${h / 2 + 1} q3 -6 7 -4 q-2 5 -7 4z`} fill={T.a3} />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height={h} fill={`url(#ib${id})`} />
      <line x1="0" x2="100%" y1="1" y2="1" stroke={T.gold} strokeWidth="1.2" />
      <line x1="0" x2="100%" y1={h - 1} y2={h - 1} stroke={T.gold} strokeWidth="1.2" />
    </svg>
  )
}

// ── Shapla (water lily) ─────────────────────────────────────────────────────
export function Shapla({ size = 40, petal = T.a2, deep = T.a1, style }) {
  return (
    <svg viewBox="-24 -20 48 34" width={size} height={(size * 34) / 48} style={style} aria-hidden="true">
      {[-60, -36, -12, 12, 36, 60].map((r, i) => (
        <path key={i} d="M0 8 C-5 -2 -4 -12 0 -18 C4 -12 5 -2 0 8Z" transform={`rotate(${r} 0 8)`} fill={i % 2 ? petal : deep} />
      ))}
      <path d="M-14 10 Q0 16 14 10" stroke={deep} strokeWidth="1.5" fill="none" />
    </svg>
  )
}
export const Flower = ({ size = 30, style }) => <Shapla size={size} petal={T.a2} deep={T.a1} style={style} />

// ── Garland of bells (ring on tap) ──────────────────────────────────────────
export function Bells({ width = 140, ringing = false }) {
  return (
    <svg viewBox="0 0 140 46" width={width} height={(width * 46) / 140} aria-hidden="true" style={{ overflow: 'visible' }}>
      <path d="M6 10 Q70 30 134 10" fill="none" stroke={T.gold} strokeWidth="3" strokeLinecap="round" />
      <path d="M6 10 Q70 30 134 10" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1" strokeDasharray="2 4" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 14 + (i * 112) / 8
        const y = 10 + Math.sin((i / 8) * Math.PI) * 10
        return (
          <motion.g key={i} style={{ originX: `${x}px`, originY: `${y}px` }}
            animate={ringing ? { rotate: [0, 14, -12, 8, -4, 0] } : { rotate: 0 }}
            transition={{ duration: 0.7, delay: i * 0.02 }}>
            <line x1={x} y1={y} x2={x} y2={y + 6} stroke={T.gold} strokeWidth="1.2" />
            <circle cx={x} cy={y + 11} r="5" fill={T.gold} />
            <circle cx={x - 1.6} cy={y + 9.4} r="1.6" fill="#fff" opacity=".55" />
            <line x1={x - 3} y1={y + 14} x2={x + 3} y2={y + 14} stroke="#7a5512" strokeWidth=".9" />
          </motion.g>
        )
      })}
    </svg>
  )
}

// ── The groom ───────────────────────────────────────────────────────────────
export function Groom({ scale = 1, style, coat }) {
  const c = coat || T.paper
  return (
    <svg viewBox="0 0 60 130" width={60 * scale} height={130 * scale} style={style} aria-hidden="true">
      <ellipse cx="30" cy="127" rx="10" ry="2.5" fill={T.ink} opacity=".25" />
      <path d="M22 118 h7 l2 6 h-10z M32 118 h7 l2 6 h-10z" fill={T.a2} />
      <path d="M23 92 L37 92 L39 119 L21 119Z" fill="#F7F1E2" />
      <path d="M15 38 C15 30 45 30 45 38 L47 100 L13 100 Z" fill={c} />
      <path d="M30 34 L30 100" stroke={T.gold} strokeWidth="1.4" />
      {[44, 54, 64, 74].map((y) => <circle key={y} cx="30" cy={y} r="1.3" fill={T.gold} />)}
      <path d="M13 96 L47 96 L47 100 L13 100Z" fill={T.gold} />
      <path d="M15 40 C9 56 9 68 12 80 M45 40 C51 56 51 68 48 80" stroke={c} strokeWidth="7" strokeLinecap="round" fill="none" />
      <circle cx="12" cy="82" r="3.2" fill="#7B4F33" />
      <circle cx="48" cy="82" r="3.2" fill="#7B4F33" />
      <ellipse cx="30" cy="22" rx="8" ry="9.5" fill="#7B4F33" />
      <path d="M20 18 C18 6 42 4 41 18 C36 14 25 14 20 18Z" fill={T.a1} />
      <path d="M20 18 C26 12 36 12 41 18" stroke={T.gold} strokeWidth="1.6" fill="none" />
      <path d="M33 6 C36 -2 42 -2 40 6" fill={T.gold} />
      <circle cx="34" cy="9" r="1.8" fill={T.a2} />
    </svg>
  )
}

// ── The white ghora (legs swing with scroll) ────────────────────────────────
export function Horse({ scale = 1, style, step, color = '#FBF7EF', rider }) {
  const zero = useMotionValue(0)
  const fwd = useTransform(step || zero, (v) => Math.sin(v * Math.PI * 2) * 18)
  const back = useTransform(step || zero, (v) => -Math.sin(v * Math.PI * 2) * 18)
  const leg = (x, rot, key) => (
    <motion.g key={key} style={step ? { rotate: rot, originX: `${x}px`, originY: '70px' } : undefined}>
      <path d={`M${x - 3} 68 L${x - 2} 100 L${x + 2} 100 L${x + 3} 68Z`} fill={color} stroke="#cfc6b3" strokeWidth=".8" />
      <path d={`M${x - 3} 98 h6 v4 h-6z`} fill={T.ink} />
      <path d={`M${x - 3} 94 h6`} stroke={T.gold} strokeWidth="1.4" />
    </motion.g>
  )
  return (
    <svg viewBox="0 0 140 110" width={140 * scale} height={110 * scale} style={{ overflow: 'visible', ...style }} aria-hidden="true">
      {leg(40, back, 'a')}
      {leg(98, fwd, 'b')}
      <path d="M28 46 C30 34 50 30 74 32 C92 32 104 34 110 44 C114 54 108 70 96 72 L42 72 C30 72 26 58 28 46Z" fill={color} stroke="#cfc6b3" strokeWidth=".8" />
      <path d="M104 42 C110 28 116 16 126 8 C132 6 138 12 136 18 C134 24 126 26 122 34 C118 42 116 48 110 52Z" fill={color} stroke="#cfc6b3" strokeWidth=".8" />
      <path d="M118 12 C112 18 108 28 104 40" stroke={T.a2} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M28 46 C18 52 16 64 20 76" stroke={T.a2} strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M54 32 L86 32 L90 66 L50 66Z" fill={T.a1} />
      <path d="M50 62 L90 62 L90 66 L50 66Z" fill={T.gold} />
      {[56, 64, 72, 80, 88].map((x) => <circle key={x} cx={x} cy="69" r="2" fill={T.gold} />)}
      <path d="M120 16 C124 22 130 24 134 20" stroke={T.gold} strokeWidth="2" fill="none" />
      <circle cx="122" cy="26" r="2.4" fill={T.a1} />
      <path d="M128 6 C130 0 134 0 134 4" stroke={T.a1} strokeWidth="3" fill="none" />
      {leg(48, fwd, 'c')}
      {leg(92, back, 'd')}
      {rider ? <g transform="translate(48 -44)">{rider}</g> : null}
    </svg>
  )
}

// ── The palki with four bearers (bobs with scroll) ──────────────────────────
function Bearer({ x }) {
  return (
    <g transform={`translate(${x} 40)`}>
      <path d="M-6 26 L6 26 L8 62 L-8 62Z" fill={T.paper} />
      <path d="M-8 44 L8 44 L8 62 L-8 62Z" fill={T.a3} />
      <path d="M-7 62 h5 v4 h-5z M2 62 h5 v4 h-5z" fill="#7B4F33" />
      <path d="M-6 8 C-6 2 6 2 6 8 L7 28 L-7 28Z" fill="#FFF8EA" />
      <ellipse cx="0" cy="-2" rx="6" ry="7" fill="#7B4F33" />
      <path d="M-7 -4 C-6 -12 6 -12 7 -4 C3 -7 -3 -7 -7 -4Z" fill={T.a2} />
      <path d="M-6 6 C-10 0 -6 -10 0 -14" stroke="#FFF8EA" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  )
}
export function Palki({ scale = 1, style, step, curtain }) {
  const zero = useMotionValue(0)
  const bob = useTransform(step || zero, (v) => Math.abs(Math.sin(v * Math.PI * 4)) * -3)
  return (
    <svg viewBox="0 0 240 120" width={240 * scale} height={120 * scale} style={{ overflow: 'visible', ...style }} aria-hidden="true">
      <Bearer x={22} /><Bearer x={58} /><Bearer x={182} /><Bearer x={218} />
      <motion.g style={step ? { y: bob } : undefined}>
        <rect x="4" y="30" width="232" height="5" rx="2.5" fill="#8A5A3B" />
        <path d="M80 34 L160 34 L164 84 L76 84Z" fill={T.a1} />
        <path d="M86 40 L154 40 L157 80 L83 80Z" fill={curtain || T.a2} />
        <path d="M86 40 L154 40" stroke={T.gold} strokeWidth="2" />
        {[92, 104, 116, 128, 140, 150].map((x) => <path key={x} d={`M${x} 40 v40`} stroke={T.gold} strokeOpacity=".5" strokeWidth=".8" />)}
        <path d="M74 34 C80 8 160 8 166 34Z" fill={T.a1} />
        <path d="M74 34 C80 8 160 8 166 34" stroke={T.gold} strokeWidth="2" fill="none" />
        <path d="M117 6 C117 -2 123 -2 123 6Z" fill={T.gold} />
        <circle cx="120" cy="-1" r="2.6" fill={T.gold} />
        {[84, 98, 112, 126, 140, 154].map((x) => (
          <g key={x}>
            <line x1={x} y1="84" x2={x} y2="92" stroke={T.gold} strokeWidth="1" />
            <circle cx={x} cy="94" r="2.2" fill={T.gold} />
          </g>
        ))}
      </motion.g>
    </svg>
  )
}

// ── Button with a little swinging bell ──────────────────────────────────────
// `t` lets a section flip ink/paper for dark backgrounds.
export function Button({ t = T, href, onClick, children, variant = 'solid', type, disabled, style, ariaLabel, download }) {
  const [hover, setHover] = useState(false)
  const solid = variant === 'solid'
  const css = {
    position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    minHeight: 52, padding: '0 24px', borderRadius: 999, border: `1.5px solid ${t.ink}`,
    background: solid ? t.ink : 'transparent', color: solid ? t.paper : t.ink,
    fontFamily: T.body, fontSize: 15, fontWeight: 600, letterSpacing: '0.02em', textDecoration: 'none',
    cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.6 : 1, WebkitTapHighlightColor: 'transparent',
    boxSizing: 'border-box', ...style,
  }
  const bell = (
    <motion.svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true" style={{ originY: 0 }}
      animate={hover ? { rotate: [0, 18, -14, 8, 0] } : { rotate: 0 }} transition={{ duration: 0.6 }}>
      <line x1="7" y1="0" x2="7" y2="5" stroke={T.gold} strokeWidth="1.2" />
      <circle cx="7" cy="10" r="5" fill={T.gold} />
      <circle cx="5.4" cy="8.4" r="1.4" fill="#fff" opacity=".6" />
    </motion.svg>
  )
  const common = {
    onHoverStart: () => setHover(true), onHoverEnd: () => setHover(false), whileTap: { scale: 0.96 },
    onClick: (e) => { chime(0.7); onClick && onClick(e) }, style: css, 'aria-label': ariaLabel,
  }
  return href
    ? <motion.a href={href} target={download ? undefined : '_blank'} rel="noopener" download={download} {...common}>{bell}{children}</motion.a>
    : <motion.button type={type || 'button'} disabled={disabled} {...common}>{bell}{children}</motion.button>
}

// ── Section heading: label, title and a blooming divider ────────────────────
export function Heading({ label, labelBn, title, titleBn, color, align = 'center' }) {
  const l = useLang()
  const calm = useCalm()
  const bnTitle = l === 'bn' && !!titleBn
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start', textAlign: align, gap: 10, color: color || T.ink }}>
      {label ? <Tx en={label} bn={labelBn} style={{ fontFamily: T.body, fontSize: 13, letterSpacing: l === 'bn' ? 0 : '0.24em', textTransform: 'uppercase', color: T.a2, fontWeight: 600 }} /> : null}
      <motion.h2 initial={!calm && { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }}
        style={{ margin: 0, fontFamily: bnTitle ? T.bnDisplay : T.display, fontWeight: 400, fontSize: bnTitle ? 'clamp(34px, 8vw, 62px)' : 'clamp(36px, 8.4vw, 66px)', lineHeight: 1.08, textWrap: 'balance' }}>
        <Tx en={title} bn={titleBn} />
      </motion.h2>
      <motion.div initial={!calm && 'hide'} whileInView="show" viewport={{ once: true }} style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
        <motion.span variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 1, ease: EASE }}
          style={{ width: 56, height: 2, background: T.gold, borderRadius: 2, transformOrigin: '100% 50%' }} />
        <motion.span variants={{ hide: { scale: 0, rotate: -90 }, show: { scale: 1, rotate: 0 } }} transition={{ duration: 1, ease: EASE, delay: 0.2 }} style={{ display: 'inline-flex' }}>
          <Flower size={26} />
        </motion.span>
        <motion.span variants={{ hide: { scaleX: 0 }, show: { scaleX: 1 } }} transition={{ duration: 1, ease: EASE }}
          style={{ width: 56, height: 2, background: T.gold, borderRadius: 2, transformOrigin: '0% 50%' }} />
      </motion.div>
    </div>
  )
}

// ── Dates & calendar links ──────────────────────────────────────────────────
export function dayMonth(l, iso) {
  const [, m, d] = (iso || '').split('-').map(Number)
  if (!d) return ''
  return l === 'bn' ? `${num(l, d)} ${MONTHS_BN[m - 1]}` : `${d} ${MONTHS[m - 1]}`
}

export function clock(l, hhmm) {
  if (!hhmm) return ''
  const [h, m] = hhmm.split(':').map(Number)
  const h12 = ((h + 11) % 12) + 1
  const mm = m ? ':' + String(m).padStart(2, '0') : ''
  if (l === 'bn') {
    const part = h < 12 ? 'সকাল' : h < 16 ? 'দুপুর' : h < 18 ? 'বিকেল' : h < 20 ? 'সন্ধ্যা' : 'রাত'
    return `${part} ${num(l, h12 + mm)}টা`
  }
  return `${h12}${mm} ${h >= 12 ? 'PM' : 'AM'}`
}

export function calendarUrl(title, date, time, hours, place, details = '', offset = '+06:00') {
  try {
    const start = new Date(`${date}T${time || '12:00'}:00${offset}`)
    const end = new Date(start.getTime() + (hours || 3) * 36e5)
    const f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
    return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${f(start)}/${f(end)}`, location: place, details })}`
  } catch {
    return '#'
  }
}
