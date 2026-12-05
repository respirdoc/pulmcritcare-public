import { sepsisTopic } from './topics/tier1-topics'
import { akiTopic, giTopic, neuroTopic } from './topics/organ-topics'
import { bleedingTopic, cardiacTopic, endocrineTopic } from './topics/organ-topics-b'
import {
  goalsTopic,
  nutritionTopic,
  proceduresTopic,
  prophylaxisTopic,
  sedationTopic,
} from './topics/day-topics'
import { oncologicTopic, toxicologyTopic } from './topics/onc-tox-topics'

export interface CurriculumOutline {
  slug: string
  title: string
  description: string
  content: string
}

export const curriculumOutlines: readonly CurriculumOutline[] = [
  sepsisTopic,
  akiTopic,
  neuroTopic,
  giTopic,
  endocrineTopic,
  bleedingTopic,
  cardiacTopic,
  oncologicTopic,
  toxicologyTopic,
  sedationTopic,
  proceduresTopic,
  prophylaxisTopic,
  goalsTopic,
  nutritionTopic,
]

export function getCurriculumOutline(slug: string): CurriculumOutline | undefined {
  return curriculumOutlines.find((outline) => outline.slug === slug)
}
