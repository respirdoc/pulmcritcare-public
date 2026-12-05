import { fluidBasics } from './fluid-basics'
import { fluidNewLessons } from './fluid-new-lessons'
import { hypovolemiaPlusEdemaContent } from './hypovolemia-plus-edema'

export interface FluidResuscitationSubtopic {
  slug: string
  title: string
  description: string
  content: string
  weight: number
  textbookReferences?: string
}

export const fluidResuscitationTopicSlug = 'fluid-resuscitation'

export const fluidResuscitationSubtopics: FluidResuscitationSubtopic[] = [
  ...fluidBasics,
  {
    slug: 'hypovolemia-plus-edema',
    title: 'Hypovolemia Plus Edema: Why the Usual Explanations Fall Short',
    description:
      'Underfilled and edematous: fluid left the vessels and the lymphatics are not bringing it back.',
    content: hypovolemiaPlusEdemaContent,
    weight: 10,
    textbookReferences: `## Related PulmCritCare Guides

- [Volume Status & VExUS](/topics/shock-hemodynamics/volume-status-vexus)
- [Shock States & Vasopressors](/topics/shock-hemodynamics/shock-states-vasopressors)
- [Shock & Hemodynamics](/topics/shock-hemodynamics)
`,
  },
  ...fluidNewLessons,
]

export function getFluidResuscitationSubtopics(): FluidResuscitationSubtopic[] {
  return [...fluidResuscitationSubtopics].sort((a, b) => a.weight - b.weight)
}

export function getFluidResuscitationSubtopicBySlug(
  slug: string,
): FluidResuscitationSubtopic | undefined {
  return fluidResuscitationSubtopics.find((subtopic) => subtopic.slug === slug)
}

export const fluidResuscitationTopicContent = `## What this hub is for

The next liter, and when to take fluid off. The decision follows the compartment you are filling and whether the patient can tolerate the volume.

## When you are here

- Someone is about to give a liter because the blood pressure is low.
- The patient is bleeding and the first order was crystalloid.
- Shock is over and the patient is edematous and hypoxemic.
- A maintenance infusion is still running in a patient who is eating.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Body water](/topics/fluid-resuscitation/body-water) | You need to know where a liter goes |
| [Crystalloid and albumin](/topics/fluid-resuscitation/crystalloid-and-albumin) | You are choosing the fluid |
| [Resuscitation and de-resuscitation](/topics/fluid-resuscitation/resuscitation-and-deresuscitation) | You are deciding the direction |
| [Responsiveness and tolerance](/topics/fluid-resuscitation/responsiveness-and-tolerance) | A bolus might raise output and flood the lungs. Which test depends on the breath and the monitor |
| [The next liter](/topics/fluid-resuscitation/the-next-liter) | The order is already written and you are not sure |
| [Hypovolemia plus edema](/topics/fluid-resuscitation/hypovolemia-plus-edema) | The patient looks empty and swollen |
| [Maintenance fluid](/topics/fluid-resuscitation/maintenance-fluid) | A drip is running and nobody owns it |
| [Blood is the resuscitation fluid](/topics/fluid-resuscitation/blood-is-the-resuscitation-fluid) | The patient is bleeding |
| [Taking fluid off](/topics/fluid-resuscitation/taking-fluid-off) | The rescue is over and the lungs are wet |

## The first moves

| Moment | What you do |
| --- | --- |
| Where a liter goes | In an average 70-kilogram man, total body water is about 42 liters. About 28 of those are intracellular. Extracellular fluid is about 14 liters. Interstitial fluid is more than three fourths of that. Plasma is almost one fourth, about 3 liters. |
| Sepsis-induced hypoperfusion or septic shock | At least 30 mL/kg of intravenous crystalloid within the first 3 hours, if the patient will tolerate it. Stop when the lungs are wet or the right ventricle is dilated. |
| Choosing the bag | Crystalloid is first-line. Balanced crystalloid is suggested instead of normal saline. Albumin comes after large volumes of crystalloid. There is no cutoff volume that makes albumin mandatory. |
| Large-volume paracentesis | If more than 5 L of ascites are removed, 6 to 8 g of albumin per liter removed. About 40 g after 5 L. About 64 g after 8 L. That dose is for paracentesis, not the opening liter of sepsis. |
| Bleeding with shock | Blood, not a crystalloid challenge. The order set sets the product ratio, the calcium replacement, and the temperature target. |
| After shock | If the patient is congested and the pressure can tolerate it, take fluid off. The order set sets the diuretic dose. Stop if perfusion falls. |

## Volumes you will quote

| Decision | What to use |
| --- | --- |
| Sepsis-induced hypoperfusion or septic shock, first 3 hours | At least 30 mL/kg of IV crystalloid. Weak recommendation, low-quality evidence |
| First-line fluid in sepsis or septic shock | Crystalloid. Strong recommendation, moderate quality of evidence |
| Balanced crystalloid instead of normal saline | Suggested. Weak recommendation, low quality of evidence |
| Albumin after large volumes of crystalloid | Suggested over crystalloid alone. No cutoff volume. Weak recommendation, moderate quality of evidence |
| Further fluid after the initial resuscitation | Dynamic measures over examination or static parameters alone. Weak recommendation, very low-quality evidence |
| Paracentesis of more than 5 L | 6 to 8 g of albumin per liter of ascites removed. AASLD 2021 practice guidance |
| Hemorrhagic shock | Blood. Product ratio, calcium, and temperature are the order set |
| Diuretic or ultrafiltration | The order set sets the dose and any start rule |

## Related

- [Shock and Hemodynamics](/topics/shock-hemodynamics) for the phenotype and the pressure drug.
- [Sepsis](/topics/sepsis-and-source-control) when infection is why you are considering fluid.
- [Bleeding and Clots](/topics/bleeding-clots-and-reversal) when the products and the reversal are the question.
- [ICU Fundamentals](/topics/icu-fundamentals) for the first minutes in the room.
`
