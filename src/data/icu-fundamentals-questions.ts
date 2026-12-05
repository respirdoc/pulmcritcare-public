import { splitTeachingSelfAssessment } from '../lib/teaching-self-assessment'
import { getIcuFundamentalsSubtopicBySlug } from './icu-fundamentals'
import type { MksapQuestion } from './reading-list-questions'

/** Bedside ICU lessons use the three questions in each teaching page. */
export const icuFundamentalsQuestions: Record<string, MksapQuestion[]> = {}

export function getQuestionsForIcuFundamentalsSubtopic(slug: string): MksapQuestion[] {
  const bank = icuFundamentalsQuestions[slug]
  if (bank?.length) return bank
  const lesson = getIcuFundamentalsSubtopicBySlug(slug)
  return splitTeachingSelfAssessment(lesson?.content ?? '')?.questions ?? []
}
