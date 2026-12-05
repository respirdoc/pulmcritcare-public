import { renderTeachingPage } from './teaching-page'

export const volumeStatusVexusContent = renderTeachingPage({
  bedside:
    'A dilated vena cava is not a congestion grade. Severe venous congestion in the score that predicted later kidney injury is grade 3: a vena cava of at least 2 cm plus at least two severe Doppler patterns.',
  rounds:
    '“VExUS C, grades 0 to 3. I am calling grade 3 only if the vena cava is at least 2 cm and two Doppler patterns are severe. Portal severity follows the methods sentence: pulsatility fraction greater than 50 percent. The figure caption draws the line at 50 percent or more. The order set sets any diuretic.”',
  mechanism:
    'Venous pressure is transmitted into the liver, the portal vein, and the kidney. Hepatic systolic reversal, a very pulsatile portal vein, and a renal vein that flows only in diastole are the severe patterns. The derivation cohort was cardiac surgery, not every medical ICU diagnosis. A high grade raises concern for congestive kidney injury. The order set sets the diuretic dose.',
  algorithm: [
    'Use grades 0, 1, 2, and 3. Do not use a 0-to-4 scale.',
    'Measure the maximal inferior vena cava diameter in its intrahepatic portion during the respiratory cycle.',
    'Call grade 3 only when that diameter is at least 2 cm and at least two of the three venous patterns are severe.',
    'Grade each vein with the 2020 methods definitions. Read the portal boundary note before you call a fraction of exactly 50 percent.',
    'The order set sets the diuretic.',
  ],
  table: {
    caption: 'Doppler severity in the 2020 methods',
    headers: ['Vein', 'Mild', 'Severe'],
    rows: [
      [
        'Hepatic',
        'Systolic phase smaller than diastolic, still toward the liver',
        'Reversed systolic phase',
      ],
      [
        'Portal',
        'Pulsatility fraction 30 to 49 percent. The figure caption instead says 30 to less than 50 percent mild and 50 percent or more severe',
        'Pulsatility fraction greater than 50 percent',
      ],
      [
        'Intrarenal',
        'Discontinuous flow with a systolic and a diastolic phase',
        'Discontinuous flow with only a diastolic phase',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'Edema, a full neck, a rising creatinine, and a vena cava that looks wide. The question is whether the organ veins are severely abnormal, and how many of them.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Beaubien-Souligny and colleagues tested several prototypes after cardiac surgery. The selected system was VExUS C. Severe congestion, grade 3, means severe flow abnormalities in multiple Doppler patterns with a dilated vena cava of at least 2 cm. In 145 patients, grade 3 at a time-varying analysis had an unadjusted hazard ratio for later acute kidney injury of 3.69 (95 percent confidence interval 1.65 to 8.24, p = 0.001). After adjustment for the preoperative kidney-injury risk score and the vasopressor–inotrope score, Table 2 reports a hazard ratio of 2.82 (1.21 to 6.55, p = 0.016). At ICU admission, grade 3 had specificity 96 percent (89 to 99 percent), sensitivity 27 percent (15 to 41 percent), and a positive likelihood ratio of 6.37 (2.19 to 18.5). Grade 2 had an unadjusted hazard ratio of 2.65 (1.07 to 6.60, p = 0.036) and did not stay significant after that adjustment (adjusted hazard ratio 2.32, 0.92 to 5.83, p = 0.073). Vena cava dilatation alone had a specificity of 41 percent.',
    },
    {
      heading: 'First actions',
      body: 'Acquire the three Doppler patterns before you assign a severe grade. If the vena cava is not at least 2 cm, you are not in the grade 3 definition the paper published. If two patterns are severe and the vena cava is at least 2 cm, treat the patient as severely congested and choose removal only if perfusion allows. The order set sets the dose.',
    },
    {
      heading: 'The error',
      body: 'Calling an isolated wide vena cava grade 3. Using grades 0 to 4. Treating a portal pulsatility fraction of exactly 50 percent as settled when the methods sentence and the figure caption disagree. Quoting the discussion line that 96 percent of grade 3 patients develop kidney injury. That 96 percent is the specificity.',
    },
    {
      heading: 'Who to call',
      body: 'A clinician who acquires these Doppler patterns often, if the windows are poor. Nephrology if removal may require ultrafiltration. The order set still sets the rate.',
    },
  ],
  caseStem:
    'The morning after cardiac surgery the vena cava measures 2.3 cm. Hepatic flow shows systolic reversal. Portal flow is severely pulsatile. Renal venous flow is only diastolic. Creatinine is rising.',
  caseMove:
    'This is VExUS C grade 3: vena cava at least 2 cm and at least two severe alterations. In the derivation cohort that pattern was associated with later acute kidney injury. It is not a diuretic dose. The order set sets the dose. Do not describe the 96 percent figure as the chance the kidney will fail.',
  questions: [
    {
      prompt: 'Which pattern is grade 3 in the selected 2020 system?',
      choices: [
        'Inferior vena cava at least 2 cm and at least two severe venous Doppler alterations.',
        'Any vena cava wider than the aorta.',
        'One mild portal abnormality and a normal vena cava.',
        'Grades that run from 0 through 4.',
      ],
      answer: 'A',
      why: 'Beaubien-Souligny, Ultrasound J 2020, VExUS C. Unadjusted hazard ratio 3.69 (1.65 to 8.24). Adjusted hazard ratio in Table 2 is 2.82 (1.21 to 6.55, p = 0.016).',
    },
    {
      prompt: 'A portal pulsatility fraction is exactly 50 percent. Which sentence is which?',
      choices: [
        'The methods text calls greater than 50 percent severe. The figure caption calls 50 percent or more severe.',
        'Both sentences say greater than 50 percent, so 50 percent is mild.',
        'Both sentences say 50 percent is normal.',
        'The trial set 50 percent as a diuretic trigger.',
      ],
      answer: 'A',
      why: 'Methods: 30 to 49 percent mild, greater than 50 percent severe. Figure caption: 30 to less than 50 percent mild, 50 percent or more severe. The dose is still the order set.',
    },
    {
      prompt: 'What does specificity of 96 percent for grade 3 at ICU admission mean?',
      choices: [
        'Few patients without later kidney injury had grade 3. It is not the probability that grade 3 causes kidney injury.',
        '96 percent of patients with grade 3 develop kidney injury.',
        'The vena cava alone is 96 percent specific.',
        'Grade 2 had the same specificity.',
      ],
      answer: 'A',
      why: 'Table 3: specificity 96 percent (89 to 99), sensitivity 27 percent (15 to 41), positive likelihood ratio 6.37 (2.19 to 18.5). Vena cava dilatation alone had a specificity of 41 percent.',
    },
  ],
  pearls: [
    'Grades run from 0 to 3.',
    'Grade 3 needs a vena cava of at least 2 cm and two severe patterns.',
    'The cohort is 145 cardiac-surgery patients. Carry that limit into other diagnoses.',
  ],
  pitfalls: [
    'Do not turn specificity into a positive predictive value.',
    'Do not ignore the portal-boundary disagreement at exactly 50 percent.',
    'Grade 2’s unadjusted association did not remain significant after adjustment.',
  ],
  related: [
    { href: '/topics/fluid-resuscitation/taking-fluid-off', label: 'Taking fluid off' },
    { href: '/topics/shock-hemodynamics/acute-rv-failure', label: 'Acute RV failure' },
    { href: '/topics/aki-and-electrolytes', label: 'AKI and electrolytes' },
  ],
})
