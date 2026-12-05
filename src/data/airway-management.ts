import { airwayBedsideLessons } from './airway-bedside-lessons'
import type { TeachingLesson } from './teaching-page'

export interface AirwayLesson {
  slug: string
  title: string
  description: string
  /** Present on the video lessons. Reading lessons omit it. */
  youtubeId?: string
  youtubeTitle?: string
  content: string
}

export const airwayTopicSlug = 'airway-management'

const videoBySlug: Record<string, { youtubeId: string; youtubeTitle: string }> = {
  'anatomy-and-physiology-of-the-airway': {
    youtubeId: 'ffs7hN9psAc',
    youtubeTitle: 'Anatomy & Physiology of the Airway',
  },
  'airway-assessment': {
    youtubeId: 'RyGXTcSIgcU',
    youtubeTitle: 'Airway Assessment',
  },
  'indications-for-intubation': {
    youtubeId: 'oZr8S_ejbsI',
    youtubeTitle: 'Indications for Intubation',
  },
  'preoxygenation-and-apneic-oxygenation': {
    youtubeId: 'P5_2CDw9Paw',
    youtubeTitle: 'Preoxygenation & Apneic Oxygenation',
  },
  'rapid-sequence-intubation-and-medications': {
    youtubeId: 'xegQ40JLj4E',
    youtubeTitle: 'Rapid Sequence Intubation & Medications',
  },
  'equipment-selection-video-vs-direct-laryngoscopy': {
    youtubeId: 'qgPZiACpWC0',
    youtubeTitle: 'Video vs Direct Laryngoscopy',
  },
  'the-difficult-airway': {
    youtubeId: 'RSe-y90sK1s',
    youtubeTitle: 'The Difficult Airway',
  },
  'the-physiologically-difficult-airway': {
    youtubeId: 'tvlvaJLg064',
    youtubeTitle: 'The Physiologically Difficult Airway',
  },
}

function toAirwayLesson(lesson: TeachingLesson): AirwayLesson {
  const video = videoBySlug[lesson.slug]
  return {
    slug: lesson.slug,
    title: lesson.title,
    description: lesson.description,
    youtubeId: video?.youtubeId,
    youtubeTitle: video?.youtubeTitle,
    content: lesson.content,
  }
}

export const airwayLessons: AirwayLesson[] = airwayBedsideLessons.map(toAirwayLesson)

