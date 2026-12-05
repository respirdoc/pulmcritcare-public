import { Link } from 'react-router-dom'
import { BookOpen, ArrowUpRight } from 'lucide-react'
import type { PocusModule } from '../data/pocus'
import { getPocusSubtopicsByModule, pocusTopicSlug } from '../data/pocus'

export function PocusModuleCard({ module }: { module: PocusModule }) {
  const lectureCount = getPocusSubtopicsByModule(module.id).length

  return (
    <Link
      to={`/topics/${pocusTopicSlug}/modules/${module.id}`}
      className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 shrink-0 text-primary-400" />
          <span className="rounded-full bg-primary-25 px-2 py-0.5 text-xs font-semibold text-primary-700">
            Module {module.id}
          </span>
        </div>
        <ArrowUpRight className="h-4 w-4 text-gray-300 transition group-hover:text-primary-600" />
      </div>
      <h3 className="text-lg font-semibold leading-snug text-gray-900 group-hover:text-primary-700">
        {module.name}
      </h3>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-primary-600">
        {module.level}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 line-clamp-4">
        {module.description}
      </p>
      <span className="mt-4 text-sm font-semibold text-primary-600">
        Open module · {lectureCount} lecture{lectureCount === 1 ? '' : 's'}
      </span>
    </Link>
  )
}
