import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, ClipboardList, Layers } from 'lucide-react'
import { AirwayLessonCard } from '../components/AirwayLessonCard'
import { HistoryArticleCard } from '../components/HistoryArticleCard'
import { MarkdownContent } from '../components/MarkdownContent'
import { TopicSelfAssessmentLink } from '../components/SelfAssessmentLink'
import { IcuFundamentalsSubtopicCard } from '../components/IcuFundamentalsSubtopicCard'
import { ShockSubtopicCard } from '../components/ShockSubtopicCard'
import { PatientEducationLinks } from '../components/PatientEducationLinks'
import { SimulatorLabLinks } from '../components/SimulatorLabLinks'
import { TopicContent } from '../components/TopicContent'
import { getAirwayLessons, airwayTopicSlug } from '../data/airway-management'
import {
  acidBaseClinicalCases,
  acidBaseEquationCases,
} from '../data/acid-base-practice'
import { getCurriculumLessons } from '../data/curriculum-lessons'
import { getTopicBySlug } from '../data/content'
import {
  getHistoryArticlesInTeachingOrder,
  historyTopicSlug,
} from '../data/history-of-medicine'
import {
  getIcuFundamentalsSubtopics,
  icuFundamentalsTopicSlug,
} from '../data/icu-fundamentals'
import { pocusModules, pocusTopicSlug } from '../data/pocus'
import { PocusModuleCard } from '../components/PocusModuleCard'
import {
  getShockSubtopics,
  shockHemodynamicsTopicSlug,
} from '../data/shock-hemodynamics'
import {
  getFluidResuscitationSubtopics,
  fluidResuscitationTopicSlug,
} from '../data/fluid-resuscitation'
import { FluidResuscitationSubtopicCard } from '../components/FluidResuscitationSubtopicCard'
import {
  getRespiratoryFailureSubtopics,
  respiratoryFailureTopicSlug,
} from '../data/respiratory-failure'
import { RespiratoryFailureSubtopicCard } from '../components/RespiratoryFailureSubtopicCard'

const acidBaseTopicSlug = 'acid-base-disorders'
const acidBasePracticeCaseCount =
  acidBaseEquationCases.length + acidBaseClinicalCases.length

const collectionTopicSlugs = new Set([
  historyTopicSlug,
  airwayTopicSlug,
  shockHemodynamicsTopicSlug,
  fluidResuscitationTopicSlug,
  icuFundamentalsTopicSlug,
  pocusTopicSlug,
  respiratoryFailureTopicSlug,
])

