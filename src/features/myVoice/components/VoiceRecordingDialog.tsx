import { useEffect, useRef } from 'react'
import { AudioLines, LockKeyhole, X } from 'lucide-react'
import type { Voice } from '../../../shared/types/voiceTake'
import { LocalVoiceStudio } from './LocalVoiceStudio'

export function VoiceRecordingDialog({
  disabled,
  onClose,
  onSelect,
  onLibraryChange,
}: {
  disabled: boolean
  onClose: () => void
  onSelect: (voice: Voice) => void
  onLibraryChange: (deletedId?: string) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    const element = dialog.current
    element?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element?.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])
  return (
    <dialog
      ref={dialog}
      className="voice-recording-dialog"
      aria-labelledby="record-voice-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <header className="record-dialog-header">
        <div className="record-dialog-brand">
          <span>
            <AudioLines size={18} />
          </span>{' '}
          VoiceTake <small>MY VOICE</small>
        </div>
        <button
          type="button"
          className="record-dialog-close"
          aria-label="Close voice recording"
          onClick={onClose}
        >
          <X size={20} />
        </button>
        <div className="record-dialog-intro">
          <span className="record-dialog-eyebrow">SOUND LIKE YOURSELF</span>
          <h2 id="record-voice-dialog-title">
            A little of your voice.
            <br />
            <em>A world of stories.</em>
          </h2>
          <p>
            Record a little. Hear a new line in your voice.
            <br /> Keep it when it feels like you.
          </p>
        </div>
        <span className="record-dialog-private">
          <LockKeyhole size={14} /> Stays on this computer
        </span>
      </header>
      <div className="record-dialog-body">
        <LocalVoiceStudio
          presentation="dialog"
          disabled={disabled}
          onSelect={onSelect}
          onLibraryChange={onLibraryChange}
        />
      </div>
      <footer className="record-dialog-footer">
        Your microphone stays off until you start. Closing this screen stops
        recording.
      </footer>
    </dialog>
  )
}
