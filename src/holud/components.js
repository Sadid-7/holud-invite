// Gaye Holud invitation components, ported from the Framer template
// (incredible-independence-236845.framer.app). Single-letter names come from
// the original build; the words, dates and photos are set in src/content.js.
/* eslint-disable */
import { Fragment as l, useState as s, useEffect as g, useRef as c, useCallback as a } from 'react'
import { jsx as f, jsxs as d } from 'react/jsx-runtime'
import {
  motion as C, useScroll as w, useTransform as y, useSpring as _, AnimatePresence as x,
  useReducedMotion as v, useInView as ee,
} from 'framer-motion'

const o = typeof window === 'undefined' ? undefined : window
const i = typeof navigator === 'undefined' ? undefined : navigator
// Framer runtime stand-ins: lazy initialisers, no-op module inits, no property controls.
const e = (fn) => { let done = false; return () => { if (!done) { done = true; fn() } } }
const r = () => {}, m = r, h = r, D = r, S = r
const k = () => {}
const j = new Proxy({}, { get: (_t, key) => key })

function N() {
  g(() => {
    if (typeof document > `u` || document.getElementById(`gh-fonts`)) return;
    let e = document.createElement(`link`);
    ((e.id = `gh-fonts`),
      (e.rel = `stylesheet`),
      (e.href = ve),
      document.head.appendChild(e));
  }, []);
}
function P() {
  // True only inside the Framer editor canvas; never on the live site.
  return !1;
}
function de(e, t = !1) {
  let [n, r] = s(t);
  return (
    g(() => {
      if (o === void 0 || !o.matchMedia) return;
      let t = o.matchMedia(e),
        n = () => r(t.matches);
      return (
        n(),
        t.addEventListener ? t.addEventListener(`change`, n) : t.addListener(n),
        () =>
          t.removeEventListener
            ? t.removeEventListener(`change`, n)
            : t.removeListener(n)
      );
    }, [e]),
    n
  );
}
function F() {
  return !!v();
}
function fe(e, t, n = ``) {
  return e && e.src
    ? { src: e.src, srcSet: e.srcSet, alt: e.alt || n }
    : { src: t, alt: n };
}
function I({
  size: e = 120,
  color: t = z.henna,
  fill: n = z.marigold,
  draw: r,
  strokeWidth: i = 1.6,
  style: a,
}) {
  let o = (e) =>
    Array.from({ length: 8 }, (t, n) => {
      let i = (n * 360) / 8;
      return /*#__PURE__*/ f(
        C.path,
        {
          d: `M0 ${-e * 0.28} C ${e * 0.22} ${-e * 0.55} ${e * 0.2} ${-e * 0.85} 0 ${-e} C ${-e * 0.2} ${-e * 0.85} ${-e * 0.22} ${-e * 0.55} 0 ${-e * 0.28} Z`,
          transform: `rotate(${i + (e > 40 ? 22.5 : 0)})`,
          style: r === void 0 ? void 0 : { pathLength: r },
        },
        e + `-` + n,
      );
    });
  return /*#__PURE__*/ d(`svg`, {
    viewBox: `-60 -60 120 120`,
    width: e,
    height: e,
    style: a,
    "aria-hidden": `true`,
    children: [
      /*#__PURE__*/ d(`g`, {
        fill: `none`,
        stroke: t,
        strokeWidth: i,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        children: [
          o(56),
          o(36),
          /*#__PURE__*/ f(C.circle, {
            r: 14,
            style: r === void 0 ? void 0 : { pathLength: r },
          }),
        ],
      }),
      /*#__PURE__*/ f(`circle`, { r: 8, fill: n }),
      Array.from({ length: 16 }, (e, n) => {
        let r = (n * Math.PI * 2) / 16;
        return /*#__PURE__*/ f(
          `circle`,
          { cx: Math.cos(r) * 22, cy: Math.sin(r) * 22, r: 1.6, fill: t },
          n,
        );
      }),
    ],
  });
}
function L({
  color: e = z.turmeric,
  width: t = `100%`,
  vertical: n = !1,
  dash: r = `7 6`,
  weight: i = 2,
  style: a,
}) {
  return n
    ? /*#__PURE__*/ f(`svg`, {
        width: i * 2,
        height: `100%`,
        style: { display: `block`, ...a },
        "aria-hidden": `true`,
        preserveAspectRatio: `none`,
        children: /*#__PURE__*/ f(`line`, {
          x1: i,
          x2: i,
          y1: `0`,
          y2: `100%`,
          stroke: e,
          strokeWidth: i,
          strokeDasharray: r,
          strokeLinecap: `round`,
        }),
      })
    : /*#__PURE__*/ f(`svg`, {
        width: t,
        height: i * 2,
        style: { display: `block`, ...a },
        "aria-hidden": `true`,
        preserveAspectRatio: `none`,
        children: /*#__PURE__*/ f(`line`, {
          x1: `0`,
          x2: `100%`,
          y1: i,
          y2: i,
          stroke: e,
          strokeWidth: i,
          strokeDasharray: r,
          strokeLinecap: `round`,
        }),
      });
}
function pe({
  length: e = 8,
  color: t = z.marigold,
  shade: n = z.orange,
  leaf: r = z.leaf,
  bead: i = 14,
}) {
  let a = e * i * 0.86 + 22;
  return /*#__PURE__*/ d(`svg`, {
    width: i + 4,
    height: a,
    viewBox: `0 0 ${i + 4} ${a}`,
    "aria-hidden": `true`,
    style: { display: `block`, overflow: `visible` },
    children: [
      /*#__PURE__*/ f(`line`, {
        x1: (i + 4) / 2,
        x2: (i + 4) / 2,
        y1: 0,
        y2: a - 18,
        stroke: z.henna,
        strokeOpacity: 0.35,
        strokeWidth: 1,
      }),
      Array.from({ length: e }, (e, r) => {
        let a = r * i * 0.86 + i / 2,
          o = r % 3 == 2 ? n : t;
        return /*#__PURE__*/ d(
          `g`,
          {
            children: [
              /*#__PURE__*/ f(`circle`, {
                cx: (i + 4) / 2,
                cy: a,
                r: i / 2,
                fill: o,
              }),
              /*#__PURE__*/ f(`circle`, {
                cx: (i + 4) / 2,
                cy: a,
                r: i / 2 - 3,
                fill: `none`,
                stroke: z.turmeric,
                strokeOpacity: 0.45,
                strokeDasharray: `2 2`,
              }),
            ],
          },
          r,
        );
      }),
      /*#__PURE__*/ f(`path`, {
        d: `M${(i + 4) / 2} ${a - 20} c 5 4 6 10 0 18 c -6 -8 -5 -14 0 -18z`,
        fill: r,
      }),
    ],
  });
}
function me({ count: e = 9, maxLen: t = 9, seed: n = 1 }) {
  let r = Array.from({ length: e }, (e, r) => {
    let i = Math.abs(Math.sin((r + 1) * 12.9898 * n));
    return Math.max(3, Math.round(t * (0.45 + 0.55 * i)));
  });
  return /*#__PURE__*/ f(`div`, {
    style: {
      display: `flex`,
      justifyContent: `space-between`,
      alignItems: `flex-start`,
      width: `100%`,
    },
    children: r.map((e, t) =>
      /*#__PURE__*/ f(pe, { length: e, bead: t % 2 ? 13 : 15 }, t),
    ),
  });
}
function he({
  bn: e,
  title: t,
  color: n = z.henna,
  accent: r = z.turmeric,
  bnColor: i = z.orange,
  align: a = `center`,
  calm: o,
}) {
  return /*#__PURE__*/ d(`div`, {
    style: {
      display: `flex`,
      flexDirection: `column`,
      alignItems: a === `center` ? `center` : `flex-start`,
      gap: 10,
      textAlign: a,
    },
    children: [
      e
        ? /*#__PURE__*/ f(C.div, {
            initial: !o && { opacity: 0, y: 10 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: !0, margin: `-10% 0px` },
            transition: { duration: 0.6, ease: V },
            style: { fontFamily: B.bangla, fontSize: 18, color: i },
            children: e,
          })
        : null,
      /*#__PURE__*/ f(C.h2, {
        initial: !o && { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0, margin: `-10% 0px` },
        transition: { duration: 0.8, ease: V, delay: 0.05 },
        style: {
          margin: 0,
          fontFamily: B.display,
          ...H,
          fontStyle: `italic`,
          fontWeight: 400,
          fontSize: `clamp(38px, 9vw, 72px)`,
          lineHeight: 1,
          letterSpacing: `-0.01em`,
          color: n,
          textWrap: `balance`,
        },
        children: t,
      }),
      /*#__PURE__*/ d(`div`, {
        style: {
          display: `flex`,
          alignItems: `center`,
          gap: 10,
          width: 180,
          marginTop: 6,
        },
        children: [
          /*#__PURE__*/ f(C.div, {
            initial: !o && { scaleX: 0 },
            whileInView: { scaleX: 1 },
            viewport: { once: !0 },
            transition: { duration: 0.9, ease: V, delay: 0.2 },
            style: { flex: 1, originX: 1 },
            children: /*#__PURE__*/ f(L, { color: r }),
          }),
          /*#__PURE__*/ f(C.div, {
            initial: !o && { scale: 0, rotate: -90 },
            whileInView: { scale: 1, rotate: 0 },
            viewport: { once: !0 },
            transition: { duration: 0.9, ease: V, delay: 0.35 },
            children: /*#__PURE__*/ f(I, {
              size: 26,
              color: r,
              strokeWidth: 3,
            }),
          }),
          /*#__PURE__*/ f(C.div, {
            initial: !o && { scaleX: 0 },
            whileInView: { scaleX: 1 },
            viewport: { once: !0 },
            transition: { duration: 0.9, ease: V, delay: 0.2 },
            style: { flex: 1, originX: 0 },
            children: /*#__PURE__*/ f(L, { color: r }),
          }),
        ],
      }),
    ],
  });
}
function R(e, t, n = !1) {
  return {
    display: `inline-flex`,
    alignItems: `center`,
    justifyContent: `center`,
    gap: 10,
    minHeight: 52,
    padding: `0 22px`,
    background: n ? `transparent` : e,
    color: n ? e : t,
    border: `1.5px solid ${e}`,
    borderRadius: 2,
    fontFamily: B.body,
    fontSize: 15,
    fontWeight: 500,
    letterSpacing: `0.04em`,
    textDecoration: `none`,
    cursor: `pointer`,
    WebkitTapHighlightColor: `transparent`,
  };
}
function ge(e, t, n, r, i, a = ``, o = `+06:00`) {
  try {
    let s = /* @__PURE__ */ new Date(`${t}T${n || `12:00`}:00${o}`),
      c = new Date(s.getTime() + (r || 3) * 36e5),
      l = (e) =>
        e
          .toISOString()
          .replace(/[-:]/g, ``)
          .replace(/\.\d{3}/, ``);
    return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: `TEMPLATE`, text: e, dates: `${l(s)}/${l(c)}`, location: i, details: a }).toString()}`;
  } catch {
    return `#`;
  }
}
function _e(e, t) {
  return (
    t ||
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(e)}`
  );
}
var z, B, V, H, ve, U, W, ye, be, G, K, xe;
function q() {
  return (q = e(() => {
    (r(),
      m(),
      h(),
      D(),
      S(),
      (z = {
        ivory: `#FBF4E2`,
        paper: `#F6EAC9`,
        marigold: `#E9A21B`,
        turmeric: `#C47A0E`,
        orange: `#D8703A`,
        henna: `#5A3A1C`,
        hennaDeep: `#3D2611`,
        leaf: `#6F7E36`,
      }),
      (B = {
        display: `"Fraunces", "Times New Roman", Georgia, serif`,
        body: `"Jost", "Segoe UI", system-ui, sans-serif`,
        bangla: `"Tiro Bangla", "Noto Serif Bengali", "Nirmala UI", serif`,
      }),
      (V = [0.22, 1, 0.36, 1]),
      (H = { fontVariationSettings: `"SOFT" 100, "WONK" 1` }),
      (ve = `https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&family=Jost:wght@300;400;500&family=Tiro+Bangla:ital@0;1&display=swap`),
      (U = (e, t = 1200) =>
        `https://images.unsplash.com/photo-${e}?auto=format&fit=crop&w=${t}&q=72`),
      (W = {
        mehediBangles: U(`1738849760236-541fcdd3931d`),
        marigolds: U(`1708200477786-5bfdd18f7687`),
        garlands: U(`1789971649652-ae5dfeeaa7b4`),
        garlands2: U(`1789971649660-eefc756ee5dd`),
        petals: U(`1788357928572-adbdfa7f8613`),
        mehediHands: U(`1732118400647-a81e3b37be87`),
        mehediPalm: U(`1755234993813-054bc8c8a698`),
        mehediSky: U(`1780247584715-63a6a3923f75`),
        yellowSaree: U(`1625012932492-2c2dc979940e`),
      }),
      (ye = [`০`, `১`, `২`, `৩`, `৪`, `৫`, `৬`, `৭`, `৮`, `৯`]),
      (be = (e) => String(e).replace(/\d/g, (e) => ye[+e])),
      (G = `url("data:image/svg+xml;utf8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'160'%20height%3D'160'%3E%3Cfilter%20id%3D'n'%3E%3CfeTurbulence%20type%3D'fractalNoise'%20baseFrequency%3D'.9'%20numOctaves%3D'2'%20stitchTiles%3D'stitch'%2F%3E%3CfeColorMatrix%20values%3D'0%200%200%200%200.35%20%200%200%200%200%200.22%20%200%200%200%200%200.1%20%200%200%200%20.07%200'%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D'160'%20height%3D'160'%20filter%3D'url(%23n)'%2F%3E%3C%2Fsvg%3E")`),
      (K = {
        whileHover: { y: -2 },
        whileTap: { scale: 0.97 },
        transition: { duration: 0.25, ease: V },
      }),
      (xe = {
        position: `absolute`,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: `hidden`,
        clip: `rect(0,0,0,0)`,
        whiteSpace: `nowrap`,
        border: 0,
      }));
  }))();
}
function J(e) {
  N();
  let t = F() || P(),
    n = c(null),
    { scrollYProgress: r } = w({ target: n, offset: [`start end`, `end end`] }),
    i = _(y(r, [0.1, 0.85], [0, 1]), { stiffness: 80, damping: 24 }),
    a = y(r, [0.2, 0.9], [t ? 1 : 0.88, 1]),
    l = y(r, [0, 1], [t ? 0 : -30, 0]),
    [u, p] = s(``);
  g(() => p(o === void 0 ? `` : o.location.href.split(`#`)[0]), []);
  let m = `https://wa.me/?text=${encodeURIComponent(`${e.shareText} ${u}`.trim())}`;
  return /*#__PURE__*/ d(`section`, {
    ref: n,
    style: {
      position: `relative`,
      width: `100%`,
      background: e.background,
      backgroundImage: G,
      color: e.ink,
      fontFamily: B.body,
      overflow: `hidden`,
    },
    children: [
      /*#__PURE__*/ f(C.div, {
        "aria-hidden": `true`,
        style: {
          position: `absolute`,
          left: `50%`,
          top: `46%`,
          x: `-50%`,
          y: `-50%`,
          rotate: l,
          opacity: 0.9,
          pointerEvents: `none`,
        },
        children: /*#__PURE__*/ f(I, {
          size: 720,
          color: e.accent,
          fill: `transparent`,
          strokeWidth: 0.6,
          draw: t ? 1 : i,
          style: { maxWidth: `160vw`, height: `auto`, opacity: 0.2 },
        }),
      }),
      /*#__PURE__*/ d(`div`, {
        style: {
          position: `relative`,
          maxWidth: 760,
          margin: `0 auto`,
          padding: `130px max(20px, env(safe-area-inset-left)) 80px max(20px, env(safe-area-inset-right))`,
          boxSizing: `border-box`,
          display: `flex`,
          flexDirection: `column`,
          alignItems: `center`,
          textAlign: `center`,
          gap: 26,
          minHeight: `100svh`,
          justifyContent: `center`,
        },
        children: [
          /*#__PURE__*/ f(C.span, {
            initial: !t && { opacity: 0, y: 12 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: !0 },
            transition: { duration: 0.7, ease: V },
            style: { fontFamily: B.bangla, fontSize: 22, color: e.accent },
            children: e.messageBn,
          }),
          /*#__PURE__*/ f(C.p, {
            initial: !t && { opacity: 0, y: 18 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: !0 },
            transition: { duration: 0.9, ease: V, delay: 0.1 },
            style: {
              margin: 0,
              fontFamily: B.display,
              ...H,
              fontWeight: 350,
              fontSize: `clamp(24px, 5.6vw, 36px)`,
              lineHeight: 1.3,
              textWrap: `balance`,
            },
            children: e.message,
          }),
          /*#__PURE__*/ f(C.h2, {
            style: {
              scale: a,
              margin: `10px 0 0`,
              fontFamily: B.display,
              ...H,
              fontStyle: `italic`,
              fontWeight: 380,
              fontSize: `clamp(56px, 15vw, 128px)`,
              lineHeight: 0.92,
              letterSpacing: `-0.02em`,
            },
            children: e.names,
          }),
          /*#__PURE__*/ f(`span`, {
            style: {
              fontSize: 13,
              letterSpacing: `0.24em`,
              textTransform: `uppercase`,
            },
            children: e.dateLine,
          }),
          /*#__PURE__*/ f(`span`, {
            style: {
              fontSize: 15,
              opacity: 0.85,
              maxWidth: 420,
              lineHeight: 1.6,
            },
            children: e.families,
          }),
          /*#__PURE__*/ d(`div`, {
            style: {
              display: `flex`,
              gap: 12,
              flexWrap: `wrap`,
              justifyContent: `center`,
              marginTop: 10,
            },
            children: [
              e.showShare &&
                /*#__PURE__*/ f(C.a, {
                  ...K,
                  href: m,
                  target: `_blank`,
                  rel: `noopener`,
                  style: R(e.ink, e.background),
                  children: `Share on WhatsApp`,
                }),
              /*#__PURE__*/ f(C.a, {
                ...K,
                href: ge(e.calendarTitle, e.date, e.time, 6, e.place),
                target: `_blank`,
                rel: `noopener`,
                style: R(e.ink, e.background, !0),
                children: `Save the date`,
              }),
            ],
          }),
        ],
      }),
      /*#__PURE__*/ f(`div`, {
        "aria-hidden": `true`,
        style: {
          position: `relative`,
          padding: `0 4%`,
          borderTop: `2px dashed ${e.accent}`,
          opacity: 0.95,
        },
        children: /*#__PURE__*/ f(me, { count: 13, maxLen: 5, seed: 3 }),
      }),
      /*#__PURE__*/ f(`footer`, {
        style: {
          position: `relative`,
          textAlign: `center`,
          padding: `26px 20px 34px`,
          fontSize: 12,
          letterSpacing: `0.16em`,
          textTransform: `uppercase`,
          opacity: 0.7,
        },
        children: e.footer,
      }),
    ],
  });
}
function Se() {
  return (Se = e(() => {
    (r(),
      m(),
      h(),
      D(),
      S(),
      q(),
      (J.defaultProps = {
        messageBn: `আপনার উপস্থিতিই আমাদের আনন্দ`,
        message: `Come with a happy heart and something yellow to wear. The turmeric, the sweets and the songs are on us.`,
        names: `Nusrat & Tahmid`,
        dateLine: `Friday · 15 January 2027 · Dhaka`,
        families: `With love, from the families of Mr & Mrs Rahman and Mr & Mrs Chowdhury`,
        shareText: `You're invited to the Gaye Holud of Nusrat & Tahmid 💛`,
        showShare: !0,
        calendarTitle: `Gaye Holud · Nusrat & Tahmid`,
        date: `2027-01-15`,
        time: `16:00`,
        place: `Shapla Convention Hall, Uttara, Dhaka`,
        footer: `Nusrat & Tahmid · 2027`,
        background: z.marigold,
        ink: z.hennaDeep,
        accent: z.henna,
      }),
      k(J, {
        messageBn: { type: j.String, title: `Line (Bangla)` },
        message: { type: j.String, title: `Message`, displayTextArea: !0 },
        names: { type: j.String, title: `Names` },
        dateLine: { type: j.String, title: `Date line` },
        families: { type: j.String, title: `From`, displayTextArea: !0 },
        showShare: { type: j.Boolean, title: `WhatsApp share` },
        shareText: {
          type: j.String,
          title: `Share text`,
          hidden: (e) => !e.showShare,
        },
        calendarTitle: { type: j.String, title: `Calendar title` },
        date: { type: j.String, title: `Date`, description: `YYYY-MM-DD` },
        time: { type: j.String, title: `Time`, description: `24h` },
        place: { type: j.String, title: `Place` },
        footer: { type: j.String, title: `Footer` },
        background: { type: j.Color, title: `Background` },
        ink: { type: j.Color, title: `Text` },
        accent: { type: j.Color, title: `Flower` },
      }));
  }))();
}
function Ce(e) {
  let t = Math.max(0, e - Date.now());
  return {
    done: t <= 0,
    d: Math.floor(t / 864e5),
    h: Math.floor((t / 36e5) % 24),
    m: Math.floor((t / 6e4) % 60),
    s: Math.floor((t / 1e3) % 60),
  };
}
function Y(e) {
  N();
  let t = F() || P(),
    n = /* @__PURE__ */ new Date(
      `${e.date}T${e.time || `00:00`}:00${e.utcOffset || `+06:00`}`,
    ).getTime(),
    [r, i] = s(() => Ce(n));
  g(() => {
    i(Ce(n));
    let e = setInterval(() => i(Ce(n)), 1e3);
    return () => clearInterval(e);
  }, [n]);
  let a = c(null),
    { scrollYProgress: o } = w({
      target: a,
      offset: [`start end`, `center center`],
    }),
    l = y(o, [0, 1], [e.from, e.to]),
    u = [
      { v: r.d, en: `Days`, bn: `দিন` },
      { v: r.h, en: `Hours`, bn: `ঘণ্টা` },
      { v: r.m, en: `Minutes`, bn: `মিনিট` },
      { v: r.s, en: `Seconds`, bn: `সেকেন্ড` },
    ],
    p = (t, n = 2) => {
      let r = String(t).padStart(n, `0`);
      return e.banglaNumerals ? be(r) : r;
    };
  return /*#__PURE__*/ d(C.section, {
    ref: a,
    style: {
      width: `100%`,
      background: t ? e.to : l,
      backgroundImage: G,
      color: e.ink,
      fontFamily: B.body,
    },
    children: [
      /*#__PURE__*/ f(`style`, {
        children: `
              .gh-cd{max-width:1080px;margin:0 auto;padding:88px max(20px,env(safe-area-inset-left)) 88px max(20px,env(safe-area-inset-right));box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:36px;text-align:center}
              .gh-cd-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 0;width:100%;max-width:820px}
              .gh-cd-unit{display:flex;flex-direction:column;align-items:center;gap:8px;position:relative}
              .gh-cd-num{font-size:clamp(64px,18vw,120px)}
              @media (min-width:640px){.gh-cd-row{grid-template-columns:repeat(4,minmax(0,1fr))}.gh-cd-num{font-size:clamp(64px,10vw,120px)}}
            `,
      }),
      /*#__PURE__*/ d(`div`, {
        className: `gh-cd`,
        children: [
          /*#__PURE__*/ d(`div`, {
            style: {
              display: `flex`,
              flexDirection: `column`,
              gap: 8,
              alignItems: `center`,
            },
            children: [
              /*#__PURE__*/ f(`span`, {
                style: { fontFamily: B.bangla, fontSize: 20 },
                children: e.eyebrowBn,
              }),
              /*#__PURE__*/ f(`h2`, {
                style: {
                  margin: 0,
                  fontFamily: B.display,
                  ...H,
                  fontStyle: `italic`,
                  fontWeight: 400,
                  fontSize: `clamp(30px,7vw,52px)`,
                  lineHeight: 1.05,
                  textWrap: `balance`,
                },
                children: r.done ? e.doneMessage : e.title,
              }),
            ],
          }),
          !r.done &&
            /*#__PURE__*/ f(`div`, {
              className: `gh-cd-row`,
              role: `timer`,
              "aria-live": `off`,
              "aria-label": `${r.d} days, ${r.h} hours, ${r.m} minutes left`,
              children: u.map((n, r) =>
                /*#__PURE__*/ d(
                  C.div,
                  {
                    className: `gh-cd-unit`,
                    initial: !t && { opacity: 0, y: 30 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: !0, margin: `-10% 0px` },
                    transition: { duration: 0.8, ease: V, delay: r * 0.08 },
                    children: [
                      /*#__PURE__*/ f(we, { value: p(n.v, 2), calm: t }),
                      /*#__PURE__*/ f(L, { color: e.accent, width: 46 }),
                      /*#__PURE__*/ f(`span`, {
                        style: {
                          fontSize: 12,
                          letterSpacing: `0.22em`,
                          textTransform: `uppercase`,
                        },
                        children: n.en,
                      }),
                      /*#__PURE__*/ f(`span`, {
                        style: {
                          fontFamily: B.bangla,
                          fontSize: 15,
                          opacity: 0.8,
                        },
                        children: n.bn,
                      }),
                    ],
                  },
                  n.en,
                ),
              ),
            }),
          e.showCalendar &&
            /*#__PURE__*/ f(C.a, {
              ...K,
              href: ge(
                e.calendarTitle,
                e.date,
                e.time,
                5,
                e.calendarPlace,
                ``,
                e.utcOffset,
              ),
              target: `_blank`,
              rel: `noopener`,
              style: R(e.ink, z.ivory, !0),
              children: `Add to Google Calendar`,
            }),
        ],
      }),
    ],
  });
}
function we({ value: e, calm: t }) {
  return /*#__PURE__*/ f(`span`, {
    className: `gh-cd-num`,
    style: {
      display: `inline-flex`,
      fontFamily: B.display,
      ...H,
      fontWeight: 340,
      lineHeight: 1,
      fontVariantNumeric: `tabular-nums`,
      letterSpacing: `-0.02em`,
    },
    children: Array.from(e).map((e, n) =>
      /*#__PURE__*/ f(
        `span`,
        {
          style: {
            position: `relative`,
            display: `inline-block`,
            overflow: `hidden`,
            height: `1.05em`,
          },
          children: /*#__PURE__*/ f(x, {
            mode: `popLayout`,
            initial: !1,
            children: /*#__PURE__*/ f(
              C.span,
              {
                initial: !t && { y: `-100%`, opacity: 0 },
                animate: { y: `0%`, opacity: 1 },
                exit: t ? void 0 : { y: `100%`, opacity: 0 },
                transition: { duration: 0.45, ease: V },
                style: { display: `inline-block` },
                children: e,
              },
              e,
            ),
          }),
        },
        n,
      ),
    ),
  });
}
function Te() {
  return (Te = e(() => {
    (m(),
      h(),
      D(),
      S(),
      q(),
      (Y.defaultProps = {
        date: `2027-01-15`,
        time: `16:00`,
        utcOffset: `+06:00`,
        eyebrowBn: `আর মাত্র`,
        title: `Until the turmeric comes out`,
        doneMessage: `Today is the holud. See you there!`,
        banglaNumerals: !1,
        showCalendar: !0,
        calendarTitle: `Gaye Holud · Nusrat & Tahmid`,
        calendarPlace: `Shapla Convention Hall, Sector 7, Uttara, Dhaka`,
        from: z.ivory,
        to: z.marigold,
        ink: z.hennaDeep,
        accent: z.henna,
      }),
      k(Y, {
        date: { type: j.String, title: `Date`, description: `YYYY-MM-DD` },
        time: { type: j.String, title: `Time`, description: `24h, e.g. 16:00` },
        utcOffset: {
          type: j.String,
          title: `UTC offset`,
          description: `Bangladesh is +06:00`,
        },
        eyebrowBn: { type: j.String, title: `Eyebrow (Bangla)` },
        title: { type: j.String, title: `Title` },
        doneMessage: { type: j.String, title: `On the day` },
        banglaNumerals: { type: j.Boolean, title: `Bangla numerals` },
        showCalendar: { type: j.Boolean, title: `Calendar button` },
        calendarTitle: {
          type: j.String,
          title: `Calendar title`,
          hidden: (e) => !e.showCalendar,
        },
        calendarPlace: {
          type: j.String,
          title: `Calendar place`,
          hidden: (e) => !e.showCalendar,
        },
        from: { type: j.Color, title: `Colour (entering)` },
        to: { type: j.Color, title: `Colour (settled)` },
        ink: { type: j.Color, title: `Text` },
        accent: { type: j.Color, title: `Stitch` },
      }));
  }))();
}
function Ee(e) {
  let [t, n, r] = (e || ``).split(`-`).map(Number);
  return { day: r || ``, month: ke[(n || 1) - 1] || ``, year: t || `` };
}
function De(e) {
  if (!e) return ``;
  let [t, n] = e.split(`:`).map(Number),
    r = t >= 12 ? `PM` : `AM`;
  return `${((t + 11) % 12) + 1}${n ? `:` + String(n).padStart(2, `0`) : ``} ${r}`;
}
function X(e) {
  N();
  let t = F() || P(),
    n = de(`(min-width: 900px)`),
    r = c(null),
    { scrollYProgress: i } = w({ target: r, offset: [`start 70%`, `end 60%`] }),
    a = _(i, { stiffness: 120, damping: 30 }),
    o = e.events || [];
  return /*#__PURE__*/ f(`section`, {
    style: {
      width: `100%`,
      background: e.background,
      backgroundImage: G,
      color: e.ink,
      fontFamily: B.body,
    },
    children: /*#__PURE__*/ d(`div`, {
      style: {
        maxWidth: 1080,
        margin: `0 auto`,
        padding: `96px max(20px, env(safe-area-inset-left)) 112px max(20px, env(safe-area-inset-right))`,
        boxSizing: `border-box`,
      },
      children: [
        /*#__PURE__*/ f(he, {
          bn: e.eyebrowBn,
          title: e.title,
          color: e.ink,
          accent: e.accent,
          calm: t,
        }),
        /*#__PURE__*/ d(`div`, {
          ref: r,
          style: { position: `relative`, marginTop: 64 },
          children: [
            /*#__PURE__*/ d(`svg`, {
              "aria-hidden": `true`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 4 100`,
              style: {
                position: `absolute`,
                top: 0,
                bottom: 0,
                height: `100%`,
                width: 4,
                left: n ? `calc(50% - 2px)` : 21,
              },
              children: [
                /*#__PURE__*/ f(`line`, {
                  x1: `2`,
                  x2: `2`,
                  y1: `0`,
                  y2: `100`,
                  stroke: e.accent,
                  strokeOpacity: `.18`,
                  strokeWidth: `2`,
                  vectorEffect: `non-scaling-stroke`,
                }),
                /*#__PURE__*/ f(C.line, {
                  x1: `2`,
                  x2: `2`,
                  y1: `0`,
                  y2: `100`,
                  stroke: e.accent,
                  strokeWidth: `2.4`,
                  strokeDasharray: `7 6`,
                  vectorEffect: `non-scaling-stroke`,
                  style: { scaleY: t ? 1 : a, originY: 0 },
                }),
              ],
            }),
            /*#__PURE__*/ f(`ol`, {
              style: {
                listStyle: `none`,
                margin: 0,
                padding: 0,
                display: `flex`,
                flexDirection: `column`,
                gap: n ? 40 : 44,
              },
              children: o.map((r, i) =>
                /*#__PURE__*/ f(
                  Oe,
                  {
                    e: r,
                    i,
                    n: o.length,
                    progress: a,
                    desktop: n,
                    calm: t,
                    p: e,
                  },
                  i,
                ),
              ),
            }),
          ],
        }),
      ],
    }),
  });
}
function Oe({ e, i: t, n, progress: r, desktop: i, calm: a, p: o }) {
  let s = n > 1 ? t / (n - 1) : 0,
    c = y(r, [Math.max(0, s - 0.12), s], [0, 1]),
    l = y(c, [0, 1], [0.4, 1]),
    u = y(c, [0, 1], [-90, 0]),
    p = Ee(e.date),
    m = i && t % 2 == 0,
    h = e.highlight,
    g = /*#__PURE__*/ d(C.article, {
      initial: !a && { opacity: 0, x: i ? (m ? -40 : 40) : 24 },
      whileInView: { opacity: 1, x: 0 },
      viewport: { once: !0, margin: `-15% 0px` },
      transition: { duration: 0.8, ease: V },
      whileHover: { y: -3 },
      style: {
        background: h ? o.highlightBg : z.ivory,
        color: o.ink,
        padding: `22px 22px 20px`,
        borderRadius: 2,
        border: `1px solid ${h ? `transparent` : `rgba(90,58,28,.14)`}`,
        boxShadow: h ? `0 24px 40px -28px rgba(61,38,17,.55)` : `none`,
        display: `grid`,
        gridTemplateColumns: i ? `auto 1fr` : `1fr`,
        gap: i ? `6px 18px` : `8px`,
        textAlign: `left`,
      },
      children: [
        /*#__PURE__*/ d(`div`, {
          style: i
            ? {
                gridRow: `span 3`,
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                paddingRight: 16,
                borderRight: `1.5px dashed ${h ? o.ink : o.accent}`,
                minWidth: 54,
              }
            : {
                display: `flex`,
                alignItems: `baseline`,
                gap: 8,
                paddingBottom: 10,
                marginBottom: 4,
                borderBottom: `1.5px dashed ${h ? o.ink : o.accent}`,
              },
          children: [
            /*#__PURE__*/ f(`span`, {
              style: {
                fontFamily: B.display,
                ...H,
                fontSize: 42,
                lineHeight: 1,
                fontVariantNumeric: `tabular-nums`,
              },
              children: p.day,
            }),
            /*#__PURE__*/ f(`span`, {
              style: {
                fontSize: 12,
                letterSpacing: `0.18em`,
                textTransform: `uppercase`,
              },
              children: p.month,
            }),
            /*#__PURE__*/ f(`span`, {
              style: { fontSize: 11, opacity: 0.7, marginTop: 2 },
              children: e.weekday,
            }),
          ],
        }),
        /*#__PURE__*/ d(`div`, {
          style: {
            display: `flex`,
            flexWrap: `wrap`,
            alignItems: `baseline`,
            gap: `2px 10px`,
          },
          children: [
            /*#__PURE__*/ f(`h3`, {
              style: {
                margin: 0,
                fontFamily: B.display,
                ...H,
                fontStyle: `italic`,
                fontWeight: 450,
                fontSize: 26,
                lineHeight: 1.1,
              },
              children: e.name,
            }),
            /*#__PURE__*/ f(`span`, {
              style: { fontFamily: B.bangla, fontSize: 17, opacity: 0.85 },
              children: e.nameBn,
            }),
          ],
        }),
        /*#__PURE__*/ d(`div`, {
          style: { fontSize: 14, letterSpacing: `0.06em` },
          children: [
            /*#__PURE__*/ f(`strong`, {
              style: { fontWeight: 500 },
              children: De(e.time),
            }),
            ` ·`,
            ` `,
            e.venue,
          ],
        }),
        /*#__PURE__*/ d(`div`, {
          style: { display: `flex`, flexDirection: `column`, gap: 10 },
          children: [
            e.description
              ? /*#__PURE__*/ f(`p`, {
                  style: {
                    margin: 0,
                    fontSize: 15,
                    lineHeight: 1.6,
                    opacity: 0.88,
                  },
                  children: e.description,
                })
              : null,
            /*#__PURE__*/ f(`a`, {
              href: ge(
                e.name,
                e.date,
                e.time,
                e.hours,
                e.venue,
                e.description,
                o.utcOffset,
              ),
              target: `_blank`,
              rel: `noopener`,
              style: {
                alignSelf: `flex-start`,
                fontSize: 13,
                letterSpacing: `0.08em`,
                color: o.ink,
                textDecorationColor: h ? o.ink : o.accent,
                textUnderlineOffset: 4,
                padding: `8px 0`,
              },
              children: `+ Add to calendar`,
            }),
          ],
        }),
      ],
    }),
    _ = /*#__PURE__*/ f(C.div, {
      style: {
        scale: a ? 1 : l,
        rotate: a ? 0 : u,
        width: 44,
        height: 44,
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        background: o.background,
        borderRadius: `50%`,
      },
      children: /*#__PURE__*/ f(I, {
        size: 44,
        color: o.accent,
        fill: h ? z.orange : z.marigold,
        strokeWidth: 3,
      }),
    });
  return i
    ? /*#__PURE__*/ d(`li`, {
        style: {
          display: `grid`,
          gridTemplateColumns: `1fr 64px 1fr`,
          alignItems: `center`,
        },
        children: [
          /*#__PURE__*/ f(`div`, { children: m ? g : null }),
          /*#__PURE__*/ f(`div`, {
            style: {
              display: `flex`,
              justifyContent: `center`,
              position: `relative`,
              zIndex: 1,
            },
            children: _,
          }),
          /*#__PURE__*/ f(`div`, { children: m ? null : g }),
        ],
      })
    : /*#__PURE__*/ d(`li`, {
        style: {
          display: `grid`,
          gridTemplateColumns: `44px 1fr`,
          gap: 16,
          alignItems: `start`,
        },
        children: [
          /*#__PURE__*/ f(`div`, {
            style: { position: `relative`, zIndex: 1, paddingTop: 18 },
            children: _,
          }),
          g,
        ],
      });
}
var ke;
function Ae() {
  return (Ae = e(() => {
    (m(),
      h(),
      D(),
      S(),
      q(),
      (ke = [
        `Jan`,
        `Feb`,
        `Mar`,
        `Apr`,
        `May`,
        `Jun`,
        `Jul`,
        `Aug`,
        `Sep`,
        `Oct`,
        `Nov`,
        `Dec`,
      ]),
      (X.defaultProps = {
        eyebrowBn: `অনুষ্ঠানসূচি`,
        title: `The week, day by day`,
        utcOffset: `+06:00`,
        events: [
          {
            name: `Mehedi Night`,
            nameBn: `মেহেদি সন্ধ্যা`,
            weekday: `Wed`,
            date: `2027-01-13`,
            time: `19:00`,
            hours: 4,
            venue: `Bride's home, Mirpur DOHS`,
            description: `Henna, fuchka and the cousins' dance rehearsal. Ladies' evening.`,
            highlight: !1,
          },
          {
            name: `Gaye Holud`,
            nameBn: `গায়ে হলুদ`,
            weekday: `Fri`,
            date: `2027-01-15`,
            time: `16:00`,
            hours: 6,
            venue: `Shapla Convention Hall, Uttara`,
            description: `Wear yellow or green. Turmeric, songs, sweets, and a stage covered in marigolds.`,
            highlight: !0,
          },
          {
            name: `Nikah & Biye`,
            nameBn: `আকদ ও বিয়ে`,
            weekday: `Sun`,
            date: `2027-01-17`,
            time: `19:00`,
            hours: 5,
            venue: `Raowa Convention Hall, Mohakhali`,
            description: `Nikah after Maghrib, followed by dinner.`,
            highlight: !1,
          },
          {
            name: `Bou Bhat`,
            nameBn: `বৌভাত`,
            weekday: `Tue`,
            date: `2027-01-19`,
            time: `13:00`,
            hours: 4,
            venue: `Groom's family, Bashundhara R/A`,
            description: `Lunch reception at the groom's home.`,
            highlight: !1,
          },
        ],
        background: z.paper,
        ink: z.henna,
        accent: z.turmeric,
        highlightBg: z.marigold,
      }),
      k(X, {
        eyebrowBn: { type: j.String, title: `Eyebrow (Bangla)` },
        title: { type: j.String, title: `Title` },
        events: {
          type: j.Array,
          title: `Events`,
          maxCount: 8,
          control: {
            type: j.Object,
            controls: {
              name: { type: j.String, title: `Name` },
              nameBn: { type: j.String, title: `Name (Bangla)` },
              weekday: { type: j.String, title: `Weekday` },
              date: {
                type: j.String,
                title: `Date`,
                description: `YYYY-MM-DD`,
              },
              time: {
                type: j.String,
                title: `Time`,
                description: `24h, e.g. 19:00`,
              },
              hours: {
                type: j.Number,
                title: `Length (h)`,
                min: 1,
                max: 12,
                step: 0.5,
              },
              venue: { type: j.String, title: `Venue` },
              description: {
                type: j.String,
                title: `Description`,
                displayTextArea: !0,
              },
              highlight: { type: j.Boolean, title: `Main event` },
            },
          },
        },
        utcOffset: { type: j.String, title: `UTC offset` },
        background: { type: j.Color, title: `Background` },
        ink: { type: j.Color, title: `Text` },
        accent: { type: j.Color, title: `Thread` },
        highlightBg: { type: j.Color, title: `Main event card` },
      }));
  }))();
}
function Z(e) {
  N();
  let t = F() || P(),
    n = de(`(min-width: 900px)`),
    r = n ? 3 : 2,
    i = (e.items || []).map((e, t) => ({
      ...e,
      img: fe(e.photo, Ne[t % Ne.length], e.caption),
    })),
    [a, o] = s(null),
    l = c(null),
    { scrollYProgress: u } = w({
      target: l,
      offset: [`start end`, `end start`],
    }),
    p = [
      y(u, [0, 1], [0, t ? 0 : -40]),
      y(u, [0, 1], [t ? 0 : 60, t ? 0 : -90]),
      y(u, [0, 1], [0, t ? 0 : -20]),
    ],
    m = Array.from({ length: r }, () => []);
  return (
    i.forEach((e, t) => m[t % r].push({ it: e, i: t })),
    /*#__PURE__*/ d(`section`, {
      style: {
        width: `100%`,
        background: e.background,
        backgroundImage: G,
        color: e.ink,
        fontFamily: B.body,
        overflow: `hidden`,
      },
      children: [
        /*#__PURE__*/ d(`div`, {
          style: {
            maxWidth: 1180,
            margin: `0 auto`,
            padding: `96px max(14px, env(safe-area-inset-left)) 140px max(14px, env(safe-area-inset-right))`,
            boxSizing: `border-box`,
          },
          children: [
            /*#__PURE__*/ f(he, {
              bn: e.eyebrowBn,
              title: e.title,
              color: e.ink,
              accent: e.accent,
              calm: t,
            }),
            /*#__PURE__*/ f(`div`, {
              ref: l,
              style: {
                display: `grid`,
                gridTemplateColumns: `repeat(${r}, minmax(0,1fr))`,
                gap: n ? 22 : 12,
                marginTop: 56,
                alignItems: `start`,
              },
              children: m.map((r, i) =>
                /*#__PURE__*/ f(
                  C.div,
                  {
                    style: {
                      y: p[i],
                      display: `flex`,
                      flexDirection: `column`,
                      gap: n ? 22 : 12,
                    },
                    children: r.map(({ it: n, i: r }) =>
                      /*#__PURE__*/ f(
                        je,
                        {
                          it: n,
                          i: r,
                          calm: t,
                          onOpen: () => o(r),
                          ink: e.ink,
                        },
                        r,
                      ),
                    ),
                  },
                  i,
                ),
              ),
            }),
          ],
        }),
        /*#__PURE__*/ f(Me, { items: i, index: a, setIndex: o }),
      ],
    })
  );
}
function je({ it: e, i: t, calm: n, onOpen: r, ink: i }) {
  return /*#__PURE__*/ d(C.figure, {
    initial: !n && { clipPath: `inset(100% 0% 0% 0%)` },
    whileInView: { clipPath: `inset(0% 0% 0% 0%)` },
    viewport: { once: !0, margin: `-8% 0px` },
    transition: { duration: 1.1, ease: V, delay: (t % 3) * 0.08 },
    style: { margin: 0 },
    children: [
      /*#__PURE__*/ f(`button`, {
        type: `button`,
        onClick: r,
        "aria-label": `Open photo: ${e.caption || `gallery image ` + (t + 1)}`,
        style: {
          all: `unset`,
          cursor: `zoom-in`,
          display: `block`,
          width: `100%`,
          position: `relative`,
          overflow: `hidden`,
          aspectRatio: String(e.ratio || 0.8),
          background: z.paper,
        },
        children: /*#__PURE__*/ f(C.img, {
          src: e.img.src,
          srcSet: e.img.srcSet,
          alt: e.img.alt,
          loading: `lazy`,
          decoding: `async`,
          initial: !n && { scale: 1.2 },
          whileInView: { scale: 1 },
          viewport: { once: !0 },
          whileHover: { scale: 1.04 },
          transition: { duration: 1.2, ease: V },
          style: {
            width: `100%`,
            height: `100%`,
            objectFit: `cover`,
            display: `block`,
          },
        }),
      }),
      e.caption
        ? /*#__PURE__*/ f(`figcaption`, {
            style: {
              fontFamily: B.display,
              ...H,
              fontStyle: `italic`,
              fontSize: 15,
              padding: `8px 2px 0`,
              color: i,
              opacity: 0.85,
            },
            children: e.caption,
          })
        : null,
    ],
  });
}
function Me({ items: e, index: t, setIndex: n }) {
  let r = a(() => n(null), [n]),
    i = a((r) => t !== null && n((t + r + e.length) % e.length), [t, e.length]),
    s = c(null);
  g(() => {
    if (t === null) return;
    let e = document.activeElement;
    s.current?.focus();
    let n = (e) => {
        (e.key === `Escape` && r(),
          e.key === `ArrowRight` && i(1),
          e.key === `ArrowLeft` && i(-1));
      },
      a = document.documentElement,
      c = a.style.overflow;
    return (
      (a.style.overflow = `hidden`),
      o.addEventListener(`keydown`, n),
      () => {
        (o.removeEventListener(`keydown`, n),
          (a.style.overflow = c),
          e?.focus?.());
      }
    );
  }, [t, i, r]);
  let l = t === null ? null : e[t],
    u = {
      all: `unset`,
      cursor: `pointer`,
      width: 48,
      height: 48,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
      color: z.ivory,
      border: `1px solid rgba(251,244,226,.4)`,
      borderRadius: `50%`,
    };
  return /*#__PURE__*/ f(x, {
    children:
      l &&
      /*#__PURE__*/ d(C.div, {
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": `Photo viewer`,
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.35 },
        onClick: r,
        style: {
          position: `fixed`,
          inset: 0,
          zIndex: 1100,
          background: `rgba(40,24,10,.94)`,
          display: `flex`,
          flexDirection: `column`,
          alignItems: `center`,
          justifyContent: `center`,
          padding: `64px 12px 24px`,
          boxSizing: `border-box`,
          gap: 16,
        },
        children: [
          /*#__PURE__*/ f(`button`, {
            ref: s,
            type: `button`,
            onClick: r,
            "aria-label": `Close`,
            style: {
              ...u,
              position: `absolute`,
              top: `max(14px, env(safe-area-inset-top))`,
              right: 14,
            },
            children: /*#__PURE__*/ f(`svg`, {
              width: `18`,
              height: `18`,
              viewBox: `0 0 18 18`,
              "aria-hidden": `true`,
              children: /*#__PURE__*/ f(`path`, {
                d: `M3 3l12 12M15 3L3 15`,
                stroke: `currentColor`,
                strokeWidth: `1.6`,
              }),
            }),
          }),
          /*#__PURE__*/ f(x, {
            mode: `wait`,
            initial: !1,
            children: /*#__PURE__*/ f(
              C.img,
              {
                src: l.img.src,
                srcSet: l.img.srcSet,
                alt: l.img.alt,
                initial: { opacity: 0, scale: 0.96 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 0.98 },
                transition: { duration: 0.35, ease: V },
                drag: `x`,
                dragConstraints: { left: 0, right: 0 },
                dragElastic: 0.6,
                onDragEnd: (e, t) => {
                  t.offset.x < -60 ? i(1) : t.offset.x > 60 && i(-1);
                },
                onClick: (e) => e.stopPropagation(),
                style: {
                  maxWidth: `100%`,
                  maxHeight: `78vh`,
                  objectFit: `contain`,
                  touchAction: `pan-y`,
                  userSelect: `none`,
                },
              },
              t,
            ),
          }),
          /*#__PURE__*/ d(`div`, {
            onClick: (e) => e.stopPropagation(),
            style: {
              display: `flex`,
              alignItems: `center`,
              gap: 18,
              color: z.ivory,
              fontFamily: B.body,
            },
            children: [
              /*#__PURE__*/ f(`button`, {
                type: `button`,
                onClick: () => i(-1),
                "aria-label": `Previous photo`,
                style: u,
                children: /*#__PURE__*/ f(`svg`, {
                  width: `18`,
                  height: `18`,
                  viewBox: `0 0 18 18`,
                  "aria-hidden": `true`,
                  children: /*#__PURE__*/ f(`path`, {
                    d: `M11 3L5 9l6 6`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.6`,
                  }),
                }),
              }),
              /*#__PURE__*/ d(`span`, {
                style: {
                  fontSize: 13,
                  letterSpacing: `0.16em`,
                  minWidth: 60,
                  textAlign: `center`,
                  fontVariantNumeric: `tabular-nums`,
                },
                children: [t + 1, ` / `, e.length],
              }),
              /*#__PURE__*/ f(`button`, {
                type: `button`,
                onClick: () => i(1),
                "aria-label": `Next photo`,
                style: u,
                children: /*#__PURE__*/ f(`svg`, {
                  width: `18`,
                  height: `18`,
                  viewBox: `0 0 18 18`,
                  "aria-hidden": `true`,
                  children: /*#__PURE__*/ f(`path`, {
                    d: `M7 3l6 6-6 6`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.6`,
                  }),
                }),
              }),
            ],
          }),
        ],
      }),
  });
}
var Ne;
function Pe() {
  return (Pe = e(() => {
    (r(),
      m(),
      h(),
      D(),
      S(),
      q(),
      (Ne = [
        W.marigolds,
        W.mehediBangles,
        W.garlands,
        W.mehediPalm,
        W.petals,
        W.yellowSaree,
        W.mehediSky,
        W.garlands2,
        W.mehediHands,
      ]),
      (Z.defaultProps = {
        eyebrowBn: `হলুদের মুহূর্ত`,
        title: `Moments in yellow`,
        items: [
          { caption: `Marigolds for the stage`, ratio: 0.8 },
          { caption: `Flower bangles`, ratio: 1.1 },
          { caption: `Garlands, strung by the cousins`, ratio: 0.7 },
          { caption: `Mehedi, the night before`, ratio: 0.75 },
          { caption: `Petals for the entrance`, ratio: 1 },
          { caption: `In yellow`, ratio: 0.72 },
          { caption: `Under the open sky`, ratio: 0.9 },
          { caption: `Jasmine and marigold`, ratio: 0.78 },
          { caption: `Her hands`, ratio: 1.05 },
        ],
        background: z.ivory,
        ink: z.henna,
        accent: z.turmeric,
      }),
      k(Z, {
        eyebrowBn: { type: j.String, title: `Eyebrow (Bangla)` },
        title: { type: j.String, title: `Title` },
        items: {
          type: j.Array,
          title: `Photos`,
          maxCount: 24,
          control: {
            type: j.Object,
            controls: {
              photo: { type: j.ResponsiveImage, title: `Photo` },
              caption: { type: j.String, title: `Caption` },
              ratio: {
                type: j.Number,
                title: `Shape`,
                description: `Width ÷ height. 0.75 = portrait, 1 = square`,
                min: 0.5,
                max: 1.6,
                step: 0.05,
              },
            },
          },
        },
        background: { type: j.Color, title: `Background` },
        ink: { type: j.Color, title: `Text` },
        accent: { type: j.Color, title: `Accent` },
      }));
  }))();
}
function Fe(e) {
  N();
  let t = F() || P(),
    n = c(null),
    { scrollYProgress: r } = w({
      target: n,
      offset: [`start start`, `end start`],
    }),
    i = y(r, [0, 1], [0, t ? 0 : -70]),
    a = y(r, [0, 1], [0, t ? 0 : 110]),
    o = y(r, [0, 1], [0, t ? 0 : 50]),
    s = y(r, [0, 0.6], [0, t ? 0 : -90]),
    l = fe(
      e.photo,
      W.mehediBangles,
      `Mehedi-painted hands wearing flower bangles`,
    ),
    u = (e) =>
      t
        ? {}
        : {
            initial: { opacity: 0, y: 26 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.9, ease: V, delay: e },
          };
  return /*#__PURE__*/ d(`section`, {
    ref: n,
    style: {
      position: `relative`,
      width: `100%`,
      minHeight: `100svh`,
      background: e.background,
      backgroundImage: G,
      color: e.ink,
      fontFamily: B.body,
      overflow: `hidden`,
    },
    children: [
      /*#__PURE__*/ f(`style`, {
        children: `
              .gh-hero-grid{display:grid;grid-template-columns:1fr;gap:28px;align-items:center;max-width:1180px;margin:0 auto;padding:150px max(20px,env(safe-area-inset-left)) 64px max(20px,env(safe-area-inset-right));box-sizing:border-box}
              .gh-hero-names{font-size:clamp(64px,19vw,168px)}
              .gh-hero-photo{width:min(78vw,360px);justify-self:center}
              @media (min-width:810px){.gh-hero-grid{grid-template-columns:1.15fr .85fr;gap:48px;padding-top:180px;padding-bottom:96px}.gh-hero-names{font-size:clamp(64px,10.5vw,160px)}.gh-hero-photo{width:min(36vw,420px)}}
            `,
      }),
      e.showGarland &&
        /*#__PURE__*/ f(C.div, {
          style: {
            position: `absolute`,
            top: -4,
            left: 0,
            right: 0,
            padding: `0 4%`,
            y: s,
            zIndex: 1,
            pointerEvents: `none`,
          },
          initial: !t && { rotate: -4, y: -60, opacity: 0 },
          animate: { rotate: 0, y: 0, opacity: 1 },
          transition: t
            ? void 0
            : {
                type: `spring`,
                stiffness: 60,
                damping: 9,
                mass: 1,
                delay: 0.25,
              },
          children: /*#__PURE__*/ f(`div`, {
            style: { transformOrigin: `top center` },
            children: /*#__PURE__*/ f(me, { count: 11, maxLen: 9 }),
          }),
        }),
      /*#__PURE__*/ d(`div`, {
        className: `gh-hero-grid`,
        children: [
          /*#__PURE__*/ d(C.div, {
            style: {
              y: i,
              display: `flex`,
              flexDirection: `column`,
              gap: 18,
              position: `relative`,
              zIndex: 2,
            },
            children: [
              /*#__PURE__*/ d(C.div, {
                ...u(0.35),
                style: {
                  display: `flex`,
                  alignItems: `baseline`,
                  gap: 12,
                  flexWrap: `wrap`,
                },
                children: [
                  /*#__PURE__*/ f(`span`, {
                    style: {
                      fontFamily: B.bangla,
                      fontSize: 24,
                      color: e.accent,
                    },
                    children: e.eyebrowBn,
                  }),
                  /*#__PURE__*/ f(`span`, {
                    style: {
                      fontSize: 12,
                      letterSpacing: `0.24em`,
                      textTransform: `uppercase`,
                    },
                    children: e.eyebrowEn,
                  }),
                ],
              }),
              /*#__PURE__*/ d(`h1`, {
                className: `gh-hero-names`,
                style: {
                  margin: 0,
                  fontFamily: B.display,
                  ...H,
                  fontStyle: `italic`,
                  fontWeight: 380,
                  lineHeight: 0.88,
                  letterSpacing: `-0.02em`,
                },
                children: [
                  /*#__PURE__*/ f(Ie, { text: e.first, delay: 0.5, calm: t }),
                  /*#__PURE__*/ d(`span`, {
                    style: {
                      display: `flex`,
                      alignItems: `center`,
                      gap: 14,
                      margin: `4px 0 2px`,
                    },
                    children: [
                      /*#__PURE__*/ f(C.span, {
                        initial: !t && { scale: 0, rotate: -120 },
                        animate: { scale: 1, rotate: 0 },
                        transition: { duration: 1, ease: V, delay: 0.9 },
                        style: { display: `inline-flex` },
                        children: /*#__PURE__*/ f(I, {
                          size: 44,
                          color: e.accent,
                          strokeWidth: 2.6,
                        }),
                      }),
                      /*#__PURE__*/ f(`span`, {
                        style: { fontSize: `0.42em`, color: e.accent },
                        children: `&`,
                      }),
                    ],
                  }),
                  /*#__PURE__*/ f(Ie, {
                    text: e.second,
                    delay: 0.75,
                    calm: t,
                    indent: !0,
                  }),
                ],
              }),
              /*#__PURE__*/ f(C.p, {
                ...u(1.05),
                style: {
                  margin: 0,
                  maxWidth: 440,
                  fontSize: 17,
                  lineHeight: 1.6,
                  opacity: 0.9,
                },
                children: e.announcement,
              }),
              /*#__PURE__*/ d(C.div, {
                ...u(1.2),
                style: {
                  display: `flex`,
                  flexDirection: `column`,
                  gap: 4,
                  borderLeft: `2px dashed ${e.accent}`,
                  paddingLeft: 14,
                },
                children: [
                  /*#__PURE__*/ f(`span`, {
                    style: { fontFamily: B.display, ...H, fontSize: 24 },
                    children: e.dateLine,
                  }),
                  /*#__PURE__*/ f(`span`, {
                    style: {
                      fontSize: 13,
                      letterSpacing: `0.14em`,
                      textTransform: `uppercase`,
                      opacity: 0.8,
                    },
                    children: e.timePlace,
                  }),
                ],
              }),
            ],
          }),
          /*#__PURE__*/ d(C.div, {
            className: `gh-hero-photo`,
            style: { y: a, position: `relative`, zIndex: 1 },
            children: [
              /*#__PURE__*/ f(C.div, {
                initial: !t && {
                  clipPath: `inset(100% 0 0 0 round 999px 999px 0 0)`,
                },
                animate: { clipPath: `inset(0% 0 0 0 round 999px 999px 0 0)` },
                transition: { duration: 1.4, ease: V, delay: 0.6 },
                style: {
                  position: `relative`,
                  aspectRatio: `0.78`,
                  maxWidth: `100%`,
                  borderRadius: `999px 999px 0 0`,
                  overflow: `hidden`,
                  background: z.paper,
                },
                children: /*#__PURE__*/ f(C.img, {
                  src: l.src,
                  srcSet: l.srcSet,
                  alt: l.alt,
                  initial: !t && { scale: 1.18 },
                  animate: { scale: 1 },
                  transition: { duration: 1.8, ease: V, delay: 0.6 },
                  style: {
                    width: `100%`,
                    height: `100%`,
                    objectFit: `cover`,
                    display: `block`,
                  },
                  fetchPriority: `high`,
                }),
              }),
              /*#__PURE__*/ f(`svg`, {
                viewBox: `0 0 100 128`,
                preserveAspectRatio: `none`,
                style: {
                  position: `absolute`,
                  inset: -12,
                  width: `calc(100% + 24px)`,
                  height: `calc(100% + 24px)`,
                  pointerEvents: `none`,
                },
                "aria-hidden": `true`,
                children: /*#__PURE__*/ f(`path`, {
                  d: `M2 127 L2 50 A48 48 0 0 1 98 50 L98 127`,
                  fill: `none`,
                  stroke: e.accent,
                  strokeWidth: `0.7`,
                  strokeDasharray: `2.4 2`,
                  vectorEffect: `non-scaling-stroke`,
                }),
              }),
              /*#__PURE__*/ f(C.div, {
                style: {
                  position: `absolute`,
                  right: -22,
                  bottom: 28,
                  rotate: o,
                },
                children: /*#__PURE__*/ f(Le, { accent: e.accent, ink: e.ink }),
              }),
            ],
          }),
        ],
      }),
      /*#__PURE__*/ f(C.div, {
        initial: !t && { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 1.8 },
        "aria-hidden": `true`,
        style: { display: `flex`, justifyContent: `center`, paddingBottom: 28 },
        children: /*#__PURE__*/ d(C.svg, {
          width: `16`,
          height: `34`,
          viewBox: `0 0 16 34`,
          animate: t ? void 0 : { y: [0, 6, 0] },
          transition: { duration: 2.2, repeat: 1 / 0, ease: `easeInOut` },
          children: [
            /*#__PURE__*/ f(`line`, {
              x1: `8`,
              y1: `0`,
              x2: `8`,
              y2: `28`,
              stroke: e.ink,
              strokeOpacity: `.5`,
              strokeDasharray: `3 3`,
            }),
            /*#__PURE__*/ f(`path`, {
              d: `M3 24 L8 31 L13 24`,
              fill: `none`,
              stroke: e.ink,
              strokeOpacity: `.7`,
              strokeWidth: `1.5`,
            }),
          ],
        }),
      }),
    ],
  });
}
function Ie({ text: e, delay: t, calm: n, indent: r }) {
  return /*#__PURE__*/ f(`span`, {
    style: { display: `block`, whiteSpace: `nowrap`, paddingLeft: r ? `0.6em` : 0 },
    "aria-label": e,
    children: Array.from(e).map((e, r) =>
      /*#__PURE__*/ f(
        C.span,
        {
          "aria-hidden": `true`,
          initial: !n && { opacity: 0, y: `0.35em`, rotate: 6 },
          animate: { opacity: 1, y: 0, rotate: 0 },
          transition: { duration: 0.8, ease: V, delay: t + r * 0.045 },
          style: { display: `inline-block`, whiteSpace: `pre` },
          children: e,
        },
        r,
      ),
    ),
  });
}
function Le({ accent: e, ink: t }) {
  return /*#__PURE__*/ d(`svg`, {
    width: `112`,
    height: `112`,
    viewBox: `0 0 112 112`,
    "aria-hidden": `true`,
    children: [
      /*#__PURE__*/ f(`defs`, {
        children: /*#__PURE__*/ f(`path`, {
          id: `gh-seal-path`,
          d: `M56 56 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0`,
        }),
      }),
      /*#__PURE__*/ f(`circle`, { cx: `56`, cy: `56`, r: `54`, fill: z.ivory }),
      /*#__PURE__*/ f(`circle`, {
        cx: `56`,
        cy: `56`,
        r: `50`,
        fill: `none`,
        stroke: e,
        strokeDasharray: `3 3`,
      }),
      /*#__PURE__*/ f(`text`, {
        fontSize: `8.4`,
        letterSpacing: `1.4`,
        fill: t,
        fontFamily: B.body,
        children: /*#__PURE__*/ f(`textPath`, {
          href: `#gh-seal-path`,
          children: `গায়ে হলুদ · GAYE HOLUD · গায়ে হলুদ · GAYE HOLUD · `,
        }),
      }),
      /*#__PURE__*/ d(`g`, {
        transform: `translate(56 56) scale(.42)`,
        children: [
          /*#__PURE__*/ f(`circle`, { r: `30`, fill: z.marigold }),
          /*#__PURE__*/ f(`circle`, { r: `18`, fill: z.orange }),
          /*#__PURE__*/ f(`circle`, { r: `8`, fill: z.ivory }),
        ],
      }),
    ],
  });
}
function Re() {
  return (Re = e(() => {
    (m(),
      h(),
      D(),
      S(),
      q(),
      (Fe.defaultProps = {
        eyebrowBn: `গায়ে হলুদ`,
        eyebrowEn: `Gaye Holud`,
        first: `Nusrat`,
        second: `Tahmid`,
        announcement: `With turmeric, songs and the people we love most, our families invite you to the holud of their children.`,
        dateLine: `Friday, 15 January 2027`,
        timePlace: `4 PM onwards · Uttara, Dhaka`,
        background: z.ivory,
        ink: z.henna,
        accent: z.turmeric,
        showGarland: !0,
      }),
      k(Fe, {
        eyebrowBn: { type: j.String, title: `Eyebrow (Bangla)` },
        eyebrowEn: { type: j.String, title: `Eyebrow` },
        first: { type: j.String, title: `First name` },
        second: { type: j.String, title: `Second name` },
        announcement: {
          type: j.String,
          title: `Announcement`,
          displayTextArea: !0,
        },
        dateLine: { type: j.String, title: `Date` },
        timePlace: { type: j.String, title: `Time & place` },
        photo: { type: j.ResponsiveImage, title: `Photo` },
        background: { type: j.Color, title: `Background` },
        ink: { type: j.Color, title: `Text` },
        accent: { type: j.Color, title: `Accent` },
        showGarland: { type: j.Boolean, title: `Garland` },
      }));
  }))();
}
function ze(e) {
  N();
  let t = P(),
    n = F(),
    [r, i] = s(`closed`),
    a = c(null);
  (g(() => {
    if (!t)
      try {
        e.rememberOpened && sessionStorage.getItem(Ve) && i(`gone`);
      } catch {}
  }, []),
    g(() => {
      if (t) return;
      let e = r !== `gone`,
        n = document.documentElement,
        i = n.style.overflow;
      return (
        e && (n.style.overflow = `hidden`),
        () => {
          n.style.overflow = i;
        }
      );
    }, [r, t]),
    g(() => {
      !t && r === `closed` && a.current?.focus({ preventScroll: !0 });
    }, []));
  let u = () => {
      if (r === `closed`) {
        n
          ? i(`gone`)
          : (i(`untie`),
            setTimeout(() => i(`open`), 650),
            setTimeout(() => i(`gone`), 2300));
        try {
          sessionStorage.setItem(Ve, `1`);
        } catch {}
        o.scrollTo({ top: 0 });
      }
    },
    p = r !== `closed`,
    m = r === `open` || r === `gone`,
    h = /*#__PURE__*/ d(`div`, {
      style: {
        width: `100%`,
        height: `100%`,
        display: `flex`,
        flexDirection: `column`,
        alignItems: `center`,
        justifyContent: `center`,
        gap: 28,
        padding: `48px 20px`,
        boxSizing: `border-box`,
        background: e.background,
        backgroundImage: G,
        color: e.ink,
        fontFamily: B.body,
        overflow: `hidden`,
        position: `relative`,
      },
      children: [
        /*#__PURE__*/ f(I, {
          size: 260,
          color: z.turmeric,
          fill: `transparent`,
          strokeWidth: 1,
          style: { position: `absolute`, top: -90, left: -90, opacity: 0.28 },
        }),
        /*#__PURE__*/ f(I, {
          size: 260,
          color: z.turmeric,
          fill: `transparent`,
          strokeWidth: 1,
          style: {
            position: `absolute`,
            bottom: -90,
            right: -90,
            opacity: 0.28,
          },
        }),
        /*#__PURE__*/ d(C.div, {
          initial: t || n ? !1 : { opacity: 0, y: 12 },
          animate: { opacity: +!m, y: 0 },
          transition: { duration: 0.8, ease: V, delay: m ? 0 : 0.2 },
          style: {
            textAlign: `center`,
            display: `flex`,
            flexDirection: `column`,
            gap: 6,
          },
          children: [
            /*#__PURE__*/ f(`span`, {
              style: { fontFamily: B.bangla, fontSize: 24, color: z.turmeric },
              children: e.invitedBn,
            }),
            /*#__PURE__*/ f(`span`, {
              style: {
                fontSize: 12,
                letterSpacing: `0.22em`,
                textTransform: `uppercase`,
                opacity: 0.85,
              },
              children: e.invitedEn,
            }),
          ],
        }),
        /*#__PURE__*/ d(C.button, {
          ref: a,
          type: `button`,
          onClick: u,
          "aria-label": `Open the invitation from ${e.names}`,
          initial: t || n ? !1 : { opacity: 0, y: 30, rotate: -2 },
          animate: { opacity: 1, y: m ? 40 : 0, rotate: 0 },
          transition: { duration: 0.9, ease: V },
          whileHover: p ? void 0 : { y: -4 },
          whileTap: p ? void 0 : { scale: 0.985 },
          style: {
            position: `relative`,
            width: `min(86vw, 420px)`,
            aspectRatio: `1.42`,
            border: 0,
            padding: 0,
            background: `transparent`,
            cursor: p ? `default` : `pointer`,
            perspective: 1200,
            WebkitTapHighlightColor: `transparent`,
            outlineOffset: 8,
          },
          children: [
            /*#__PURE__*/ f(`div`, {
              style: {
                position: `absolute`,
                inset: 0,
                background: e.envelope,
                borderRadius: 3,
                boxShadow: `0 30px 60px -30px rgba(61,38,17,.55), 0 2px 0 rgba(255,255,255,.25) inset`,
              },
            }),
            /*#__PURE__*/ d(C.div, {
              initial: !1,
              animate: m ? { y: `-62%` } : { y: `0%` },
              transition: { duration: 1.1, ease: V, delay: m ? 0.25 : 0 },
              style: {
                position: `absolute`,
                left: `6%`,
                right: `6%`,
                top: `7%`,
                bottom: `7%`,
                background: z.ivory,
                backgroundImage: G,
                borderRadius: 2,
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                justifyContent: `center`,
                gap: 6,
                color: z.henna,
                zIndex: m ? 3 : 1,
                boxShadow: `0 8px 24px -12px rgba(61,38,17,.4)`,
              },
              children: [
                /*#__PURE__*/ f(I, {
                  size: 38,
                  color: z.turmeric,
                  strokeWidth: 2.4,
                }),
                /*#__PURE__*/ f(`span`, {
                  style: {
                    fontFamily: B.display,
                    ...H,
                    fontStyle: `italic`,
                    fontSize: `clamp(24px, 7vw, 34px)`,
                    lineHeight: 1.05,
                  },
                  children: e.names,
                }),
                /*#__PURE__*/ f(`span`, {
                  style: {
                    fontSize: 11,
                    letterSpacing: `0.2em`,
                    textTransform: `uppercase`,
                    opacity: 0.8,
                  },
                  children: e.dateLine,
                }),
              ],
            }),
            /*#__PURE__*/ d(`svg`, {
              viewBox: `0 0 142 100`,
              preserveAspectRatio: `none`,
              style: {
                position: `absolute`,
                inset: 0,
                width: `100%`,
                height: `100%`,
                zIndex: 2,
              },
              "aria-hidden": `true`,
              children: [
                /*#__PURE__*/ f(`path`, {
                  d: `M0 100 L0 0 L71 58 L142 0 L142 100 Z`,
                  fill: e.envelope,
                }),
                /*#__PURE__*/ f(`path`, {
                  d: `M0 100 L71 52 L142 100 Z`,
                  fill: e.flap,
                  opacity: 0.35,
                }),
                /*#__PURE__*/ f(`path`, {
                  d: `M0 0 L71 58 L142 0`,
                  fill: `none`,
                  stroke: e.ink,
                  strokeOpacity: 0.18,
                  strokeWidth: 0.4,
                }),
                /*#__PURE__*/ f(`path`, {
                  d: `M4 96 L71 55 L138 96`,
                  fill: `none`,
                  stroke: z.ivory,
                  strokeOpacity: 0.6,
                  strokeWidth: 0.5,
                  strokeDasharray: `2 1.6`,
                }),
              ],
            }),
            /*#__PURE__*/ f(C.div, {
              initial: !1,
              animate: { rotateX: m ? 180 : 0 },
              transition: { duration: 0.8, ease: V },
              style: {
                position: `absolute`,
                left: 0,
                right: 0,
                top: 0,
                height: `62%`,
                transformOrigin: `top`,
                transformStyle: `preserve-3d`,
                zIndex: m ? 0 : 4,
              },
              children: /*#__PURE__*/ d(`svg`, {
                viewBox: `0 0 142 62`,
                preserveAspectRatio: `none`,
                style: {
                  width: `100%`,
                  height: `100%`,
                  display: `block`,
                  filter: `drop-shadow(0 4px 6px rgba(61,38,17,.25))`,
                },
                "aria-hidden": `true`,
                children: [
                  /*#__PURE__*/ f(`path`, {
                    d: `M0 0 L142 0 L71 60 Z`,
                    fill: e.flap,
                  }),
                  /*#__PURE__*/ f(`path`, {
                    d: `M5 2.5 L137 2.5 L71 56 Z`,
                    fill: `none`,
                    stroke: z.ivory,
                    strokeOpacity: 0.75,
                    strokeWidth: 0.6,
                    strokeDasharray: `2.2 1.6`,
                  }),
                ],
              }),
            }),
            /*#__PURE__*/ f(x, {
              children:
                !m &&
                /*#__PURE__*/ d(l, {
                  children: [
                    [`left`, `right`].map((t) =>
                      /*#__PURE__*/ f(
                        C.div,
                        {
                          initial: !1,
                          animate: p
                            ? {
                                x: t === `left` ? -60 : 60,
                                opacity: 0,
                                rotate: t === `left` ? -8 : 8,
                              }
                            : { x: 0, opacity: 1, rotate: 0 },
                          exit: { opacity: 0 },
                          transition: { duration: 0.6, ease: V },
                          style: {
                            position: `absolute`,
                            top: `50%`,
                            height: 12,
                            marginTop: -6,
                            [t]: -6,
                            width: `calc(50% - 10px)`,
                            zIndex: 5,
                            background: `repeating-linear-gradient(90deg, ${e.thread} 0 6px, ${z.ivory} 6px 8px, ${z.orange} 8px 14px, ${z.ivory} 14px 16px)`,
                            boxShadow: `0 2px 3px rgba(61,38,17,.25)`,
                          },
                        },
                        t,
                      ),
                    ),
                    /*#__PURE__*/ d(C.div, {
                      initial: !1,
                      animate: p
                        ? { scale: 0.2, rotate: 120, opacity: 0 }
                        : { scale: 1, rotate: 0, opacity: 1 },
                      exit: { opacity: 0 },
                      transition: { duration: 0.55, ease: V },
                      style: {
                        position: `absolute`,
                        left: `50%`,
                        top: `50%`,
                        width: 64,
                        height: 64,
                        marginLeft: -32,
                        marginTop: -32,
                        zIndex: 6,
                      },
                      children: [
                        !t &&
                          !n &&
                          !p &&
                          /*#__PURE__*/ f(C.span, {
                            animate: { scale: [1, 1.55], opacity: [0.55, 0] },
                            transition: {
                              duration: 1.8,
                              repeat: 1 / 0,
                              ease: `easeOut`,
                            },
                            style: {
                              position: `absolute`,
                              inset: 6,
                              borderRadius: `50%`,
                              border: `2px solid ${z.ivory}`,
                            },
                          }),
                        /*#__PURE__*/ d(`svg`, {
                          viewBox: `-32 -32 64 64`,
                          width: `64`,
                          height: `64`,
                          "aria-hidden": `true`,
                          children: [
                            /*#__PURE__*/ f(`path`, {
                              d: `M-4 0 C-22 -16 -30 -6 -28 2 C-26 10 -14 10 -4 0Z`,
                              fill: e.thread,
                              stroke: z.ivory,
                              strokeWidth: `1`,
                            }),
                            /*#__PURE__*/ f(`path`, {
                              d: `M4 0 C22 -16 30 -6 28 2 C26 10 14 10 4 0Z`,
                              fill: z.orange,
                              stroke: z.ivory,
                              strokeWidth: `1`,
                            }),
                            /*#__PURE__*/ f(`path`, {
                              d: `M-3 2 L-10 22 M3 2 L10 22`,
                              stroke: e.thread,
                              strokeWidth: `4`,
                              strokeLinecap: `round`,
                            }),
                            /*#__PURE__*/ f(`circle`, {
                              r: `7`,
                              fill: z.ivory,
                            }),
                            /*#__PURE__*/ f(`circle`, {
                              r: `4.2`,
                              fill: e.thread,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
            }),
          ],
        }),
        /*#__PURE__*/ d(C.div, {
          initial: t || n ? !1 : { opacity: 0 },
          animate: { opacity: +!p },
          transition: { duration: 0.6, delay: p ? 0 : 0.9 },
          style: {
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            gap: 10,
            fontSize: 14,
            letterSpacing: `0.06em`,
          },
          "aria-hidden": `true`,
          children: [
            /*#__PURE__*/ f(L, { color: z.turmeric, width: 64 }),
            /*#__PURE__*/ f(`span`, { children: e.hint }),
          ],
        }),
        /*#__PURE__*/ f(`span`, {
          style: xe,
          "aria-live": `polite`,
          children: p ? `Invitation opened` : ``,
        }),
      ],
    });
  return t
    ? /*#__PURE__*/ f(`div`, {
        style: { width: `100%`, height: `100%`, minHeight: 700 },
        children: h,
      })
    : /*#__PURE__*/ d(l, {
        children: [
          /*#__PURE__*/ f(x, {
            children:
              r !== `gone` &&
              /*#__PURE__*/ f(
                C.div,
                {
                  exit: { opacity: 0, scale: 1.04 },
                  transition: { duration: 0.7, ease: V },
                  style: {
                    position: `fixed`,
                    inset: 0,
                    zIndex: 1e3,
                    height: `100dvh`,
                  },
                  children: h,
                },
                `overlay`,
              ),
          }),
          e.petals && !n && m && /*#__PURE__*/ f(Be, {}),
        ],
      });
}
function Be() {
  let [e, t] = s(!0);
  if (
    (g(() => {
      let e = setTimeout(() => t(!1), 6500);
      return () => clearTimeout(e);
    }, []),
    !e)
  )
    return null;
  let n = Array.from({ length: 14 }, (e, t) => {
    let n = (e) => Math.abs(Math.sin((t + 1) * e));
    return {
      left: n(12.9) * 100,
      delay: 0.6 + n(78.2) * 1.4,
      dur: 3.2 + n(37.7) * 2,
      rot: n(4.1) * 540 - 270,
      drift: n(9.3) * 80 - 40,
      size: 10 + n(2.7) * 10,
      color: t % 3 ? z.marigold : z.orange,
    };
  });
  return /*#__PURE__*/ f(`div`, {
    "aria-hidden": `true`,
    style: {
      position: `fixed`,
      inset: 0,
      pointerEvents: `none`,
      zIndex: 999,
      overflow: `hidden`,
    },
    children: n.map((e, t) =>
      /*#__PURE__*/ f(
        C.span,
        {
          initial: { y: -40, x: 0, rotate: 0, opacity: 0 },
          animate: {
            y: `110vh`,
            x: e.drift,
            rotate: e.rot,
            opacity: [0, 1, 1, 0.8],
          },
          transition: {
            duration: e.dur,
            delay: e.delay,
            ease: [0.3, 0.1, 0.6, 1],
          },
          style: {
            position: `absolute`,
            top: 0,
            left: `${e.left}%`,
            width: e.size,
            height: e.size * 1.5,
            borderRadius: `50% 50% 50% 50% / 70% 70% 30% 30%`,
            background: e.color,
            willChange: `transform`,
          },
        },
        t,
      ),
    ),
  });
}
var Ve;
function He() {
  return (He = e(() => {
    (r(),
      m(),
      h(),
      D(),
      S(),
      q(),
      (Ve = `gh-opened`),
      (ze.defaultProps = {
        invitedBn: `আপনি আমন্ত্রিত`,
        invitedEn: `You are invited to the Gaye Holud of`,
        names: `Nusrat & Tahmid`,
        dateLine: `Friday · 15 January 2027`,
        hint: `Tap the knot to open`,
        background: z.paper,
        envelope: z.marigold,
        flap: `#F2B33A`,
        thread: `#B5261E`,
        ink: z.henna,
        petals: !0,
        rememberOpened: !1,
      }),
      k(ze, {
        invitedBn: { type: j.String, title: `Invited (Bangla)` },
        invitedEn: { type: j.String, title: `Invited (English)` },
        names: { type: j.String, title: `Couple names` },
        dateLine: { type: j.String, title: `Date line` },
        hint: { type: j.String, title: `Tap hint` },
        background: { type: j.Color, title: `Background` },
        envelope: { type: j.Color, title: `Envelope` },
        flap: { type: j.Color, title: `Flap` },
        thread: { type: j.Color, title: `Thread` },
        ink: { type: j.Color, title: `Text` },
        petals: { type: j.Boolean, title: `Falling petals` },
        rememberOpened: {
          type: j.Boolean,
          title: `Skip on revisit`,
          description: `Don't show the envelope again in the same browser tab.`,
        },
      }));
  }))();
}
function Q(e) {
  N();
  let t = P(),
    n = F() || t,
    [r, i] = s(`idle`),
    [a, o] = s(``),
    [c, l] = s(``),
    [u, p] = s(``),
    [m, h] = s(``),
    [g, _] = s(1),
    [v, y] = s(``),
    [b, ee] = s(!1),
    te = c.trim().length > 1 && m !== ``,
    S = async (t) => {
      if ((t.preventDefault(), ee(!0), !te)) return;
      if (!e.endpoint && e.whatsapp) {
        // No form service connected: send the reply as a pre-written WhatsApp message.
        let msg = [
          `Assalamu alaikum! RSVP for ${e.event}`,
          `Name: ${c.trim()}`,
          u.trim() ? `Phone: ${u.trim()}` : ``,
          m === `yes`
            ? `Attending: Yes, ${g} guest${g > 1 ? `s` : ``} including me`
            : `Attending: Sorry, can't make it`,
          v.trim() ? `Note: ${v.trim()}` : ``,
        ]
          .filter(Boolean)
          .join(`\n`);
        window.open(
          `https://wa.me/${e.whatsapp.replace(/[^\d]/g, ``)}?text=${encodeURIComponent(msg)}`,
          `_blank`,
          `noopener`,
        );
        i(`done`);
        return;
      }
      if (!e.endpoint) {
        (i(`error`),
          o(
            e.whatsapp
              ? `Online RSVP isn't connected yet. Please reply on WhatsApp below.`
              : `Online RSVP isn't connected yet. Please contact the family directly.`,
          ));
        return;
      }
      (i(`sending`), o(``));
      let n = {
        name: c.trim(),
        phone: u.trim(),
        attending: m === `yes` ? `Yes` : `No`,
        guests: m === `yes` ? g : 0,
        message: v.trim(),
        event: e.event,
        submittedAt: /* @__PURE__ */ new Date().toISOString(),
      };
      try {
        if (e.provider === `sheets`) {
          let t = new URLSearchParams(
            Object.entries(n).map(([e, t]) => [e, String(t)]),
          );
          await fetch(e.endpoint, { method: `POST`, mode: `no-cors`, body: t });
        } else {
          let t = await fetch(e.endpoint, {
            method: `POST`,
            headers: {
              "Content-Type": `application/json`,
              Accept: `application/json`,
            },
            body: JSON.stringify(n),
          });
          if (!t.ok) throw Error(String(t.status));
        }
        i(`done`);
      } catch {
        (i(`error`),
          o(
            `We couldn't send your reply. Check your connection and try again` +
              (e.whatsapp ? `, or reply on WhatsApp.` : `.`),
          ));
      }
    },
    w = e.whatsapp
      ? `https://wa.me/${e.whatsapp.replace(/[^\d]/g, ``)}?text=${encodeURIComponent(`Assalamu alaikum! RSVP for ${e.event}: ${c || `[your name]`}, ${m === `no` ? `can't make it` : `attending with ${g} guest${g > 1 ? `s` : ``}`}.`)}`
      : ``,
    T = {
      width: `100%`,
      boxSizing: `border-box`,
      minHeight: 52,
      padding: `14px 14px`,
      background: `transparent`,
      border: 0,
      borderBottom: `1.5px solid ${e.ink}`,
      borderRadius: 0,
      color: e.ink,
      fontFamily: B.body,
      fontSize: 17,
      outline: `none`,
    },
    E = {
      fontSize: 12,
      letterSpacing: `0.2em`,
      textTransform: `uppercase`,
      color: e.accent,
      fontWeight: 500,
    };
  return /*#__PURE__*/ d(`section`, {
    style: {
      width: `100%`,
      background: e.background,
      backgroundImage: G,
      color: e.ink,
      fontFamily: B.body,
    },
    children: [
      /*#__PURE__*/ f(`style`, {
        children: `
              .gh-rsvp input:focus-visible,.gh-rsvp textarea:focus-visible{border-bottom-width:2.5px}
              .gh-rsvp :focus-visible{outline:2px solid ${e.accent};outline-offset:3px}
              .gh-rsvp input::placeholder,.gh-rsvp textarea::placeholder{color:${e.ink};opacity:.45}
            `,
      }),
      /*#__PURE__*/ d(`div`, {
        className: `gh-rsvp`,
        style: {
          maxWidth: 720,
          margin: `0 auto`,
          padding: `96px max(20px, env(safe-area-inset-left)) 110px max(20px, env(safe-area-inset-right))`,
          boxSizing: `border-box`,
        },
        children: [
          /*#__PURE__*/ f(he, {
            bn: e.eyebrowBn,
            title: e.title,
            color: e.ink,
            accent: e.accent,
            calm: n,
          }),
          /*#__PURE__*/ d(`p`, {
            style: {
              textAlign: `center`,
              fontSize: 17,
              lineHeight: 1.6,
              margin: `22px auto 0`,
              maxWidth: 460,
              opacity: 0.9,
            },
            children: [
              e.intro,
              ` `,
              /*#__PURE__*/ f(`strong`, {
                style: { fontWeight: 500 },
                children: e.deadline,
              }),
            ],
          }),
          /*#__PURE__*/ f(C.div, {
            initial: !n && { opacity: 0, y: 40, rotate: -1.5 },
            whileInView: { opacity: 1, y: 0, rotate: 0 },
            viewport: { once: !0, margin: `-10% 0px` },
            transition: { duration: 0.9, ease: V },
            style: {
              marginTop: 44,
              background: e.card,
              padding: `clamp(22px, 6vw, 44px)`,
              position: `relative`,
              boxShadow: `0 30px 50px -36px rgba(61,38,17,.5)`,
              outline: `1px dashed ${e.accent}`,
              outlineOffset: -10,
            },
            children: /*#__PURE__*/ f(x, {
              mode: `wait`,
              initial: !1,
              children:
                r === `done`
                  ? /*#__PURE__*/ d(
                      C.div,
                      {
                        initial: !n && { opacity: 0, rotateY: -70 },
                        animate: { opacity: 1, rotateY: 0 },
                        transition: { duration: 0.8, ease: V },
                        role: `status`,
                        style: {
                          display: `flex`,
                          flexDirection: `column`,
                          alignItems: `center`,
                          textAlign: `center`,
                          gap: 16,
                          padding: `24px 0`,
                        },
                        children: [
                          /*#__PURE__*/ f(C.div, {
                            initial: !n && { scale: 0, rotate: -180 },
                            animate: { scale: 1, rotate: 0 },
                            transition: { duration: 1.1, ease: V, delay: 0.2 },
                            children: /*#__PURE__*/ f(I, {
                              size: 96,
                              color: e.accent,
                              strokeWidth: 2.2,
                            }),
                          }),
                          /*#__PURE__*/ f(`h3`, {
                            style: {
                              margin: 0,
                              fontFamily: B.display,
                              ...H,
                              fontStyle: `italic`,
                              fontWeight: 400,
                              fontSize: 38,
                              lineHeight: 1.05,
                            },
                            children: e.successTitle.replace(
                              `{name}`,
                              c.split(` `)[0] || ``,
                            ),
                          }),
                          /*#__PURE__*/ f(`p`, {
                            style: {
                              margin: 0,
                              fontSize: 17,
                              lineHeight: 1.6,
                              maxWidth: 380,
                            },
                            children:
                              m === `no`
                                ? `We'll miss you. Thank you for letting us know, and keep us in your duas.`
                                : e.successText,
                          }),
                          /*#__PURE__*/ f(`button`, {
                            type: `button`,
                            onClick: () => i(`idle`),
                            style: {
                              all: `unset`,
                              cursor: `pointer`,
                              fontSize: 14,
                              textDecoration: `underline`,
                              textUnderlineOffset: 4,
                              padding: 8,
                            },
                            children: `Send another reply`,
                          }),
                        ],
                      },
                      `done`,
                    )
                  : /*#__PURE__*/ d(
                      C.form,
                      {
                        onSubmit: S,
                        noValidate: !0,
                        exit: n ? void 0 : { opacity: 0, rotateY: 70 },
                        transition: { duration: 0.5, ease: V },
                        style: {
                          display: `flex`,
                          flexDirection: `column`,
                          gap: 26,
                        },
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            style: {
                              display: `flex`,
                              flexDirection: `column`,
                              gap: 4,
                            },
                            children: [
                              /*#__PURE__*/ f(`label`, {
                                htmlFor: `gh-name`,
                                style: E,
                                children: `Your name`,
                              }),
                              /*#__PURE__*/ f(`input`, {
                                id: `gh-name`,
                                name: `name`,
                                autoComplete: `name`,
                                required: !0,
                                value: c,
                                onChange: (e) => l(e.target.value),
                                placeholder: `e.g. Farhana Akter`,
                                style: T,
                                "aria-invalid": b && c.trim().length < 2,
                              }),
                              b &&
                                c.trim().length < 2 &&
                                /*#__PURE__*/ f(`span`, {
                                  style: { fontSize: 13, color: `#9B2C1C` },
                                  children: `Please add your name.`,
                                }),
                            ],
                          }),
                          /*#__PURE__*/ d(`div`, {
                            style: {
                              display: `flex`,
                              flexDirection: `column`,
                              gap: 4,
                            },
                            children: [
                              /*#__PURE__*/ f(`label`, {
                                htmlFor: `gh-phone`,
                                style: E,
                                children: `Phone (optional)`,
                              }),
                              /*#__PURE__*/ f(`input`, {
                                id: `gh-phone`,
                                name: `phone`,
                                type: `tel`,
                                autoComplete: `tel`,
                                inputMode: `tel`,
                                value: u,
                                onChange: (e) => p(e.target.value),
                                placeholder: `01XXXXXXXXX`,
                                style: T,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ d(`fieldset`, {
                            style: {
                              border: 0,
                              padding: 0,
                              margin: 0,
                              display: `flex`,
                              flexDirection: `column`,
                              gap: 12,
                            },
                            children: [
                              /*#__PURE__*/ f(`legend`, {
                                style: { ...E, padding: 0, marginBottom: 12 },
                                children: `Will you join us?`,
                              }),
                              /*#__PURE__*/ f(`div`, {
                                style: {
                                  display: `grid`,
                                  gridTemplateColumns: `1fr 1fr`,
                                  gap: 10,
                                },
                                children: [
                                  { v: `yes`, t: `Joyfully, yes`, bn: `আসছি` },
                                  { v: `no`, t: `Sadly, no`, bn: `পারছি না` },
                                ].map((t) => {
                                  let n = m === t.v;
                                  return /*#__PURE__*/ d(
                                    C.label,
                                    {
                                      whileTap: { scale: 0.97 },
                                      style: {
                                        position: `relative`,
                                        cursor: `pointer`,
                                        minHeight: 64,
                                        display: `flex`,
                                        flexDirection: `column`,
                                        justifyContent: `center`,
                                        alignItems: `center`,
                                        gap: 2,
                                        border: `1.5px solid ${e.ink}`,
                                        background: n ? e.ink : `transparent`,
                                        color: n ? e.card : e.ink,
                                        transition: `background .3s, color .3s`,
                                        textAlign: `center`,
                                        padding: 8,
                                      },
                                      children: [
                                        /*#__PURE__*/ f(`input`, {
                                          type: `radio`,
                                          name: `attending`,
                                          value: t.v,
                                          checked: n,
                                          onChange: () => h(t.v),
                                          style: {
                                            position: `absolute`,
                                            opacity: 0,
                                            inset: 0,
                                            margin: 0,
                                            cursor: `pointer`,
                                          },
                                        }),
                                        /*#__PURE__*/ f(`span`, {
                                          style: {
                                            fontSize: 16,
                                            fontWeight: 500,
                                          },
                                          children: t.t,
                                        }),
                                        /*#__PURE__*/ f(`span`, {
                                          style: {
                                            fontFamily: B.bangla,
                                            fontSize: 14,
                                            opacity: 0.8,
                                          },
                                          children: t.bn,
                                        }),
                                      ],
                                    },
                                    t.v,
                                  );
                                }),
                              }),
                              b &&
                                m === `` &&
                                /*#__PURE__*/ f(`span`, {
                                  style: { fontSize: 13, color: `#9B2C1C` },
                                  children: `Please choose one.`,
                                }),
                            ],
                          }),
                          /*#__PURE__*/ f(x, {
                            initial: !1,
                            children:
                              e.askGuests &&
                              m === `yes` &&
                              /*#__PURE__*/ f(C.div, {
                                initial: { opacity: 0, height: 0 },
                                animate: { opacity: 1, height: `auto` },
                                exit: { opacity: 0, height: 0 },
                                transition: { duration: 0.4, ease: V },
                                style: { overflow: `hidden` },
                                children: /*#__PURE__*/ d(`div`, {
                                  style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    justifyContent: `space-between`,
                                    gap: 12,
                                    paddingTop: 2,
                                  },
                                  children: [
                                    /*#__PURE__*/ f(`span`, {
                                      id: `gh-guests-l`,
                                      style: E,
                                      children: `Guests, including you`,
                                    }),
                                    /*#__PURE__*/ d(`div`, {
                                      role: `group`,
                                      "aria-labelledby": `gh-guests-l`,
                                      style: {
                                        display: `flex`,
                                        alignItems: `center`,
                                        gap: 6,
                                      },
                                      children: [
                                        /*#__PURE__*/ f(Ue, {
                                          onClick: () =>
                                            _((e) => Math.max(1, e - 1)),
                                          label: `One fewer guest`,
                                          ink: e.ink,
                                          children: `−`,
                                        }),
                                        /*#__PURE__*/ f(`output`, {
                                          "aria-live": `polite`,
                                          style: {
                                            minWidth: 44,
                                            textAlign: `center`,
                                            fontFamily: B.display,
                                            ...H,
                                            fontSize: 30,
                                            fontVariantNumeric: `tabular-nums`,
                                          },
                                          children: g,
                                        }),
                                        /*#__PURE__*/ f(Ue, {
                                          onClick: () =>
                                            _((t) =>
                                              Math.min(
                                                e.maxGuests || 10,
                                                t + 1,
                                              ),
                                            ),
                                          label: `One more guest`,
                                          ink: e.ink,
                                          children: `+`,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                          }),
                          /*#__PURE__*/ d(`div`, {
                            style: {
                              display: `flex`,
                              flexDirection: `column`,
                              gap: 4,
                            },
                            children: [
                              /*#__PURE__*/ f(`label`, {
                                htmlFor: `gh-msg`,
                                style: E,
                                children: `A note for the couple (optional)`,
                              }),
                              /*#__PURE__*/ f(`textarea`, {
                                id: `gh-msg`,
                                name: `message`,
                                rows: 3,
                                value: v,
                                onChange: (e) => y(e.target.value),
                                placeholder: `Duas, a memory, a song request…`,
                                style: {
                                  ...T,
                                  resize: `vertical`,
                                  lineHeight: 1.5,
                                },
                              }),
                            ],
                          }),
                          r === `error` &&
                            /*#__PURE__*/ f(`p`, {
                              role: `alert`,
                              style: {
                                margin: 0,
                                fontSize: 15,
                                lineHeight: 1.5,
                                color: `#9B2C1C`,
                              },
                              children: a,
                            }),
                          /*#__PURE__*/ f(C.button, {
                            ...K,
                            type: `submit`,
                            disabled: r === `sending`,
                            style: {
                              ...R(e.ink, e.card),
                              width: `100%`,
                              minHeight: 56,
                              opacity: r === `sending` ? 0.7 : 1,
                            },
                            children:
                              r === `sending` ? `Sending…` : `Send RSVP`,
                          }),
                          t &&
                            !e.endpoint &&
                            /*#__PURE__*/ f(`p`, {
                              style: {
                                margin: 0,
                                fontSize: 12,
                                padding: 10,
                                background: `rgba(155,44,28,.08)`,
                                color: `#9B2C1C`,
                              },
                              children: `Editor note: add an endpoint in the right panel so replies reach you. This note is hidden on the live site.`,
                            }),
                        ],
                      },
                      `form`,
                    ),
            }),
          }),
          w && e.endpoint &&
            /*#__PURE__*/ d(`div`, {
              style: {
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                gap: 12,
                marginTop: 28,
              },
              children: [
                /*#__PURE__*/ f(L, { color: e.accent, width: 80 }),
                /*#__PURE__*/ f(`a`, {
                  href: w,
                  target: `_blank`,
                  rel: `noopener`,
                  style: {
                    color: e.ink,
                    fontSize: 15,
                    textUnderlineOffset: 4,
                    padding: 8,
                  },
                  children: `Prefer WhatsApp? Reply there instead`,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function Ue({ onClick: e, label: t, ink: n, children: r }) {
  return /*#__PURE__*/ f(C.button, {
    type: `button`,
    onClick: e,
    "aria-label": t,
    whileTap: { scale: 0.9 },
    style: {
      width: 44,
      height: 44,
      border: `1.5px solid ${n}`,
      background: `transparent`,
      color: n,
      fontSize: 22,
      lineHeight: 1,
      cursor: `pointer`,
      borderRadius: `50%`,
    },
    children: r,
  });
}
function We() {
  return (We = e(() => {
    (m(),
      h(),
      D(),
      S(),
      q(),
      (Q.defaultProps = {
        eyebrowBn: `উত্তর দিন`,
        title: `Will you come?`,
        intro: `Help us plan the holud bowls and the biryani. Kindly reply by`,
        deadline: `5 January 2027.`,
        provider: `formspree`,
        endpoint: ``,
        event: `Gaye Holud · Nusrat & Tahmid`,
        askGuests: !0,
        maxGuests: 10,
        whatsapp: ``,
        successTitle: `Thank you, {name}`,
        successText: `Your reply is in. Wear something yellow and bring your best singing voice.`,
        background: z.ivory,
        card: `#FFF9EC`,
        ink: z.henna,
        accent: z.turmeric,
      }),
      k(Q, {
        eyebrowBn: { type: j.String, title: `Eyebrow (Bangla)` },
        title: { type: j.String, title: `Title` },
        intro: { type: j.String, title: `Intro`, displayTextArea: !0 },
        deadline: { type: j.String, title: `Reply by` },
        provider: {
          type: j.Enum,
          title: `Send to`,
          options: [`formspree`, `sheets`, `webhook`],
          optionTitles: [
            `Formspree (email)`,
            `Google Sheets`,
            `Webhook (JSON)`,
          ],
        },
        endpoint: {
          type: j.String,
          title: `Endpoint URL`,
          description: `Required. See the Customize guide.`,
        },
        event: {
          type: j.String,
          title: `Event label`,
          description: `Sent with every reply.`,
        },
        askGuests: { type: j.Boolean, title: `Ask guest count` },
        maxGuests: {
          type: j.Number,
          title: `Max guests`,
          min: 1,
          max: 30,
          hidden: (e) => !e.askGuests,
        },
        whatsapp: {
          type: j.String,
          title: `WhatsApp no.`,
          description: `Optional, with country code: 8801XXXXXXXXX`,
        },
        successTitle: {
          type: j.String,
          title: `Thank-you title`,
          description: `{name} becomes the guest's first name.`,
        },
        successText: {
          type: j.String,
          title: `Thank-you text`,
          displayTextArea: !0,
        },
        background: { type: j.Color, title: `Background` },
        card: { type: j.Color, title: `Card` },
        ink: { type: j.Color, title: `Text` },
        accent: { type: j.Color, title: `Accent` },
      }));
  }))();
}
function Ge(e) {
  N();
  let t = F() || P(),
    n = de(`(min-width: 960px)`),
    [r, i] = s(0),
    a = e.chapters?.length ? e.chapters : [];
  return /*#__PURE__*/ f(`section`, {
    style: {
      width: `100%`,
      background: e.background,
      backgroundImage: G,
      color: e.ink,
      fontFamily: B.body,
    },
    children: /*#__PURE__*/ d(`div`, {
      style: {
        maxWidth: 1180,
        margin: `0 auto`,
        padding: `96px max(20px, env(safe-area-inset-left)) 104px max(20px, env(safe-area-inset-right))`,
        boxSizing: `border-box`,
      },
      children: [
        /*#__PURE__*/ f(he, {
          bn: e.eyebrowBn,
          title: e.title,
          color: e.ink,
          accent: e.accent,
          calm: t,
        }),
        /*#__PURE__*/ f(C.p, {
          initial: !t && { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0 },
          transition: { duration: 0.8, ease: V, delay: 0.2 },
          style: {
            maxWidth: 560,
            margin: `28px auto 0`,
            textAlign: `center`,
            fontSize: 18,
            lineHeight: 1.65,
            opacity: 0.9,
          },
          children: e.intro,
        }),
        n
          ? /*#__PURE__*/ d(`div`, {
              style: {
                display: `grid`,
                gridTemplateColumns: `1fr 1fr`,
                gap: 80,
                marginTop: 72,
              },
              children: [
                /*#__PURE__*/ f(`div`, {
                  style: { position: `relative` },
                  children: /*#__PURE__*/ d(`div`, {
                    style: {
                      position: `sticky`,
                      top: `14vh`,
                      height: `72vh`,
                      display: `flex`,
                      alignItems: `center`,
                      justifyContent: `center`,
                    },
                    children: [
                      /*#__PURE__*/ f(Ke, { accent: e.accent }),
                      /*#__PURE__*/ f(x, {
                        initial: !1,
                        children: a.map((n, i) =>
                          i === r
                            ? /*#__PURE__*/ f(
                                C.div,
                                {
                                  initial: !t && {
                                    opacity: 0,
                                    y: 40,
                                    rotate: i % 2 ? 6 : -6,
                                  },
                                  animate: {
                                    opacity: 1,
                                    y: 0,
                                    rotate: i % 2 ? 1.5 : -1.5,
                                  },
                                  exit: t
                                    ? void 0
                                    : {
                                        opacity: 0,
                                        y: -30,
                                        rotate: i % 2 ? -4 : 4,
                                      },
                                  transition: { duration: 0.8, ease: V },
                                  style: {
                                    position: `absolute`,
                                    width: `min(100%, 400px)`,
                                  },
                                  children: /*#__PURE__*/ f(qe, {
                                    c: n,
                                    i,
                                    accent: e.accent,
                                    ink: e.ink,
                                  }),
                                },
                                i,
                              )
                            : null,
                        ),
                      }),
                    ],
                  }),
                }),
                /*#__PURE__*/ f(`div`, {
                  style: { display: `flex`, flexDirection: `column` },
                  children: a.map((n, r) =>
                    /*#__PURE__*/ f(
                      Je,
                      {
                        c: n,
                        i: r,
                        accent: e.accent,
                        calm: t,
                        onEnter: () => i(r),
                        tall: !0,
                      },
                      r,
                    ),
                  ),
                }),
              ],
            })
          : /*#__PURE__*/ f(`div`, {
              style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 72,
                marginTop: 56,
              },
              children: a.map((n, r) =>
                /*#__PURE__*/ f(
                  Ye,
                  { c: n, i: r, accent: e.accent, ink: e.ink, calm: t },
                  r,
                ),
              ),
            }),
      ],
    }),
  });
}
function Ke({ accent: e }) {
  return /*#__PURE__*/ f(`svg`, {
    viewBox: `0 0 400 40`,
    preserveAspectRatio: `none`,
    style: {
      position: `absolute`,
      top: `6%`,
      left: `-6%`,
      width: `112%`,
      height: 40,
    },
    "aria-hidden": `true`,
    children: /*#__PURE__*/ f(`path`, {
      d: `M0 6 Q200 40 400 6`,
      fill: `none`,
      stroke: e,
      strokeWidth: `1.2`,
      strokeDasharray: `5 4`,
    }),
  });
}
function qe({ c: e, i: t, accent: n, ink: r }) {
  let i = fe(e.photo, Xe[t % Xe.length], e.caption);
  return /*#__PURE__*/ d(`figure`, {
    style: {
      margin: 0,
      background: z.ivory,
      padding: `12px 12px 0`,
      boxShadow: `0 24px 40px -24px rgba(61,38,17,.45), 0 1px 0 rgba(61,38,17,.06)`,
      position: `relative`,
    },
    children: [
      /*#__PURE__*/ f(`span`, {
        "aria-hidden": `true`,
        style: {
          position: `absolute`,
          top: -14,
          left: `50%`,
          marginLeft: -6,
          width: 12,
          height: 30,
          background: `#B98A54`,
          borderRadius: 2,
          boxShadow: `inset -3px 0 0 rgba(0,0,0,.12)`,
        },
      }),
      /*#__PURE__*/ f(`div`, {
        style: { aspectRatio: `0.86`, overflow: `hidden`, background: z.paper },
        children: /*#__PURE__*/ f(`img`, {
          src: i.src,
          srcSet: i.srcSet,
          alt: i.alt,
          loading: `lazy`,
          style: {
            width: `100%`,
            height: `100%`,
            objectFit: `cover`,
            display: `block`,
          },
        }),
      }),
      /*#__PURE__*/ d(`figcaption`, {
        style: {
          padding: `12px 4px 16px`,
          fontFamily: B.display,
          ...H,
          fontStyle: `italic`,
          fontSize: 18,
          color: r,
          display: `flex`,
          justifyContent: `space-between`,
          gap: 12,
        },
        children: [
          /*#__PURE__*/ f(`span`, { children: e.caption }),
          /*#__PURE__*/ f(`span`, {
            style: {
              fontFamily: B.body,
              fontStyle: `normal`,
              fontSize: 12,
              letterSpacing: `0.14em`,
              color: n,
            },
            children: e.label,
          }),
        ],
      }),
    ],
  });
}
function Je({ c: e, i: t, accent: n, calm: r, onEnter: i, tall: a }) {
  let o = c(null),
    s = ee(o, { margin: `-45% 0px -45% 0px` });
  return (
    g(() => {
      s && i && i();
    }, [s]),
    /*#__PURE__*/ d(`div`, {
      ref: o,
      style: {
        minHeight: a ? `72vh` : void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        gap: 14,
      },
      children: [
        /*#__PURE__*/ f(C.span, {
          initial: !r && { opacity: 0, x: -12 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: !0, margin: `-20% 0px` },
          transition: { duration: 0.6, ease: V },
          style: {
            fontSize: 12,
            letterSpacing: `0.22em`,
            textTransform: `uppercase`,
            color: n,
          },
          children: e.label,
        }),
        /*#__PURE__*/ f(C.h3, {
          initial: !r && { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: !0, margin: `-20% 0px` },
          transition: { duration: 0.8, ease: V, delay: 0.05 },
          style: {
            margin: 0,
            fontFamily: B.display,
            ...H,
            fontWeight: 400,
            fontSize: `clamp(30px, 6.4vw, 46px)`,
            lineHeight: 1.08,
            textWrap: `balance`,
          },
          children: e.title,
        }),
        e.text
          .split(/\n+/)
          .map((e, t) =>
            /*#__PURE__*/ f(
              C.p,
              {
                initial: !r && { opacity: 0, y: 16 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, margin: `-15% 0px` },
                transition: { duration: 0.8, ease: V, delay: 0.15 + t * 0.1 },
                style: {
                  margin: 0,
                  fontSize: 17,
                  lineHeight: 1.7,
                  maxWidth: 480,
                  opacity: 0.92,
                },
                children: e,
              },
              t,
            ),
          ),
      ],
    })
  );
}
function Ye({ c: e, i: t, accent: n, ink: r, calm: i }) {
  let a = c(null),
    { scrollYProgress: o } = w({
      target: a,
      offset: [`start end`, `center center`],
    }),
    s = t % 2 ? 7 : -7,
    l = y(o, [0, 1], [i ? 0 : s, i ? 0 : s * 0.15]),
    u = y(o, [0, 1], [i ? 0 : 60, 0]);
  return /*#__PURE__*/ d(`div`, {
    ref: a,
    style: { display: `flex`, flexDirection: `column`, gap: 28 },
    children: [
      /*#__PURE__*/ f(C.div, {
        style: {
          rotate: l,
          y: u,
          width: `min(84%, 360px)`,
          alignSelf: t % 2 ? `flex-end` : `flex-start`,
          transformOrigin: `50% 0%`,
        },
        children: /*#__PURE__*/ f(qe, { c: e, i: t, accent: n, ink: r }),
      }),
      /*#__PURE__*/ f(Je, { c: e, i: t, accent: n, calm: i }),
    ],
  });
}
var Xe;
function Ze() {
  return (Ze = e(() => {
    (m(),
      h(),
      D(),
      S(),
      q(),
      (Xe = [W.yellowSaree, W.mehediPalm, W.garlands]),
      (Ge.defaultProps = {
        eyebrowBn: `আমাদের গল্প`,
        title: `How we got here`,
        intro: `Two families from the same neighbourhood in Mirpur, one wrong number, and a cup of cha that went cold because we couldn't stop talking.`,
        chapters: [
          {
            label: `2019`,
            title: `A wrong number`,
            text: `Tahmid dialled Nusrat's cousin to ask about a cricket match. Nusrat answered instead, and told him the score.`,
            caption: `The first hello`,
            photo: void 0,
          },
          {
            label: `2023`,
            title: `Two families, one table`,
            text: `Our mothers met over shemai at Eid and decided, quietly, that this would happen. We pretended not to know.`,
            caption: `Eid in Mirpur`,
            photo: void 0,
          },
          {
            label: `2027`,
            title: `Now, the turmeric`,
            text: `Come sing with us, eat too many pitha, and help us start this with a little yellow on our cheeks.`,
            caption: `Holud evening`,
            photo: void 0,
          },
        ],
        background: z.ivory,
        ink: z.henna,
        accent: z.turmeric,
      }),
      k(Ge, {
        eyebrowBn: { type: j.String, title: `Eyebrow (Bangla)` },
        title: { type: j.String, title: `Title` },
        intro: { type: j.String, title: `Intro`, displayTextArea: !0 },
        chapters: {
          type: j.Array,
          title: `Chapters`,
          maxCount: 6,
          control: {
            type: j.Object,
            controls: {
              label: { type: j.String, title: `Label / year` },
              title: { type: j.String, title: `Title` },
              text: { type: j.String, title: `Text`, displayTextArea: !0 },
              photo: { type: j.ResponsiveImage, title: `Photo` },
              caption: { type: j.String, title: `Caption` },
            },
          },
        },
        background: { type: j.Color, title: `Background` },
        ink: { type: j.Color, title: `Text` },
        accent: { type: j.Color, title: `Accent` },
      }));
  }))();
}
function Qe(e) {
  N();
  let t = F() || P(),
    [n, r] = s(!1),
    [a, o] = s(!1),
    l = c(null),
    { scrollYProgress: u } = w({
      target: l,
      offset: [`start end`, `center center`],
    }),
    p = y(u, [0, 1], [t ? 0 : 58, 0]),
    m = y(u, [0, 1], [t ? 0 : 60, 0]),
    h = y(u, [0, 1], [t ? 0 : 0.35, 0]),
    g = e.mapsQuery || `${e.venue}, ${e.address}`,
    _ = _e(g, e.mapsLink),
    v = `https://www.google.com/maps?q=${encodeURIComponent(g)}&output=embed`,
    b = async () => {
      try {
        (await i.clipboard.writeText(`${e.venue}, ${e.address}`),
          o(!0),
          setTimeout(() => o(!1), 2200));
      } catch {}
    };
  return /*#__PURE__*/ d(`section`, {
    style: {
      width: `100%`,
      background: e.background,
      backgroundImage: G,
      color: e.ink,
      fontFamily: B.body,
      overflow: `hidden`,
    },
    children: [
      /*#__PURE__*/ f(`style`, {
        children: `
              .gh-v{max-width:1180px;margin:0 auto;padding:100px max(20px,env(safe-area-inset-left)) 110px max(20px,env(safe-area-inset-right));box-sizing:border-box;display:grid;grid-template-columns:1fr;gap:48px;align-items:center}
              @media (min-width:900px){.gh-v{grid-template-columns:1fr 1.1fr;gap:72px}}
            `,
      }),
      /*#__PURE__*/ d(`div`, {
        className: `gh-v`,
        children: [
          /*#__PURE__*/ d(`div`, {
            style: { display: `flex`, flexDirection: `column`, gap: 18 },
            children: [
              /*#__PURE__*/ d(C.div, {
                initial: !t && { opacity: 0, y: 10 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0 },
                transition: { duration: 0.6, ease: V },
                style: { display: `flex`, gap: 12, alignItems: `baseline` },
                children: [
                  /*#__PURE__*/ f(`span`, {
                    style: {
                      fontFamily: B.bangla,
                      fontSize: 20,
                      color: e.accent,
                    },
                    children: e.eyebrowBn,
                  }),
                  /*#__PURE__*/ f(`span`, {
                    style: {
                      fontSize: 12,
                      letterSpacing: `0.24em`,
                      textTransform: `uppercase`,
                      opacity: 0.8,
                    },
                    children: e.label,
                  }),
                ],
              }),
              /*#__PURE__*/ f(C.h2, {
                initial: !t && { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0 },
                transition: { duration: 0.9, ease: V, delay: 0.05 },
                style: {
                  margin: 0,
                  fontFamily: B.display,
                  ...H,
                  fontStyle: `italic`,
                  fontWeight: 400,
                  fontSize: `clamp(40px, 10vw, 76px)`,
                  lineHeight: 0.98,
                  textWrap: `balance`,
                },
                children: e.venue,
              }),
              /*#__PURE__*/ f(L, { color: e.accent, width: 120 }),
              /*#__PURE__*/ f(C.address, {
                initial: !t && { opacity: 0 },
                whileInView: { opacity: 1 },
                viewport: { once: !0 },
                transition: { duration: 0.8, delay: 0.2 },
                style: {
                  fontStyle: `normal`,
                  fontSize: 18,
                  lineHeight: 1.6,
                  maxWidth: 420,
                },
                children: e.address,
              }),
              /*#__PURE__*/ d(`div`, {
                style: {
                  display: `flex`,
                  gap: 28,
                  flexWrap: `wrap`,
                  fontSize: 15,
                },
                children: [
                  /*#__PURE__*/ d(`div`, {
                    style: { display: `flex`, flexDirection: `column`, gap: 2 },
                    children: [
                      /*#__PURE__*/ f(`span`, {
                        style: {
                          fontSize: 11,
                          letterSpacing: `0.2em`,
                          textTransform: `uppercase`,
                          color: e.accent,
                        },
                        children: `Date`,
                      }),
                      /*#__PURE__*/ f(`span`, { children: e.dateLine }),
                    ],
                  }),
                  /*#__PURE__*/ d(`div`, {
                    style: { display: `flex`, flexDirection: `column`, gap: 2 },
                    children: [
                      /*#__PURE__*/ f(`span`, {
                        style: {
                          fontSize: 11,
                          letterSpacing: `0.2em`,
                          textTransform: `uppercase`,
                          color: e.accent,
                        },
                        children: `Time`,
                      }),
                      /*#__PURE__*/ f(`span`, { children: e.timeLine }),
                    ],
                  }),
                ],
              }),
              e.note
                ? /*#__PURE__*/ f(`p`, {
                    style: {
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.6,
                      opacity: 0.8,
                      maxWidth: 420,
                    },
                    children: e.note,
                  })
                : null,
              /*#__PURE__*/ d(`div`, {
                style: {
                  display: `flex`,
                  gap: 12,
                  flexWrap: `wrap`,
                  marginTop: 8,
                },
                children: [
                  /*#__PURE__*/ d(C.a, {
                    ...K,
                    href: _,
                    target: `_blank`,
                    rel: `noopener`,
                    style: R(e.accent, z.hennaDeep),
                    children: [
                      `Get directions`,
                      /*#__PURE__*/ f(`svg`, {
                        width: `16`,
                        height: `16`,
                        viewBox: `0 0 16 16`,
                        "aria-hidden": `true`,
                        children: /*#__PURE__*/ f(`path`, {
                          d: `M3 8h9M8 3l5 5-5 5`,
                          fill: `none`,
                          stroke: `currentColor`,
                          strokeWidth: `1.6`,
                        }),
                      }),
                    ],
                  }),
                  /*#__PURE__*/ f(C.button, {
                    ...K,
                    type: `button`,
                    onClick: b,
                    style: R(e.ink, e.background, !0),
                    children: a ? `Address copied` : `Copy address`,
                  }),
                ],
              }),
            ],
          }),
          /*#__PURE__*/ f(`div`, {
            ref: l,
            style: { perspective: 1400 },
            children: /*#__PURE__*/ d(C.div, {
              style: {
                rotateX: p,
                y: m,
                transformOrigin: `50% 0%`,
                position: `relative`,
                background: z.ivory,
                padding: 12,
                boxShadow: `0 40px 60px -40px rgba(0,0,0,.6)`,
              },
              children: [
                /*#__PURE__*/ f(`div`, {
                  style: {
                    position: `relative`,
                    aspectRatio: `1.05`,
                    maxWidth: `100%`,
                    overflow: `hidden`,
                    background: z.paper,
                  },
                  children: n
                    ? /*#__PURE__*/ f(`iframe`, {
                        title: `Map showing ${e.venue}`,
                        src: v,
                        loading: `lazy`,
                        referrerPolicy: `no-referrer-when-downgrade`,
                        style: {
                          border: 0,
                          width: `100%`,
                          height: `100%`,
                          display: `block`,
                        },
                      })
                    : /*#__PURE__*/ d(`button`, {
                        type: `button`,
                        onClick: () => r(!0),
                        "aria-label": `Show the live map`,
                        style: {
                          all: `unset`,
                          cursor: `pointer`,
                          position: `absolute`,
                          inset: 0,
                          display: `flex`,
                          flexDirection: `column`,
                          alignItems: `center`,
                          justifyContent: `center`,
                          gap: 14,
                          color: z.henna,
                          background: `repeating-linear-gradient(0deg, transparent 0 38px, rgba(196,122,14,.12) 38px 39px), repeating-linear-gradient(90deg, transparent 0 38px, rgba(196,122,14,.12) 38px 39px), ${z.paper}`,
                        },
                        children: [
                          /*#__PURE__*/ f($e, {}),
                          /*#__PURE__*/ f(`span`, {
                            style: {
                              position: `relative`,
                              fontSize: 13,
                              letterSpacing: `0.16em`,
                              textTransform: `uppercase`,
                              background: z.ivory,
                              padding: `10px 16px`,
                              border: `1px dashed ${z.turmeric}`,
                            },
                            children: `Tap to load the map`,
                          }),
                        ],
                      }),
                }),
                /*#__PURE__*/ f(C.div, {
                  "aria-hidden": `true`,
                  style: {
                    position: `absolute`,
                    inset: 0,
                    pointerEvents: `none`,
                    background: `linear-gradient(90deg, transparent 32.8%, rgba(0,0,0,.08) 33.3%, transparent 34%, transparent 65.8%, rgba(0,0,0,.08) 66.3%, transparent 67%)`,
                    opacity: 1,
                  },
                }),
                /*#__PURE__*/ f(C.div, {
                  "aria-hidden": `true`,
                  style: {
                    position: `absolute`,
                    inset: 0,
                    pointerEvents: `none`,
                    background: `#000`,
                    opacity: h,
                  },
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function $e() {
  return /*#__PURE__*/ d(`svg`, {
    viewBox: `0 0 300 260`,
    style: { position: `absolute`, inset: 0, width: `100%`, height: `100%` },
    "aria-hidden": `true`,
    preserveAspectRatio: `xMidYMid slice`,
    children: [
      /*#__PURE__*/ f(`path`, {
        d: `M-10 190 C60 170 90 120 150 128 S250 80 320 60`,
        fill: `none`,
        stroke: `#9CB0B5`,
        strokeWidth: `14`,
        strokeLinecap: `round`,
        opacity: `.55`,
      }),
      /*#__PURE__*/ f(`path`, {
        d: `M40 -10 L80 270 M-10 70 L310 110 M200 -10 L180 270`,
        stroke: z.ivory,
        strokeWidth: `8`,
      }),
      /*#__PURE__*/ f(`path`, {
        d: `M40 -10 L80 270 M-10 70 L310 110 M200 -10 L180 270`,
        stroke: z.turmeric,
        strokeOpacity: `.35`,
        strokeWidth: `1`,
        strokeDasharray: `4 4`,
      }),
      /*#__PURE__*/ d(`g`, {
        transform: `translate(150 112)`,
        children: [
          /*#__PURE__*/ f(`circle`, {
            r: `26`,
            fill: z.marigold,
            opacity: `.25`,
          }),
          /*#__PURE__*/ f(`path`, {
            d: `M0 -26 C14 -26 22 -16 22 -4 C22 12 0 30 0 30 C0 30 -22 12 -22 -4 C-22 -16 -14 -26 0 -26Z`,
            fill: z.orange,
          }),
          /*#__PURE__*/ f(`circle`, { cy: `-5`, r: `7`, fill: z.ivory }),
        ],
      }),
    ],
  });
}
function et() {
  return (et = e(() => {
    (r(),
      m(),
      h(),
      D(),
      S(),
      q(),
      (Qe.defaultProps = {
        eyebrowBn: `ঠিকানা`,
        label: `The venue`,
        venue: `Shapla Convention Hall`,
        address: `House 12, Road 7, Sector 7, Uttara, Dhaka 1230`,
        dateLine: `Friday, 15 January 2027`,
        timeLine: `4 PM until late`,
        mapsQuery: ``,
        mapsLink: ``,
        note: `Parking is available in the basement. From the airport, it is about 15 minutes by car.`,
        background: z.hennaDeep,
        ink: z.ivory,
        accent: z.marigold,
      }),
      k(Qe, {
        eyebrowBn: { type: j.String, title: `Eyebrow (Bangla)` },
        label: { type: j.String, title: `Label` },
        venue: { type: j.String, title: `Venue` },
        address: { type: j.String, title: `Address`, displayTextArea: !0 },
        dateLine: { type: j.String, title: `Date` },
        timeLine: { type: j.String, title: `Time` },
        mapsQuery: {
          type: j.String,
          title: `Map search`,
          description: `Optional. What Google Maps should search for. Defaults to venue + address.`,
        },
        mapsLink: {
          type: j.Link,
          title: `Maps link`,
          description: `Optional. Paste a Google Maps share link to override directions.`,
        },
        note: { type: j.String, title: `Note`, displayTextArea: !0 },
        background: { type: j.Color, title: `Background` },
        ink: { type: j.Color, title: `Text` },
        accent: { type: j.Color, title: `Accent` },
      }));
  }))();
}

;[q, Se, Te, Ae, Pe, Re, He, We, Ze, et].forEach((init) => init())

export {
  ze as Opening, Fe as Hero, Y as Countdown, Ge as Story, X as Events,
  Qe as Venue, Q as RSVP, Z as Gallery, J as Closing,
}