export function TopicDetailPage({ slug: slugProp }: { slug?: string } = {}) {
  const params = useParams<{ slug: string }>()
  const slug = slugProp ?? params.slug
  const topic = slug ? getTopicBySlug(slug) : undefined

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

  const isSimulators = topic.slug === 'simulators'

  return (
    <article className={isSimulators ? 'bg-white py-10' : 'bg-white py-16'}>
      <div
        className={`mx-auto px-4 sm:px-6 lg:px-8 ${isSimulators ? 'max-w-7xl' : 'max-w-4xl'}`}
      >
        <Link
          to="/topics"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          All topics
        </Link>

        <header
          className={
            isSimulators
              ? 'mt-6 max-w-3xl'
              : 'mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10'
          }
        >
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              {isSimulators
                ? 'Simulation labs'
                : collectionTopicSlugs.has(topic.slug)
                  ? 'Topic Collection'
                  : 'Clinical Topic'}
            </p>
            {(topic.underConstruction || topic.slug === pocusTopicSlug) && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
                Under construction
              </span>
            )}
          </div>
          <h1
            className={`mt-3 font-semibold text-gray-900 ${isSimulators ? 'text-3xl sm:text-4xl' : 'text-4xl'}`}
          >
            {topic.slug === fluidResuscitationTopicSlug ? 'Fluid Resuscitation' : topic.title}
          </h1>
          <p className="mt-4 text-lg text-gray-600">{topic.description}</p>
          {topic.slug === pocusTopicSlug && (
            <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
              This adult POCUS curriculum is live and still being expanded—lectures, images, and
              questions will keep growing. Treat published material as a working bedside teaching
              resource while content continues to improve.
            </p>
          )}
        </header>

        {isSimulators && (
          <section className="mt-8" aria-label="Simulation labs">
            <SimulatorLabLinks />
          </section>
        )}

        <TopicSelfAssessmentLink hubSlug={topic.slug} />

        {topic.slug === acidBaseTopicSlug && getCurriculumLessons(acidBaseTopicSlug).length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-gray-900">Lessons</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {getCurriculumLessons(acidBaseTopicSlug).map((lesson) => (
                <Link
                  key={lesson.slug}
                  to={`/topics/${acidBaseTopicSlug}/${lesson.slug}`}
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

        {topic.slug === acidBaseTopicSlug && (
          <div className="mt-8">
            <Link
              to={`/topics/${acidBaseTopicSlug}/practice`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-primary-100 bg-white px-5 py-4 shadow-sm transition hover:border-primary-200 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 rounded-xl bg-primary-25 p-2 text-primary-700">
                  <ClipboardList className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-gray-900 group-hover:text-primary-700">
                    Practice cases
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    {acidBasePracticeCaseCount} mixed acid-base and clinical vignette cases with
                    worked answers
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary-600 transition group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}

        {topic.content.trim() !== '' && (
          <div className="mt-10">
            <TopicContent topic={topic} />
          </div>
        )}

        {isSimulators && (
          <div className="mt-12">
            <PatientEducationLinks />
          </div>
        )}

        {topic.slug === airwayTopicSlug && getAirwayLessons().length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-semibold text-gray-900">Lessons</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {getAirwayLessons().map((lesson) => (
                <AirwayLessonCard key={lesson.slug} lesson={lesson} />
              ))}
            </div>
          </section>
        )}

        {topic.slug === shockHemodynamicsTopicSlug && getShockSubtopics().length > 0 && (
          <section className="mt-10">
            <div className="grid gap-6 md:grid-cols-2">
              {getShockSubtopics().map((subtopic) => (
                <ShockSubtopicCard key={subtopic.slug} subtopic={subtopic} />
              ))}
            </div>
          </section>
        )}

        {topic.slug === fluidResuscitationTopicSlug &&
          getFluidResuscitationSubtopics().length > 0 && (
            <section className="mt-10">
              <div className="grid gap-6 md:grid-cols-2">
                {getFluidResuscitationSubtopics().map((subtopic) => (
                  <FluidResuscitationSubtopicCard key={subtopic.slug} subtopic={subtopic} />
                ))}
              </div>
            </section>
          )}

        {topic.slug === respiratoryFailureTopicSlug &&
          getRespiratoryFailureSubtopics().length > 0 && (
            <section className="mt-10">
              <div className="grid gap-6 md:grid-cols-2">
                {getRespiratoryFailureSubtopics().map((subtopic) => (
                  <RespiratoryFailureSubtopicCard key={subtopic.slug} subtopic={subtopic} />
                ))}
              </div>
            </section>
          )}

        {topic.slug === icuFundamentalsTopicSlug && getIcuFundamentalsSubtopics().length > 0 && (
          <section className="mt-10">
            <div className="grid gap-6 md:grid-cols-2">
              {getIcuFundamentalsSubtopics().map((subtopic) => (
                <IcuFundamentalsSubtopicCard key={subtopic.slug} subtopic={subtopic} />
              ))}
            </div>
          </section>
        )}

        {topic.slug === pocusTopicSlug && pocusModules.length > 0 && (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold text-gray-900">Modules</h2>
            <p className="mt-2 text-gray-600">
              One link per module. Open a module to see its lectures.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {pocusModules.map((mod) => (
                <PocusModuleCard key={mod.slug} module={mod} />
              ))}
            </div>
          </section>
        )}

        {topic.slug === historyTopicSlug && getHistoryArticlesInTeachingOrder().length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-semibold text-gray-900">Articles</h2>
            <p className="mt-2 text-gray-600">
              Start with how the specialty began, then the tools you use on rounds.
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {getHistoryArticlesInTeachingOrder().map((article) => (
                <HistoryArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
        )}

        {topic.textbookReferences && (
          <div className="mt-14">
            <MarkdownContent content={topic.textbookReferences} />
          </div>
        )}
      </div>
    </article>
  )
}