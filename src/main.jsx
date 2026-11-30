import React from 'react'
import { createRoot } from 'react-dom/client'
import { content as c } from './content.js'
import Controls from './sections/Controls.jsx'
import Opening from './sections/Opening.jsx'
import Hero from './sections/Hero.jsx'
import Countdown from './sections/Countdown.jsx'
import Procession from './sections/Procession.jsx'
import Events from './sections/Events.jsx'
import Venue from './sections/Venue.jsx'
import RSVP from './sections/RSVP.jsx'
import Gallery from './sections/Gallery.jsx'
import Closing from './sections/Closing.jsx'

createRoot(document.getElementById('root')).render(
  <main>
    <div style={{ position: 'fixed', top: 12, right: 12, zIndex: 1100 }}><Controls /></div>
    <Opening {...c.opening} />
    <Hero {...c.hero} />
    <Countdown p={c.countdown} utcOffset={c.utcOffset} />
    <Procession {...c.procession} />
    <Events p={c.events} utcOffset={c.utcOffset} />
    <Venue p={c.venue} />
    <RSVP p={c.rsvp} />
    <Gallery p={c.gallery} />
    <Closing p={c.closing} utcOffset={c.utcOffset} />
  </main>
)
