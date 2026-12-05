import type { TeachingLesson } from './teaching-page'
import { acidBaseLessons } from './topics/acid-base-lessons'
import { akiLessons } from './topics/aki-lessons'
import { bleedingLessons } from './topics/bleeding-lessons'
import { cardiacLessons } from './topics/cardiac-lessons'
import {
  goalsLessons,
  nutritionLessons,
  procedureLessons,
  prophylaxisLessons,
  sedationLessons,
} from './topics/day-lessons'
import { endocrineLessons } from './topics/endocrine-lessons'
import { giLessons } from './topics/gi-lessons'
import { oncLessons } from './topics/onc-lessons'
import { neuroEmergencyLessons } from './topics/neuro-emergency-lessons'
import { neuroLessons } from './topics/neuro-lessons'
import {
  neuroLessonsAfterMeningitis,
  neuroLessonsBeforeMeningitis,
} from './topics/neuro-added-lessons'
import { sepsisLessons } from './topics/sepsis-lessons'
import { toxLessons } from './topics/tox-lessons'

const lessonsByHub: Record<string, readonly TeachingLesson[]> = {
  'sepsis-and-source-control': sepsisLessons,
  'aki-and-electrolytes': akiLessons,
  'acid-base-disorders': acidBaseLessons,
  'neuro-basics': [
    ...neuroEmergencyLessons,
    ...neuroLessonsBeforeMeningitis,
    ...neuroLessons,
    ...neuroLessonsAfterMeningitis,
  ],
  'gi-and-liver': giLessons,
  'endocrine-emergencies': endocrineLessons,
  'bleeding-clots-and-reversal': bleedingLessons,
  'cardiac-emergencies': cardiacLessons,
  'oncologic-emergencies': oncLessons,
  toxicology: toxLessons,
  'sedation-analgesia-and-delirium': sedationLessons,
  'icu-procedures': procedureLessons,
  'prophylaxis-and-bundles': prophylaxisLessons,
  nutrition: nutritionLessons,
  'goals-of-care': goalsLessons,
}

export function getCurriculumLessons(hubSlug: string): readonly TeachingLesson[] {
  return lessonsByHub[hubSlug] ?? []
}

export function getCurriculumLesson(
  hubSlug: string,
  lessonSlug: string,
): TeachingLesson | undefined {
  return getCurriculumLessons(hubSlug).find((lesson) => lesson.slug === lessonSlug)
}
