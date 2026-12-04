import { useId } from 'react'

/** Decorative sound artwork, independent of recording and playback state. */
export function HomeSoundArtwork() {
  const ribbon = useId()
  return (
    <div className="home-sound-art" aria-hidden="true">
      <div className="home-sound-halo" />
      <div className="home-sound-orbit" />
      <div className="home-sound-orbit second" />
      <svg
        className="home-sound-ribbon"
        viewBox="0 0 600 470"
        focusable="false"
      >
        <defs>
          <linearGradient id={ribbon} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#c4d4fb" stopOpacity=".1" />
            <stop offset=".4" stopColor="#7d9eed" stopOpacity=".75" />
            <stop offset=".7" stopColor="#4263df" stopOpacity=".7" />
            <stop offset="1" stopColor="#c4d4fb" stopOpacity=".1" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${ribbon})`}>
          <path
            strokeWidth="36"
            d="M-20 330 C100 80 145 440 300 230 S440 150 620 210"
          />
          <path d="M-20 305 C100 60 155 415 300 210 S440 130 620 190" />
          <path d="M-20 350 C100 100 150 465 300 250 S440 170 620 230" />
        </g>
      </svg>
      <div className="home-sound-mic">
        <div className="home-mic-stand" />
        <div className="home-mic-stem" />
        <div className="home-mic-base" />
        <div className="home-mic-head">
          <div className="home-mic-grille" />
        </div>
      </div>
      <div className="home-sound-badge">
        {Array.from({ length: 9 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <span className="home-sound-caption">
        EVERY STORY STARTS WITH A VOICE
      </span>
    </div>
  )
}
