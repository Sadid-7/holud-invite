# Nusrat & Tahmid — wedding invitation

A palki-themed invitation site (React + Vite + framer-motion), free to host on Vercel.

## Change the words, dates, photos or RSVP
Everything lives in **`src/content.js`**. Each English line has a Bangla twin ending in `Bn`.

### Receive RSVPs (free)
In `src/content.js` → `rsvp`:
- **By email (easiest):** set `provider: 'formsubmit'` and `endpoint: 'you@example.com'`.
  The first reply sends a one-time "Activate" email to that address; click it, and every RSVP after that arrives in your inbox.
- **Formspree:** `provider: 'formspree'`, `endpoint: 'https://formspree.io/f/xxxx'`.
- **Google Sheet:** `provider: 'sheets'`, `endpoint:` your Apps Script web-app URL.
- **WhatsApp:** set `whatsapp: '8801XXXXXXXXX'`. With no endpoint, "Send RSVP" opens WhatsApp with the reply pre-written.

## Run locally
```
npm install
npm run dev
```

## Deploy
Push to GitHub; Vercel (Hobby plan, free) builds it automatically: framework **Vite**, build `npm run build`, output `dist`.
