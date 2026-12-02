import { RotateCcw } from 'lucide-react'
import type { Take } from '../../../shared/types/voiceTake'

type Props = { take: Take; disabled: boolean; onResume: () => void }

export function GenerationRecovery({ take, disabled, onResume }: Props) {
  const completed = take.progress?.completed ?? 0
  const total = take.progress?.total ?? take.scenes.length
  return <section className="generation-recovery" aria-label="Generation recovery">
    <h2>{take.status === 'interrupted' ? 'Your narration was interrupted' : 'Your narration stopped'}</h2>
    <p role="status">{completed} of {total} lines saved · {Math.max(0, total - completed)} remaining</p>
    {take.error && <p>{take.error}</p>}
    {take.can_resume ? <>
      <p className="help">Resume checks saved audio before reusing it. Missing or damaged files are regenerated.
        Changes to your script, voice, pronunciation rules or settings may require more lines to be generated again.</p>
      <button type="button" disabled={disabled} onClick={onResume}>
        <RotateCcw size={16} aria-hidden="true" /> {completed ? 'Resume narration' : 'Retry narration'}
      </button>
    </> : <p>Generate a new narration to retry this older take.</p>}
  </section>
}
