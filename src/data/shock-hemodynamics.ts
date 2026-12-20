import { acuteRvFailureContent } from './acute-rv-failure'
import { volumeStatusVexusContent } from './volume-status-vexus'
import { shockStatesVasopressorsContent } from './shock-states-vasopressors'
import { modernHemodynamicFrameworkContent } from './modern-hemodynamic-framework'
import { shockNewLessons } from './shock-new-lessons'

export interface ShockSubtopic {
  slug: string
  title: string
  description: string
  content: string
  weight: number
  textbookReferences?: string
}

export const shockHemodynamicsTopicSlug = 'shock-hemodynamics'

export const shockSubtopics: ShockSubtopic[] = [
  {
    slug: 'shock-states-vasopressors',
    title: 'Shock States & Vasopressors',
    description:
      'Pump, pipes, tank, or obstruction, then the vasopressor class. Norepinephrine is first-line in septic shock. The order set sets the rate.',
    content: shockStatesVasopressorsContent,
    weight: 1,
    textbookReferences: `## Related Textbook & Guideline Anchors

- Surviving Sepsis Campaign guidance on septic shock resuscitation and norepinephrine as first-line vasopressor (use current SSC iteration at your institution).
- AHA/ACC and SCAI literature on cardiogenic shock staging and temporary MCS pathways.
- ASE critical care echocardiography concepts for bedside cardiac ultrasound.
- [Chapter on Shock and Hemodynamic Support](https://accessmedicine.mhmedical.com/book.aspx?bookid=1944) (Critical Care — Oropello et al.)
- [Principles of Critical Care](https://accessmedicine.mhmedical.com/book.aspx?bookid=1340) (Hall et al.) — shock and vasoactive therapy chapters

## Related PulmCritCare Guides

- [Beyond Classic Shock Types](/topics/shock-hemodynamics/modern-hemodynamic-framework)
- [Acute RV Failure](/topics/shock-hemodynamics/acute-rv-failure)
- [Volume Status & VExUS](/topics/shock-hemodynamics/volume-status-vexus)
- [POCUS curriculum](/topics/pocus)
`,
  },
  {
    slug: 'modern-hemodynamic-framework',
    title: 'Beyond Classic Shock Types',
    description:
      'After the four labels: stroke volume, congestion, capillary refill, and whether the last change moved perfusion.',
    content: modernHemodynamicFrameworkContent,
    weight: 2,
    textbookReferences: `## Anchor Teaching & Tools

- Ross Prager. Bedside shock language beyond the four classic types. [X post, 23 Sep 2026](https://x.com/ross_prager/status/2102776561686467011).
- [ShockCalcs](https://www.shockcalcs.com/) — calculators, theory/practice notes, and hemodynamic simulator.
- Hernández G, et al. Effect of a Resuscitation Strategy Targeting Peripheral Perfusion Status vs Serum Lactate on 28-Day Mortality (ANDROMEDA-SHOCK). *JAMA.* 2019.
- Beaubien-Souligny W, et al. [Development of the VExUS grading system](https://doi.org/10.1186/s13089-020-00163-w). *Ultrasound J.* 2020;12:16.
- Ince C. Hemodynamic coherence and the aims of fluid resuscitation. Reviews in the microcirculation / intensive-care physiology literature.

## Related PulmCritCare Guides

- [Shock States & Vasopressors](/topics/shock-hemodynamics/shock-states-vasopressors)
- [Volume Status & VExUS](/topics/shock-hemodynamics/volume-status-vexus)
- [Acute RV Failure](/topics/shock-hemodynamics/acute-rv-failure)
- [RHC simulator](/topics/simulators/rhc)
`,
  },
  {
    slug: 'acute-rv-failure',
    title: 'Acute RV Failure',
    description:
      'A dilated right ventricle, septal shift, and full veins. Do not bolus congestion. The order set sets the rates.',
    content: acuteRvFailureContent,
    weight: 3,
    textbookReferences: `## Primary Source

- Dodi AE, Jacobs M. [Acute Right Ventricular Failure in the Medical ICU](https://doi.org/10.1007/s00408-025-00862-y). *Lung.* 2025;203:107. Open Access (CC BY 4.0).

## Related Textbook Chapters

- [Chapter on Shock and Hemodynamic Support](https://accessmedicine.mhmedical.com/book.aspx?bookid=1944) (Critical Care — Oropello et al.)
- [Chapter on Pulmonary Hypertension / Right Heart](https://accessmedicine.mhmedical.com/book.aspx?bookid=1340) (Principles of Critical Care — Hall et al.)`,
  },
  {
    slug: 'volume-status-vexus',
    title: 'Volume Status & VExUS',
    description:
      'VExUS grades 0 to 3. Grade 3 is a vena cava of at least 2 cm plus two severe venous Doppler patterns.',
    content: volumeStatusVexusContent,
    weight: 4,
    textbookReferences: `## Key Journal Articles

- Beaubien-Souligny W, et al. [Development of the VExUS grading system](https://doi.org/10.1186/s13089-020-00163-w). *Ultrasound J.* 2020;12:16. (Open Access)
- Chin WV, et al. [VExUS mini-review and practical guide](https://doi.org/10.5492/wjccm.v14.i2.101708). *World J Crit Care Med.* 2025;14(2):101708. (Open Access)
- Assavapokee T, et al. [Decoding VExUS practical guide](https://doi.org/10.1186/s13089-024-00396-z). *Ultrasound J.* 2024;16:48. (Open Access)`,
  },
  ...shockNewLessons,
]

