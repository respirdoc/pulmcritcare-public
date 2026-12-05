import { splitTeachingSelfAssessment } from '../lib/teaching-self-assessment'
import { getShockSubtopicBySlug } from './shock-hemodynamics'
import type { MksapQuestion } from './reading-list-questions'

/** Bedside shock lessons use the three questions in each teaching page. */
export const shockHemodynamicsQuestions: Record<string, MksapQuestion[]> = {}

export function getQuestionsForShockSubtopic(slug: string): MksapQuestion[] {
  const bank = shockHemodynamicsQuestions[slug]
  if (bank?.length) return bank
  const lesson = getShockSubtopicBySlug(slug)
  return splitTeachingSelfAssessment(lesson?.content ?? '')?.questions ?? []
}
