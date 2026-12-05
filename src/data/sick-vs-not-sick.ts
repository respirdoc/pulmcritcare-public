import { renderTeachingPage } from './teaching-page'

export const sickVsNotSickContent = renderTeachingPage({
  bedside:
    'Sick means the patient needs rescue now. Not sick means there is time for a deliberate plan. Decide that from the doorway, before the flowsheet.',
  rounds:
    '“Tripod, diaphoretic, three-word sentences. Sick. Oxygen and the airway team before the rest of the story. A mean arterial pressure of 65 mm Hg does not cancel mottling.”',
  mechanism:
    'Work of breathing, perfusion of the skin, and the position the patient has chosen are visible before a lab returns. A monitor can look acceptable while those signs say the patient is failing. Sedation and a ventilator can hide the usual cues, so the trajectory since the last look matters. Experienced clinicians judge acuity quickly from limited information. The emergency-department studies of that gestalt are not ICU trials.',
  algorithm: [
    'Look at breathing, the skin, the position, and whether the patient can speak.',
    'If the work of breathing is failing, or the skin is mottled and wet, treat it as rescue.',
    'If the patient is speaking, warm, and still, take the history and make a plan.',
    'Then read the chart. A reassuring number does not erase the look.',
    'When you are unsure, stay, get help, and look again after the first move.',
  ],
  table: {
    caption: 'Doorway look',
    headers: ['What you see', 'What it means'],
    rows: [
      [
        'Tripod, accessory muscles, few words, sweating',
        'Ventilatory failure until proved otherwise',
      ],
      [
        'Mottled, ashen, or wet skin',
        'Perfusion is failing even if the pressure looks familiar',
      ],
      [
        'Speaking full sentences, warm and dry, sitting up',
        'Time for a deliberate plan. Reassess after every change',
      ],
      [
        'Mean arterial pressure 65 mm Hg with mottling',
        'The septic-shock opening target can be met and the patient can still be sick. Strong recommendation, moderate-quality evidence, for the target. Surviving Sepsis Campaign 2021, recommendation 9. The look is separate',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'A new admission, a rapid response, or a patient who looked better this morning. The nurse says they do not look right.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Accessory muscles and a tripod position are the patient spending muscle to keep alveolar ventilation. Mottling and sweat are a circulation that is clamping down or failing. Sedation removes the ability to show you either one.',
    },
    {
      heading: 'First actions',
      body: 'Say sick or not sick out loud. If sick, oxygen, a pressure, glucose, and the person who can secure the airway or start a vasopressor. The order set sets the rates. The first ten minutes are the next page.',
    },
    {
      heading: 'The error',
      body: 'Opening the flowsheet first. Accepting a pressure of 65 mm Hg as proof of perfusion. Calling a chronic look “baseline” without comparing it with an hour ago. Walking away because the saturation is acceptable.',
    },
    {
      heading: 'Who to call',
      body: 'The airway team when the sentences are getting shorter. The shock team when the skin is failing. The nurse who has watched the trajectory. Stay until the first move is done.',
    },
  ],
  caseStem:
    'Septic shock on norepinephrine. Mean arterial pressure is 65 mm Hg, the same dose as this morning. This afternoon the knees are mottled, the patient is sweating, and they are staring past you.',
  caseMove:
    'Sick. The opening pressure target is met and the patient is worse. Stay, look for a new problem, and call. Recommendation 9 does not say that 65 mm Hg proves perfusion. The order set sets any rate change.',
  questions: [
    {
      prompt: 'What does sick mean at the doorway?',
      choices: [
        'Rescue is needed now.',
        'A diagnosis has been made.',
        'The monitor is normal.',
        'The morning note already has a plan.',
      ],
      answer: 'A',
      why: 'The look decides urgency. The diagnosis can wait until the patient is safe.',
    },
    {
      prompt: 'Mean arterial pressure is 65 mm Hg and the knees are newly mottled. What is true?',
      choices: [
        'The septic-shock opening target can be met and the patient can still need rescue.',
        'A pressure of 65 mm Hg means perfusion is fine.',
        'Raise the target because of chronic hypertension before you look.',
        'The flowsheet replaces the skin exam.',
      ],
      answer: 'A',
      why: 'Recommendation 9 sets the initial target at 65 mm Hg over higher targets. Strong recommendation, moderate-quality evidence. It does not certify the skin.',
    },
    {
      prompt: 'The patient is sedated and ventilated, so the usual cues are hidden. What do you use?',
      choices: [
        'The trajectory since the last look, the skin, and the supports that are rising.',
        'Only the admission diagnosis.',
        'A single normal saturation.',
        'The fact that they cannot sit up, which you ignore.',
      ],
      answer: 'A',
      why: 'Sedation hides speech and posture. A rising infusion, new mottling, or a new oxygen requirement is the look you still have.',
    },
  ],
  pearls: [
    'Doorway first, flowsheet second.',
    'Few words, accessory muscles, and sweat are ventilatory failure.',
    'When you are unsure, stay and look again after the first move.',
  ],
  pitfalls: [
    'A familiar pressure with a new mottled skin.',
    'Calling every chronic oxygen user “not sick” without comparing them with an hour ago.',
    'Leaving a sedated patient because they cannot show distress.',
  ],
  related: [
    { href: '/topics/icu-fundamentals/first-10-minutes', label: 'First 10 minutes' },
    { href: '/topics/airway-management', label: 'Airway Management' },
    { href: '/topics/shock-hemodynamics', label: 'Shock and hemodynamics' },
  ],
})

export const sickVsNotSickReferences = `## References

- Wiswell J, Tsao K, Bellolio MF, Hess EP, Cabrera D. “Sick” or “not-sick.” *Am J Emerg Med.* 2013;31(10):1448–1452.
- Cabrera D, et al. Accuracy of “My Gut Feeling.” *West J Emerg Med.* 2015;16(5):653–657.
- Sibbald M, et al. Eyeballing. *Med Educ.* 2017;51(11):1138–1145.
- Evans L, et al. Surviving Sepsis Campaign 2021. Recommendation 9, initial mean arterial pressure.
- Sarkar M, et al. Physical signs in chronic obstructive pulmonary disease. *Lung India.* 2019;36(1):38–47.

These gestalt studies are emergency-department cohorts. They are not an ICU disposition rule.
`
