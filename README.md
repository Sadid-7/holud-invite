# Nusrat & Tahmid — Gaye Holud invitation

A yellow, marigold-and-turmeric invitation site (React + Vite + framer-motion), ported from a Framer template and free to host on Vercel.

## Change the words, dates, photos or RSVP
Everything lives in **`src/content.js`**, one block per section:
opening envelope, hero, countdown, story, events, venue, RSVP, gallery and closing.

Photos are in `public/photos` (`p01.jpg` … `p16.jpg`). Replace a file with the same name, or point a `photo(n, 'description')` entry in `content.js` at another number.

### Receive RSVPs (free)
In `src/content.js` → `rsvp`:
- **WhatsApp (current):** `whatsapp: '8801XXXXXXXXX'` with `endpoint: ''`. "Send RSVP" opens WhatsApp with the reply pre-written.
- **Formspree (email):** `provider: 'formspree'`, `endpoint: 'https://formspree.io/f/xxxx'`.
- **Google Sheet:** `provider: 'sheets'`, `endpoint:` your Apps Script web-app URL.

## Run locally
```
npm install
npm run dev
```

## Deploy
Push to GitHub; Vercel (Hobby plan, free) builds it automatically: framework **Vite**, build `npm run build`, output `dist`.
