import { splitTeachingSelfAssessment } from '../lib/teaching-self-assessment'
import { getRespiratoryFailureSubtopicBySlug } from './respiratory-failure'
import type { MksapQuestion } from './reading-list-questions'
import { ventilatorsQuestions } from './ventilators-questions'

/** Bedside respiratory lessons use the three questions in each teaching page. */
export const respiratoryFailureQuestions: Record<string, MksapQuestion[]> = {
  ...ventilatorsQuestions,
}

export function getQuestionsForRespiratoryFailureSubtopic(slug: string): MksapQuestion[] {
  const bank = respiratoryFailureQuestions[slug]
  if (bank?.length) return bank
  const lesson = getRespiratoryFailureSubtopicBySlug(slug)
  return splitTeachingSelfAssessment(lesson?.content ?? '')?.questions ?? []
}