export const airwayTopicContent = `## What this hub is for

Apnea, a failed look, or a stoma. The decision is whether the patient can wait, how the lung is filled with oxygen, and what happens when the first plan fails.

## When you are here

- The patient is about to stop breathing, or already cannot.
- The mask, the view, the neck, or the blood pressure may fail.
- Blood or vomit will fill the larynx.
- There is a stoma and the mouth may not connect to the lungs.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Anatomy and physiology](/topics/airway-management/anatomy-and-physiology-of-the-airway) | You need the inlet, the cords, the membrane, and why shunt ignores oxygen |
| [Airway assessment](/topics/airway-management/airway-assessment) | You are predicting a failed mask, a failed tube, or a neck you cannot find |
| [Indications](/topics/airway-management/indications-for-intubation) | You are deciding whether to intubate |
| [Preoxygenation](/topics/airway-management/preoxygenation-and-apneic-oxygenation) | You are filling the lung before apnea |
| [Rapid sequence drugs](/topics/airway-management/rapid-sequence-intubation-and-medications) | You are about to give the induction drug and the blocker |
| [Video vs direct](/topics/airway-management/equipment-selection-video-vs-direct-laryngoscopy) | You are choosing the first look |
| [The difficult airway](/topics/airway-management/the-difficult-airway) | A look has failed |
| [The physiologically difficult airway](/topics/airway-management/the-physiologically-difficult-airway) | The anatomy is easy and the circulation may not survive |
| [Awake intubation](/topics/airway-management/awake-intubation) | Apnea itself is the danger |
| [Supraglottic rescue](/topics/airway-management/supraglottic-rescue) | You need oxygen more than another look |
| [Front-of-neck access](/topics/airway-management/front-of-neck-access) | You cannot intubate and cannot oxygenate |
| [The soiled airway](/topics/airway-management/the-soiled-airway) | Blood or vomit will fill the view |
| [The minute after the tube](/topics/airway-management/the-minute-after-the-tube) | The cuff is up and the waveform is the question |
| [Tracheostomy and laryngectomy](/topics/airway-management/tracheostomy-and-laryngectomy) | There is a stoma |

## The first moves

| Moment | What you do |
| --- | --- |
| Before drugs | Mark the cricothyroid membrane. Say which step will fail. |
| Filling the lung | Noninvasive ventilation when PREOXI applies: FiO2 100%, expiratory pressure at least 5 cm of water, inspiratory pressure at least 10 cm of water, respiratory rate at least 10 breaths per minute, from the start of preoxygenation until the initiation of laryngoscopy. A mask, if that is the method, is a nonrebreather or bag-mask device without manual ventilation, at the highest flow rate of oxygen available, at least 15 liters per minute. |
| Shock | The vasopressor from the order set is running before the induction drug. The order set sets the rate. |
| Failed look | A maximum of three attempts at intubation. A fourth attempt by a more experienced colleague is permissible. Then a second-generation supraglottic device, maximum three attempts. |
| No oxygen | Number 10 blade, a broad blade with the same width as the tracheal tube, coudé bougie, cuffed 6.0 mm tube. |
| Stoma | Laryngectomy: oxygen on the stoma only. |

## Drugs you will actually give

| Drug | Labeled dose | Do not |
| --- | --- | --- |
| Etomidate | Usual 0.3 mg/kg of body weight IV over 30 to 60 seconds (range 0.2 to 0.6) | Treat it as an analgesic. Geriatric patients may require reduced doses |
| Ketamine | IV 1 mg/kg to 4.5 mg/kg. Average 2 mg/kg produces 5 to 10 minutes of surgical anesthesia within 30 seconds. Give over 60 seconds | Give it rapidly. Rapid administration may result in respiratory depression and enhanced vasopressor response |
| Propofol | Most adults under 65 years classified ASA-PS I or II: 2 to 2.5 mg/kg. Most elderly, debilitated, or ASA-PS III or IV: approximately 1 to 1.5 mg/kg. Most adult cardiac patients: 0.5 to 1.5 mg/kg | Give 2 to 2.5 mg/kg to an elderly, debilitated, or ASA-PS III or IV patient |
| Rocuronium | Rapid sequence 0.6 to 1.2 mg/kg | Give it without a plan to ventilate or reverse |
| Succinylcholine | Adult average 0.6 mg/kg; optimum 0.3 to 1.1 mg/kg | Give it after the acute phase of major burns, multiple trauma, extensive denervation, or upper motor neuron injury. Risk usually peaks at 7 to 10 days after the injury |
| Sugammadex | 16 mg/kg approximately 3 minutes after a single rocuronium dose of 1.2 mg/kg, when reversal has to be immediate | Use that dose for vecuronium. The label has not studied it |

Topical anesthetic milligrams for an awake look, cuff volumes, and vasopressor rates are the order set and the package in your hand.

## Related

- [Respiratory Failure](/topics/respiratory-failure) once the tube is in the trachea.
- [Shock and Hemodynamics](/topics/shock-hemodynamics) when the danger is the blood pressure.
- [ICU Fundamentals](/topics/icu-fundamentals) for the first minutes and who to call.
`

export function getAirwayLessons(): AirwayLesson[] {
  return airwayLessons
}

export function getAirwayLessonBySlug(slug: string): AirwayLesson | undefined {
  return airwayLessons.find((lesson) => lesson.slug === slug)
}
