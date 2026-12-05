import { splitTeachingSelfAssessment } from '../lib/teaching-self-assessment'
import type { MksapQuestion } from './reading-list-questions'
import { getVentilatorSubtopicBySlug } from './ventilators'

/** Bedside ventilator lessons use the three questions in each teaching page. */
export const ventilatorsQuestions: Record<string, MksapQuestion[]> = {}

export function getQuestionsForVentilatorSubtopic(slug: string): MksapQuestion[] {
  const bank = ventilatorsQuestions[slug]
  if (bank?.length) return bank
  const lesson = getVentilatorSubtopicBySlug(slug)
  return splitTeachingSelfAssessment(lesson?.content ?? '')?.questions ?? []
}
