import { respiratoryFailureOverviewContent } from './respiratory-failure-overview'
import { ventilatorManagementContent } from './ventilator-management'
import { ventilatorWaveformsContent } from './ventilator-waveforms'
import { respiratoryNewGuides } from './respiratory-new-guides'
import { respiratoryNewGuidesB } from './respiratory-new-guides-b'
import { respiratoryAddedLessons } from './respiratory-added-lessons'
import { ventilationPhysiologyModesLesson } from './ventilation-physiology-modes'
import { drivingPressureTranspulmonaryLesson } from './driving-pressure-transpulmonary'

export interface RespiratoryFailureSubtopic {
  slug: string
  title: string
  description: string
  content: string
  weight: number
  textbookReferences?: string
  /** When true, shown with an Under construction badge (placeholder / draft guide). */
  underConstruction?: boolean
}

export const respiratoryFailureTopicSlug = 'respiratory-failure'

const respiratoryGuides = { ...respiratoryNewGuides, ...respiratoryNewGuidesB }

function filled(
  slug: keyof typeof respiratoryGuides,
  weight: number,
): RespiratoryFailureSubtopic {
  const guide = respiratoryGuides[slug]
  return {
    slug,
    title: guide.title,
    description: guide.description,
    content: guide.content,
    weight,
  }
}

export const respiratoryFailureSubtopics: RespiratoryFailureSubtopic[] = [
  {
    slug: 'respiratory-failure-overview',
    title: 'Respiratory Failure: Types, Causes & Pathophysiology',
    description:
      'Oxygen failure, ventilation failure, or both. The A-a gradient sorts a normal lung from an abnormal one.',
    content: respiratoryFailureOverviewContent,
    weight: 1,
    textbookReferences: `## Related Textbook Anchors

- West’s *Respiratory Physiology* — gas exchange, V/Q, diffusion, and hypoxemia mechanisms.
- Critical care and pulmonary textbooks (AccessMedicine) chapters on respiratory failure, ARDS, and COPD exacerbations.
- ARDS Definition Task Force / Berlin definition literature for hypoxemic failure severity framing.
- ATS/ERS statements on COPD and noninvasive ventilation indications (use current institutional versions).

## Related PulmCritCare Guides

- [Ventilator Management](/topics/respiratory-failure/ventilator-management)
- [Ventilator Waveforms](/topics/respiratory-failure/ventilator-waveforms)
- [Acid-Base Disorders](/topics/acid-base-disorders)
- [Shock States & Vasopressors](/topics/shock-hemodynamics/shock-states-vasopressors)
- [POCUS](/topics/pocus)
`,
  },
  filled('approach-to-acute-respiratory-failure-icu', 2),
  filled('hypoxemic-respiratory-failure-management', 3),
  filled('hypercapnic-respiratory-failure-management', 4),
  filled('noninvasive-ventilation-icu', 5),
  filled('initiating-mechanical-ventilation', 6),
  ventilationPhysiologyModesLesson,
  drivingPressureTranspulmonaryLesson,
  {
    slug: 'ventilator-management',
    title: 'Ventilator Management',
    description:
      'ARDSNet tidal volume is 6 ml per kilogram of predicted body weight. Plateau is no more than 30 cm of water.',
    content: ventilatorManagementContent,
    weight: 7,
  },
  {
    slug: 'ventilator-waveforms',
    title: 'Ventilator Waveforms',
    description:
      'Peak versus plateau, and expiratory flow that never returns to zero.',
    content: ventilatorWaveformsContent,
    weight: 8,
  },
  filled('ards-management-icu', 9),
  filled('ventilator-troubleshooting', 10),
  filled('weaning-and-extubation', 11),
  filled('complications-mechanical-ventilation', 12),
  filled('special-situations-respiratory-failure', 13),
  filled('advanced-rescue-therapies', 14),
  filled('respiratory-failure-cases-icu', 15),
  ...respiratoryAddedLessons,
]

export function getRespiratoryFailureSubtopics(): RespiratoryFailureSubtopic[] {
  return [...respiratoryFailureSubtopics].sort((a, b) => a.weight - b.weight)
}

export function getRespiratoryFailureSubtopicBySlug(
  slug: string,
): RespiratoryFailureSubtopic | undefined {
  return respiratoryFailureSubtopics.find((s) => s.slug === slug)
}

