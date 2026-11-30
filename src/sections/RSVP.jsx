// RSVP card: name, phone, yes/no, guest counter, message. Sends to a free form service
// (see `rsvp` in content.js) or falls back to WhatsApp.
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { T, EASE, Tx, Heading, Button, Border, Bells, Flower, useLang, useCalm, chime, pick, num, vines } from '../kit.jsx'

function waLink(number, text) {
  return `https://wa.me/${String(number).replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

async function send(p, data) {
  const ep = p.endpoint.trim()
  if (p.provider === 'sheets') {
    await fetch(ep, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(Object.entries(data).map(([k, v]) => [k, String(v)])) })
    return
  }
  let url = ep
  let body = data
  if (p.provider === 'formsubmit') {
    url = ep.startsWith('http') ? ep : `https://formsubmit.co/ajax/${encodeURIComponent(ep)}`
    body = { ...data, _subject: `RSVP: ${data.name} (${data.attending}) — ${data.event}`, _template: 'table', _captcha: 'false' }
  }
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
  if (!r.ok) throw new Error('send failed')
  const j = await r.json().catch(() => ({}))
  if (j && (j.success === false || j.success === 'false')) throw new Error(j.message || 'send failed')
}

export default function RSVP({ p, background = T.bg }) {
  const l = useLang()
  const calm = useCalm()
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const [err, setErr] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [att, setAtt] = useState('')
  const [guests, setGuests] = useState(1)
  const [msg, setMsg] = useState('')
  const [tried, setTried] = useState(false)
  const valid = name.trim().length > 1 && att !== ''

  const summary = () =>
    `RSVP – ${p.event}\n${pick(l, 'Name', 'নাম')}: ${name.trim()}` +
    (phone.trim() ? `\n${pick(l, 'Phone', 'ফোন')}: ${phone.trim()}` : '') +
    `\n${att === 'yes' ? pick(l, `Coming, ${guests} guest(s)`, `আসছি, ${num(l, guests)} জন`) : pick(l, "Can't come", 'আসতে পারছি না')}` +
    (msg.trim() ? `\n${msg.trim()}` : '')

  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    if (!valid) return
    if (!p.endpoint) {
      if (p.whatsapp) {
        window.open(waLink(p.whatsapp, summary()), '_blank', 'noopener')
        setStatus('done'); chime(1.4)
        return
      }
      setStatus('error')
      setErr(pick(l, "Online RSVP isn't connected yet. Please reply on WhatsApp or contact the family.", 'অনলাইন উত্তর এখনও চালু হয়নি। অনুগ্রহ করে হোয়াটসঅ্যাপে বা পরিবারের সাথে যোগাযোগ করুন।'))
      return
    }
    setStatus('sending')
    try {
      await send(p, {
        name: name.trim(), phone: phone.trim(), attending: att === 'yes' ? 'Yes' : 'No', guests: att === 'yes' ? guests : 0,
        message: msg.trim(), event: p.event, language: l, submittedAt: new Date().toISOString(),
      })
      setStatus('done'); chime(1.4)
    } catch {
      setStatus('error')
      setErr(pick(l, "We couldn't send your reply. Please check your connection and try again.", 'উত্তর পাঠানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।'))
    }
  }

  const reset = () => { setStatus('idle'); setName(''); setPhone(''); setAtt(''); setGuests(1); setMsg(''); setTried(false) }

  const field = { width: '100%', boxSizing: 'border-box', minHeight: 52, padding: '12px 16px', background: T.bg, border: `1.5px solid ${T.ink}33`, borderRadius: 14, color: T.ink, fontFamily: T.body, fontSize: 17, outline: 'none' }
  const lab = { fontSize: 14, fontWeight: 700, color: T.a2 }
  const wa = p.whatsapp ? waLink(p.whatsapp, summary()) : ''

  return (
    <section id="rsvp" style={{ width: '100%', background, backgroundImage: vines(`${T.a3}22`, `${T.a2}55`), color: T.ink, fontFamily: T.body }}>
      <style>{`.mk-r input:focus-visible,.mk-r textarea:focus-visible{border-color:${T.a2}!important;box-shadow:0 0 0 3px ${T.a2}33}.mk-r :focus-visible{outline:2px solid ${T.a2};outline-offset:2px}`}</style>
      <div className="mk-r" style={{ padding: '96px max(20px, env(safe-area-inset-left)) 104px max(20px, env(safe-area-inset-right))', boxSizing: 'border-box', maxWidth: 680, margin: '0 auto' }}>
        <Heading label={p.label} labelBn={p.labelBn} title={p.title} titleBn={p.titleBn} />
        <p style={{ textAlign: 'center', margin: '20px auto 0', maxWidth: 440, fontSize: 16, lineHeight: 1.7 }}><Tx en={p.intro} bn={p.introBn} /></p>
        <motion.div initial={!calm && { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE }}
          style={{ position: 'relative', marginTop: 40, background: T.paper, borderRadius: 28, padding: 'clamp(22px, 6vw, 40px)', boxShadow: '0 30px 60px -40px rgba(0,0,0,.5)', overflow: 'hidden' }}>
          <Border style={{ position: 'absolute', left: 0, right: 0, top: 0 }} />
          <AnimatePresence mode="wait" initial={false}>
            {status === 'done' ? (
              <motion.div key="ok" role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16, padding: '36px 0 10px', position: 'relative' }}>
                {!calm && Array.from({ length: 16 }, (_, i) => (
                  <motion.div key={i} aria-hidden="true" initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                    animate={{ x: Math.cos(i * 0.39) * (90 + (i % 3) * 30), y: Math.sin(i * 0.39) * (70 + (i % 4) * 20) - 20, opacity: 0, scale: 1, rotate: 180 }}
                    transition={{ duration: 1.6, ease: EASE }} style={{ position: 'absolute', top: 70, left: '50%', marginLeft: -12 }}>
                    <Flower size={24} />
                  </motion.div>
                ))}
                <Bells width={150} ringing />
                <h3 style={{ margin: 0, fontFamily: l === 'bn' ? T.bnDisplay : T.display, fontWeight: 400, fontSize: 38 }}>
                  {pick(l, `Thank you, ${name.trim().split(' ')[0]}!`, `ধন্যবাদ, ${name.trim().split(' ')[0]}!`)}
                </h3>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, maxWidth: 380 }}>
                  {att === 'no' ? pick(l, "We'll miss you. Thank you for letting us know.", 'আপনাকে মিস করব। জানানোর জন্য ধন্যবাদ।') : <Tx en={p.success} bn={p.successBn} />}
                </p>
                <button type="button" onClick={reset} style={{ all: 'unset', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 5, padding: 8, fontWeight: 600 }}>
                  <Tx en="Send another reply" bn="আরেকটি উত্তর পাঠান" />
                </button>
              </motion.div>
            ) : (
              <motion.form key="f" onSubmit={submit} noValidate exit={{ opacity: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: 20, paddingTop: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor="mk-n" style={lab}>{pick(l, 'Your name', 'আপনার নাম')}</label>
                  <input id="mk-n" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} style={field} aria-invalid={tried && name.trim().length < 2} />
                  {tried && name.trim().length < 2 && <span style={{ fontSize: 13, color: T.a2 }}>{pick(l, 'Please add your name.', 'অনুগ্রহ করে নাম লিখুন।')}</span>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor="mk-p" style={lab}>{pick(l, 'Phone (optional)', 'ফোন (ঐচ্ছিক)')}</label>
                  <input id="mk-p" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" style={field} />
                </div>
                <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
                  <legend style={{ ...lab, padding: 0, marginBottom: 10 }}>{pick(l, 'Will you come?', 'আপনি কি আসবেন?')}</legend>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {[{ v: 'yes', en: 'Yes, inshaAllah', bn: 'হ্যাঁ, ইনশাআল্লাহ' }, { v: 'no', en: "Sorry, can't", bn: 'দুঃখিত, পারছি না' }].map((o) => {
                      const on = att === o.v
                      return (
                        <motion.label key={o.v} whileTap={{ scale: 0.96 }} onClick={() => chime(0.4)}
                          style={{ position: 'relative', minHeight: 58, borderRadius: 16, border: `2px solid ${on ? T.a2 : T.ink + '22'}`, background: on ? T.a2 : T.bg, color: on ? T.paper : T.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontWeight: 700, cursor: 'pointer', padding: 8, transition: 'background .25s, color .25s, border-color .25s' }}>
                          <input type="radio" name="mk-att" value={o.v} checked={on} onChange={() => setAtt(o.v)}
                            style={{ position: 'absolute', inset: 0, opacity: 0, margin: 0, cursor: 'pointer' }} />
                          {pick(l, o.en, o.bn)}
                        </motion.label>
                      )
                    })}
                  </div>
                  {tried && !att && <span style={{ fontSize: 13, color: T.a2 }}>{pick(l, 'Please choose one.', 'একটি বেছে নিন।')}</span>}
                </fieldset>
                <AnimatePresence initial={false}>
                  {att === 'yes' && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                        <span id="mk-g" style={lab}>{pick(l, 'Guests, including you', 'অতিথি সংখ্যা (আপনিসহ)')}</span>
                        <div role="group" aria-labelledby="mk-g" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {[-1, 1].map((d) => (
                            <motion.button key={d} type="button" whileTap={{ scale: 0.85 }} aria-label={d < 0 ? 'One fewer guest' : 'One more guest'}
                              disabled={d < 0 ? guests <= 1 : guests >= (p.maxGuests || 10)}
                              onClick={() => { setGuests((g) => Math.min(p.maxGuests || 10, Math.max(1, g + d))); chime(0.3) }}
                              style={{ width: 44, height: 44, borderRadius: '50%', border: `2px solid ${T.ink}`, background: 'transparent', color: T.ink, fontSize: 22, cursor: 'pointer', order: d < 0 ? 0 : 2, opacity: (d < 0 ? guests <= 1 : guests >= (p.maxGuests || 10)) ? 0.35 : 1 }}>
                              {d < 0 ? '−' : '+'}
                            </motion.button>
                          ))}
                          <output aria-live="polite" style={{ order: 1, minWidth: 36, textAlign: 'center', fontFamily: T.display, fontSize: 30 }}>{num(l, guests)}</output>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label htmlFor="mk-m" style={lab}>{pick(l, 'A message for the couple (optional)', 'নবদম্পতির জন্য শুভেচ্ছা (ঐচ্ছিক)')}</label>
                  <textarea id="mk-m" rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} style={{ ...field, resize: 'vertical' }} />
                </div>
                {status === 'error' && <p role="alert" style={{ margin: 0, color: T.a2, fontWeight: 600 }}>{err}</p>}
                <Button type="submit" disabled={status === 'sending'} style={{ width: '100%', minHeight: 58 }}>
                  {status === 'sending' ? pick(l, 'Sending…', 'পাঠানো হচ্ছে…') : pick(l, 'Send RSVP', 'উত্তর পাঠান')}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
        {wa && p.endpoint && (
          <p style={{ textAlign: 'center', marginTop: 22 }}>
            <a href={wa} target="_blank" rel="noopener" style={{ color: T.ink, fontWeight: 600, textUnderlineOffset: 5 }}>
              <Tx en="Prefer WhatsApp? Reply there" bn="হোয়াটসঅ্যাপে উত্তর দিন" />
            </a>
          </p>
        )}
      </div>
    </section>
  )
}
