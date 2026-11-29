import React from 'react'
import { createRoot } from 'react-dom/client'
import Controls from './JControls.tsx'
import Opening from './JOpening.tsx'
import Hero from './JHero.tsx'
import Countdown from './JCountdown.tsx'
import Story from './JStory.tsx'
import Events from './JEvents.tsx'
import Vibe from './JVibe.tsx'
import Venue from './JVenue.tsx'
import RSVP from './JRSVP.tsx'
import Gallery from './JGallery.tsx'
import Closing from './JClosing.tsx'
import { invite } from './invite.js'

createRoot(document.getElementById('root')).render(
  <main>
    <div style={{ position: 'fixed', top: 12, right: 12, zIndex: 1100 }}><Controls /></div>
    <Opening />
    <Hero photo={{ src: invite.heroPhoto, alt: 'The couple' }} />
    <Countdown />
    <Story avatar={{ src: invite.chatAvatar }} />
    <Events />
    <Vibe />
    <Venue />
    <RSVP {...invite.rsvp} />
    <Gallery photos={invite.galleryPhotos.map((src) => ({ src, alt: '' }))} />
    <Closing />
  </main>
)
