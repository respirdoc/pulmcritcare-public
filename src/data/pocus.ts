/**
 * Adult POCUS curriculum — topic hub → modules → lectures.
 * Adult patients only. Cardiac topics integrate Board Review – Echo materials.
 */
import { module1Topics } from './pocus/module1-fundamentals'
import { module2Topics } from './pocus/module2-core'
import { module3Topics } from './pocus/module3-advanced'
import { module4Topics } from './pocus/module4-integration'
import { pocusAddedLessons } from './pocus-added-lessons'
import { module5Topics } from './pocus/module5-critical-care-echo'

export interface PocusVideo {
  youtubeId: string
  title: string
}

export type PocusModuleId = 1 | 2 | 3 | 4 | 5

export interface PocusSubtopic {
  slug: string
  title: string
  shortTitle: string
  description: string
  content: string
  weight: number
  module: PocusModuleId
  moduleName: string
  textbookReferences?: string
  videos?: PocusVideo[]
}

export interface PocusModule {
  id: PocusModuleId
  slug: string
  name: string
  level: string
  description: string
}

export const pocusTopicSlug = 'pocus'

export const pocusModules: PocusModule[] = [
  {
    id: 1,
    slug: 'module-1-fundamentals',
    name: 'Fundamentals',
    level: 'Beginner – Build the Foundation',
    description:
      'History, physics, knobology, probe skills, image acquisition, and artifact recognition—the foundation every safe adult POCUS exam depends on. Five lectures.',
  },
  {
    id: 2,
    slug: 'module-2-core-diagnostic',
    name: 'Core Diagnostic Applications',
    level: 'Intermediate',
    description:
      'eFAST, FOCUS, lung, aorta, gallbladder, GU, DVT/IVC, soft tissue, ocular, and first-trimester obstetric POCUS for adult acute care. Ten lectures.',
  },
  {
    id: 3,
    slug: 'module-3-procedural-advanced',
    name: 'Procedural Guidance & Advanced Applications',
    level: 'Advanced',
    description:
      'Ultrasound-guided procedures, RUSH, BLUE protocol, advanced cardiac hemodynamics, and critical care GI applications. Six lectures.',
  },
  {
    id: 4,
    slug: 'module-4-integration',
    name: 'Integration, Pitfalls & Professional Growth',
    level: 'Advanced / Expert',
    description:
      'QA and medicolegal safety, real-world decision-making, training pathways, credentialing, emerging tools, and short lessons on diaphragm, airway, and gastric ultrasound plus a repeat scan after an intervention. Eight lectures.',
  },
  {
    id: 5,
    slug: 'module-5-advanced-critical-care-echo',
    name: 'Advanced Critical Care Echo',
    level: 'Board Review / Expert',
    description:
      'Board-oriented critical care echocardiography from High Yield notes: quantitative valvular assessment, diastolic function, tamponade, congenital disease, hemodynamics, M-mode, multiorgan ultrasound, devices, and prosthetic valves. Eighteen lectures.',
  },
]

export const pocusSubtopics: PocusSubtopic[] = [
  ...module1Topics,
  ...module2Topics,
  ...module3Topics,
  ...module4Topics,
  ...pocusAddedLessons,
  ...module5Topics,
].sort((a, b) => a.weight - b.weight)

export function getPocusSubtopics(): PocusSubtopic[] {
  return [...pocusSubtopics].sort((a, b) => a.weight - b.weight)
}

export function getPocusSubtopicBySlug(slug: string): PocusSubtopic | undefined {
  return pocusSubtopics.find((s) => s.slug === slug)
}

export function getPocusSubtopicsByModule(moduleId: PocusModuleId): PocusSubtopic[] {
  return getPocusSubtopics().filter((s) => s.module === moduleId)
}

export function getPocusModuleBySlug(slug: string): PocusModule | undefined {
  return pocusModules.find((m) => m.slug === slug)
}

export function getPocusModuleById(id: PocusModuleId): PocusModule | undefined {
  return pocusModules.find((m) => m.id === id)
}

export const pocusTopicContent = `## Point-of-Care Ultrasound (POCUS)

> **Under construction.** This adult POCUS curriculum is live and actively expanding—lectures, images, and questions will continue to grow. Use it as a bedside teaching resource while we refine content.

A bedside-first **adult** curriculum for emergency medicine, internal medicine, critical care, pulmonology, and family medicine — residents, medical students, and nurse practitioners/APPs.

This series is organized into **five modules**. Open a module to see its lectures. Core modules include step-by-step technique, teaching figures, educational videos, clinical integration, pearls, and **self-assessment questions** where available.

### How to progress

1. **Module 1 – Fundamentals** if you are new to ultrasound or need a physics/knobology refresher.
2. **Module 2 – Core Diagnostic Applications** for the exams you will use daily (eFAST, FOCUS, lung, aorta, and more).
3. **Module 3 – Procedural & Advanced** once windows are reliable — procedures, RUSH, BLUE, advanced cardiac.
4. **Module 4 – Integration & Growth** for QA, teaching, credentialing, and emerging tools.
5. **Module 5 – Advanced Critical Care Echo** for board-level valvular, diastolic, congenital, hemodynamic, and device echo review.

### Scope

**Adult patients only.** Pediatric pathology is excluded. Respiratory and critical care relevance is emphasized throughout.

### Cardiac board integration

FOCUS, RUSH, advanced cardiac lectures, and **Module 5 (Advanced Critical Care Echo)** incorporate high-yield facts and ASE-aligned concepts from the author’s personal **Board Review – Echo / High Yield** materials.

Choose a module below to begin.`
