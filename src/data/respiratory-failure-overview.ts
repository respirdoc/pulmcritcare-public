import { renderTeachingPage } from './teaching-page'

export const respiratoryFailureOverviewContent = renderTeachingPage({
  bedside:
    'Decide whether the failure is oxygen, carbon dioxide, or both. Then name the mechanism. Tidal volume, prone positioning, and the oxygen device are decided on the pages that cite those trials.',
  rounds:
    '“Hypoxemic failure with an elevated A-a gradient, so this is not pure hypoventilation. I am using the alveolar gas equation, not a memorized arterial cutoff. The ventilator page has the ARDSNet volume.”',
  mechanism:
    'Alveolar oxygen is inspired oxygen minus the carbon dioxide the alveolus must hold. PAO2 = FIO2 × (barometric pressure − water vapor pressure) − (PaCO2 / R). At sea level on room air, barometric pressure is 760 mm Hg, water vapor pressure at body temperature is 47 mm Hg, and FIO2 is 0.21, so inspired PO2 is 0.21 × (760 − 47) = 149.73 mm Hg, used as 150. With R = 0.8, PaCO2 / R = 1.25 × PaCO2. The A-a gradient is PAO2 minus PaO2. A normal gradient points to low inspired oxygen or pure hypoventilation. An elevated gradient points to ventilation-perfusion mismatch, diffusion limitation, or shunt. Low mixed venous oxygen from a low cardiac output makes those lung problems worse.',
  algorithm: [
    'Say whether the life threat is hypoxemia, hypercapnia, or both.',
    'Estimate the A-a gradient from the alveolar gas equation before you blame the lung.',
    'If the gradient is normal, think low inspired oxygen or pure hypoventilation.',
    'If the gradient is high, separate mismatch that improves with oxygen from shunt that does not.',
    'Send ARDS severity, tidal volume, and prone positioning to the pages that cite those trials.',
  ],
  table: {
    caption: 'Frames, without an unsourced arterial cutoff',
    headers: ['Frame', 'What you are seeing'],
    rows: [
      [
        'Hypoxemic failure',
        'Arterial oxygen is the failure. Carbon dioxide is not the main problem. No PaO2 cutoff is quoted. Berlin severity is on the ARDS page',
      ],
      [
        'Hypercapnic failure',
        'Alveolar ventilation is not clearing carbon dioxide. No PaCO2 cutoff is quoted. The device decision is on the hypercapnic page',
      ],
      [
        'Around an operation',
        'Atelectasis and a low functional residual capacity',
      ],
      [
        'Shock',
        'Low mixed venous oxygen amplifies mismatch and shunt. Treat the pump and the lung',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'Tachypnea, low saturation, or a rising carbon dioxide with a falling pH. The chest film may be clear, focal, or diffusely wet. The history may be pneumonia, obstruction, neuromuscular weakness, or shock.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Hypoventilation and altitude lower arterial oxygen with a normal A-a gradient. Mismatch, diffusion limitation, and shunt raise the gradient. Shunt is the pattern that stays hypoxemic as the inspired oxygen approaches 1.0. Hypercapnia is carbon dioxide production exceeding alveolar ventilation: drive, pump, or dead space.',
    },
    {
      heading: 'First actions',
      body: 'Oxygen for hypoxemia. Ventilatory support when carbon dioxide is rising and the pH is falling. The order set sets the device. If shock is present, restoring output is part of fixing the oxygen.',
    },
    {
      heading: 'The error',
      body: 'Calling every low oxygen “type 1” at a PaO2 of 60 and every high carbon dioxide “type 2” at a PaCO2 of 50. Those cutoffs are not cited here. Treating a normal A-a gradient as pneumonia. Ignoring a low cardiac output that is worsening shunt.',
    },
    {
      heading: 'Who to call',
      body: 'The airway team when the work of breathing is failing. The ventilator team for the ARDSNet volume. Cardiology or the shock team when low output is part of the hypoxemia.',
    },
  ],
  caseStem:
    'Multilobar pneumonia. On room air the pH is 7.50, PaCO2 is 28 mm Hg, and PaO2 is 48 mm Hg.',
  caseMove:
    'This patient is hypoxemic and is blowing carbon dioxide off, so ventilation is not the failure. The A-a gradient is high because alveolar oxygen on room air is about 150 minus 1.25 times 28. Treat oxygen failure and the infection. Do not label it with an unsourced PaO2 cutoff. ARDS severity, if the syndrome is present, uses the Berlin ratios on the ARDS page.',
  questions: [
    {
      prompt: 'Room air, sea level, R = 0.8. Which simplified alveolar equation matches the constants?',
      choices: [
        'PAO2 is about 150 minus 1.25 times PaCO2.',
        'PAO2 is PaO2 plus 60.',
        'PAO2 equals PaCO2.',
        'PAO2 is 100 minus PaCO2.',
      ],
      answer: 'A',
      why: '0.21 × (760 − 47) = 149.73, used as 150. Dividing by R of 0.8 multiplies PaCO2 by 1.25.',
    },
    {
      prompt: 'Hypoxemia with a normal A-a gradient. Where do you look first?',
      choices: [
        'Low inspired oxygen or pure hypoventilation.',
        'Shunt, because oxygen will not help.',
        'A PaO2 cutoff of 60 mm Hg as the definition.',
        'Dead space as the cause of a low oxygen with a normal gradient.',
      ],
      answer: 'A',
      why: 'A normal gradient means the lung is transferring the oxygen the alveolus has. Altitude and pure hypoventilation do that. Shunt and mismatch raise the gradient.',
    },
    {
      prompt: 'Shock with pulmonary edema, and the oxygen is worse than the film suggests. What extra mechanism is in play?',
      choices: [
        'Low mixed venous oxygen from a low cardiac output, amplifying mismatch and shunt.',
        'A normal A-a gradient from high altitude at sea level.',
        'Carbon dioxide production falling enough to close the gradient.',
        'A PaCO2 cutoff of 50 mm Hg.',
      ],
      answer: 'A',
      why: 'Desaturated venous blood crossing poorly ventilated lung lowers arterial oxygen further. Treat the output and the lung. No arterial-gas cutoff is used as the definition.',
    },
  ],
  pearls: [
    'Name oxygen failure, ventilation failure, or both.',
    'The A-a gradient sorts a normal lung from an abnormal one.',
    'Shunt is the hypoxemia that does not correct as inspired oxygen goes to 1.0.',
  ],
  pitfalls: [
    'Do not use PaO2 60 or PaCO2 50 as definitions. They are not cited.',
    'A clear film does not exclude dead space or pulmonary embolism.',
    'Copy Berlin ratios from the ARDS page and the ARDSNet volume from the ventilator page.',
  ],
  related: [
    { href: '/topics/respiratory-failure/ards-management-icu', label: 'ARDS' },
    { href: '/topics/respiratory-failure/hypoxemic-respiratory-failure-management', label: 'Hypoxemic respiratory failure' },
    { href: '/topics/respiratory-failure/hypercapnic-respiratory-failure-management', label: 'Hypercapnic respiratory failure' },
    { href: '/topics/respiratory-failure/ventilator-management', label: 'Ventilator management' },
  ],
})
