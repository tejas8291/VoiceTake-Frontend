import type { Take } from '../types/voiceTake'

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch('/api' + path, options)
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}))
    const message =
      typeof payload.detail === 'string'
        ? payload.detail
        : payload.detail?.[0]?.msg
    throw new Error(
      message || 'Unable to complete the request. Check the API terminal.'
    )
  }
  if (response.status === 204) return undefined as T
  return response.json()
}

export function json(method: string, body: unknown): RequestInit {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }
}

export function asset(
  take: Take,
  file: 'narration.wav' | 'narration.mp3' | 'captions.srt',
  download = false
) {
  return `/api/takes/${take.id}/files/${file}${download ? '?download=true' : ''}`
}
