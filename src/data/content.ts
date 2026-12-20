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
  tagline: 'Pulmonary & Critical Care for Residents',
  description:
    'Bedside guides, practice questions, and live simulators that turn critical care into clear next steps — organized in the order you will need them on your rotation.',
  audience: 'Internal medicine residents on an ICU rotation',
  contactEmail: 'breathe@pulmcritcare.com',
  copyright: '© Copyright 2026 PulmCritCare. All Rights Reserved.',
  footerSummary:
    'PulmCritCare — pulmonary and critical care education for residents on their ICU rotation. New nurse practitioners and other ICU learners are welcome.',
  disclaimer:
    'For education only. Content does not replace clinical judgment, attending supervision, or your hospital’s protocols. When this site and your unit’s pathway differ, follow your unit.',
}

export const topics: Topic[] = [
  {
    slug: 'icu-fundamentals',
    title: 'ICU Fundamentals',
    description:
      'The framework behind every ICU decision: recognize instability, act in phases, reassess, and de-escalate safely. Start here.',
    weight: 1,
    content: icuFundamentalsTopicContent,
  },
  {
    slug: 'acid-base-disorders',
    title: 'Acid-Base Disorders',
    description:
      'A step-by-step method for any blood gas, with compensation formulas and practice cases.',
    weight: 2,
    content: acidBaseDisordersContent,
  },
  {
    slug: 'airway-management',
    title: 'Airway Management',
    description:
      'Airway assessment, intubation preparation, and difficult-airway strategies for critically ill patients.',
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
      'Five modules of adult point-of-care ultrasound, from basic views to advanced critical care echo.',
    weight: 4,
    content: pocusTopicContent,
    underConstruction: true,
  },
  {
    slug: 'respiratory-failure',
    title: 'Respiratory Failure',
    description:
      'Hypoxemia, hypercapnia, noninvasive support, mechanical ventilation, ARDS, weaning, and rescue therapies.',
    weight: 5,
    content: respiratoryFailureTopicContent,
  },
  {
    slug: 'shock-hemodynamics',
    title: 'Shock & Hemodynamics',
    description:
      'Recognize the shock type at the bedside, choose monitoring, and target support to the cause.',
    weight: 6,
    content: shockHemodynamicsTopicContent,
  },
  {
    slug: 'fluid-resuscitation',
    title: 'Fluid Resuscitation / Volume Management',
    description:
      'How fluid moves between compartments, how to resuscitate, and how to remove volume when patients are overloaded.',
    weight: 7,
    content: fluidResuscitationTopicContent,
  },
  {
    slug: 'history-and-medicine',
    title: 'History and Medicine',
    description:
      'The people and breakthroughs behind modern critical care.',
    weight: 8,
    content: `## Why we do what we do in the ICU

Many ICU tools you use every day began as answers to a war, an epidemic, or a single stubborn clinician. Knowing where they came from makes it easier to understand what they can and cannot tell you. Each article stands on its own. Read together, they trace critical care from Nightingale’s wards to the modern ICU.`,
  },

  {
    slug: 'simulators',
    title: 'Simulators',
    description:
      'Live ventilator, ECMO, Impella, and right-heart catheter cases with an attending-style debrief.',
    weight: 9,
    content: `Practice the cases you hope not to meet alone at 3 a.m. Each lab runs a live patient: change a setting and the pressures, flows, saturations, and alarms respond. Nothing in the case title gives away the diagnosis. When you close the case, a debrief explains the problem and the moves that mattered.

ECMO, Impella, and right-heart catheter cases are mostly managed by attendings and fellows. Use those labs to understand what you are seeing on rounds. If you are new to the simulators, start with the Ventilator lab’s intro case.

### How a case runs

1. Read the handoff. It is written like a night-float signout: setting, numbers, and what you can see.
2. Assess and act. Adjust the device or treatment and watch the patient respond in real time. The event log explains the effect of each move.
3. Close the case and read the debrief.

**Level guide.** Intro is a first exposure to the device. Intermediate is a common problem. Advanced is a crisis or combined support.

For teaching only. These are not manufacturer trainers or institutional protocols. Follow your unit’s pathways.
`,
  },
]

export const quickReviewResources: Resource[] = [
  {
    name: 'EMCrit',
    url: 'https://emcrit.org/',
    description:
      'Scott Weingart’s blog and podcast on resuscitation, airway management, and critical care starting in the ED.',
  },
  {
    name: 'PulmCCM',
    url: 'https://www.pulmccm.org/',
    description:
      'Case discussions, literature reviews, and practical advice in pulmonary and critical care.',
  },
  {
    name: 'REBEL EM',
    url: 'https://rebelem.com/',
    description: 'Evidence-based reviews and clinical pearls from emergency medicine.',
  },
  {
    name: 'ALiEM',
    url: 'https://www.aliem.com/',
    description:
      'Academic Life in Emergency Medicine — teaching modules and educator resources.',
  },
  {
    name: 'LITFL',
    url: 'http://lifeinthefastlane.com/ccc/',
    description:
      'Life in the Fast Lane — fast, outline-style reference for critical care topics.',
  },
  {
    name: 'ICU One Pager',
    url: 'https://onepagericu.com/',
    description:
      'One-page summaries on topics such as ventilator alarms, lobar collapse, and ECMO basics. Good for a quick review before rounds.',
  },
  {
    name: 'Critical Care Reviews',
    url: 'http://www.criticalcarereviews.com/',
    description: 'Weekly newsletter summarizing the most important new critical care studies.',
  },
]

