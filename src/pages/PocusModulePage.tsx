import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PocusSubtopicCard } from '../components/PocusSubtopicCard'
import { getTopicBySlug } from '../data/content'
import {
  getPocusModuleById,
  getPocusSubtopicsByModule,
  pocusTopicSlug,
  type PocusModule,
  type PocusModuleId,
} from '../data/pocus'

function parseModuleId(raw: string | undefined): PocusModuleId | undefined {
  if (!raw) return undefined
  const n = Number(raw)
  if (n === 1 || n === 2 || n === 3 || n === 4 || n === 5) return n
  return undefined
}

export function PocusModulePage() {
  const { moduleId: moduleIdParam } = useParams<{ moduleId: string }>()
  const moduleId = parseModuleId(moduleIdParam)
  const module: PocusModule | undefined = moduleId ? getPocusModuleById(moduleId) : undefined
  const topic = getTopicBySlug(pocusTopicSlug)
  const lectures = module ? getPocusSubtopicsByModule(module.id) : []

  if (!module) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Module not found</h1>
        <Link
          to={`/topics/${pocusTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'POCUS'}
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${pocusTopicSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {topic?.title ?? 'POCUS'}
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              Module {module.id} · {module.level}
            </p>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
              Under construction
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
            {module.name}
          </h1>
          <p className="mt-4 text-lg text-gray-600">{module.description}</p>
          <p className="mt-3 text-sm font-medium text-primary-800">
            Adult patients only · {lectures.length} lectures
            {module.id === 5
              ? ' · board-review focus'
              : ' with self-assessment · curriculum expanding'}
          </p>
        </header>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">Lectures</h2>
          <p className="mt-2 text-gray-600">
            {module.id === 5
              ? 'Work sequentially for board review, or jump to a valve or hemodynamic topic for bedside prep. Self-assessment questions will be added over time.'
              : 'Complete each lecture in order for best skill building. Every lecture ends with 10 self-assessment questions.'}
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {lectures.map((lecture) => (
              <PocusSubtopicCard key={lecture.slug} subtopic={lecture} />
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
