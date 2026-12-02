import { useEffect, useRef, useState } from 'react'
import { api } from '../../../shared/api/client'
import type { Take } from '../../../shared/types/voiceTake'

/** The server owns the job; a tab only observes it and requests explicit retries. */
export function useGenerationJob(projectId: string, onReady: (take: Take, projectId: string) => void) {
  const [job, setJob] = useState<Take>()
  const [connectionError, setConnectionError] = useState(false)
  const readyHandler = useRef(onReady)
  readyHandler.current = onReady

  useEffect(() => {
    const controller = new AbortController()
    let timer: ReturnType<typeof setTimeout>
    setJob(undefined)
    setConnectionError(false)

    async function reconnect() {
      const request = new AbortController()
      const cancelRequest = () => request.abort()
      controller.signal.addEventListener('abort', cancelRequest, { once: true })
      const timeout = setTimeout(cancelRequest, 10000)
      try {
        const latest = await api<Take | null>(`/projects/${projectId}/job`, { signal: request.signal })
        if (controller.signal.aborted) return
        setConnectionError(false)
        if (latest?.status === 'ready') {
          setJob(undefined)
          readyHandler.current(latest, projectId)
        } else {
          setJob(current => JSON.stringify(current) === JSON.stringify(latest || undefined)
            ? current : latest || undefined)
        }
      } catch {
        if (!controller.signal.aborted) setConnectionError(true)
      } finally {
        clearTimeout(timeout)
        controller.signal.removeEventListener('abort', cancelRequest)
        if (!controller.signal.aborted) timer = setTimeout(reconnect, 1500)
      }
    }

    void reconnect()
    return () => { controller.abort(); clearTimeout(timer) }
  }, [projectId])

  return { job, setJob, connectionError }
}