export const guidelineResources: Resource[] = [
  {
    name: 'Surviving Sepsis Campaign',
    url: 'http://www.survivingsepsis.org/',
    description: 'SCCM/ESICM sepsis guidelines, bundles, and quality-improvement tools.',
  },
  {
    name: 'ARDSNet',
    url: 'http://www.ardsnet.org/',
    description: 'ARDS resources, including lung-protective ventilation protocols.',
  },
]

export const textbookResources: Resource[] = [
  {
    name: 'Critical Care (Oropello, Pastores, Kvetan)',
    url: 'https://accessmedicine.mhmedical.com/book.aspx?bookid=1944',
    description: 'Comprehensive textbook reference for critical care.',
  },
  {
    name: 'Principles of Critical Care (Hall, Schmidt, Kress)',
    url: 'https://accessmedicine.mhmedical.com/book.aspx?bookid=1340',
    description: 'Classic textbook reference for critical care.',
  },
]

export const resources: Resource[] = [
  ...quickReviewResources,
  ...guidelineResources,
  ...textbookResources,
]

/** Echo, ECG, and bedside teaching tools. Sentences follow each tool's own page. */
export const learningToolGroups: LearningToolGroup[] = [
  {
    id: 'echo-pocus',
    title: 'Echo and POCUS',
    tools: [
      {
        name: 'Intro2Echo',
        url: 'https://intro2echo.com',
        description:
          'An illustrated, interactive echo guide — physics, standard views, physiology, and disease.',
      },
      {
        name: 'Pulmonary POCUS',
        url: 'https://www.pulmonarypocus.com',
        description:
          'Free POCUS and critical care echo simulators, including Doppler, M-mode, and VExUS practice and CCEXAM review.',
      },
      {
        name: 'Phone CP SIM',
        url: 'https://www.pulmonarypocus.com/phone-cp-sim',
        description:
          'A Doppler physics lab (color, PW, and CW) using the apical four-chamber view.',
      },
      {
        name: 'Advanced Cardiac Imaging: Echocardiography',
        url: 'https://www.edx.org/learn/medicine/the-university-of-hong-kong-advanced-cardiac-imaging-echocardiography-echo',
        description:
          'University of Hong Kong edX course with short videos and downloadable cases.',
      },
    ],
  },
  {
    id: 'ecg-rhythm',
    title: 'ECG and rhythm',
    tools: [
      {
        name: 'Dipole ECG',
        url: 'https://dipoleecg.com/',
        description:
          'An interactive ECG atlas that shows activation moving through the heart as each lead is drawn. Built by Talal Warsi.',
      },
      {
        name: 'Perpetua Pulse',
        url: 'https://pulsepoint.perpetuaheart.com/',
        description:
          'Visual electrophysiology guide with synchronized activation, ECGs, electrograms, and a device-interrogation trainer. By Adarsh Balaji, MD.',
      },
      {
        name: 'Learn PVCs',
        url: 'https://www.learnpvcs.com',
        description:
          'Interactive PVC localization with 3D anatomy, 12-lead ECGs, and scored practice cases. By Dr. Abhiram Challa.',
      },
      {
        name: 'SimVT',
        url: 'https://simvt.vercel.app',
        description:
          'A 3D heart for learning VT localization, with a synced 12-lead ECG and management overview. By Arun Mahtani; for teaching, not clinical use.',
      },
    ],
  },
  {
    id: 'simulators',
    title: 'Simulators and hemodynamics',
    tools: [
      {
        name: 'MV-Ed Ventilator Simulator',
        url: 'https://simulator.themvedproject.com/?embed=1&version=v3&scenario=custom&mode=vc&view=curriculum&case=case-33',
        description: 'Free mechanical ventilation simulator from The MV-Ed Project.',
      },
      {
        name: 'MV-Ed Simulator Tutorials',
        url: 'https://simulator.themvedproject.com/tutorials',
        description: 'Guided tutorials for the MV-Ed simulator.',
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
      {
        name: 'AxialSprint',
        url: 'https://axialsprint.com/',
        description:
          'A free browser game for learning CT anatomy, by Olivier Lachance, ICU physician. Scroll axial slices and find the named structure; accuracy streaks multiply the score, speed adds a bonus, and misses are reviewed. Chest and abdomen levels are coming.',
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