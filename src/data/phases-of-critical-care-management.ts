import { renderTeachingPage } from './teaching-page'

export const phasesOfCriticalCareManagementContent = renderTeachingPage({
  bedside:
    'Name the phase before you add another therapy. Assess, resuscitate, stabilize, optimize, or take something away. If the patient is worse than an hour ago, you are back in rescue.',
  rounds:
    '“Resuscitate. Septic shock on a vasopressor. Initial mean arterial pressure target is 65 mm Hg. We are guiding an elevated lactate down and using capillary refill as an adjunct. Antibiotics and source control are the sepsis page. The order set sets the rate.”',
  mechanism:
    'Critical care is a loop, not a single order. Vincent described salvage, optimization, stabilization, and de-escalation for shock. Malbrain described resuscitation, optimization, stabilization, and evacuation for fluid. The labels used here are the same idea: find the threat, restore perfusion, hold what is working, tune the supports, then remove what no longer has an indication.',
  algorithm: [
    'Assess: one sentence for the threat, from the doorway and the first numbers.',
    'Resuscitate: oxygen, perfusion, and the disease-specific move. In septic shock on vasopressors, the initial mean arterial pressure target is 65 mm Hg.',
    'Stabilize: keep the supports that are working and name the next time you will look.',
    'Optimize: sedation target, lines, prophylaxis, and nutrition once rescue is over.',
    'De-escalate: stop the drug, the line, and the fluid that no longer have an indication. If the patient worsens, return to rescue.',
  ],
  table: {
    caption: 'What the phase is allowed to decide',
    headers: ['Phase', 'The decision'],
    rows: [
      [
        'Resuscitate, septic shock, vasopressors',
        'Initial mean arterial pressure 65 mm Hg over higher targets. Strong recommendation, moderate-quality evidence. Surviving Sepsis Campaign 2021, recommendation 9',
      ],
      [
        'Resuscitate, elevated lactate',
        'Guide resuscitation to decrease serum lactate. Weak recommendation, low-quality evidence. Recommendation 7',
      ],
      [
        'Resuscitate, capillary refill',
        'An adjunct to other measures. Weak recommendation, low-quality evidence. Recommendation 8',
      ],
      [
        'De-escalate',
        'Remove support whose indication has ended. Vincent SOSD and Malbrain ROSE name the idea. The order set sets the drug and the fluid rate',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'A new shock, a patient who has been “stable” on the same orders for a day, or someone who is well enough that the lines are the remaining risk.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Early harm is unfinished perfusion and unfinished source control. Later harm is the support itself: fluid that stayed, a sedative that accumulated, a line that outlasted its drug. The phase tells you which harm you are treating.',
    },
    {
      heading: 'First actions',
      body: 'Say the phase. In rescue, do not start a liberation project. In de-escalation, do not give another bolus because the order is still active. Antimicrobials and source control for sepsis stay on the sepsis page. The order set sets rates.',
    },
    {
      heading: 'The error',
      body: 'Personalizing the opening pressure target above 65 mm Hg. Continuing rescue fluids after perfusion has returned. Leaving ulcer prophylaxis, a Foley, and a central line in place because they were correct yesterday.',
    },
    {
      heading: 'Who to call',
      body: 'The sepsis, airway, or shock team during rescue. The dietitian and the bedside nurse when the phase is optimization. The family, when de-escalation is a goals conversation and not only a device.',
    },
  ],
  caseStem:
    'Septic shock. Norepinephrine is running. Lactate is elevated. Capillary refill is prolonged. Antibiotics have been given. The source is not controlled.',
  caseMove:
    'This is resuscitation, not a weaning day. Initial mean arterial pressure target is 65 mm Hg. Guide the lactate down. Use capillary refill as an adjunct. Source control is the unfinished disease-specific move. The order set sets the vasopressor rate.',
  questions: [
    {
      prompt: 'The patient is worse than an hour ago. Which phase are you in?',
      choices: [
        'Rescue. Assess and resuscitate again.',
        'De-escalation, because the morning plan said so.',
        'Optimization of the calorie target.',
        'A permanent stabilize phase that forbids changes.',
      ],
      answer: 'A',
      why: 'A worsening patient is back in rescue regardless of the plan written at 8 a.m.',
    },
    {
      prompt: 'Septic shock is on a vasopressor. What is the initial mean arterial pressure target?',
      choices: [
        '65 mm Hg over higher targets.',
        'Whatever pressure looked comfortable yesterday.',
        'A higher target when the history includes hypertension.',
        'The lactate number, used as a pressure.',
      ],
      answer: 'A',
      why: 'Surviving Sepsis Campaign 2021, recommendation 9. Strong recommendation, moderate-quality evidence. Recommendation 7 guides an elevated lactate down. Recommendation 8 makes capillary refill an adjunct.',
    },
    {
      prompt: 'Perfusion has been restored and the vasopressor has stopped. What is the fluid move?',
      choices: [
        'Stop rescue volume. Remove what is no longer indicated.',
        'Keep the bolus schedule from the first hour.',
        'Start evacuation only by adding more crystalloid.',
        'Ignore source control because the pressure is better.',
      ],
      answer: 'A',
      why: 'Malbrain’s evacuation and Vincent’s de-escalation are removal, not more rescue fluid. Source control remains the sepsis problem. The order set sets any diuretic.',
    },
  ],
  pearls: [
    'Name the phase before the next order.',
    'Rescue uses recommendation 9, 7, and 8. It does not invent a higher opening pressure.',
    'De-escalation is a daily question, not a discharge day.',
  ],
  pitfalls: [
    'Weaning a patient who is still in rescue.',
    'Leaving yesterday’s supports in place after the indication ended.',
    'Treating SOSD or ROSE as a dose.',
  ],
  related: [
    { href: '/topics/icu-fundamentals/sick-vs-not-sick', label: 'Sick vs not sick' },
    { href: '/topics/sepsis-and-source-control', label: 'Sepsis and source control' },
    { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis' },
    { href: '/topics/shock-hemodynamics', label: 'Shock and hemodynamics' },
  ],
})

export const phasesOfCriticalCareManagementReferences = `## References

- Evans L, et al. Surviving Sepsis Campaign 2021. Recommendations 7, 8, and 9.
- Vincent JL, De Backer D. Circulatory shock. *N Engl J Med.* 2013;369(18):1726–1734. SOSD: salvage, optimization, stabilization, de-escalation.
- Malbrain MLNG, et al. *Ann Intensive Care.* 2018;8:66. ROSE: resuscitation, optimization, stabilization, evacuation.
- Devlin JW, et al. PADIS guidelines. *Crit Care Med.* 2018;46(9):e825–e873.
`
