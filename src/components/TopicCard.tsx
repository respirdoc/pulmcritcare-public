import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Topic } from '../data/content'

export function TopicCard({ topic }: { topic: Topic }) {
  const underConstruction = Boolean(topic.underConstruction)

  return (
    <Link
      to={`/topics/${topic.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="rounded-xl bg-primary-25 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-700">
            Topic
          </div>
          {underConstruction && (
            <div className="rounded-xl bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
              Under construction
            </div>
          )}
        </div>
        <ArrowUpRight className="h-5 w-5 text-gray-300 transition group-hover:text-primary-600" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900">{topic.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{topic.description}</p>
      <span className="mt-6 text-sm font-semibold text-primary-600">
        {topic.slug === 'simulators'
          ? 'Open simulators'
          : topic.slug === 'history-and-medicine'
            ? 'Read articles'
            : 'Read guide'}
      </span>
    </Link>
  )
}
