import { splitTeachingSelfAssessment } from '../lib/teaching-self-assessment'
import { getFluidResuscitationSubtopicBySlug } from './fluid-resuscitation'
import type { MksapQuestion } from './reading-list-questions'

/** Bedside fluid lessons use the three questions in each teaching page. */
export const fluidResuscitationQuestions: Record<string, MksapQuestion[]> = {}

export function getQuestionsForFluidResuscitationSubtopic(slug: string): MksapQuestion[] {
  const bank = fluidResuscitationQuestions[slug]
  if (bank?.length) return bank
  const lesson = getFluidResuscitationSubtopicBySlug(slug)
  return splitTeachingSelfAssessment(lesson?.content ?? '')?.questions ?? []
}
