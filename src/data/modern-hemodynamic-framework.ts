import { renderTeachingPage } from './teaching-page'

export const modernHemodynamicFrameworkContent = renderTeachingPage({
  bedside:
    'The four labels get you through the first minutes. After that, ask whether stroke volume is low, whether the veins are congested, and whether the capillary refill actually changed.',
  rounds:
    '“Septic shock on norepinephrine. Initial mean arterial pressure target is 65 mm Hg. Capillary refill is the adjunct I am rechecking after this change. The order set sets the rate.”',
  mechanism:
    'Pressure is not perfusion. A rise in mean arterial pressure can be all resistance and no flow. Congestion can coexist with a low stroke volume. Capillary refill and lactate are two windows on the periphery. They do not always move together, and a better day-3 organ score is not the same as a proven mortality difference.',
  algorithm: [
    'Keep the opening label: pump, pipes, tank, or obstruction.',
    'Set the initial mean arterial pressure target at 65 mm Hg in septic shock on vasopressors.',
    'Use capillary refill as an adjunct, and guide resuscitation to decrease an elevated lactate. Read both with the rest of the exam.',
    'Change one thing. Recheck refill, urine, lactate, and the heart.',
    'The order set sets vasopressor rates, inotrope rates, and fluid bolus size.',
  ],
  table: {
    caption: 'Pressure, refill, and lactate',
    headers: ['Decision', 'What the source says'],
    rows: [
      [
        'Initial mean arterial pressure, septic shock on vasopressors',
        '65 mm Hg over higher targets. Strong recommendation, moderate-quality evidence. Surviving Sepsis Campaign 2021, recommendation 9',
      ],
      [
        'Elevated lactate',
        'Guide resuscitation to decrease serum lactate. Weak recommendation, low-quality evidence. Recommendation 7',
      ],
      [
        'Capillary refill',
        'Use it as an adjunct to other measures. Weak recommendation, low-quality evidence. Recommendation 8',
      ],
      [
        'ANDROMEDA-SHOCK strategy',
        'Capillary refill normalization versus lactate normalization or a 20% decrease, checked every 2 hours for the first 8 hours. Randomized trial. Day-3 SOFA 5.6 (SD 4.3) versus 6.6 (SD 4.7), p = 0.045. 28-day mortality 34.9% versus 43.4%, hazard ratio 0.75, 95% confidence interval 0.55 to 1.02, not significant',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'The pressure meets 65 mm Hg and the patient is still mottled, oliguric, or confused. Or the pressure is above 65 mm Hg on a rising infusion and the skin is worse.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Macrovascular pressure and microvascular flow can separate. Lactate can fall while refill stays slow, or the reverse. ANDROMEDA-SHOCK tested a refill strategy against a lactate strategy. The organ-failure score at day 3 favored refill. Mortality at 28 days did not reach significance.',
    },
    {
      heading: 'First actions',
      body: 'Do not raise the target above 65 mm Hg as the opening move. Recheck capillary refill after the change you just made. Look for a low stroke volume, congestion, bleeding, or an uncontrolled source if the skin does not improve. The order set sets the next rate.',
    },
    {
      heading: 'The error',
      body: 'Treating 65 mm Hg as a ceiling you are free to ignore, or as a number you must exceed in chronic hypertension. Treating the ANDROMEDA-SHOCK day-3 score as a mortality result. Changing two drugs and then being unable to say which one the skin answered.',
    },
    {
      heading: 'Who to call',
      body: 'The bedside team stays for the recheck. Call the shock team when the pump is failing despite a pressure of 65 mm Hg. Call source control when infection or bleeding is unfinished.',
    },
  ],
  caseStem:
    'Septic shock. Norepinephrine is running. Mean arterial pressure is 68 mm Hg. Capillary refill is still prolonged and mottling is spreading.',
  caseMove:
    'The initial target remains 65 mm Hg. Prolonged refill means the resuscitation is not finished. Look for low stroke volume, congestion, and uncontrolled source. Change one thing and look again. The order set sets the rate. The trial comparison is capillary refill normalization against lactate normalization or a 20% decrease every 2 hours in the first 8 hours. That trial did not show a significant 28-day mortality difference.',
  questions: [
    {
      prompt: 'Septic shock is on a vasopressor. What is the initial mean arterial pressure target?',
      choices: [
        '65 mm Hg over higher targets.',
        'The highest pressure the infusion can reach.',
        '80 mm Hg when the history says hypertension.',
        'Whatever capillary refill was on arrival.',
      ],
      answer: 'A',
      why: 'Surviving Sepsis Campaign 2021, recommendation 9. Strong recommendation, moderate-quality evidence.',
    },
    {
      prompt: 'What did ANDROMEDA-SHOCK compare in the first 8 hours?',
      choices: [
        'Capillary refill normalization versus lactate normalization or a 20% decrease, every 2 hours.',
        'A mean arterial pressure of 65 mm Hg versus 85 mm Hg.',
        'Norepinephrine versus dopamine.',
        'Two fixed vasopressin rates.',
      ],
      answer: 'A',
      why: 'Hernández and colleagues, JAMA 2019, randomized trial. Day-3 SOFA was 5.6 (SD 4.3) versus 6.6 (SD 4.7), p = 0.045. 28-day mortality 34.9% versus 43.4% was not significant (hazard ratio 0.75, 95% confidence interval 0.55 to 1.02).',
    },
    {
      prompt: 'Mean arterial pressure is 68 mm Hg and capillary refill is still prolonged. What is the next interpretation?',
      choices: [
        'The pressure target is met and the periphery is not. Look again after one change.',
        'Resuscitation is complete because the pressure is above 65 mm Hg.',
        'Raise the target and stop examining the skin.',
        'The lactate strategy in the trial proved a mortality benefit.',
      ],
      answer: 'A',
      why: 'Recommendation 8 makes capillary refill an adjunct. Recommendation 9 does not raise the initial target. The order set sets the rate.',
    },
  ],
  pearls: [
    'Start at 65 mm Hg. Then ask whether the skin, the urine, and the lactate moved.',
    'ANDROMEDA-SHOCK improved the day-3 organ score. It did not show a significant mortality difference.',
    'One change, then look again.',
  ],
  pitfalls: [
    'Do not quote a higher opening target for chronic hypertension.',
    'Do not treat a nonsignificant mortality result as a survival claim.',
    'Congestion is a reason to stop volume. The VExUS grade is on the volume-status page.',
  ],
  related: [
    { href: '/topics/shock-hemodynamics/shock-states-vasopressors', label: 'Shock states and vasopressors' },
    { href: '/topics/shock-hemodynamics/volume-status-vexus', label: 'Volume status and VExUS' },
    { href: '/topics/shock-hemodynamics/perfusion-not-the-blood-pressure', label: 'Perfusion, not the blood pressure' },
  ],
})
