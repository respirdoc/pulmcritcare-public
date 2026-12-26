import { useId, useState, type KeyboardEvent, type ReactNode } from 'react'

export function AnswerReveal({
  summary,
  children,
}: {
  summary: ReactNode
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  const toggle = () => setOpen((value) => !value)

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggle()
    }
  }

  return (
    <div
      className={`answer-reveal pressable rounded-2xl border border-gray-100 ${
        open
          ? 'is-open bg-white shadow-[0_1px_2px_rgb(15_23_42_/_0.04),0_8px_20px_rgb(29_68_84_/_0.05)]'
          : 'bg-surface'
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        className="answer-reveal-toggle w-full cursor-pointer rounded-2xl px-5 py-4 text-left"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">{summary}</div>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
              open ? 'bg-primary-600 text-white' : 'bg-primary-25 text-primary-700'
            }`}
          >
            Reveal answer
          </span>
        </div>
      </div>

      <div
        id={panelId}
        className={`answer-reveal-panel ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="answer-reveal-inner">
          <div className="answer-reveal-content">{children}</div>
        </div>
      </div>
    </div>
  )
}
