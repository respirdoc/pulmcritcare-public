import { topics } from '../data/content'
import { getAirwayLessons } from '../data/airway-management'
import { splitTeachingSelfAssessment } from './teaching-self-assessment'
import { getShockSubtopicBySlug, getShockSubtopics } from '../data/shock-hemodynamics'
import { getFluidResuscitationSubtopicBySlug, getFluidResuscitationSubtopics } from '../data/fluid-resuscitation'
import { getIcuFundamentalsSubtopicBySlug, getIcuFundamentalsSubtopics } from '../data/icu-fundamentals'
import { getRespiratoryFailureSubtopicBySlug, getRespiratoryFailureSubtopics } from '../data/respiratory-failure'
import { getPocusSubtopics } from '../data/pocus'
import { shockHemodynamicsQuestions } from '../data/shock-hemodynamics-questions'
import { fluidResuscitationQuestions } from '../data/fluid-resuscitation-questions'
import { icuFundamentalsQuestions } from '../data/icu-fundamentals-questions'
import { respiratoryFailureQuestions } from '../data/respiratory-failure-questions'
import { pocusQuestions } from '../data/pocus-questions'
import { historyArticles } from '../data/history-of-medicine'
import { readingListQuestions } from '../data/reading-list-questions'
import {
  acidBaseClinicalCases,
  acidBaseEquationCases,
} from '../data/acid-base-practice'
function countRecordQuestions(record: Record<string, unknown[]>): number {
  return Object.values(record).reduce((sum, items) => sum + items.length, 0)
}

/** Three bedside questions that replaced a removed long-form bank. */
function countReplacedTeachingQuestions(
  slugs: readonly string[],
  get: (slug: string) => { content: string } | undefined,
): number {
  return slugs.reduce(
    (sum, slug) => sum + (splitTeachingSelfAssessment(get(slug)?.content ?? '')?.questions.length ?? 0),
    0,
  )
}

/**
 * Topic hubs + nested content pages under /topics (lessons, subtopics, history
 * articles, acid-base practice). Excludes question-only routes and non-topic
 * areas like reading list and blog.
 */
export function getTopicPageCount(): number {
  return (
    topics.length +
    getAirwayLessons().length +
    getRespiratoryFailureSubtopics().length +
    getShockSubtopics().length +
    getFluidResuscitationSubtopics().length +
    getIcuFundamentalsSubtopics().length +
    getPocusSubtopics().length +
    historyArticles.length +
    1 // acid-base practice page
  )
}

/**
 * Interactive assessment items: MKSAP-style banks + acid-base practice cases.
 */
export function getQuestionCount(): number {
  return (
    getAirwayLessons().reduce(
      (sum, lesson) => sum + (splitTeachingSelfAssessment(lesson.content)?.questions.length ?? 0),
      0,
    ) +
    countRecordQuestions(readingListQuestions) +
    countRecordQuestions(shockHemodynamicsQuestions) +
    countReplacedTeachingQuestions(
      ['acute-rv-failure', 'volume-status-vexus', 'shock-states-vasopressors'],
      getShockSubtopicBySlug,
    ) +
    countRecordQuestions(fluidResuscitationQuestions) +
    countReplacedTeachingQuestions(['hypovolemia-plus-edema'], getFluidResuscitationSubtopicBySlug) +
    countRecordQuestions(icuFundamentalsQuestions) +
    countReplacedTeachingQuestions(
      ['sick-vs-not-sick', 'phases-of-critical-care-management'],
      getIcuFundamentalsSubtopicBySlug,
    ) +
    countRecordQuestions(respiratoryFailureQuestions) +
    countReplacedTeachingQuestions(
      ['respiratory-failure-overview', 'ventilator-management'],
      getRespiratoryFailureSubtopicBySlug,
    ) +
    countRecordQuestions(pocusQuestions) +
    acidBaseEquationCases.length +
    acidBaseClinicalCases.length
  )
}
