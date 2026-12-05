/**
 * Teaching order for the /topics index.
 * Existing hubs are referenced by slug. New hubs resolve to teaching pages.
 */
import { topics } from './content'
import { getCurriculumOutline } from './curriculum-outlines'

export interface CurriculumTier {
  id: string
  kicker: string
  title: string
  summary: string
  slugs: readonly string[]
}

export const curriculumTiers: readonly CurriculumTier[] = [
  {
    id: 'tier-0',
    kicker: 'Tier 0',
    title: 'How to think',
    summary: 'Who is sick, what you do in the first minutes, and how a day is structured.',
    slugs: ['icu-fundamentals'],
  },
  {
    id: 'tier-1',
    kicker: 'Tier 1',
    title: 'Resuscitation',
    summary: 'Airway, breathing, circulation, volume, and sepsis.',
    slugs: [
      'airway-management',
      'respiratory-failure',
      'shock-hemodynamics',
      'fluid-resuscitation',
      'sepsis-and-source-control',
    ],
  },
  {
    id: 'tier-2',
    kicker: 'Tier 2',
    title: 'Organ failure',
    summary:
      'Kidney and electrolytes, acid-base, neuro, gut and liver, endocrine, bleeding, cardiac emergencies, oncologic emergencies, and toxicology.',
    slugs: [
      'aki-and-electrolytes',
      'acid-base-disorders',
      'neuro-basics',
      'gi-and-liver',
      'endocrine-emergencies',
      'bleeding-clots-and-reversal',
      'cardiac-emergencies',
      'oncologic-emergencies',
      'toxicology',
    ],
  },
  {
    id: 'tier-3',
    kicker: 'Tier 3',
    title: 'The rest of the day',
    summary: 'Sedation, procedures, prophylaxis, nutrition, and goals of care.',
    slugs: [
      'sedation-analgesia-and-delirium',
      'icu-procedures',
      'prophylaxis-and-bundles',
      'nutrition',
      'goals-of-care',
    ],
  },
]

export const skillsLabSlugs = ['pocus', 'simulators'] as const

export const skillsLabSection = {
  title: 'Skills labs',
  summary: 'Ultrasound and the simulators. Use them after the reading above.',
} as const

export const historySlugs = ['history-and-medicine'] as const

export const historySection = {
  title: 'History and Medicine',
  summary: 'How critical care, pulmonology, and the bedside tools got here.',
} as const

/** Index-only titles. Home and stored topic records keep their existing names. */
export const indexCardTitles: Readonly<Record<string, string>> = {
  'fluid-resuscitation': 'Fluid Resuscitation',
}

export const indexCardDescriptions: Readonly<Record<string, string>> = {
  'respiratory-failure':
    'Hypoxemia, hypercapnia, noninvasive support, mechanical ventilation, ARDS, weaning, and rescue.',
}

const placedSlugs: readonly string[] = [
  ...curriculumTiers.flatMap((tier) => tier.slugs),
  ...skillsLabSlugs,
  ...historySlugs,
]

function assertTopicsIndexCoverage(): void {
  const existing = topics.map((topic) => topic.slug)
  const duplicates = placedSlugs.filter((slug, index) => placedSlugs.indexOf(slug) !== index)
  const missing = existing.filter((slug) => !placedSlugs.includes(slug))
  const unknown = placedSlugs.filter(
    (slug) => !existing.includes(slug) && !getCurriculumOutline(slug),
  )

  if (duplicates.length > 0 || missing.length > 0 || unknown.length > 0) {
    throw new Error(
      `Topics index must list every existing hub once. missing=${missing.join(',') || 'none'} duplicates=${duplicates.join(',') || 'none'} unknown=${unknown.join(',') || 'none'}`,
    )
  }
}

assertTopicsIndexCoverage()