export const respiratoryFailureTopicContent = `## What this hub is for

Breathing is failing, and then the ventilator is on. The decision is oxygen now, whether a mask is safe, and what the first ventilator orders are.

## When you are here

- A patient is hypoxemic, hypercapnic, or tiring.
- You are starting noninvasive ventilation or deciding it has failed.
- You just intubated and the ventilator is still on a default.
- A ventilated patient suddenly worsens.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Overview](/topics/respiratory-failure/respiratory-failure-overview) | You need the mechanisms of hypoxemia and hypercapnia |
| [First 30 minutes](/topics/respiratory-failure/approach-to-acute-respiratory-failure-icu) | You are in the room |
| [Hypoxemic failure](/topics/respiratory-failure/hypoxemic-respiratory-failure-management) | Oxygen is the problem |
| [Hypercapnic failure](/topics/respiratory-failure/hypercapnic-respiratory-failure-management) | Ventilation is the problem |
| [Noninvasive ventilation](/topics/respiratory-failure/noninvasive-ventilation-icu) | A mask might work |
| [First ventilator orders](/topics/respiratory-failure/initiating-mechanical-ventilation) | The tube just went in |
| [Physiology and modes](/topics/respiratory-failure/ventilation-physiology-and-modes) | You need the breath cycle and a brand-neutral mode name |
| [Driving pressure and transpulmonary pressure](/topics/respiratory-failure/driving-pressure-vs-transpulmonary-pressure) | The airway number and the lung number are not the same |
| [Ventilator management](/topics/respiratory-failure/ventilator-management) | You need the ARDSNet volume and the plateau limit |
| [Ventilator waveforms](/topics/respiratory-failure/ventilator-waveforms) | The scalars are the question |
| [ARDS](/topics/respiratory-failure/ards-management-icu) | The lungs are stiff and wet |
| [Ventilator troubleshooting](/topics/respiratory-failure/ventilator-troubleshooting) | Something just changed |
| [Weaning](/topics/respiratory-failure/weaning-and-extubation) | You might take the tube out |
| [Ventilator harm](/topics/respiratory-failure/complications-mechanical-ventilation) | The ventilator is part of the injury |
| [Special populations](/topics/respiratory-failure/special-situations-respiratory-failure) | Obesity, weakness, or the postoperative patient |
| [Rescue therapies](/topics/respiratory-failure/advanced-rescue-therapies) | Lung-protective ventilation is not enough |
| [Cases](/topics/respiratory-failure/respiratory-failure-cases-icu) | You want the next move under a clock |
| [Pulmonary embolism](/topics/respiratory-failure/pulmonary-embolism) | Clot is on the list |
| [Pneumothorax and pleural effusion](/topics/respiratory-failure/pneumothorax-and-pleural-effusion) | Air or fluid is in the pleura |
| [Massive hemoptysis](/topics/respiratory-failure/massive-hemoptysis) | Blood is filling the airway |
| [When to call bronchoscopy](/topics/respiratory-failure/when-to-call-bronchoscopy) | The scope can see and change the problem |

## The first moves

| Moment | What you do |
| --- | --- |
| In the room | Oxygen now. Name hypoxemia, hypercapnia, or both. |
| High-flow for pneumonia | ROX is SpO2/FiO2 divided by respiratory rate. After 12 hours, the best cutoff was 4.88. |
| A mask | Awake, protecting the airway, and a reason you expect to turn. The order set sets the pressures. Stop if the pH is falling, the patient is tiring, or the patient is vomiting. |
| After the tube | Men: 50 + 0.91 × (cm − 152.4). Women: 45.5 + 0.91 × (cm − 152.4). Initial tidal volume 6 ml per kilogram. Plateau pressure no more than 30 cm of water. |
| Sudden crisis | Displacement, obstruction, pneumothorax, equipment, stacked breaths. |
| Severe hypoxemia on the ventilator | Prone if PaO2/FiO2 is less than 150 mm Hg, FiO2 is at least 0.6, PEEP is at least 5 cm of water, and tidal volume is close to 6 ml/kg. Sessions of at least 16 hours. |

## Numbers you will quote

| Decision | What to use |
| --- | --- |
| Initial tidal volume | 6 ml per kilogram of predicted body weight. Mortality before discharge home, breathing without assistance, 31.0% vs 39.8% (P = 0.007) |
| Plateau pressure | No more than 30 cm of water. Step down by 1 ml/kg to a minimum of 4 |
| Berlin mild | 200 mm Hg < PaO2/FiO2 ≤ 300, PEEP or CPAP ≥ 5 cm H2O |
| Berlin moderate | 100 mm Hg < PaO2/FiO2 ≤ 200, PEEP ≥ 5 |
| Berlin severe | PaO2/FiO2 ≤ 100, PEEP ≥ 5 |
| Prone positioning | PaO2/FiO2 < 150 mm Hg, FiO2 ≥ 0.6, PEEP ≥ 5, tidal volume close to 6 ml/kg, sessions of at least 16 hours. 28-day mortality 16.0% vs 32.8% |
| ROX index | SpO2/FiO2 divided by respiratory rate. Best cutoff 4.88 after 12 hours of high-flow in pneumonia |
| Weaning ratio | Frequency divided by tidal volume in liters. Isopleth of 100 breaths per minute per liter |
| Head of the bed | 30 to 45 degrees unless medically contraindicated. Quality of Evidence: LOW |
| Primary spontaneous pneumothorax, minimally symptomatic | Conservative management can be considered regardless of size. Conditional – by consensus |
| Mask pressures, ventilator rate, PEEP/FiO2 pairs, anticoagulant dose | The order set sets those numbers |

## Related

- [Airway Management](/topics/airway-management) when the tube is the problem.
- [Shock and Hemodynamics](/topics/shock-hemodynamics) when positive pressure drops the blood pressure.
- [Acid-Base Disorders](/topics/acid-base-disorders) when the gas is a ventilation question.
- [ICU Fundamentals](/topics/icu-fundamentals) for the first minutes and who to call.
`
