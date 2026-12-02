import type { Scene } from '../../shared/types/voiceTake'

export const deliveryPresets = [
  ['auto', 'Follow the script'],
  ['conversational', 'Explain something'],
  ['storytelling', 'Natural Storytelling'],
  ['suspenseful', 'Suspense'],
  ['warning', 'Warning'],
  ['reveal', 'Mystery Reveal'],
  ['warm', 'Speak warmly'],
  ['curious', 'Ask or explore'],
  ['energetic', 'Make an announcement'],
  ['horror', 'Tell a horror story'],
  ['sad', 'Tell a sad story'],
  ['happy', 'Share good news'],
  ['angry', 'Sound angry'],
] as const

export function setDelivery(scene: Scene, style: Scene['style']): Scene {
  const suggested = style === 'warning' ? 400
    : style === 'reveal' && /[?？][”"’']?$/u.test(scene.text.trim()) ? 700 : undefined
  return { ...scene, style, pause_before_ms: scene.pause_before_ms ?? suggested }
}

export const speedOptions = [['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast']] as const
