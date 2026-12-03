import { useEffect, useRef } from 'react'

export function MicrophoneWaveform({ stream }: { stream?: MediaStream }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const paint = element.getContext('2d')
    if (!paint) return
    paint.clearRect(0, 0, element.width, element.height)
    const stage = element.closest<HTMLElement>('.voice-listening-stage')
    stage?.style.setProperty('--mic-level', '0')
    if (!stream) return
    const context = new AudioContext()
    const analyser = context.createAnalyser()
    analyser.fftSize = 1024
    const source = context.createMediaStreamSource(stream)
    source.connect(analyser)
    const values = new Uint8Array(analyser.fftSize)
    let frame = 0
    let disposed = false
    let smoothedLevel = 0
    const barHeights = new Float32Array(48)
    let previousTime = performance.now()
    void context.resume().catch(() => undefined)
    const draw = () => {
      if (disposed) return
      const now = performance.now()
      const elapsed = Math.min(100, now - previousTime)
      previousTime = now
      analyser.getByteTimeDomainData(values)
      paint.clearRect(0, 0, element.width, element.height)
      let energy = 0
      for (const value of values) energy += ((value - 128) / 128) ** 2
      const level = Math.min(1, Math.sqrt(energy / values.length) * 5)
      const response = 1 - Math.exp(-elapsed / (level > smoothedLevel ? 90 : 240))
      smoothedLevel += (level - smoothedLevel) * response
      stage?.style.setProperty('--mic-level', smoothedLevel.toFixed(3))
      paint.fillStyle = '#54795d'
      for (let bar = 0; bar < 48; bar++) {
        const chunk = values.subarray(bar * 20, bar * 20 + 20)
        let barEnergy = 0
        for (const value of chunk) barEnergy += ((value - 128) / 128) ** 2
        const target = Math.min(100, Math.sqrt(barEnergy / chunk.length) * 260)
        const response = 1 - Math.exp(-elapsed / (target > barHeights[bar] ? 65 : 180))
        barHeights[bar] += (target - barHeights[bar]) * response
        const height = Math.max(3, barHeights[bar])
        paint.fillRect(bar * 10 + 3, (120 - height) / 2, 4, height)
      }
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      stage?.style.setProperty('--mic-level', '0')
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
