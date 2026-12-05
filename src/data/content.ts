export interface TopicVideo {
  section: string
  youtubeId: string
  title: string
}

import { acidBaseDisordersContent } from './acid-base-disorders'
import { airwayTopicContent } from './airway-management'
import { fluidResuscitationTopicContent } from './fluid-resuscitation'
import { icuFundamentalsTopicContent } from './icu-fundamentals'
import { pocusTopicContent } from './pocus'
import { respiratoryFailureTopicContent } from './respiratory-failure'
import { shockHemodynamicsTopicContent } from './shock-hemodynamics'

export interface Topic {
  slug: string
  title: string
  description: string
  weight: number
  content: string
  textbookReferences?: string
  videos?: TopicVideo[]
  /** Shows amber "Under construction" chip on Topics cards */
  underConstruction?: boolean
}

export interface Resource {
  name: string
  url: string
  description: string
}

export interface LearningToolGroup {
  id: string
  title: string
  note?: string
  tools: Resource[]
}

export const siteConfig = {
  name: 'PulmCritCare',
  tagline: 'Pulmonary & Critical Care Medicine',
  description:
    'Information and resources on the latest treatments, technologies, and research in critical care medicine — written for medical residents and new nurse practitioners.',
  audience: 'Medical residents, new nurse practitioners, and ICU clinicians',
  contactEmail: 'breathe@pulmcritcare.com',
  copyright: '© Copyright 2026 PulmCritCare. All Rights Reserved.',
}

export const topics: Topic[] = [
  {
    slug: 'icu-fundamentals',
    title: 'ICU Fundamentals',
    description:
      'Foundational frameworks for ICU thinking—phased management, iterative reassessment, and safe de-escalation across critical illness.',
    weight: 1,
    content: icuFundamentalsTopicContent,
  },
  {
    slug: 'acid-base-disorders',
    title: 'Acid-Base Disorders',
    description:
      'A structured approach to diagnosing and managing acid-base disturbances in the ICU, with compensation formulas and linked practice cases.',
    weight: 2,
    content: acidBaseDisordersContent,
  },
  {
    slug: 'airway-management',
    title: 'Airway Management',
    description:
      'Assessment, intubation, and difficult-airway strategies for critically ill patients.',
    weight: 3,
    content: airwayTopicContent,
    textbookReferences: `## Textbook References

- [Chapter 17: Airway Management / The Difficult Airway](https://accessmedicine.mhmedical.com/content.aspx?bookid=1944&sectionid=143516626)
- [Chapter 2: Resuscitation and Stabilization](https://accessmedicine.mhmedical.com/content.aspx?bookid=1944&sectionid=143515474)
- [Chapter 97: Airway Management in the Critically Ill Patient](https://accessmedicine.mhmedical.com/content.aspx?bookid=1944&sectionid=143522640)
- [Chapter 49: Upper Airway Obstruction in Adults](https://accessmedicine.mhmedical.com/content.aspx?bookid=1344&sectionid=81189315)`,
  },
  {
    slug: 'pocus',
    title: 'POCUS',
    description:
      'Adult point-of-care ultrasound: five modules from fundamentals through advanced critical care echo, with thorough lectures and self-assessment. Under construction—content is expanding.',
    weight: 4,
    content: pocusTopicContent,
    underConstruction: true,
  },
  {
    slug: 'respiratory-failure',
    title: 'Respiratory Failure',
    description:
      'Full ICU respiratory failure curriculum map: pathophysiology, NIV, mechanical ventilation, ARDS, weaning, rescue therapies, and cases. Several guides are under construction.',
    weight: 5,
    content: respiratoryFailureTopicContent,
  },
  {
    slug: 'shock-hemodynamics',
    title: 'Shock & Hemodynamics',
    description:
      'Bedside assessment and MICU management of shock and hemodynamics — phenotype recognition, monitoring, and targeted support strategies.',
    weight: 6,
    content: shockHemodynamicsTopicContent,
  },
  {
    slug: 'fluid-resuscitation',
    title: 'Fluid Resuscitation / Volume Management',
    description:
      'Fluid distribution, resuscitation strategy, and volume management when patients are hypovolemic, overloaded, or both — including interstitial and lymphatic return.',
    weight: 7,
    content: fluidResuscitationTopicContent,
  },
  {
    slug: 'history-and-medicine',
    title: 'History and Medicine',
    description:
      'Explore the stories, pioneers, and turning points that shaped modern medicine and critical care.',
    weight: 8,
    content: `## History and Medicine

Medicine did not arrive fully formed. Every specialty we practice today — including critical care — emerged from wartime crises, epidemics, technological breakthroughs, and the persistence of clinicians willing to rethink what was possible.

This section collects long-form articles on the history of medicine, with a focus on the people, places, and innovations that shaped how we care for the sickest patients. Each article stands on its own, but together they trace how organized critical care grew from Nightingale’s wards to the modern ICU.

Browse the articles below to begin.`,
  },

  {
    slug: 'simulators',
    title: 'Simulators',
    description:
      'Bedside trainers for ECMO, Impella, right-heart catheterization, and mechanical ventilation — live consoles, continuous physiology, and structured debrief. Under construction—cases and features are expanding.',
    weight: 9,
    underConstruction: true,
    content: `## Simulators

Live interactive training for ECMO, Impella, right-heart catheterization, and mechanical ventilation. Under construction—the labs are live and still expanding.

### Launch

**[Open the simulators →](/topics/simulators)**

### What's included

| Simulator | Focus |
| --- | --- |
| **ECMO** | VV, VA, Avalon, and hybrid V-AV / V-VA. Drainage, recirculation, Hoffman-clamp splits, and membrane failure. |
| **Impella** | P-levels, placement signal, suction, purge, hemolysis, RV unmask, HIT, and ECMELLA. |
| **RHC** | Swan-Ganz waveforms, CPO and PAPi, pre- versus post-capillary PH, and catheter pitfalls. |
| **Ventilator** | Modes, airway pressures, waveforms, asynchrony, auto-PEEP, leaks, tension physiology, and abdominal compartment syndrome. |
`,
  },
]

