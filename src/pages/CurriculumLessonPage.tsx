import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { MarkdownContent } from '../components/MarkdownContent'
import { TopicSelfAssessmentLink } from '../components/SelfAssessmentLink'
import { getCurriculumLesson } from '../data/curriculum-lessons'
import { getCurriculumOutline } from '../data/curriculum-outlines'
import { getTopicBySlug } from '../data/content'

/** Hubs whose lesson questions are on the lesson page, not behind the hub index. */
const inlineQuestionHubs = new Set([
  'endocrine-emergencies',
  'gi-and-liver',
  'neuro-basics',
  'aki-and-electrolytes',
  'acid-base-disorders',
  'bleeding-clots-and-reversal',
  'cardiac-emergencies',
  'oncologic-emergencies',
  'toxicology',
])

export function CurriculumLessonPage({ hubSlug }: { hubSlug: string }) {
  const { lessonSlug } = useParams<{ lessonSlug: string }>()
  const hub = getCurriculumOutline(hubSlug)
  const storedTopic = getTopicBySlug(hubSlug)
  const title = hub?.title ?? storedTopic?.title
  const lesson = lessonSlug ? getCurriculumLesson(hubSlug, lessonSlug) : undefined

  if (!title || !lesson) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Lesson not found</h1>
        <Link to="/topics" className="mt-4 inline-flex text-primary-600 hover:text-primary-700">
          Back to topics
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${hubSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {title}
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            {title}
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">{lesson.title}</h1>
          <p className="mt-4 text-lg text-gray-600">{lesson.description}</p>
        </header>

        {!inlineQuestionHubs.has(hubSlug) && (
          <TopicSelfAssessmentLink hubSlug={hubSlug} groupId={lesson.slug} />
        )}

        <div className="mt-10">
          <MarkdownContent
            content={lesson.content}
            omitSelfAssessment={!inlineQuestionHubs.has(hubSlug)}
          />
        </div>
      </div>
    </article>
  )
}
