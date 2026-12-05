import { renderTeachingPage } from './teaching-page'

export const shockStatesVasopressorsContent = renderTeachingPage({
  bedside:
    'Name the picture before you name the drug. Pump, pipes, tank, or obstruction decides the class. The order set sets the infusion rate.',
  rounds:
    '“Warm and vasodilated, or cold and wet. Norepinephrine is first-line when this is septic shock. Initial mean arterial pressure target is 65 mm Hg. The order set sets the rate. We stop volume if the patient is intolerant.”',
  mechanism:
    'Shock is inadequate tissue perfusion. A normal-looking pressure can still sit on a failing pump, empty tank, wide pipes, or a blocked circuit. Mean arterial pressure is diastolic pressure plus one third of the pulse pressure. Systemic vascular resistance in dynes is 80 times (mean arterial pressure minus central venous pressure) divided by cardiac output. Those are the calculations. Mixed venous saturation falls when delivery is low or extraction is high.',
  algorithm: [
    'Name pump, pipes, tank, or obstruction from the skin, the lungs, and the bedside heart.',
    'In sepsis-induced hypoperfusion or septic shock, give at least 30 mL/kg of intravenous crystalloid within the first 3 hours if the patient tolerates it. Stop if the patient is intolerant.',
    'Start norepinephrine when septic shock needs a vasopressor. The order set sets the rate.',
    'Add an inotrope only when the pump is the problem and the pressure can tolerate it. The order set sets that rate.',
    'Call the person who can remove an obstruction, open a coronary artery, or control bleeding. A vasopressor does not do that job.',
  ],
  table: {
    caption: 'What to start',
    headers: ['Decision', 'What the source says'],
    rows: [
      [
        'Initial mean arterial pressure in septic shock on vasopressors',
        '65 mm Hg over higher targets. Strong recommendation, moderate-quality evidence. Surviving Sepsis Campaign 2021, recommendation 9',
      ],
      [
        'Volume in sepsis-induced hypoperfusion or septic shock',
        'At least 30 mL/kg intravenous crystalloid within the first 3 hours. Weak recommendation, low-quality evidence. Recommendation 5. Stop if intolerant',
      ],
      [
        'First vasopressor',
        'Norepinephrine over other vasopressors. Strong recommendation. High quality evidence versus dopamine. Moderate-quality evidence versus vasopressin. Low-quality evidence versus epinephrine. Low-quality evidence versus selepressin. Very low-quality evidence versus angiotensin II',
      ],
      [
        'Norepinephrine unavailable',
        'Epinephrine or dopamine can be used. Watch arrhythmias with dopamine and epinephrine. Same recommendation 37. The order set sets the rate',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'Warm flushed skin and a wide pulse pressure suggest vasodilated shock. Cool skin, crackles, and a weak left ventricle suggest a pump problem. Clear lungs with a dilated right ventricle suggest obstruction or right-heart failure. Flat neck veins and a small heart suggest an empty tank.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Vasodilated shock has a high output and a low resistance until the heart fails too. Cardiogenic shock has a low output and a high filling pressure. Hypovolemic shock has a low output and a low filling pressure. Obstruction blocks filling from outside the left ventricle. A pulmonary artery catheter can show those directions. The order set sets the drug rate.',
    },
    {
      heading: 'First actions',
      body: 'Oxygen, access, and a named phenotype. Norepinephrine for septic shock that needs a vasopressor. An inotrope when output is the failure and congestion is present. Blood and hemorrhage control when the tank was lost as blood. The order set sets every infusion rate, including any later vasopressin.',
    },
    {
      heading: 'The error',
      body: 'Waiting for a very low pressure before calling cardiogenic shock. Raising the target above 65 mm Hg because of chronic hypertension. Quoting a fixed vasopressin rate. Giving the full 30 mL/kg to a patient who is already intolerant, or withholding it from a patient who still tolerates volume.',
    },
    {
      heading: 'Who to call',
      body: 'The shock team or the cardiologist when the pump is failing and a device may be next. The proceduralist or surgeon when blood or pus has to come out. The pharmacist when the order set and the drug you want do not match.',
    },
  ],
  caseStem:
    'A nursing-home resident is febrile, warm, and hypotensive. Lactate is elevated. The left ventricle is hyperdynamic, the lungs are dry, and the inferior vena cava is small.',
  caseMove:
    'This is vasodilated shock. Give at least 30 mL/kg of intravenous crystalloid in the first 3 hours if each bolus is still tolerated. Start norepinephrine. Initial mean arterial pressure target is 65 mm Hg. The order set sets the rate.',
  questions: [
    {
      prompt: 'Septic shock needs a vasopressor. Which drug is first-line?',
      choices: [
        'Norepinephrine.',
        'Dopamine, because it is less arrhythmogenic.',
        'A fixed vasopressin infusion as the only drug.',
        'Milrinone, because the pipes are wide.',
      ],
      answer: 'A',
      why: 'Surviving Sepsis Campaign 2021, recommendation 37: norepinephrine over other vasopressors. Strong recommendation. High quality evidence versus dopamine. The order set sets the rate.',
    },
    {
      prompt: 'What is the initial mean arterial pressure target in septic shock on vasopressors?',
      choices: [
        '65 mm Hg over higher targets.',
        'A higher target when the history includes hypertension.',
        'Whatever pressure the last lactate was recorded at.',
        'Diastolic pressure alone.',
      ],
      answer: 'A',
      why: 'Recommendation 9: initial target 65 mm Hg over higher targets. Strong recommendation, moderate-quality evidence.',
    },
    {
      prompt: 'How much crystalloid does the sepsis recommendation name for sepsis-induced hypoperfusion or septic shock?',
      choices: [
        'At least 30 mL/kg within the first 3 hours if the patient tolerates it.',
        'A fixed liter, then stop no matter the exam.',
        'No volume if a vasopressor is available.',
        '30 mL/kg of albumin as the opening fluid.',
      ],
      answer: 'A',
      why: 'Recommendation 5. Weak recommendation, low-quality evidence. Stop if the patient is intolerant. The order set sets any vasopressor rate.',
    },
  ],
  pearls: [
    'Phenotype first, then the drug class.',
    'Norepinephrine is first-line in septic shock. High quality evidence versus dopamine.',
    'The initial pressure target is 65 mm Hg, not a higher number chosen for chronic hypertension.',
  ],
  pitfalls: [
    'A fixed vasopressin rate is not in the recommendation. The order set sets it.',
    'Do not finish 30 mL/kg in a patient who has become intolerant.',
    'A vasopressor does not replace hemorrhage control or reperfusion.',
  ],
  related: [
    { href: '/topics/shock-hemodynamics/modern-hemodynamic-framework', label: 'Beyond classic shock types' },
    { href: '/topics/shock-hemodynamics/acute-rv-failure', label: 'Acute RV failure' },
    { href: '/topics/shock-hemodynamics/obstructive-shock', label: 'Obstructive shock' },
    { href: '/topics/sepsis-and-source-control', label: 'Sepsis and source control' },
  ],
})
