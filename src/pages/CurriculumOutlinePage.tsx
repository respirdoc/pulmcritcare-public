import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Layers } from 'lucide-react'
import { MarkdownContent } from '../components/MarkdownContent'
import { TopicSelfAssessmentLink } from '../components/SelfAssessmentLink'
import { getCurriculumLessons } from '../data/curriculum-lessons'
import { indexCardDescriptions } from '../data/curriculum-index'
import { getCurriculumOutline } from '../data/curriculum-outlines'

export function CurriculumOutlinePage({ slug }: { slug: string }) {
  const topic = getCurriculumOutline(slug)

  if (!topic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Topic not found</h1>
        <Link to="/topics" className="mt-4 inline-flex text-primary-600 hover:text-primary-700">
          Back to topics
        </Link>
      </div>
    )
  }

  const lessons = getCurriculumLessons(topic.slug)

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/topics"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          All topics
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Clinical topic
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">{topic.title}</h1>
          <p className="mt-4 text-lg text-gray-600">
            {indexCardDescriptions[topic.slug] ?? topic.description}
          </p>
        </header>

        <TopicSelfAssessmentLink hubSlug={topic.slug} />

        {lessons.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-gray-900">Lessons</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {lessons.map((lesson) => (
                <Link
                  key={lesson.slug}
                  to={`/topics/${topic.slug}/${lesson.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50"
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <Layers className="h-5 w-5 shrink-0 text-primary-400" />
                    <ArrowUpRight className="h-4 w-4 text-gray-300 transition group-hover:text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-gray-900 group-hover:text-primary-700">
                    {lesson.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600 line-clamp-4">
                    {lesson.description}
                  </p>
                  <span className="mt-4 text-sm font-semibold text-primary-600">Open guide</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <MarkdownContent content={topic.content} omitSelfAssessment />
        </div>
      </div>
    </article>
  )
}
