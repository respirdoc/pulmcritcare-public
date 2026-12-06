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
    kicker: '1',
    title: '1. How to Think',
    summary: 'Who is sick, what you do in the first minutes, and how an ICU day is structured.',
    slugs: ['icu-fundamentals'],
  },
  {
    id: 'tier-1',
    kicker: '2',
    title: '2. Resuscitation',
    summary: 'Airway, breathing, circulation, fluids, and sepsis — the first hour.',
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
    kicker: '3',
    title: '3. Organ Failure',
    summary:
      'Kidney, acid-base, brain, gut and liver, endocrine, blood, heart, cancer emergencies, and poisoning.',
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
    kicker: '4',
    title: '4. The Rest of the Day',
    summary:
      'Sedation, procedures, prevention, nutrition, and goals of care — the work that fills most of rounds.',
    slugs: [
      'sedation-analgesia-and-delirium',
      'icu-procedures',
      'prophylaxis-and-bundles',
      'nutrition',
      'goals-of-care',
    ],
  },
]

export const skillsLabSlugs = ['pocus', 'simulators', 'history-and-medicine'] as const

export const skillsLabSection = {
  title: '5. Skills and Extras',
  summary: 'Hands-on practice and background reading.',
} as const

export const historySlugs = ['history-and-medicine'] as const

export const historySection = {
  title: 'History and Medicine',
  summary: 'The people and breakthroughs behind modern critical care.',
} as const

/** Index-only titles. Home and stored topic records keep their existing names. */
export const indexCardTitles: Readonly<Record<string, string>> = {
  'fluid-resuscitation': 'Fluid Resuscitation',
}

export const indexCardDescriptions: Readonly<Record<string, string>> = {
  'icu-fundamentals':
    'The framework behind every ICU decision: recognize instability, act in phases, reassess, and de-escalate safely. Start here.',
  'airway-management':
    'Airway assessment, intubation preparation, and difficult-airway strategies for critically ill patients.',
  'respiratory-failure':
    'Hypoxemia, hypercapnia, noninvasive support, mechanical ventilation, ARDS, weaning, and rescue therapies.',
  'shock-hemodynamics':
    'Recognize the shock type at the bedside, choose monitoring, and target support to the cause.',
  'fluid-resuscitation':
    'How fluid moves between compartments, how to resuscitate, and how to remove volume when patients are overloaded.',
  'sepsis-and-source-control':
    'Septic shock, source control, the antibiotic clock, and norepinephrine to a MAP of 65.',
  'aki-and-electrolytes':
    'Stage AKI, tell an under-filled kidney from an injured one, and treat the electrolyte emergency in front of you.',
  'acid-base-disorders':
    'A step-by-step method for any blood gas, with compensation formulas and practice cases.',
  'neuro-basics':
    'Coma, status epilepticus, alcohol withdrawal, and the first hours after cardiac arrest. Prognosis waits.',
  'gi-and-liver':
    'Upper GI bleeding, acute liver failure, cirrhosis, abdominal compartment syndrome, pancreatitis, and bowel ischemia.',
  'endocrine-emergencies':
    'DKA, hyperosmolar state, adrenal crisis, hypoglycemia, thyroid storm, and myxedema coma.',
  'bleeding-clots-and-reversal':
    'Transfusion thresholds, massive transfusion, HIT, and reversal of warfarin, dabigatran, and factor Xa inhibitors.',
  'cardiac-emergencies':
    'ACS, flash pulmonary edema, wide-complex tachycardia, hypertensive emergency, unstable AF, bradycardia, post-arrest care, and tamponade.',
  'oncologic-emergencies':
    'Tumor lysis, hypercalcemia, airway obstruction, SVC syndrome, cord compression, leukostasis, hyperviscosity, neutropenic fever, checkpoint and CAR-T toxicity, DIC, and more.',
  toxicology:
    'The unknown ingestion, toxidromes, sodium-channel toxicity, and acetaminophen. Poison Control: 1-800-222-1222.',
  'sedation-analgesia-and-delirium':
    'Treat pain first, keep sedation light by default, screen with CAM-ICU, and paralyze only for a stated reason.',
  'icu-procedures':
    'Central lines, arterial lines, thoracentesis, chest tubes, paracentesis, and lumbar puncture. (Intubation is in Airway Management.)',
  'prophylaxis-and-bundles':
    'DVT and stress-ulcer prophylaxis, VAP, CLABSI, and CAUTI prevention — and the daily check for lines and tubes that can come out.',
  nutrition:
    'When to start feeding, and why enteral comes before parenteral. Includes what to hold feeds for and the electrolytes to watch when calories start.',
  'goals-of-care':
    'How to lead a family meeting, discuss prognosis, and document code status and goals clearly.',
  pocus:
    'Five modules of adult point-of-care ultrasound, from basic views to advanced critical care echo.',
  simulators:
    'Live ventilator, ECMO, Impella, and right-heart catheter cases with an attending-style debrief.',
  'history-and-medicine': 'The people and breakthroughs behind modern critical care.',
}

const placedSlugs: readonly string[] = [
  ...curriculumTiers.flatMap((tier) => tier.slugs),
  ...skillsLabSlugs,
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
