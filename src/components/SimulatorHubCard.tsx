import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'

export const SIMULATOR_HUB_GRID =
  'grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4'

export function SimulatorHubCard({
  to,
  title,
  summary,
  meta,
  heading: Heading,
}: {
  to: string
  title: string
  summary: string
  meta?: string
  heading: 'h2' | 'h3'
}) {
  return (
    <Link to={to} className={`${CLICKABLE_CARD_CLASS} min-h-[133px] sm:min-h-0`}>
      <div className="flex items-baseline justify-between gap-2">
        <Heading className={CLICKABLE_CARD_TITLE_CLASS}>{title}</Heading>
        {meta ? (
          <span className="hidden shrink-0 text-sm text-gray-500 sm:inline">{meta}</span>
        ) : null}
      </div>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{summary}</p>
      {meta ? <p className="mt-2 text-sm text-gray-500 sm:hidden">{meta}</p> : null}
    </Link>
  )
}
