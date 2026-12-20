import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { MarkdownContent } from '../components/MarkdownContent'
import { SelfAssessmentLink } from '../components/SelfAssessmentLink'
import { YouTubeEmbed } from '../components/YouTubeEmbed'
import { getTopicBySlug } from '../data/content'
import {
  getPocusModuleById,
  getPocusSubtopicBySlug,
  pocusTopicSlug,
} from '../data/pocus'
import { getQuestionsForPocusSubtopic } from '../data/pocus-questions'
import { topicQuestionCount } from '../data/topic-question-groups'

export function PocusSubtopicPage() {
  const { subtopicSlug } = useParams<{ subtopicSlug: string }>()
  const subtopic = subtopicSlug ? getPocusSubtopicBySlug(subtopicSlug) : undefined
  const topic = getTopicBySlug(pocusTopicSlug)
  const module = subtopic ? getPocusModuleById(subtopic.module) : undefined
  const questions = subtopic ? getQuestionsForPocusSubtopic(subtopic.slug) : []
  const teachingCount = subtopic ? topicQuestionCount(pocusTopicSlug, subtopic.slug) : 0
  const hasQuestions = questions.length > 0 && teachingCount === 0
  const videos = subtopic?.videos ?? []

  if (!subtopic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Lecture not found</h1>
        <Link
          to={`/topics/${pocusTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'POCUS'}
        </Link>
      </div>
    )
  }

  const modulePath = module
    ? `/topics/${pocusTopicSlug}/modules/${module.id}`
    : `/topics/${pocusTopicSlug}`

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
          <Link
            to={`/topics/${pocusTopicSlug}`}
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {topic?.title ?? 'POCUS'}
          </Link>
          {module && (
            <>
              <span className="text-gray-300">/</span>
              <Link to={modulePath} className="text-primary-600 hover:text-primary-700">
                Module {module.id}: {module.name}
              </Link>
            </>
          )}
        </div>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Module {subtopic.module}: {subtopic.moduleName} · Lecture {subtopic.weight}
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
            {subtopic.title}
          </h1>
          <p className="mt-4 text-lg text-gray-600">{subtopic.description}</p>
          <p className="mt-3 text-sm font-medium text-primary-800">
            Adult patients only · Bedside-focused POCUS curriculum
          </p>
        </header>

        {hasQuestions && (
          <SelfAssessmentLink
            to={`/topics/${pocusTopicSlug}/${subtopic.slug}/questions`}
            detail={`${questions.length} multiple-choice self-assessment questions for this lecture`}
          />
        )}

        {videos.length > 0 && (
          <section className="mt-10" aria-label="Educational videos">
            <h2 className="text-2xl font-semibold text-gray-900">Videos</h2>
            <p className="mt-2 text-sm text-gray-600">
              Watch before or after reading. Credit remains with the original educators; use for
              learning only.
            </p>
            <div className="mt-6 space-y-6">
              {videos.map((video) => (
                <YouTubeEmbed
                  key={video.youtubeId}
                  youtubeId={video.youtubeId}
                  title={video.title}
                />
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <MarkdownContent content={subtopic.content} omitSelfAssessment={teachingCount === 0} />
        </div>

        {subtopic.textbookReferences && (
          <div className="mt-14">
            <MarkdownContent content={subtopic.textbookReferences} />
          </div>
        )}

        {module && (
          <div className="mt-12 border-t border-gray-100 pt-8">
            <Link
              to={modulePath}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Module {module.id}: {module.name}
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}
