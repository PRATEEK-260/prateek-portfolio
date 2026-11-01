// Vertical "Sound On / Off" switch pinned to the right edge.
export function SoundToggle({ on, onToggle, className = '' }) {
  return (
    <button
      className={`sound ${on ? 'is-on' : ''} ${className}`}
      onClick={onToggle}
      aria-pressed={on}
      data-cursor="contract"
    >
      <span className="sound_label">Sound</span>
      <span className="sound_state">
        <span>On</span>
        <span>Off</span>
      </span>
      <span className="sound_bars" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
    </button>
  )
}
