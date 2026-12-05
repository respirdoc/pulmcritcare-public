import { Link, Navigate, useParams } from 'react-router-dom'
import { getTopicBySlug } from '../data/content'
import {
  airwayTopicSlug,
  getAirwayLessonBySlug,
} from '../data/airway-management'
import { getQuestionsForAirwayLesson } from '../data/airway-management-questions'

export function AirwayLessonQuestionsPage() {
  const { lessonSlug } = useParams<{ lessonSlug: string }>()
  const lesson = lessonSlug ? getAirwayLessonBySlug(lessonSlug) : undefined
  const topic = getTopicBySlug(airwayTopicSlug)
  const questions = lesson ? getQuestionsForAirwayLesson(lesson.slug) : []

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

  if (questions.length > 0) {
    return (
      <Navigate
        to={`/topics/${airwayTopicSlug}/${lesson.slug}#self-assessment`}
        replace
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold text-gray-900">Questions not available</h1>
      <Link
        to={`/topics/${airwayTopicSlug}/${lesson.slug}`}
        className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
      >
        Back to lesson
      </Link>
    </div>
  )
}
