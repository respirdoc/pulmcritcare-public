import { splitTeachingSelfAssessment } from '../lib/teaching-self-assessment'
import type { MksapQuestion } from './reading-list-questions'
import { getAirwayLessons } from './airway-management'
import { curriculumTiers, skillsLabSlugs } from './curriculum-index'
import { getCurriculumLessons } from './curriculum-lessons'
import { getCurriculumOutline } from './curriculum-outlines'
import { getTopicBySlug } from './content'
import { getFluidResuscitationSubtopics } from './fluid-resuscitation'
import { getIcuFundamentalsSubtopics } from './icu-fundamentals'
import { getPocusSubtopics } from './pocus'
import { getRespiratoryFailureSubtopics } from './respiratory-failure'
import { getShockSubtopics } from './shock-hemodynamics'

const excludedHubs = new Set(['simulators', 'history-and-medicine'])

export interface TopicQuestionSource {
  id: string
  title: string
  content: string
}

export interface TopicQuestionGroup {
  id: string
  title: string
  questions: MksapQuestion[]
}

/**
 * Clinical topic hubs that can own a /topics/<hub>/questions page.
 * Simulators and History and Medicine are not included.
 */
export function topicSelfAssessmentHubSlugs(): string[] {
  return [
    ...curriculumTiers.flatMap((tier) => [...tier.slugs]),
    ...skillsLabSlugs.filter((slug) => !excludedHubs.has(slug)),
  ]
}

export function getTopicHubTitle(hubSlug: string): string | undefined {
  if (hubSlug === 'fluid-resuscitation') return 'Fluid Resuscitation'
  return getCurriculumOutline(hubSlug)?.title ?? getTopicBySlug(hubSlug)?.title
}

function extraLessons(hubSlug: string): { slug: string; title: string; content: string }[] {
  switch (hubSlug) {
    case 'airway-management':
      return getAirwayLessons()
    case 'respiratory-failure':
      return getRespiratoryFailureSubtopics()
    case 'shock-hemodynamics':
      return getShockSubtopics()
    case 'fluid-resuscitation':
      return getFluidResuscitationSubtopics()
    case 'icu-fundamentals':
      return getIcuFundamentalsSubtopics()
    case 'pocus':
      return getPocusSubtopics()
    default:
      return []
  }
}

/** Hub overview plus each lesson, in teaching order. Question text is not rewritten. */
export function getTopicQuestionSources(hubSlug: string): TopicQuestionSource[] {
  if (excludedHubs.has(hubSlug)) return []

  const sources: TopicQuestionSource[] = []
  const seen = new Set<string>()
  const add = (source: TopicQuestionSource) => {
    if (seen.has(source.id)) return
    seen.add(source.id)
    sources.push(source)
  }

  const outline = getCurriculumOutline(hubSlug)
  const topic = getTopicBySlug(hubSlug)
  const overview = outline?.content ?? topic?.content
  if (overview) {
    add({ id: 'overview', title: 'Overview', content: overview })
  }

  for (const lesson of getCurriculumLessons(hubSlug)) {
    add({ id: lesson.slug, title: lesson.title, content: lesson.content })
  }
  for (const lesson of extraLessons(hubSlug)) {
    add({ id: lesson.slug, title: lesson.title, content: lesson.content })
  }
  return sources
}

const groupCache = new Map<string, TopicQuestionGroup[]>()

export function getTopicQuestionGroups(hubSlug: string): TopicQuestionGroup[] {
  const cached = groupCache.get(hubSlug)
  if (cached) return cached

  const groups: TopicQuestionGroup[] = []
  for (const source of getTopicQuestionSources(hubSlug)) {
    const split = splitTeachingSelfAssessment(source.content)
    if (!split || split.questions.length === 0) continue
    groups.push({
      id: source.id,
      title: source.title,
      questions: split.questions,
    })
  }
  groupCache.set(hubSlug, groups)
  return groups
}

export function topicQuestionCount(hubSlug: string, groupId?: string): number {
  const groups = getTopicQuestionGroups(hubSlug)
  if (!groupId) return groups.reduce((sum, group) => sum + group.questions.length, 0)
  return groups.find((group) => group.id === groupId)?.questions.length ?? 0
}

export function topicQuestionsPath(hubSlug: string, groupId?: string): string {
  const path = `/topics/${hubSlug}/questions`
  return groupId ? `${path}#${groupId}` : path
}
