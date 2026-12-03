import { useEffect, useRef, useState } from 'react'
import { recordingLimits } from '../recordingGuide'

export function useVoiceRecording() {
  const [stream, setStream] = useState<MediaStream>()
  const [recording, setRecording] = useState(false)
  const [opening, setOpening] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [file, setFile] = useState<File>()
  const [error, setError] = useState('')
  const recorder = useRef<MediaRecorder | undefined>(undefined)
  const input = useRef<MediaStream | undefined>(undefined)
  const mounted = useRef(false)
  const openingRef = useRef(false)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if (recorder.current?.state === 'recording') recorder.current.stop()
      input.current?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  useEffect(() => {
    if (!recording) return
    const started = performance.now()
    const timer = window.setInterval(() => {
      const elapsed = Math.floor((performance.now() - started) / 1000)
      setSeconds(Math.min(elapsed, recordingLimits.maximumSeconds))
      if (
        elapsed >= recordingLimits.maximumSeconds &&
        recorder.current?.state === 'recording'
      )
        recorder.current.stop()
    }, 200)
    return () => clearInterval(timer)
  }, [recording])

  function chooseFile(next?: File) {
    setError('')
    if (next && (!next.size || next.size > recordingLimits.maximumBytes)) {
      setFile(undefined)
      setError('Choose a non-empty recording under 15 MB.')
      return
    }
    setFile(next)
  }

  async function start() {
    if (openingRef.current || recorder.current?.state === 'recording') return
    setError('')
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError(
        'Microphone recording is unavailable. Upload a recording instead.'
      )
      return
    }
    const format = [
      ['audio/webm;codecs=opus', 'webm'],
      ['audio/mp4', 'm4a'],
      ['audio/ogg;codecs=opus', 'ogg'],
    ].find(([mime]) => MediaRecorder.isTypeSupported(mime))
    if (!format) {
      setError(
        'This browser cannot record a supported format. Upload an audio file instead.'
      )
      return
    }
    openingRef.current = true
    setOpening(true)
    try {
      const media = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        },
      })
      input.current = media
      if (!mounted.current) {
        media.getTracks().forEach((track) => track.stop())
        return
      }
      const device = new MediaRecorder(media, {
        mimeType: format[0],
        audioBitsPerSecond: 128000,
      })
      recorder.current = device
      const chunks: Blob[] = []
      let failed = false
      device.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data)
      }
      device.onerror = () => {
        failed = true
        media.getTracks().forEach((track) => track.stop())
        if (mounted.current) {
          setRecording(false)
          setStream(undefined)
          setError('Recording stopped unexpectedly. Please record again.')
        }
      }
      device.onstop = () => {
        media.getTracks().forEach((track) => track.stop())
        if (!mounted.current) return
        setRecording(false)
        setStream(undefined)
        if (!failed && chunks.length)
          chooseFile(
            new File(chunks, 'my-voice.' + format[1], { type: device.mimeType })
          )
      }
      device.start(1000)
      setFile(undefined)
      setSeconds(0)
      setStream(media)
      setRecording(true)
    } catch {
      input.current?.getTracks().forEach((track) => track.stop())
      if (mounted.current)
        setError(
          'Microphone access was not available. Check permissions or upload a recording.'
        )
    } finally {
      openingRef.current = false
      if (mounted.current) setOpening(false)
    }
  }

  return {
    stream,
    recording,
    opening,
    seconds,
    file,
    error,
    chooseFile,
    discard: () => {
      if (openingRef.current || recorder.current?.state === 'recording') return
      setFile(undefined)
      setSeconds(0)
      setError('')
    },
    start,
    stop: () => {
      if (recorder.current?.state === 'recording') recorder.current.stop()
    },
  }
}
