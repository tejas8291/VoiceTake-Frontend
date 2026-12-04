import microphone from '../../../assets/recording-microphone-blue.webp'
import '../recordingSoundArtwork.css'

/** The surrounding stage supplies --mic-level from the real microphone analyser. */
export function RecordingSoundArtwork() {
  return (
    <div className="recording-sound-art" aria-hidden="true">
      <div className="recording-sound-glow" />
      <div className="recording-sound-contour contour-one" />
      <div className="recording-sound-contour contour-two" />
      <div className="recording-sound-contour contour-three" />
      <div className="recording-sound-contour contour-four" />
      <div className="recording-sound-particles">
        <i />
        <i />
        <i />
      </div>
      <img
        className="recording-sound-microphone"
        src={microphone}
        alt=""
        width="1184"
        height="1312"
        draggable={false}
      />
    </div>
  )
}
