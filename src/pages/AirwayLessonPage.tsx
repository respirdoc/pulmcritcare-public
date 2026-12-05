import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { MarkdownContent } from '../components/MarkdownContent'
import { YouTubeEmbed } from '../components/YouTubeEmbed'
import { getTopicBySlug } from '../data/content'
import {
  airwayTopicSlug,
  getAirwayLessonBySlug,
} from '../data/airway-management'
import { getQuestionsForAirwayLesson } from '../data/airway-management-questions'

export function AirwayLessonPage() {
  const { lessonSlug } = useParams<{ lessonSlug: string }>()
  const lesson = lessonSlug ? getAirwayLessonBySlug(lessonSlug) : undefined
  const topic = getTopicBySlug(airwayTopicSlug)
  const questions = lesson ? getQuestionsForAirwayLesson(lesson.slug) : []
  const hasQuestions = questions.length > 0

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Lesson not found</h1>
        <Link
          to={`/topics/${airwayTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'Airway Management'}
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${airwayTopicSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {topic?.title ?? 'Airway Management'}
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Airway Management
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">{lesson.title}</h1>
          <p className="mt-4 text-lg text-gray-600">{lesson.description}</p>
        </header>

        {lesson.youtubeId && (
          <div className="mt-10">
            <YouTubeEmbed youtubeId={lesson.youtubeId} title={lesson.youtubeTitle ?? lesson.title} />
          </div>
        )}

        <section className={lesson.youtubeId ? 'mt-12' : 'mt-10'} aria-label="Clinical notes">
          <MarkdownContent content={lesson.content} omitSelfAssessment={!hasQuestions} />
        </section>
      </div>
    </article>
  )
}