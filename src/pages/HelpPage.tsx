import { ArrowRight, ChevronDown } from 'lucide-react'
import type { Navigate } from '../shared/types/navigation'

export function HelpPage({ navigate }: { navigate: Navigate }) {
  const questions = [
    {
      question: 'Can I use my own voice?',
      answer: <>Yes. Choose Record your voice on Home, or New recording in <a href="/voices" onClick={event => navigate('/voices', event)}>Voice Library → My voice</a>. Record or upload clean solo speech, review the recording, then generate and compare a new sentence. Approve the preview to use your voice in Studio. Local cloning is experimental and needs its separate model setup; Kokoro remains available for built-in voices.</>,
    },
    {
      question: 'How do storytelling presets work?',
      answer: 'With the local Kokoro engine, presets adjust pacing, pauses and volume. They do not provide true emotion or whisper prompting. Preview a line to hear the result before generating the full narration.',
    },
    {
      question: 'Can I mix Hindi and English in one script?',
      answer: 'Yes. Choose Hinglish in the Studio. With local voices, write Hindi words in देवनागरी and English words in Latin script.',
    },
    {
      question: 'Can I fix one line after generating?',
      answer: 'Yes. Edit the line and choose Retake line. Keep the timing option on if later lines need to stay in sync with your video.',
    },
    {
      question: 'What can I download?',
      answer: 'Download WAV or MP3 narration and SRT captions from Export in the Studio player. Captions follow the generated audio segment timings.',
    },
  ]

  return (
    <section className="help-page" aria-labelledby="page-title">
      <header className="help-heading workspace-banner">
        <div><span className="workspace-eyebrow">A LITTLE GUIDANCE</span>
        <h1 id="page-title" tabIndex={-1}>Make room for your best take.</h1>
        <p>From your first script to a narration ready for your next edit.</p></div>
      </header>
      <nav className="help-shortcuts" aria-label="Help shortcuts">
        <a href="/studio" onClick={event => navigate('/studio', event)}>Create a voiceover <ArrowRight size={17} aria-hidden="true" /></a>
        <a href="/voices" onClick={event => navigate('/voices', event)}>Choose a narrator <ArrowRight size={17} aria-hidden="true" /></a>
      </nav>
      <h2 className="help-faq-heading">Good to know</h2>
      <div className="faq">
        {questions.map(({ question, answer }) => (
          <details key={question} name="voice-take-faq">
            <summary>{question}<ChevronDown aria-hidden="true" size={19} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
