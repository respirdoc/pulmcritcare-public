import { renderTeachingPage, type TeachingPageInput } from './teaching-page'

export interface RespiratoryGuide {
  title: string
  description: string
  content: string
}

function guide(title: string, description: string, input: TeachingPageInput): RespiratoryGuide {
  return { title, description, content: renderTeachingPage(input) }
}

export const respiratoryNewGuides = {
  'approach-to-acute-respiratory-failure-icu': guide(
    'First 30 minutes',
    'Oxygen, a person who stays, and a name for the failure: hypoxemia, hypercapnia, or both.',
    {
      bedside:
        'In the first half hour, keep the patient alive and name the failure: hypoxemia, hypercapnia, or both. Support and a reversible cause run in parallel.',
      rounds:
        '“Hypoxemic, on a nonrebreather, tiring. High-flow is going on. Airway help is in the room, not necessarily to intubate yet. The gas is coming. If the pressure falls, that is shock.”',
      mechanism:
        'Oxygen failure and ventilatory failure can coexist. Work of breathing spends the oxygen you are trying to give. A patient who is tiring can look better for a minute and then arrest.',
      algorithm: [
        'Look at effort, oxygen saturation, mental status, and blood pressure before you leave the bedside.',
        'Apply the oxygen device that matches the distress. Escalate if work of breathing is rising.',
        'If the patient cannot protect the airway or is tiring, intubate. Do not trial noninvasive ventilation in a patient who is vomiting or unresponsive.',
        'Send an arterial blood gas when it will change the mode of support. Do not wait on it to start oxygen.',
        'Treat the obvious reversible cause in the room: pneumothorax, opioid, bronchospasm, aspiration, upper-airway obstruction.',
        'Write the first orders: monitors, access, the oxygen device, and who will stay.',
      ],
      table: {
        caption: 'First 30 minutes',
        headers: ['Minute', 'Job', 'You are done when'],
        rows: [
          ['0–5', 'Oxygen and a person who stays', 'Saturation and effort are seen, not assumed'],
          ['5–15', 'Escalate support or call for the airway', 'The device matches the work of breathing'],
          ['15–30', 'Gas, film or ultrasound, a cause', 'You can say hypoxemia, hypercapnia, or both'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Gasping, sleepy, and still on a low-flow cannula. Saturation is falling. Nobody is assigned to stay.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Work of breathing and a falling drive arrive together. Oxygen that is not escalated does not buy time. A blood gas refines the mode after support has started.`,
        },
        {
          heading: 'First actions',
          body: `Raise the oxygen device now. Put one person at the bedside. Prepare to intubate if effort or mental status keeps falling.`,
        },
        {
          heading: 'The error',
          body: `A long differential while the patient tires. Noninvasive ventilation for vomiting or coma. Waiting on a blood gas to increase oxygen.`,
        },
        {
          heading: 'Who to call',
          body: `Call airway help when the patient is sleepy, the saturation is not rising, or you cannot stay ahead of the work of breathing.`,
        },
      ],
      caseStem:
        'A patient with pneumonia is on 6 L nasal cannula, now gasping, saturation 86%, and increasingly sleepy.',
      caseMove:
        'This is failure of the current device. Put on higher support immediately, get help, and prepare for intubation if effort or mental status keeps falling. Do not leave for a long chart review.',
      questions: [
        {
          prompt: 'A gasping, sleepy patient on a low-flow cannula needs:',
          choices: [
            'Immediate escalation of support and a person at the bedside.',
            'A complete differential before any oxygen change.',
            'A sleeping pill.',
            'Discharge planning.',
          ],
          answer: 'A',
          why: 'Work of breathing and mental status come before a finished differential. Oxygen starts now.',
        },
        {
          prompt: 'Noninvasive ventilation is a poor first trial when the patient is:',
          choices: [
            'Vomiting or unresponsive.',
            'Awake, cooperative, and in a COPD exacerbation.',
            'Protecting the airway and asking for a break.',
            'Following commands.',
          ],
          answer: 'A',
          why: 'Aspiration and apnea are airway problems. An awake patient who can protect the airway is the mask candidate.',
        },
        {
          prompt: 'The arterial blood gas in the first minutes is:',
          choices: [
            'Useful, and not a reason to delay oxygen.',
            'Required before any oxygen device is applied.',
            'A substitute for looking at the patient.',
            'Only meaningful after intubation.',
          ],
          answer: 'A',
          why: 'Support first. The gas refines the mode. It does not start the rescue.',
        },
      ],
      pearls: [
        'Sleepiness in respiratory failure is ventilatory failure until proven otherwise.',
        'Assign one person to stay. The rest can fetch.',
        'Name hypoxemia, hypercapnia, or both once the room is safe.',
      ],
      pitfalls: [
        'Documenting a long differential while the patient tires.',
        'Noninvasive ventilation for a vomiting or comatose patient.',
        'Waiting on a blood gas to increase oxygen.',
      ],
      related: [
        { href: '/topics/respiratory-failure/respiratory-failure-overview', label: 'Respiratory failure overview' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  'hypoxemic-respiratory-failure-management': guide(
    'Hypoxemic failure',
    'The oxygen ladder, high-flow, the ROX index, and when the trial has failed.',
    {
      bedside:
        'Hypoxemia is a delivery problem. Climb the oxygen ladder only as fast as work of breathing demands, and intubate when the work is winning.',
      rounds:
        '“Pneumonia on high-flow. Respiratory rate has risen and saturation has not. After 12 hours, a ROX index of 4.88 or higher was the cutoff associated with success in the pneumonia cohort. We are not waiting out a trial that is already failing.”',
      mechanism:
        'Shunt does not fully correct with oxygen, which is why the ladder has an end. The ROX index is the ratio of pulse oximetry to the fraction of inspired oxygen, divided by the respiratory rate. In a prospective cohort of pneumonia treated with high-flow nasal cannula, the best cutoff after 12 hours was 4.88. A ROX index greater than or equal to 4.88 at that hour was associated with a lower risk of mechanical ventilation (hazard ratio 0.273, 95% confidence interval 0.121 to 0.618). That cutoff is for pneumonia, measured after 12 hours. A rising rate and a falling saturation before that hour are still failure of the trial.',
      algorithm: [
        'Nasal cannula for mild hypoxemia and low work.',
        'A face mask or nonrebreather when cannula flow is not enough.',
        'High-flow nasal cannula when the patient needs a high fraction of oxygen and some reduction in work. Recheck rate, saturation, and the ROX index.',
        'After 12 hours of high-flow for pneumonia, a ROX index of 4.88 or higher was the cutoff associated with staying off the ventilator. A lower value, or a rising rate with a falling saturation, is a reason to intubate.',
        'Noninvasive ventilation for an awake patient who can protect the airway. Cardiogenic edema is a better mask candidate than a tiring pneumonia.',
        'Intubate for exhaustion, worsening mental status, refractory hypoxemia, or a trajectory that will not survive the next hour.',
      ],
      table: {
        caption: 'Oxygen ladder',
        headers: ['Step', 'Use it for', 'Leave it when'],
        rows: [
          ['Cannula', 'Mild hypoxemia', 'Flow is maxed or work is up'],
          ['Mask or nonrebreather', 'Higher oxygen need', 'The reservoir is not enough'],
          ['High-flow', 'High FiO2 with some work reduction', 'Rate is rising or the 12-hour ROX index is below 4.88'],
          ['NIV', 'Awake, protecting the airway', 'Tiring, vomiting, or still hypoxemic'],
          ['Intubation', 'Failure of the above, or immediate threat', 'You are still debating a device'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Pneumonia on high-flow. The rate was 34 and is now 40. Saturation is 90%. The patient is sweating.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Roca and colleagues defined the ROX index as the ratio of SpO2/FiO2 to respiratory rate. After 12 hours of high-flow in pneumonia, the best cutoff was 4.88. Blood that bypasses ventilated alveoli does not see the oxygen you add.`,
        },
        {
          heading: 'First actions',
          body: `If the rate is rising and the saturation is not, stop adding devices and intubate. If you are still inside a real high-flow trial, record the ROX index and the clock.`,
        },
        {
          heading: 'The error',
          body: `A third hour of a failing high-flow trial. Noninvasive ventilation in a patient who cannot protect the airway. Chasing saturation while the patient becomes sleepy.`,
        },
        {
          heading: 'Who to call',
          body: `Call the airway team when work of breathing is rising or the patient is tiring. The oxygen saturation target for a stable patient is the order set.`,
        },
      ],
      caseStem:
        'Pneumonia, high-flow at a high fraction of oxygen, respiratory rate 34 an hour ago and 40 now, saturation 90%, patient sweating.',
      caseMove:
        'The rate rose and the saturation did not improve. This trial is failing. Intubate. Do not add a second noninvasive device as a delay. The 4.88 cutoff is the 12-hour pneumonia result, not a reason to watch a patient who is already exhausting.',
      questions: [
        {
          prompt: 'What is the ROX index, and what cutoff was estimated after 12 hours of high-flow in pneumonia?',
          choices: [
            'SpO2/FiO2 divided by respiratory rate. The best cutoff was 4.88.',
            'PaCO2 times respiratory rate. The cutoff was 4.88 at 1 hour in every disease.',
            'A ventilator mode.',
            'Plateau pressure minus PEEP.',
          ],
          answer: 'A',
          why: 'Roca and colleagues: the ratio of pulse oximetry/fraction of inspired oxygen to respiratory rate. After 12 hours, the best cutoff was 4.88. A value at or above 4.88 was associated with a lower risk of mechanical ventilation (hazard ratio 0.273, 95% confidence interval 0.121 to 0.618).',
        },
        {
          prompt: 'Shunt physiology explains why:',
          choices: [
            'Oxygen alone may not fully correct the saturation.',
            'Every patient on a cannula is ready for discharge.',
            'Hypercapnia is impossible.',
            'PEEP is never useful.',
          ],
          answer: 'A',
          why: 'Blood that bypasses ventilated alveoli does not see the inspired oxygen. That is why the ladder has an end.',
        },
        {
          prompt: 'The best noninvasive-ventilation candidate among these is:',
          choices: [
            'Awake cardiogenic pulmonary edema, protecting the airway.',
            'Vomiting and unresponsive.',
            'A respiratory arrest.',
            'A patient who has already failed two mask trials tonight.',
          ],
          answer: 'A',
          why: 'Cardiogenic edema often turns around with pressure in a patient who can protect the airway. Vomiting, arrest, and repeated failure are intubation paths.',
        },
      ],
      pearls: [
        'Watch the rate as hard as you watch the saturation.',
        'The published ROX cutoff of 4.88 is after 12 hours of high-flow in pneumonia.',
        'High-flow is a trial with a clock.',
      ],
      pitfalls: [
        'Chasing saturation with oxygen while the patient becomes hypercapnic and sleepy.',
        'Treating 4.88 as a reason to continue a trial the patient is already failing.',
        'Noninvasive ventilation in a patient who cannot protect the airway.',
      ],
      related: [
        { href: '/topics/respiratory-failure/respiratory-failure-overview', label: 'Overview' },
        { href: '/topics/respiratory-failure/noninvasive-ventilation-icu', label: 'Noninvasive ventilation' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  'hypercapnic-respiratory-failure-management': guide(
    'Hypercapnic failure',
    'COPD, asthma, obesity hypoventilation, neuromuscular weakness, and auto-PEEP.',
    {
      bedside:
        'Hypercapnia is a minute-ventilation problem. Decide whether the patient will not breathe, cannot breathe, or cannot exhale.',
      rounds:
        '“COPD exacerbation, awake, protecting the airway, acidemic. Noninvasive ventilation is on. The order set sets the inspiratory and expiratory pressures. We intubate if the pH keeps falling or the patient tires.”',
      mechanism:
        'CO2 rises when alveolar ventilation falls. COPD and asthma trap gas. Auto-PEEP is alveolar pressure that has not fallen before the next breath, because exhalation never finished. It flattens venous return and raises the work of triggering. Obesity hypoventilation is a loaded chest wall. Neuromuscular disease is a weak pump. Hypoxia is late in a pure pump failure. The vital-capacity and inspiratory-force thresholds are the neuromuscular protocol.',
      algorithm: [
        'If the patient is awake, protecting the airway, and the cause is an exacerbation of COPD or cardiogenic edema, start noninvasive ventilation. The order set sets the pressures.',
        'Give bronchodilators for bronchospasm. Exhalation time treats auto-PEEP: a lower rate and a longer expiratory time. The order set sets the ventilator rate.',
        'A falling pH, a tiring patient, or a worsening mental status is failure of the mask. Intubate.',
        'On the ventilator, do not ventilate at a rate the patient cannot exhale. Watch the flow scalar return to zero.',
        'If hypotension and high auto-PEEP arrive together, a brief disconnect can dump trapped gas. Support the blood pressure. The order set sets that rate.',
        'Neuromuscular failure is a falling vital capacity and a weak inspiratory effort, with a clear film and a still-normal saturation. Intubate for the trajectory. The protocol sets the numbers.',
      ],
      table: {
        caption: 'Why the CO2 is high',
        headers: ['Pattern', 'Mechanism', 'Support'],
        rows: [
          ['COPD or asthma', 'Cannot exhale', 'Mask or a long expiratory time, plus bronchodilators'],
          ['Opioid or low drive', 'Will not breathe', 'Reversal or the airway, not bronchodilators'],
          ['Obesity hypoventilation', 'Loaded chest wall', 'Noninvasive ventilation'],
          ['Neuromuscular', 'Weak pump', 'Support early. Hypoxia is late'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Known COPD, talking in sentences but tiring, pH 7.24, PaCO2 80 mm Hg, on a nonrebreather.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Incomplete exhalation leaves alveolar pressure above zero. That pressure is the preload the right heart was using. A weak pump fails while the saturation is still acceptable and the film is still clear.`,
        },
        {
          heading: 'First actions',
          body: `Start noninvasive ventilation if the patient can cooperate and is not vomiting. Bronchodilate. The order set sets the pressures. Recheck the gas and the work.`,
        },
        {
          heading: 'The error',
          body: `Matching a high respiratory rate in asthma and stacking breaths. Continuing the mask after the patient has stopped waking up. Waiting for hypoxia in Guillain-Barré or myasthenia.`,
        },
        {
          heading: 'Who to call',
          body: `Call for intubation if the patient tires, becomes confused, or will not keep the mask on. The order set sets the ventilator rate after the tube.`,
        },
      ],
      caseStem:
        'Known COPD, talking in sentences but tiring, pH 7.24, PaCO2 80 mm Hg, on a nonrebreather.',
      caseMove:
        'Start noninvasive ventilation if the patient can cooperate and is not vomiting. Bronchodilate. The order set sets the pressures. If the pH falls further or the patient becomes sleepy, intubate and allow time to exhale.',
      questions: [
        {
          prompt: 'Auto-PEEP is:',
          choices: [
            'Alveolar pressure that never fell to zero before the next breath.',
            'The PEEP you set and can always see on the ventilator.',
            'A sign the rate should go up.',
            'Pulmonary embolism.',
          ],
          answer: 'A',
          why: 'Incomplete exhalation. Treat with time to exhale. In a crashing hypotensive patient, a brief disconnect can release the trap. The order set sets the rate you resume.',
        },
        {
          prompt: 'Noninvasive ventilation for a COPD exacerbation is failing when:',
          choices: [
            'The pH is still falling, or the patient is tiring or sleepy.',
            'The patient is more comfortable and the pH is rising.',
            'Bronchodilators have been given once.',
            'The family has arrived.',
          ],
          answer: 'A',
          why: 'A rising pH and less work is success. A falling pH, fatigue, or sleepiness is the tube. The order set sets the mask pressures.',
        },
        {
          prompt: 'Hypotension right after intubation of severe asthma is often:',
          choices: [
            'Auto-PEEP with loss of venous return.',
            'A reason to raise the respiratory rate immediately.',
            'Proof of sepsis only.',
            'A reason to add more PEEP without looking at flow.',
          ],
          answer: 'A',
          why: 'Lower the rate, lengthen exhalation, and consider a brief disconnect if the patient is crashing. The order set sets the vasopressor rate.',
        },
      ],
      pearls: [
        'If expiratory flow does not reach zero, there is auto-PEEP.',
        'A higher rate in obstructive disease traps gas.',
        'Opioid hypoventilation is a drive problem. Bronchodilators will not fix it.',
      ],
      pitfalls: [
        'Matching a high respiratory rate in asthma.',
        'Continuing noninvasive ventilation in a patient who has stopped waking up.',
        'Ignoring neuromuscular weakness because the chest film is clear.',
      ],
      related: [
        { href: '/topics/respiratory-failure/ventilator-waveforms', label: 'Ventilator waveforms' },
        { href: '/topics/acid-base-disorders', label: 'Acid-Base Disorders' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  'noninvasive-ventilation-icu': guide(
    'Noninvasive ventilation',
    'Who gets a mask, how you know it is failing, and when high-flow is the better tool.',
    {
      bedside:
        'Noninvasive ventilation is for a patient who can protect the airway and has a reversible reason to need help for hours, not for coma.',
      rounds:
        '“COPD exacerbation on noninvasive ventilation. The mask seal is good. The pH is up from 7.23 to 7.31. The order set sets the pressures. If the next gas falls, or the patient stops cooperating, we intubate.”',
      mechanism:
        'The difference between inspiratory and expiratory pressure augments tidal volume and clears CO2. Expiratory pressure splints alveoli and the upper airway and treats some cardiogenic edema. A leak means the pressures on the screen are not the pressures in the lung. High-flow nasal cannula heats and humidifies a high oxygen fraction and washes some dead space. It is not bilevel pressure.',
      algorithm: [
        'Use noninvasive ventilation for a COPD exacerbation with respiratory acidosis, and for cardiogenic pulmonary edema, when the patient is awake and not vomiting.',
        'The order set sets the inspiratory and expiratory pressures. Titrate the difference to ventilation and the expiratory pressure to oxygenation.',
        'Reassess comfort, rate, tidal volume, and pH. A trial without a reassessment is a delay.',
        'Stop for a falling pH, a rising rate, refractory hypoxemia, vomiting, or a patient who can no longer cooperate.',
        'Do not use the mask as the plan for respiratory arrest, for secretions the patient cannot clear, or for an airway you are about to lose.',
        'High-flow is the better noninvasive choice for hypoxemic pneumonia when you do not need a pressure difference to clear CO2.',
      ],
      table: {
        caption: 'Mask or tube',
        headers: ['Choose the mask', 'Choose the tube'],
        rows: [
          ['Awake COPD with acidosis you expect to turn', 'pH still falling, or the patient is sleepy'],
          ['Cardiogenic edema, protecting the airway', 'Vomiting, arrest, or a face you cannot mask'],
          ['A seal and a cooperating patient', 'Secretions the patient cannot clear'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `One hour into noninvasive ventilation for COPD, the patient is more confused, the mask is off twice, and the repeat pH is 7.18.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The pressure difference is the ventilation. Expiratory pressure is the splint. A mask that is off is not delivering either one.`,
        },
        {
          heading: 'First actions',
          body: `If the patient is awake and the gas is improving, continue. The order set sets the pressures. If the patient is more confused and the pH is falling, intubate.`,
        },
        {
          heading: 'The error',
          body: `Restarting a failed trial because intubation feels like a defeat. Using the mask for coma. Ignoring a face full of secretions.`,
        },
        {
          heading: 'Who to call',
          body: `Airway help comes to the room when the exam or the gas is worse after a real trial. Do not restart the same mask and hope.`,
        },
      ],
      caseStem:
        'One hour into noninvasive ventilation for COPD, the patient is more confused, the mask is off twice, and the repeat pH is 7.18.',
      caseMove:
        'This trial has failed. Intubate. Do not restart the same settings. The order set sets the pressures you were using and the ventilator rate after the tube.',
      questions: [
        {
          prompt: 'The pressure difference (inspiratory minus expiratory) mainly:',
          choices: [
            'Augments tidal volume and CO2 clearance.',
            'Replaces the need for bronchodilators.',
            'Is the same thing as FiO2.',
            'Treats a pneumothorax.',
          ],
          answer: 'A',
          why: 'Expiratory pressure is the splint. The difference is the ventilation. The order set sets both pressures.',
        },
        {
          prompt: 'A reason to stop noninvasive ventilation immediately is:',
          choices: [
            'Vomiting.',
            'A pH that has improved and a patient who is more awake.',
            'A good mask seal.',
            'A respiratory rate that has fallen from 32 to 20.',
          ],
          answer: 'A',
          why: 'Aspiration risk ends the trial. Improvement is a reason to continue.',
        },
        {
          prompt: 'High-flow nasal cannula is preferred over bilevel pressure when:',
          choices: [
            'The problem is hypoxemia and you do not need a pressure boost to clear CO2.',
            'The patient is in respiratory arrest.',
            'The patient is vomiting blood.',
            'You need to treat tension pneumothorax.',
          ],
          answer: 'A',
          why: 'High-flow is an oxygen and dead-space tool. It is not an airway and it is not bilevel ventilation.',
        },
      ],
      pearls: [
        'Set a clock. A mask trial without a reassessment is a delay.',
        'Leak is a clinical finding. Fix the mask or stop.',
        'High-flow and bilevel pressure treat different problems.',
      ],
      pitfalls: [
        'Noninvasive ventilation for coma.',
        'Restarting a failed trial.',
        'Ignoring secretions the patient cannot clear.',
      ],
      related: [
        { href: '/topics/respiratory-failure/hypercapnic-respiratory-failure-management', label: 'Hypercapnic failure' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  'initiating-mechanical-ventilation': guide(
    'First ventilator orders',
    'Predicted body weight, 6 ml/kg, and a plateau pressure of no more than 30 cm of water.',
    {
      bedside:
        'Write the lung-protective tidal volume from predicted body weight, then check the plateau pressure. The order set sets the starting rate and the PEEP/FiO2 pairs.',
      rounds:
        '“Volume assist-control. Predicted body weight from height and sex. Initial tidal volume 6 ml per kilogram. Plateau pressure no more than 30 cm of water. The order set sets the rate and the PEEP/FiO2 pair. FiO2 of 1.0 is a bridge.”',
      mechanism:
        'The ARDS Network calculated predicted body weight because lung size follows sex and height. For men, 50 + 0.91 × (height in centimeters − 152.4). For women, 45.5 + 0.91 × (height in centimeters − 152.4). The lower-tidal-volume group started at 6 ml per kilogram of that weight and a plateau pressure of no more than 30 cm of water. If the plateau exceeded 30, tidal volume was reduced stepwise by 1 ml per kilogram, to a minimum of 4. If the plateau dropped below 25, tidal volume was increased by 1 ml per kilogram until the plateau was at least 25 or the tidal volume was 6. For severe dyspnea, tidal volume could be increased to 7 to 8 ml per kilogram if the plateau remained 30 or less. Mortality before discharge home and breathing without assistance was 31.0 percent versus 39.8 percent (P = 0.007).',
      algorithm: [
        'Confirm the tube with carbon dioxide, then a film or ultrasound.',
        'Use volume assist-control as the mode the trial used.',
        'Calculate predicted body weight. Initial tidal volume is 6 ml per kilogram of predicted body weight.',
        'Keep plateau pressure at no more than 30 cm of water. Reduce tidal volume by 1 ml/kg steps to a minimum of 4 if the plateau is higher.',
        'The order set sets the respiratory rate and the PEEP/FiO2 pairs. In obstruction, the rate has to let exhalation finish.',
        'If the plateau drops below 25 cm of water, the trial increased tidal volume by 1 ml/kg steps until the plateau was at least 25 or the tidal volume was 6.',
      ],
      table: {
        caption: 'ARDS Network lower-tidal-volume limits',
        headers: ['Item', 'Published value'],
        rows: [
          ['Initial tidal volume', '6 ml per kilogram of predicted body weight'],
          ['Plateau pressure', 'No more than 30 cm of water'],
          ['If plateau is above 30', 'Reduce by 1 ml/kg steps, minimum 4 ml/kg'],
          ['If plateau is below 25', 'Increase by 1 ml/kg steps until plateau is at least 25, or tidal volume is 6'],
          ['Severe dyspnea, plateau still ≤30', 'Tidal volume may be 7 to 8 ml/kg'],
          ['Plateau above 30 still allowed', 'If tidal volume is already 4 ml/kg, or arterial pH is less than 7.15'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Just intubated for pneumonia. Height 70 inches, male. The ventilator was left at 600 ml from the previous patient.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Seventy inches is 177.8 cm. Predicted body weight is 50 + 0.91 × (177.8 − 152.4) = 73.1 kg. Six ml per kilogram is 439 ml. A 600 ml breath is the previous patient, not this lung.`,
        },
        {
          heading: 'First actions',
          body: `Change the tidal volume to 439 ml. Measure the plateau with a half-second inspiratory pause. The order set sets the rate and the PEEP/FiO2 pair.`,
        },
        {
          heading: 'The error',
          body: `Using actual weight, including edema. Leaving the previous tidal volume. Raising the rate in asthma because the CO2 looks high.`,
        },
        {
          heading: 'Who to call',
          body: `If the pressure is crashing or the plateau is high immediately, disconnect, look for auto-PEEP or a mainstem tube, and call. The order set sets the vasopressor rate.`,
        },
      ],
      caseStem:
        'Just intubated for pneumonia. Height 70 inches, male. The ventilator was left on 600 ml because that is what the last patient used.',
      caseMove:
        'Predicted body weight is 50 + 0.91 × (177.8 − 152.4) = 73.1 kg. Six ml per kilogram is 439 ml, not 600. Change the tidal volume and check the plateau. The order set sets the rate and the PEEP/FiO2 pair.',
      questions: [
        {
          prompt: 'Predicted body weight for tidal volume is calculated as:',
          choices: [
            'Men: 50 + 0.91 × (cm − 152.4). Women: 45.5 + 0.91 × (cm − 152.4).',
            'Actual body weight, including edema.',
            'The last patient on that ventilator.',
            'Ideal saturation only.',
          ],
          answer: 'A',
          why: 'ARDS Network, New England Journal of Medicine 2000. Lung size follows sex and height. Edema is not lung.',
        },
        {
          prompt: 'In the lower-tidal-volume protocol, plateau pressure is kept at:',
          choices: [
            'No more than 30 cm of water, reducing tidal volume by 1 ml/kg steps to a minimum of 4.',
            'Whatever the peak pressure is.',
            '5 cm of water in every patient.',
            '50 cm of water, as in the traditional arm.',
          ],
          answer: 'A',
          why: 'Initial tidal volume 6 ml/kg predicted body weight and plateau pressure of no more than 30 cm of water. The minimum tidal volume was 4 ml/kg. A plateau above 30 was allowed if tidal volume was already 4 ml/kg or arterial pH was less than 7.15.',
        },
        {
          prompt: 'A man who is 70 inches tall has just been intubated. The lung-protective tidal volume is:',
          choices: [
            '439 ml.',
            '600 ml, because that was the last patient.',
            '12 ml per kilogram of actual weight.',
            'The height in inches, in milliliters.',
          ],
          answer: 'A',
          why: '177.8 cm. Predicted body weight 50 + 0.91 × (177.8 − 152.4) = 73.1 kg. Six ml per kilogram is 439 ml.',
        },
      ],
      pearls: [
        'Write the height in the order so the tidal volume can be checked.',
        'FiO2 of 1.0 is a bridge, not a resting setting.',
        'Mortality before discharge home, breathing without assistance, was 31.0 percent versus 39.8 percent.',
      ],
      pitfalls: [
        'Using actual weight in an edematous patient.',
        'A high rate in asthma because the CO2 looks high.',
        'Leaving the previous patient’s tidal volume on the machine.',
      ],
      related: [
        { href: '/topics/respiratory-failure/ventilator-management', label: 'Ventilator management' },
        { href: '/topics/respiratory-failure/ventilator-waveforms', label: 'Ventilator waveforms' },
        { href: '/topics/sedation-analgesia-and-delirium', label: 'Sedation and Delirium' },
      ],
    },
  ),
  'ards-management-icu': guide(
    'ARDS',
    'Berlin categories, 6 ml/kg, and prone positioning when the ratio is less than 150 mm Hg.',
    {
      bedside:
        'Call it ARDS when timing, imaging, the origin of the edema, and oxygenation all fit. Ventilate at 6 ml/kg predicted body weight. Prone when the PROSEVA severity criteria are met.',
      rounds:
        '“Berlin moderate: PaO2/FiO2 140 mm Hg on PEEP 10. Tidal volume 6 ml/kg, plateau 26. Not yet at the prone threshold. Prone if the ratio is less than 150 mm Hg with FiO2 at least 0.6, PEEP at least 5, and tidal volume close to 6 ml/kg. Sessions last at least 16 hours.”',
      mechanism:
        'The Berlin definition: onset within 1 week of a known insult or of new or worsening respiratory symptoms; bilateral opacities not fully explained by effusions, lobar or lung collapse, or nodules; respiratory failure not fully explained by heart failure or fluid overload. Mild is 200 mm Hg < PaO2/FiO2 ≤ 300 mm Hg with PEEP or CPAP ≥ 5 cm H2O. Moderate is 100 mm Hg < PaO2/FiO2 ≤ 200 mm Hg with PEEP ≥ 5 cm H2O. Severe is PaO2/FiO2 ≤ 100 mm Hg with PEEP ≥ 5 cm H2O. Those stages were associated with mortality of 27% (95% CI 24%–30%), 32% (95% CI 29%–34%), and 45% (95% CI 42%–48%). PROSEVA defined severe ARDS for prone positioning as PaO2/FiO2 less than 150 mm Hg, with FiO2 at least 0.6, PEEP at least 5 cm of water, and a tidal volume close to 6 ml per kilogram of predicted body weight.',
      algorithm: [
        'Confirm timing, bilateral opacities, origin of edema, and the oxygenation category before you label cardiogenic edema as ARDS.',
        'Initial tidal volume 6 ml per kilogram of predicted body weight. Plateau pressure no more than 30 cm of water, with the ARDS Network step-down to 4 ml/kg.',
        'The order set sets the PEEP/FiO2 pairs. Higher PEEP is limited by plateau pressure and blood pressure.',
        'Prone when PaO2/FiO2 is less than 150 mm Hg, FiO2 is at least 0.6, PEEP is at least 5 cm of water, and tidal volume is close to 6 ml/kg. Sessions of at least 16 hours.',
        'Do not raise tidal volume to chase a normal CO2.',
        'If proning and the lung-protective settings still leave life-threatening hypoxemia, call for ECMO in a candidate.',
      ],
      table: {
        caption: 'Berlin oxygenation',
        headers: ['Severity', 'PaO2/FiO2', 'Pressure'],
        rows: [
          ['Mild', '200 mm Hg < PaO2/FiO2 ≤ 300 mm Hg', 'PEEP or CPAP ≥ 5 cm H2O'],
          ['Moderate', '100 mm Hg < PaO2/FiO2 ≤ 200 mm Hg', 'PEEP ≥ 5 cm H2O'],
          ['Severe', 'PaO2/FiO2 ≤ 100 mm Hg', 'PEEP ≥ 5 cm H2O'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Aspiration yesterday, bilateral infiltrates, filling pressures that do not explain the edema, PaO2/FiO2 90 on PEEP 12, plateau 29 at 6 ml/kg.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The open lung is small. A large tidal volume overdistends it. Prone sessions of at least 16 hours, in patients with PaO2/FiO2 less than 150 mm Hg, reduced 28-day mortality from 32.8% (75 of 229) to 16.0% (38 of 237).`,
        },
        {
          heading: 'First actions',
          body: `Keep 6 ml/kg. Do not chase a normal CO2. This ratio is below 150 on high FiO2 and PEEP at least 5, so prone with a team. The order set sets the PEEP/FiO2 pair.`,
        },
        {
          heading: 'The error',
          body: `Waiting until the ratio “falls toward 100” when it is already less than 150. Labeling cardiogenic edema as ARDS. Raising tidal volume to normalize CO2.`,
        },
        {
          heading: 'Who to call',
          body: `Call the people who prone, and stay for the tube. If life-threatening hypoxemia remains after prone positioning, call for ECMO in a candidate.`,
        },
      ],
      caseStem:
        'Aspiration yesterday, bilateral infiltrates, echo with filling pressures that do not explain the failure, PaO2/FiO2 90 on PEEP 12, plateau 29 at 6 ml/kg, FiO2 0.8.',
      caseMove:
        'This meets Berlin severe ARDS and the PROSEVA prone threshold: PaO2/FiO2 less than 150 mm Hg, FiO2 at least 0.6, PEEP at least 5, tidal volume close to 6 ml/kg. Prone for sessions of at least 16 hours. Do not raise the tidal volume.',
      questions: [
        {
          prompt: 'Which set fits the Berlin definition?',
          choices: [
            'Onset within 1 week, bilateral opacities not fully explained by effusion, collapse, or nodules, edema not fully explained by heart failure or fluid overload, and hypoxemia on PEEP or CPAP of at least 5 cm H2O.',
            'Any unilateral infiltrate.',
            'Chronic fibrosis alone.',
            'Hypoxemia that fully corrects on 1 L of oxygen and a clear film.',
          ],
          answer: 'A',
          why: 'Timing, imaging, origin of edema, and oxygenation. Cardiogenic edema can mimic the film. Say why it is not the whole story.',
        },
        {
          prompt: 'Severe ARDS by the Berlin oxygenation category is:',
          choices: [
            'PaO2/FiO2 ≤ 100 mm Hg with PEEP ≥ 5 cm H2O.',
            'PaO2/FiO2 of 250 mm Hg.',
            'A normal blood gas on room air.',
            'Hypercapnia with a clear film.',
          ],
          answer: 'A',
          why: 'Moderate is 100 mm Hg < PaO2/FiO2 ≤ 200 mm Hg. Severe is PaO2/FiO2 ≤ 100 mm Hg, with PEEP ≥ 5 cm H2O.',
        },
        {
          prompt: 'PROSEVA prone positioning was for patients with:',
          choices: [
            'PaO2/FiO2 less than 150 mm Hg, FiO2 at least 0.6, PEEP at least 5 cm of water, and tidal volume close to 6 ml/kg, in sessions of at least 16 hours.',
            'Any COPD exacerbation.',
            'A patient who is already extubated and walking.',
            'A ratio that has only fallen toward 100, with no FiO2 or PEEP requirement.',
          ],
          answer: 'A',
          why: '28-day mortality was 16.0% (38 of 237) versus 32.8% (75 of 229), hazard ratio 0.39, 95% confidence interval 0.25 to 0.63. Randomized trial.',
        },
      ],
      pearls: [
        'Say the ratio and the PEEP together. Mild uses PEEP or CPAP. Moderate and severe use PEEP.',
        'Permissive hypercapnia keeps the tidal volume at the protocol. A plateau above 30 was allowed if tidal volume was 4 ml/kg or pH was less than 7.15.',
        'Once shock has ended, extra crystalloid becomes edema.',
      ],
      pitfalls: [
        'Labeling cardiogenic edema ARDS and missing the heart.',
        'Raising tidal volume to normalize CO2.',
        'Waiting for a ratio of 100 when the prone threshold is less than 150.',
      ],
      related: [
        { href: '/topics/respiratory-failure/ventilator-management', label: 'Ventilator management' },
        { href: '/topics/respiratory-failure/advanced-rescue-therapies', label: 'Rescue therapies' },
        { href: '/topics/fluid-resuscitation', label: 'Fluid Resuscitation' },
      ],
    },
  ),
} as const
