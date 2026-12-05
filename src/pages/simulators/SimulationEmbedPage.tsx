import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { simulationUrlFromSiteSplat } from '../../lib/simulation'

export function SimulationEmbedPage() {
  const { '*': splat } = useParams()
  const src = simulationUrlFromSiteSplat(splat)

  return (
    <div className="flex h-dvh flex-col bg-white">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-primary-100/60 bg-white px-4 py-2 sm:px-6">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <Link
            to="/topics"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to PulmCritCare
          </Link>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
            Under construction
          </span>
        </div>
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-primary-700"
        >
          Open full screen
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <iframe
        title="PulmCritCare Simulation"
        src={src}
        className="min-h-0 w-full flex-1 border-0"
        allow="fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  )
}
