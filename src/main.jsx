import React from 'react'
import { createRoot } from 'react-dom/client'
import { content as c } from './content.js'
import {
  Opening, Hero, Countdown, Story, Events, Venue, RSVP, Gallery, Closing,
} from './holud/components.js'

// Section colours, as set in the Framer page.
const ivory = '#FBF4E2', paper = '#F6EAC9', marigold = '#E9A21B'

createRoot(document.getElementById('root')).render(
  <main>
    <Hero {...c.hero} background={ivory} />
    <Countdown {...c.countdown} />
    <Story {...c.story} background={ivory} />
    <Events {...c.events} background={paper} highlightBg={marigold} />
    <Venue {...c.venue} background="#3D2611" />
    <RSVP {...c.rsvp} background={ivory} />
    <Gallery {...c.gallery} />
    <Closing {...c.closing} />
    <Opening {...c.opening} />
  </main>
)