export function getShockSubtopics(): ShockSubtopic[] {
  return [...shockSubtopics].sort((a, b) => a.weight - b.weight)
}

export function getShockSubtopicBySlug(slug: string): ShockSubtopic | undefined {
  return shockSubtopics.find((subtopic) => subtopic.slug === slug)
}

export const shockHemodynamicsTopicContent = `## What this hub is for

Perfusion is failing. The decision is which kind of shock this is, what you do in the first minutes, and which drug class matches that picture.

## When you are here

- The patient is cold, mottled, confused, or oliguric, whether or not the pressure looks familiar.
- You are choosing a vasopressor or an inotrope.
- The lungs are wet and the pressure is low, or the lungs are clear and the right heart is failing.
- A ventilated patient crashes and you are thinking about obstruction.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Shock states and vasopressors](/topics/shock-hemodynamics/shock-states-vasopressors) | You need the four pictures and the drug classes |
| [Beyond classic shock types](/topics/shock-hemodynamics/modern-hemodynamic-framework) | The four labels are not enough |
| [Acute RV failure](/topics/shock-hemodynamics/acute-rv-failure) | The right heart is the pump that is failing |
| [Volume status and VExUS](/topics/shock-hemodynamics/volume-status-vexus) | You are asking if the veins are congested |
| [Obstructive shock](/topics/shock-hemodynamics/obstructive-shock) | Something is blocking flow |
| [Cardiogenic shock before mechanical support](/topics/shock-hemodynamics/cardiogenic-shock-before-mechanical-support) | The left heart is failing and a device is not here yet |
| [Perfusion, not the blood pressure](/topics/shock-hemodynamics/perfusion-not-the-blood-pressure) | The number and the patient disagree |
| [Anaphylaxis](/topics/shock-hemodynamics/anaphylaxis) | A trigger just caused flush, wheeze, or collapse |
| [Clinical ECMO](/topics/shock-hemodynamics/clinical-ecmo) | The lung or the circulation has failed conventional care and an ECMO circuit is the question |
| [Mechanical circulatory support](/topics/shock-hemodynamics/mechanical-circulatory-support) | Cardiogenic shock may need a balloon, a microaxial pump, or VA-ECMO |

## The first moves

| Moment | What you do |
| --- | --- |
| Undifferentiated | Name pump, pipes, tank, or obstruction. |
| Sudden crash on the ventilator | Disconnect if breath stacking is possible. Then look for tension, tamponade, and clot. Do not intubate tamponade as the opening move. |
| Cold and wet | Do not give a liter to a congested heart. The order set sets the vasopressor and inotrope rates. The shock team chooses the device. |
| Septic shock on vasopressors | Initial target mean arterial pressure is 65 mm Hg over higher targets. Guide resuscitation to decrease an elevated lactate. Capillary refill time is an adjunct. |
| A drug, food, or transfusion just went in | Stop the trigger. Epinephrine intramuscularly into the anterolateral thigh: 0.01 mg/kg of body weight, to a maximum of 0.5 mg. Teenagers and adults: 0.5 mg (0.5 mL of 1 mg/mL). Repeat every 5 to 15 minutes if symptoms are refractory. |

## Targets and the first drug

| Decision | What to use |
| --- | --- |
| Initial mean arterial pressure in septic shock on vasopressors | 65 mm Hg over higher targets. Strong recommendation, moderate-quality evidence |
| Elevated lactate | Guide resuscitation to decrease serum lactate. Weak recommendation, low-quality evidence |
| Capillary refill | Use it to guide resuscitation as an adjunct. Weak recommendation, low-quality evidence |
| First vasopressor in septic shock | Norepinephrine over other vasopressors. Strong recommendation. High quality evidence versus dopamine. Moderate-quality evidence versus vasopressin. Low-quality evidence versus epinephrine. Low-quality evidence versus selepressin. Very low-quality evidence versus angiotensin II |
| Anaphylaxis, first dose | Intramuscular epinephrine, anterolateral thigh. 0.01 mg/kg to a maximum of 0.5 mg. Teenagers and adults 0.5 mg. World Allergy Organization 2020 guidance |

The order set sets vasopressor rates, inotrope rates, and any later epinephrine infusion. Intravenous epinephrine is not the initial treatment of anaphylaxis.

## Related

- [Fluid Resuscitation](/topics/fluid-resuscitation) when the question is the next liter.
- [Responsiveness and tolerance](/topics/fluid-resuscitation/responsiveness-and-tolerance) when you are choosing a preload responsiveness test.
- [Sepsis](/topics/sepsis-and-source-control) when infection is the vasodilated picture.
- [Respiratory Failure](/topics/respiratory-failure) when the ventilator is part of the crash.
- [ICU Fundamentals](/topics/icu-fundamentals) for the call and the first minutes.
`