export const resources: Resource[] = [
  {
    name: 'EMCrit',
    url: 'https://emcrit.org/',
    description:
      'A leading blog and podcast by Scott Weingart, focusing on ED critical care, including resuscitation, airway management, and trauma.',
  },
  {
    name: 'PulmCCM',
    url: 'https://www.pulmccm.org/',
    description:
      'Case discussions, literature reviews, and practical advice for pulmonary and critical care.',
  },
  {
    name: 'REBEL EM',
    url: 'https://rebelem.com/',
    description:
      'Evidence-based reviews and clinical pearls popular among emergency physicians.',
  },
  {
    name: 'ALiEM',
    url: 'https://www.aliem.com/',
    description:
      'Academic Life in Emergency Medicine offers educational modules with a focus on teaching resources.',
  },
  {
    name: 'Critical Care Reviews',
    url: 'http://www.criticalcarereviews.com/',
    description: 'Weekly newsletters summarizing top critical care publications.',
  },
  {
    name: 'LITFL',
    url: 'http://lifeinthefastlane.com/ccc/',
    description:
      'Life in the Fast Lane offers a rapid reference for critical care topics in a succinct, outline format.',
  },
  {
    name: 'Surviving Sepsis',
    url: 'http://www.survivingsepsis.org/',
    description:
      'Sepsis guidelines, care bundles, and quality improvement tools, published by SCCM and ESICM.',
  },
  {
    name: 'ARDSNet',
    url: 'http://www.ardsnet.org/',
    description:
      'Dedicated to acute respiratory distress syndrome (ARDS), offering ventilator management protocols.',
  },
  {
    name: 'ICU One Pager',
    url: 'https://onepagericu.com/',
    description:
      'One-page distillations of critical care topics covering ventilator alarms, lobar collapse, ECMO fundamentals, and more.',
  },
  {
    name: 'Critical Care',
    url: 'https://accessmedicine.mhmedical.com/book.aspx?bookid=1944',
    description:
      'Textbook reference: Critical Care — John Oropello, Stephen Pastores, Vladimir Kvetan.',
  },
  {
    name: 'Principles of Critical Care',
    url: 'https://accessmedicine.mhmedical.com/book.aspx?bookid=1340',
    description:
      'Textbook reference: Principles of Critical Care — Jesse Hall, Gregory Schmidt, John Kress.',
  },
]

