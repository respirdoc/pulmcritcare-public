import { renderTeachingPage } from './teaching-page'

export const ventilatorManagementContent = renderTeachingPage({
  bedside:
    'For ARDS, the tidal volume is 6 ml per kilogram of predicted body weight, and the plateau is no more than 30 cm of water. Outside that protocol, the order set sets the tidal volume, the rate, and the PEEP and FiO2 pairing.',
  rounds:
    '“ARDS. Predicted body weight from the ARDSNet height formula, tidal volume 6 ml per kilogram, plateau no more than 30. I am not calling 6 to 8 the starting volume for a normal lung. The order set sets the rate and the PEEP table.”',
  mechanism:
    'The ventilator decides a trigger, a target, a cycle, and the expiratory pressure. Peak pressure includes resistance. Plateau pressure, measured with an inspiratory pause, reflects the elastic load. Driving pressure is plateau minus total PEEP. Auto-PEEP is gas still flowing out when the next breath starts. It raises intrathoracic pressure and can drop venous return.',
  algorithm: [
    'Calculate predicted body weight. Men: 50 + 0.91 × (height in centimeters − 152.4). Women: 45.5 + 0.91 × (height in centimeters − 152.4).',
    'In ARDS, start at 6 ml per kilogram of that weight. Keep plateau pressure no more than 30 cm of water.',
    'If plateau exceeds 30, reduce the volume by 1 ml/kg steps to a minimum of 4. If plateau is under 25 and the volume is under 6, the protocol allows a step up until plateau is at least 25 or the volume is 6.',
    'Severe dyspnea in the ARDSNet protocol: the volume may be 7 to 8 ml/kg if the plateau stays at or below 30. A plateau above 30 is allowed only if the volume is already 4 ml/kg or the arterial pH is under 7.15.',
    'The order set sets the respiratory rate, the PEEP and FiO2 pairing, and the tidal volume when the lung is not in this protocol.',
  ],
  table: {
    caption: 'ARDSNet lower-tidal-volume protocol',
    headers: ['Decision', 'What the trial specified'],
    rows: [
      [
        'Predicted body weight',
        'Men 50 + 0.91 × (cm − 152.4). Women 45.5 + 0.91 × (cm − 152.4). Not 2.3 kg per inch',
      ],
      [
        'Initial tidal volume',
        '6 ml per kilogram predicted body weight. Mean volume on days 1 to 3 was 6.2 ± 0.8 versus 11.8 ± 0.8 ml/kg',
      ],
      [
        'Plateau',
        'No more than 30 cm of water. Step down by 1 ml/kg to a minimum of 4. Step up if plateau is under 25. Mean plateau 25 ± 6 versus 33 ± 8 cm of water',
      ],
      [
        'Mortality',
        'Death before discharge home, breathing without assistance: 31.0% versus 39.8%, P = 0.007. 95% confidence interval for the difference, 2.4 to 15.3 percentage points. Not 28-day mortality',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'A new intubation, or a ventilated patient whose oxygen, carbon dioxide, or blood pressure just changed. Read the mode, the volume or pressure target, the rate, the FiO2, and the PEEP before you change two of them.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Large tidal volumes and high plateau pressures injure ventilated lung. ARDSNet compared 6 ml/kg predicted body weight with 12 ml/kg. Obstruction fails by stacking: expiratory flow never returns to zero, intrathoracic pressure rises, and venous return falls. Disconnecting lets that gas out. The next settings have to keep it from returning.',
    },
    {
      heading: 'First actions',
      body: 'Height and sex, then predicted body weight, then the ARDSNet volume if this is ARDS. Measure plateau with a pause in a patient who is not fighting the breath. For obstruction with shock, disconnect, then lengthen expiration. The order set sets the rate and the PEEP and FiO2 table. Do not start from a homemade 5 to 8 cm of water grid.',
    },
    {
      heading: 'The error',
      body: 'Using actual body weight. Using 6 to 8 ml/kg as the non-ARDS default and calling it the trial. Aiming driving pressure under 15 as if the trial had that target. Copying a ventilator brand’s screen labels into the order.',
    },
    {
      heading: 'Who to call',
      body: 'The attending or the ICU senior when plateau is over 30 and the volume is already 4 ml/kg, or when pH is under 7.15 and you are about to leave the plateau limit. Respiratory therapy for the mode the order set names. The airway team for a displaced tube or a pneumothorax.',
    },
  ],
  caseStem:
    'ARDS. The patient is a man, 177.8 cm tall. Someone proposes 440 ml because 6 ml/kg of a rounded weight “is about that.”',
  caseMove:
    'Predicted body weight is 50 + 0.91 × (177.8 − 152.4) = 73.1 kg. Six ml/kg is 439 ml. Start there. Keep plateau no more than 30 cm of water. The order set sets the rate and the PEEP and FiO2 pairing. Mortality in the trial was death before discharge home and breathing without assistance, 31.0% versus 39.8%.',
  questions: [
    {
      prompt: 'What is the ARDSNet initial tidal volume?',
      choices: [
        '6 ml per kilogram of predicted body weight.',
        '6 to 8 ml/kg for lungs that are not injured, as the trial protocol.',
        '12 ml/kg actual body weight.',
        'Whatever volume holds PaCO2 at 40.',
      ],
      answer: 'A',
      why: 'The Acute Respiratory Distress Syndrome Network, NEJM 2000. The 7 to 8 ml/kg step is only for severe dyspnea inside that protocol, and only if plateau stays at or below 30. The order set sets the volume when this protocol does not apply.',
    },
    {
      prompt: 'A man is 177.8 cm tall. Which predicted body weight and 6 ml/kg volume match the formula?',
      choices: [
        '73.1 kg and 439 ml.',
        '70 kg and 440 ml.',
        '80 kg and 480 ml from actual weight.',
        '50 kg because the formula starts at 50.',
      ],
      answer: 'A',
      why: '50 + 0.91 × (177.8 − 152.4) = 73.1 kg. Six ml per kilogram is 439 ml. Do not round the volume to 440.',
    },
    {
      prompt: 'Plateau is 34 cm of water and the tidal volume is 6 ml/kg. What does the protocol say?',
      choices: [
        'Reduce by 1 ml/kg steps, down to a minimum of 4, unless the volume is already 4 or the arterial pH is under 7.15.',
        'Leave it, because driving pressure under 15 is the real target.',
        'Increase to 8 ml/kg to fix dyspnea in every patient.',
        'Raise PEEP from a personal 5 to 8 grid.',
      ],
      answer: 'A',
      why: 'Plateau no more than 30 cm of water. The exceptions are a volume already at 4 ml/kg, or arterial pH under 7.15. The order set sets PEEP and FiO2. No driving-pressure target of 15 is in the protocol.',
    },
  ],
  pearls: [
    'Predicted body weight uses the published centimeter formula.',
    '6 ml/kg, plateau no more than 30, then follow the step rules.',
    'The mortality endpoint is discharge home breathing without assistance.',
  ],
  pitfalls: [
    '6 to 8 ml/kg is not the non-ARDS starting range of this trial.',
    '440 ml is the wrong 6 ml/kg volume at 70 inches.',
    'Auto-PEEP shock is treated by letting the chest empty, then changing the settings.',
  ],
  related: [
    { href: '/topics/respiratory-failure/ventilation-physiology-and-modes', label: 'Physiology and modes' },
    { href: '/topics/respiratory-failure/ards-management-icu', label: 'ARDS' },
    { href: '/topics/respiratory-failure/ventilator-waveforms', label: 'Ventilator waveforms' },
    { href: '/topics/respiratory-failure/ventilator-troubleshooting', label: 'Ventilator troubleshooting' },
  ],
})
