import { renderTeachingPage } from './teaching-page'

export const ventilatorWaveformsContent = renderTeachingPage({
  bedside:
    'Read pressure, flow, and volume before you sedate the tracing away. The shape tells you resistance, compliance, or gas that never left.',
  rounds:
    '“Peak is high and the plateau is not, so this is resistance. I am checking the tube and the airway before I add sedation. If this were ARDS and the plateau were over 30, the volume step is on the ventilator page.”',
  mechanism:
    'In a volume breath, flow is set and pressure is the result. Peak airway pressure rises with resistance and with elastic load. An end-inspiratory pause drops flow to zero so the pressure you see is plateau, the elastic pressure. Expiratory flow should return to zero before the next breath. If it does not, gas is trapped. A volume trace that fails to return to the baseline is a leak or incomplete emptying.',
  algorithm: [
    'Name the mode: volume-targeted or pressure-targeted. The shape of a normal flow trace is different in each.',
    'If peak pressure is high and plateau is not, look for resistance: the tube, secretions, or bronchospasm.',
    'If peak and plateau are both high, look for compliance: edema, the abdomen, a mainstem intubation, or pneumothorax.',
    'If expiratory flow never reaches zero, treat gas trapping. Disconnect if the blood pressure is falling.',
    'The ARDSNet plateau limit and the volume steps are on the ventilator-management page. The order set sets the rate.',
  ],
  table: {
    caption: 'What the tracing is saying',
    headers: ['Shape', 'Meaning', 'Next look'],
    rows: [
      [
        'High peak, normal plateau',
        'Resistance',
        'Tube, secretions, bronchospasm',
      ],
      [
        'High peak and high plateau',
        'Low compliance or overdistension',
        'Edema, abdomen, mainstem, pneumothorax. In ARDS, follow the plateau rule on the ventilator page',
      ],
      [
        'Expiratory flow still going at the next breath',
        'Incomplete emptying',
        'Lengthen expiration. Disconnect if the pressure is falling',
      ],
      [
        'Volume does not return to baseline',
        'Leak or trapped gas',
        'Cuff, circuit, and the flow trace',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'The alarm is peak pressure, minute ventilation, or a patient who is pulling. The tracing is already on the screen. Look at it before the next drug.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Resistance is a pressure drop along the tube and airways, so it shows up in the peak and disappears when flow stops at the pause. Compliance is the lung and chest wall, so it remains in the plateau. Stacked breaths keep mean intrathoracic pressure high and venous return low.',
    },
    {
      heading: 'First actions',
      body: 'Pause for a plateau if the patient is passive. Compare it with the peak. Watch whether expiratory flow reaches zero. Suction or reposition a tube that explains a resistance pattern. Disconnect a stacking patient whose blood pressure is falling, then change the rate and the inspiratory time so it does not recur. The order set sets the rate.',
    },
    {
      heading: 'The error',
      body: 'Sedating every asynchrony before you look for auto-PEEP. Treating a high peak as a high plateau. Inventing a second plateau cutoff. The ARDSNet sentence is no more than 30 cm of water, and the step-down rules are on the ventilator-management page.',
    },
    {
      heading: 'Who to call',
      body: 'Respiratory therapy for a mode or a circuit you cannot reconcile with the tracing. The airway team for a suspected displaced tube or pneumothorax. The attending when gas trapping and shock are both present.',
    },
  ],
  caseStem:
    'Volume-targeted ventilation. Peak pressure has jumped. An inspiratory pause shows a plateau that is almost unchanged and still well under 30 cm of water. Expiratory flow returns to zero.',
  caseMove:
    'This is resistance, not a compliance problem and not gas trapping. Check the tube depth, pass a suction catheter, and listen for bronchospasm. Do not answer it with a lower tidal volume as the first move. The ARDS plateau rule is a different tracing.',
  questions: [
    {
      prompt: 'Peak pressure is high. Plateau pressure is normal. What does that mean?',
      choices: [
        'Resistance. Look at the tube, secretions, and bronchospasm.',
        'The lung is stiff and the tidal volume must fall first.',
        'Auto-PEEP, because the peak is high.',
        'A leak, because the peak rose.',
      ],
      answer: 'A',
      why: 'The pause removes the flow-related pressure. What remains is elastic pressure. A normal plateau means the new pressure was resistance.',
    },
    {
      prompt: 'Expiratory flow has not returned to zero when the next breath starts, and the blood pressure is falling. What do you do?',
      choices: [
        'Disconnect and let the chest empty, then lengthen expiration.',
        'Raise the rate.',
        'Add sedation as the only action.',
        'Increase the tidal volume.',
      ],
      answer: 'A',
      why: 'Incomplete emptying is trapped gas. Trapped gas can stop venous return. The order set sets the rate you use after the chest has emptied.',
    },
    {
      prompt: 'Volume-targeted ventilation. Peak pressure jumped, the plateau is almost unchanged and still well under 30 cm of water, and expiratory flow returns to zero. What is the first move?',
      choices: [
        'Treat resistance: tube depth, suction, and bronchospasm. Do not lower the tidal volume first.',
        'Lower the tidal volume first, because every high peak is a stiff lung.',
        'Add a driving-pressure target of 15.',
        'Sedate before you look at the tracing.',
      ],
      answer: 'A',
      why: 'A high peak with an unchanged plateau is resistance. Flow back to zero means this is not gas trapping. Peak pressure is not plateau pressure.',
    },
  ],
  pearls: [
    'Peak minus the pause is the resistance story.',
    'Flow that never reaches zero is trapped gas.',
    'Look at the tracing before you deepen sedation.',
  ],
  pitfalls: [
    'A high peak with a normal plateau is not a stiff lung.',
    'Do not invent a second plateau cutoff.',
    'Volume that misses the baseline is a leak or trapped gas, not a reason to ignore the circuit.',
  ],
  related: [
    { href: '/topics/respiratory-failure/ventilator-management', label: 'Ventilator management' },
    { href: '/topics/respiratory-failure/ventilator-troubleshooting', label: 'Ventilator troubleshooting' },
    { href: '/topics/respiratory-failure/ards-management-icu', label: 'ARDS' },
  ],
})
