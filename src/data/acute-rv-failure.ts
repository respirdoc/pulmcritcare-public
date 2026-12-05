import { renderTeachingPage } from './teaching-page'

export const acuteRvFailureContent = renderTeachingPage({
  bedside:
    'The right ventricle fails when afterload rises, the septum crowds the left heart, and the veins are full. Do not pour volume into a dilated right heart. The order set sets the vasopressor, the inotrope, and the diuretic.',
  rounds:
    '“Acute right ventricular failure. I am protecting perfusion pressure, avoiding more preload, and calling for the cause: clot, pressure in the lung, or a failing left heart. The order set sets the rates. VExUS is grades 0 to 3.”',
  mechanism:
    'The right ventricle is built for a low-pressure pulmonary circuit and fails when that pressure rises quickly. Coronary flow to the right ventricle runs in systole and diastole, so perfusion pressure matters through the whole cycle. A full right heart shifts the septum and cuts left-sided filling. Congestion, not only a low arterial pressure, injures the kidney and the liver. Positive pressure can raise right-ventricular afterload.',
  algorithm: [
    'Name the cause: pulmonary embolism, pulmonary hypertension, left-heart failure, hypoxia, or acidosis.',
    'Look at the right ventricle, the septum, the pericardium, and the veins. VExUS grades run from 0 to 3. The grade rules are on the volume-status page.',
    'Do not give a large fluid bolus to a dilated, congested right ventricle.',
    'Support perfusion pressure and consider an inotrope if the pump is weak. The order set sets both rates.',
    'Call for reperfusion, an inhaled pulmonary vasodilator, or a right-sided device by name. The device team sets the settings.',
  ],
  table: {
    caption: 'What stays named, without an invented dose',
    headers: ['Decision', 'What to do'],
    rows: [
      [
        'Congestion score',
        'VExUS grades 0, 1, 2, and 3. Severe grade 3 in the derivation cohort is an inferior vena cava of at least 2 cm plus at least two severe venous Doppler alterations. Beaubien-Souligny, Ultrasound J 2020. Cardiac-surgery cohort',
      ],
      [
        'Vasopressor, inotrope, diuretic, ultrafiltration',
        'The order set sets the rate and the dose. No rate is quoted here',
      ],
      [
        'Rescue devices',
        'VA-ECMO, Impella RP, and ProtekDuo are names, not settings. The device team sets the settings',
      ],
      [
        'Review source',
        'Dodi and Jacobs, Lung 2025, is a narrative review of medical ICU right ventricular failure',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'Hypotension with clear lungs, a dilated right ventricle, septal flattening, and a full vena cava. The liver is congested. Urine falls as the veins stay full.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Acute afterload drops right-ventricular stroke volume. Ventricular interdependence then drops left-ventricular filling. Hypoxia and acidosis raise pulmonary vascular resistance further. A kidney that is failing from congestion is not treated by more volume.',
    },
    {
      heading: 'First actions',
      body: 'Oxygen and correction of acidosis. Perfusion pressure with the vasopressor on the order set. An inotrope if contractility is the failure. Diuresis only when congestion is obvious and the pressure is supported. The order set sets that dose. Reperfusion if the cause is clot.',
    },
    {
      heading: 'The error',
      body: 'A bolus into a dilated right ventricle. A urine-output target, a urine-sodium target, a central-venous-pressure target, or an ultrafiltration rate that was never in the order set. Calling VExUS a 0-to-4 scale. Quoting a vasopressin range or a mean-arterial-pressure formula of 60 plus the venous pressure.',
    },
    {
      heading: 'Who to call',
      body: 'Pulmonary embolism response or the interventional team for reperfusion. The shock team for VA-ECMO, Impella RP, or ProtekDuo. Pharmacy for the order-set rate. Nephrology when ultrafiltration is the conversation, without a homemade removal rate.',
    },
  ],
  caseStem:
    'Acute pulmonary embolism. The patient is hypotensive. The right ventricle is dilated, the septum is flat in systole, the lungs are dry, and the vena cava is full.',
  caseMove:
    'Do not bolus. Support perfusion pressure and call for reperfusion. The order set sets the vasopressor and any inotrope. If congestion is scored, VExUS is 0 to 3, and grade 3 is the severe pattern defined on the volume-status page.',
  questions: [
    {
      prompt: 'A dilated, hypotensive right ventricle in acute pulmonary embolism. What is the volume move?',
      choices: [
        'Do not bolus a congested right heart. Support perfusion and call for reperfusion.',
        'Give a liter because the lungs are clear.',
        'Target a central venous pressure under 8 cm of water.',
        'Start ultrafiltration at a fixed hourly rate.',
      ],
      answer: 'A',
      why: 'Extra preload worsens septal shift. The order set sets the vasopressor rate. No venous-pressure target or ultrafiltration rate is quoted.',
    },
    {
      prompt: 'How is VExUS scaled?',
      choices: [
        'Grades 0, 1, 2, and 3.',
        'Grades 0 through 4.',
        'A single inferior vena cava diameter.',
        'A urine-sodium cutoff.',
      ],
      answer: 'A',
      why: 'Beaubien-Souligny and colleagues published grades 0 to 3. Grade 3 is an inferior vena cava of at least 2 cm plus at least two severe Doppler alterations. The patterns are on the volume-status page.',
    },
    {
      prompt: 'Who sets the vasopressin, inotrope, and diuretic rates?',
      choices: [
        'The order set.',
        'A bedside range of 0.01 to 0.04 units per minute.',
        'A mean arterial pressure equal to 60 plus the venous pressure.',
        'Two and a half times the home furosemide dose as a rule.',
      ],
      answer: 'A',
      why: 'Those rates and that pressure formula are not quoted here. Dodi and Jacobs, Lung 2025, is a review.',
    },
  ],
  pearls: [
    'Afterload and congestion kill the right ventricle faster than an empty tank does.',
    'Right-ventricular coronary flow is systolic and diastolic.',
    'Devices are named. Settings belong to the device team.',
  ],
  pitfalls: [
    'VExUS is not graded 0 to 4.',
    'A falling urine output with a full vena cava is not an automatic bolus.',
    'Positive pressure can raise right-ventricular afterload.',
  ],
  related: [
    { href: '/topics/shock-hemodynamics/volume-status-vexus', label: 'Volume status and VExUS' },
    { href: '/topics/shock-hemodynamics/obstructive-shock', label: 'Obstructive shock' },
    { href: '/topics/respiratory-failure/pulmonary-embolism', label: 'Pulmonary embolism' },
  ],
})
