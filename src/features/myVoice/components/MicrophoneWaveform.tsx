import { useEffect, useRef } from 'react'

export function MicrophoneWaveform({ stream }: { stream?: MediaStream }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const paint = element.getContext('2d')
    if (!paint) return
    paint.clearRect(0, 0, element.width, element.height)
    if (!stream) return
    const context = new AudioContext()
    const analyser = context.createAnalyser()
    analyser.fftSize = 1024
    const source = context.createMediaStreamSource(stream)
    source.connect(analyser)
    const values = new Uint8Array(analyser.fftSize)
    let frame = 0
    let disposed = false
    void context.resume().catch(() => undefined)
    const draw = () => {
      if (disposed) return
      analyser.getByteTimeDomainData(values)
      paint.clearRect(0, 0, element.width, element.height)
      paint.fillStyle = '#d6dfb0'
      for (let bar = 0; bar < 48; bar++) {
        const chunk = values.subarray(bar * 20, bar * 20 + 20)
        const peak =
          Math.max(...chunk.map((value) => Math.abs(value - 128))) / 128
        const height = Math.max(3, peak * 115)
        paint.fillRect(bar * 10 + 3, (120 - height) / 2, 4, height)
      }
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      source.disconnect()
      void context.close().catch(() => undefined)
    }
  }, [stream])
  return (
    <canvas
      ref={canvas}
      width={480}
      height={120}
      className="microphone-waveform"
      aria-hidden="true"
    />
  )
}
