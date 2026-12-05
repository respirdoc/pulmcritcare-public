import { dailyChecklist, firstTenMinutes } from './icu-added-guides'
import { icuNewLessons } from './icu-new-lessons'
import {
  phasesOfCriticalCareManagementContent,
  phasesOfCriticalCareManagementReferences,
} from './phases-of-critical-care-management'
import {
  sickVsNotSickContent,
  sickVsNotSickReferences,
} from './sick-vs-not-sick'

export interface IcuFundamentalsSubtopic {
  slug: string
  title: string
  description: string
  content: string
  weight: number
  textbookReferences?: string
}

export const icuFundamentalsTopicSlug = 'icu-fundamentals'

export const icuFundamentalsSubtopics: IcuFundamentalsSubtopic[] = [
  firstTenMinutes,
  {
    slug: 'sick-vs-not-sick',
    title: 'Sick vs. Not Sick',
    description:
      'The doorway look: breathing, perfusion, and whether the patient needs rescue now.',
    content: sickVsNotSickContent,
    weight: 1,
    textbookReferences: sickVsNotSickReferences,
  },
  {
    slug: 'phases-of-critical-care-management',
    title: 'Phases of Critical Care Management',
    description:
      'Assess, resuscitate, stabilize, optimize, then take supports away when the indication has ended.',
    content: phasesOfCriticalCareManagementContent,
    weight: 2,
    textbookReferences: phasesOfCriticalCareManagementReferences,
  },
  dailyChecklist,
  ...icuNewLessons,
]

export function getIcuFundamentalsSubtopics(): IcuFundamentalsSubtopic[] {
  return [...icuFundamentalsSubtopics].sort((a, b) => a.weight - b.weight)
}

export function getIcuFundamentalsSubtopicBySlug(
  slug: string,
): IcuFundamentalsSubtopic | undefined {
  return icuFundamentalsSubtopics.find((subtopic) => subtopic.slug === slug)
}

export const icuFundamentalsTopicContent = `## What this hub is for

This is how to think on a night in the ICU, before an organ-system page. The decision is who needs you now, what you do in the room, what you say, and when you call for help.

The order set sets doses, alarm limits, and bundle cutoffs.

## When you are here

- A new admission, a rapid response, or a patient who looks worse than the note.
- The first minutes, before the differential is long.
- Rounds, when the presentation is a list of labs and not a plan.
- A handoff you are about to accept, or a quiet day that still needs the checklist.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [First 10 minutes](/topics/icu-fundamentals/first-10-minutes) | You are in the room and the story can wait |
| [Sick vs. Not Sick](/topics/icu-fundamentals/sick-vs-not-sick) | You need the doorway look |
| [Phases of Critical Care Management](/topics/icu-fundamentals/phases-of-critical-care-management) | You need to know which phase the day is in |
| [Daily checklist](/topics/icu-fundamentals/daily-icu-checklist) | The rescue is over and the day can still cause harm |
| [ICU presentation](/topics/icu-fundamentals/icu-presentation) | You are about to speak on rounds |
| [What the monitors are for](/topics/icu-fundamentals/what-the-monitors-are-for) | A number and the patient disagree |
| [When to escalate](/topics/icu-fundamentals/when-to-escalate) | The direction is wrong and you need help |
| [Admission and handoff](/topics/icu-fundamentals/admission-and-handoff) | You are accepting a patient or leaving one |

## The first hour

| Moment | What you do | Page |
| --- | --- | --- |
| Doorway | Decide rescue now, or a deliberate plan | [Sick vs. Not Sick](/topics/icu-fundamentals/sick-vs-not-sick) |
| In the room | Oxygen, a pressure, glucose, one sentence | [First 10 minutes](/topics/icu-fundamentals/first-10-minutes) |
| Getting worse | Call, stay, and name a backup | [When to escalate](/topics/icu-fundamentals/when-to-escalate) |
| After the rescue | Name the phase, then the next reassessment | [Phases](/topics/icu-fundamentals/phases-of-critical-care-management) |

## Related hubs

- [Airway Management](/topics/airway-management) when the look says the airway will not wait.
- [Respiratory Failure](/topics/respiratory-failure) when the problem is gas exchange or the ventilator.
- [Shock & Hemodynamics](/topics/shock-hemodynamics) when perfusion is the question after the doorway.
- [Sepsis](/topics/sepsis-and-source-control) when infection plus organ failure is the syndrome.
- [Goals of Care](/topics/goals-of-care) when code status is part of the handoff.

The order set and the antibiogram set the doses.`
