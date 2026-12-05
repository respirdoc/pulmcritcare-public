import { splitTeachingSelfAssessment } from '../lib/teaching-self-assessment'
import { getAirwayLessonBySlug } from './airway-management'
import type { MksapQuestion } from './reading-list-questions'

/** The three teaching-page questions for one airway lesson. */
export function getQuestionsForAirwayLesson(slug: string): MksapQuestion[] {
  const lesson = getAirwayLessonBySlug(slug)
  if (!lesson) return []
  return splitTeachingSelfAssessment(lesson.content)?.questions ?? []
}
