import { Button, Tile } from '@carbon/react'
import { Launch } from '@carbon/icons-react'

function PhotoGallery({ images, label, id }) {
  if (!images.length) return null
  return (
    <div className={`music-photos music-photos-${id}`} aria-label={label}>
      {images.map((src, index) => (
        <img className="music-photo" key={src} src={src} alt={`${label}, photo ${index + 1}`} loading="lazy" />
      ))}
    </div>
  )
}

function MusicSection({ id, title, children, images = [], label, embed }) {
  return (
    <section className="music-section" id={id}>
      <div className="music-copy">
        <h2>{title}</h2>
        {children}
      </div>
      <div className="music-media">
        {embed}
        <PhotoGallery images={images} label={label} id={id} />
      </div>
    </section>
  )
}

export default function Music() {
  return (
    <div className="music-page">
      <h1>Music</h1>
      <p className="music-intro">
        Music has been part of my life before Notre Dame, during ND, and will always be a part of my life beyond, as a performer,
        songwriter, composer, and recording engineer.
      </p>

      <MusicSection id="pangdemonium" title="Pangdemonium" images={[
        '/pangdemonium/end-back-ash.jpg',
        '/pangdemonium/mint-field-cook.jpg',
        '/pangdemonium/part-part-egg.jpg',
        '/pangdemonium/song-iron-gray.jpg',
      ]} label="Pangdemonium"
        embed={<iframe
          className="spotify-embed"
          title="Pangdemonium on Spotify"
          src="https://open.spotify.com/embed/track/6VEKEx0ZCH12RGFVZG72WY?utm_source=generator"
          width="100%"
          height="152"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />}>
        <p>
          I formed, played guitar, and sang in Pangdemonium, a punk rock band at Notre
          Dame. Our sets included Green Day, Blink-182, Weezer, Creed, Red Hot
          Chili Peppers, Pearl Jam, and plenty of other bands. We also released
          original music on Spotify.
        </p>
        <Button href="https://open.spotify.com/artist/5wWvsT006LAhvbj4Udxu0E?si=Xtbi20h5RXagLT4L588MVg"
          target="_blank" rel="noreferrer" renderIcon={Launch}>
          Listen to Pangdemonium on Spotify
        </Button>
      </MusicSection>

      <MusicSection id="scab" title="SCAB" images={[
        '/scab/egg-sign-sunset.jpg',
        '/scab/team-piece-run.jpg',
      ]} label="SCAB">
        <p>
          I briefly played in SCAB, a Rush cover band formed with fellow
          engineering and science students. We got together over a shared love
          of Rush and the joy of taking on some technically demanding songs.
        </p>
      </MusicSection>

      <MusicSection id="marching-band" title="Fighting Irish Marching Band"
        images={[
        '/band/cook-top-zero.jpg',
        '/band/garden-safe-page.jpg',
        '/band/kite-boat-cloud.jpg',
        '/band/sunset-room-sunbeam.jpg',
      ]} label="Fighting Irish Marching Band">
        <p>
          I spent two years in the Notre Dame marching band, playing in both
          the bass section and the drumline. It was definitely good musical (and people) endurance training. 
        </p>
      </MusicSection>

      <MusicSection id="liturgical-choir" title="Liturgical Choir" images={[
        '/litchoir/home-long-kind.jpg',
        '/litchoir/ice-wheel-mint.jpg',
        '/litchoir/paper-game-open.jpg',
        '/litchoir/watch-king-rain.jpg',
      ]} label="Liturgical Choir">
        <p>
        I briefly sang for Lit Choir as a Tenor and was fotunate enough to not 
    only sing with them at the basilica for regualar massses, but also for Holy Week,
    and during their Chile tour where it was my first time visiting south america!
        </p>
      </MusicSection>

      <MusicSection id="solo-music" title="Writing, recording &amp; engineering"
        images={['/recording/red-beach-week.png']} label="Solo music">
        <p>
          I write and compose my own music, record and engineer it, then release
          the pieces that feel polished enough when I have time to finish them.
        </p>
        <Button href="https://open.spotify.com/artist/1p0EnUpdnSR5wJUPIdtVKl?si=ljVb0CbWQMW_-vlq_4TRcA"
          target="_blank" rel="noreferrer" renderIcon={Launch}>
          Listen to my music on Spotify
        </Button>
      </MusicSection>
    </div>
  )
}
