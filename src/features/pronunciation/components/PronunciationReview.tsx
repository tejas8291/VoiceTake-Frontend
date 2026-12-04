import { useState } from 'react'
import type { PronunciationRisk } from '../pronunciationRisks'
import { pronunciationKey } from '../pronunciationRisks'
import type { Pronunciations } from '../../../shared/types/voiceTake'

type Props = {
  risks: PronunciationRisk[]
  aliases: Pronunciations
  disabled: boolean
  onReview: (risk: PronunciationRisk) => void
}

export function PronunciationReview({ risks, aliases, disabled, onReview }: Props) {
  const [visible, setVisible] = useState(6)
  const saved = new Set(Object.keys(aliases).map(pronunciationKey))
  return <details className="pronunciation-review">
    <summary>Review script pronunciation · {risks.length} {risks.length === 1 ? 'suggestion' : 'suggestions'}</summary>
    <p className="help">These words may need a listen, not necessarily a correction. Nothing is changed automatically.</p>
    {!risks.length && <p className="help">No suggestions from these checks. You can still add any word below; unknown names may be missed.</p>}
    <ul>
      {risks.slice(0, visible).map(risk => <li key={risk.key}>
        <strong>{risk.text}</strong>
        <span className="help">{risk.reason} Lines {risk.lines.map(line => line + 1).join(', ')}.</span>
        {saved.has(risk.key) && <small>Saved in this dictionary</small>}
        <button type="button" disabled={disabled} onClick={() => onReview(risk)} aria-label={`Review pronunciation of ${risk.text}`}>Review</button>
      </li>)}
    </ul>
    {risks.length > visible && <button type="button" onClick={() => setVisible(value => value + 6)}>Show more suggestions</button>}
  </details>
}
