import { Link } from 'react-router-dom'
import { Activity, ArrowUpRight } from 'lucide-react'
import type { ShockSubtopic } from '../data/shock-hemodynamics'
import { shockHemodynamicsTopicSlug } from '../data/shock-hemodynamics'

export function ShockSubtopicCard({ subtopic }: { subtopic: ShockSubtopic }) {
  return (
    <Link
      to={`/topics/${shockHemodynamicsTopicSlug}/${subtopic.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <Activity className="h-5 w-5 shrink-0 text-primary-400" />
        <ArrowUpRight className="h-4 w-4 text-gray-300 transition group-hover:text-primary-600" />
      </div>
      <h3 className="text-lg font-semibold leading-snug text-gray-900 group-hover:text-primary-700">
        {subtopic.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 line-clamp-4">
        {subtopic.description}
      </p>
      <span className="mt-4 text-sm font-semibold text-primary-600">Open guide</span>
    </Link>
  )
}
