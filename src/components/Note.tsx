import type { NoteData } from '../types'

// A short handwritten note that pops out after the envelope. Tap anywhere to continue.
export default function Note({ message, jpMessage, from, hint, onNext }: NoteData & { onNext: () => void }) {
  return (
    <button className="note-screen" onClick={onNext}>
      <div className="welcome-note pop-in">
        <div className="tape mustard" />
        <p className="welcome-en">{message}</p>
        <p className="welcome-jp">{jpMessage}</p>
        <p className="welcome-from">{from}</p>
      </div>
      <span className="env-hint">{hint}</span>
    </button>
  )
}