/** Echo, ECG, and bedside teaching tools. Sentences follow each tool's own page. */
export const learningToolGroups: LearningToolGroup[] = [
  {
    id: 'echo-pocus',
    title: 'Echo / POCUS',
    tools: [
      {
        name: 'Intro2Echo',
        url: 'https://intro2echo.com',
        description:
          'An illustrated, interactive guide to echocardiography, from ultrasound physics and the standard views through cardiac physiology and disease.',
      },
      {
        name: 'Pulmonary POCUS',
        url: 'https://www.pulmonarypocus.com',
        description:
          'Free interactive POCUS and critical care echo simulators from the Pulmonary POCUS team, including Doppler labs, M-mode and VExUS practice, and CCEXAM board review.',
      },
      {
        name: 'Phone CP SIM',
        url: 'https://www.pulmonarypocus.com/phone-cp-sim',
        description:
          'A Pulmonary POCUS echo physics lab for color and spectral Doppler: an apical four-chamber view where color shows direction and speed across an area, and PW and CW turn one line into a velocity-time spectrum.',
      },
      {
        name: 'Advanced Cardiac Imaging: Echocardiography',
        url: 'https://www.edx.org/learn/medicine/the-university-of-hong-kong-advanced-cardiac-imaging-echocardiography-echo',
        description:
          'A University of Hong Kong edX course on echocardiography essentials, taught with short videos, downloadable cases, and web forums.',
      },
    ],
  },
  {
    id: 'ecg-rhythm',
    title: 'ECG / rhythm',
    tools: [
      {
        name: 'Dipole ECG',
        url: 'https://dipoleecg.com/',
        description:
          'An interactive atlas of the electrocardiogram that shows activation moving through the heart while the twelve leads draw themselves, built by Talal Warsi.',
      },
      {
        name: 'Perpetua Pulse',
        url: 'https://pulsepoint.perpetuaheart.com/',
        description:
          'A visual guide to electrophysiology from Adarsh Balaji, MD, with synchronized cardiac activation, ECGs and electrograms, and a generic device interrogation trainer.',
      },
      {
        name: 'Learn PVCs',
        url: 'https://www.learnpvcs.com',
        description:
          'An interactive lab for premature ventricular contraction localization, with 3D cardiac anatomy, schematic 12-lead ECGs, and scored practice cases, created by Dr. Abhiram Challa.',
      },
      {
        name: 'SimVT',
        url: 'https://simvt.vercel.app',
        description:
          'An interactive 3D heart for learning ventricular tachycardia localisation, with 18 origin sites, a simulated wavefront, a synced 12-lead ECG, and guideline-based management, created by Arun Mahtani as a teaching tool and not for clinical use.',
      },
    ],
  },
  {
    id: 'simulators',
    title: 'Simulators / hemodynamics',
    tools: [
      {
        name: 'MV-Ed Ventilator Simulator',
        url: 'https://simulator.themvedproject.com/?embed=1&version=v3&scenario=custom&mode=vc&view=curriculum&case=case-33',
        description:
          'A ventilator simulator from The MV-Ed Project, whose site describes itself as free mechanical ventilation education.',
      },
      {
        name: 'MV-Ed Simulator Tutorials',
        url: 'https://simulator.themvedproject.com/tutorials',
        description:
          'Tutorials in the MV-Ed Ventilator Simulator. Patient-Ventilator Interactions covers learning normal waveforms, identifying respiratory effort, a systematic approach, and abnormal interactions.',
      },
      {
        name: 'Vent Lab',
        url: 'https://www.boardsidereviews.com/vent-lab.html',
        description:
          'A free mechanical ventilator simulator from Boardside Reviews, with live pressure, flow, and volume scalars, a basics course whose lessons follow Abdullah and colleagues’ ATS Scholar 2026 paper, and a 5-minute asynchrony challenge.',
      },
      {
        name: 'Cardiorender',
        url: 'https://cardiorender.com/',
        description:
          'Browser-based 3D simulators for teaching coronary anatomy, conduction, echocardiography, and electrophysiology, by Dr Dinesh Raja Palanisamy.',
      },
      {
        name: 'Night Float',
        url: 'https://cardsnightfloat.netlify.app',
        description:
          'A real-time, multi-patient cardiology on-call simulation for fellows, by Abed Akkawi.',
      },
      {
        name: 'hUniverse',
        url: 'https://tools.rueyhu.com',
        description:
          'Focused calculators and interactive tools for learning core topics in cardiology, by Ruey Hu and the Computational Cardiology Team.',
      },
      {
        name: 'RespHub Virtual Bronchoscopy',
        url: 'https://resphub.com/virtual-bronchoscopy/',
        description:
          'Free 3D virtual bronchoscopy simulator. Advance, withdraw, torque, and flex the scope through 14 stops down to the segmental bronchi, with a rotatable bronchial tree model and labeled segments. No account needed.',
      },
    ],
  },
  {
    id: 'other',
    title: 'Other',
    note: 'Adjacent cardiology teaching links, listed apart from the echo, ECG, and simulator groups above.',
    tools: [
      {
        name: 'Pacing Simulator',
        url: 'https://pacingsimulator.com',
        description:
          'A simulator that recreates a left bundle branch area pacing implant: choosing the entry site on fluoroscopy, screwing the lead through the septum, and proving conduction-system capture with the EHRA 2023 criteria, created by Dr Joseph Assad, Cardiologist.',
      },
      {
        name: 'Advanced Cardiac Imaging: Cardiac MRI',
        url: 'https://www.edx.org/learn/medicine/university-of-hong-kong-advanced-cardiac-imaging-cardiac-magnetic-resonance-cmr',
        description:
          'A University of Hong Kong edX course on cardiac magnetic resonance essentials, taught with short videos, downloadable cases, and web forums, and available in multiple languages.',
      },
      {
        name: 'CardioLADs',
        url: 'https://www.cardiolads.com',
        description:
          'A project by three internal medicine residents that tracks new cardiology trials and guidelines from PubMed every day and distills them into one-minute reads.',
      },
      {
        name: 'AudioScholar Cardiology Weekly',
        url: 'https://audioscholar.cc/feed/cardiology',
        description:
          'A free weekly audio briefing of about ten minutes on that week’s cardiology literature, sourced from PubMed and written with AI for healthcare professionals and trainees, by Dr. Nikhil Shah.',
      },
      {
        name: 'Cardia',
        url: 'https://3d.drtr.uk/',
        description: 'An anatomy and intervention studio of interactive 3D lessons.',
      },
    ],
  },
  {
    id: 'board-review',
    title: 'Board Review',
    note: 'Free board review resources for adjacent specialties.',
    tools: [
      {
        name: 'HemeOncBuddy',
        url: 'https://hemeoncbuddy.org/',
        description:
          'Free hematology and oncology board review: pivotal trial summaries, board notes with PDF handouts, slides and audio lectures, treatment algorithms, flashcards, and a Qbank. No login needed to study.',
      },
    ],
  },
]

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug)
}