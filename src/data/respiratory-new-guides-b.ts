import { renderTeachingPage, type TeachingPageInput } from './teaching-page'
import type { RespiratoryGuide } from './respiratory-new-guides'

function guide(title: string, description: string, input: TeachingPageInput): RespiratoryGuide {
  return { title, description, content: renderTeachingPage(input) }
}

export const respiratoryNewGuidesB = {
  'ventilator-troubleshooting': guide(
    'Ventilator troubleshooting',
    'DOPES for the sudden crisis: displacement, obstruction, pneumothorax, equipment, stacked breaths.',
    {
      bedside:
        'When the ventilator alarms and the patient crashes, run DOPES. Disconnect and bag if the patient is dying.',
      rounds:
        '“Sudden high pressure and desaturation. We pulled the patient off, bagged, passed a suction catheter, and the film shows a pneumothorax. The chest tube is in. The order set sets any vasopressor rate.”',
      mechanism:
        'A sudden change is mechanical until proven otherwise. Displacement means the tube left the trachea or went down a mainstem. Obstruction means sputum, a bite, or a kink. Pneumothorax means the lung collapsed under positive pressure. Equipment means the circuit, the sensor, or the oxygen supply. Stacked breaths are auto-PEEP. Peak pressure up with a normal plateau is resistance. Both up is compliance: the lung, the chest wall, or the abdomen.',
      algorithm: [
        'If the patient is dying, disconnect and bag with 100% oxygen. That removes equipment and stacked breaths in one move.',
        'Displacement: look at the tube depth, listen, and get carbon dioxide.',
        'Obstruction: pass a suction catheter. If it does not pass, the tube is the problem.',
        'Pneumothorax: unilateral breath sounds, high pressures, hypotension. Decompress if the physiology is tension.',
        'Equipment: circuit, connections, and the oxygen source. Easy bagging while the ventilator alarms points here.',
        'Stacked breaths: flow not returning to zero, hypotension, obstructive disease. Lower the rate. A brief disconnect dumps the trap. The order set sets the rate you resume.',
      ],
      table: {
        caption: 'DOPES',
        headers: ['Letter', 'Means', 'First check'],
        rows: [
          ['D', 'Displacement', 'Depth, breath sounds, carbon dioxide'],
          ['O', 'Obstruction', 'Suction catheter passes'],
          ['P', 'Pneumothorax', 'Exam, ultrasound, film'],
          ['E', 'Equipment', 'Bag the patient. Does the problem leave?'],
          ['S', 'Stacked breaths', 'Expiratory flow and blood pressure'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Asthma, intubated an hour ago, now hypotensive with high peak pressures. Expiratory flow does not reach zero.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Gas that never left the chest is pressure on the vena cava. Peak pressure without a rise in plateau is the airway, not the alveolus.`,
        },
        {
          heading: 'First actions',
          body: `Disconnect briefly, then resume with a lower rate and a longer expiratory time. Support the blood pressure. The order set sets that rate. Still check displacement, obstruction, and pneumothorax if the patient does not recover.`,
        },
        {
          heading: 'The error',
          body: `Silencing the alarm and adding sedation as the whole plan. Raising the rate in a stacking patient. Forgetting pneumothorax because the story was secretions.`,
        },
        {
          heading: 'Who to call',
          body: `If the pressure does not return after the chest empties, call and look for pneumothorax and a wrong tube. The order set sets the vasopressor rate. A fluid bolus is not the only move.`,
        },
      ],
      caseStem:
        'Asthma, intubated an hour ago, now hypotensive with high peak pressures. Expiratory flow does not reach zero.',
      caseMove:
        'Stacked breaths until proven otherwise. Disconnect briefly, then a lower rate and a longer expiratory time. The order set sets the rate and any vasopressor. Still run displacement, obstruction, and pneumothorax if the patient does not recover.',
      questions: [
        {
          prompt: 'Bagging is easy and the ventilator alarm disappears off the ventilator. Think:',
          choices: [
            'Equipment.',
            'Massive pulmonary embolism as the only possibility.',
            'The family.',
            'A nutrition issue.',
          ],
          answer: 'A',
          why: 'If the lungs bag easily, the circuit or the machine is the suspect.',
        },
        {
          prompt: 'A suction catheter will not pass. The problem is:',
          choices: [
            'Obstruction of the tube.',
            'A normal finding.',
            'Auto-PEEP only.',
            'The FiO2 sensor.',
          ],
          answer: 'A',
          why: 'Bite, plug, or kink. You cannot ventilate through a blocked tube.',
        },
        {
          prompt: 'Peak pressure is high and plateau is normal. The problem is most consistent with:',
          choices: [
            'Airway resistance: bronchospasm, secretions, or a small tube.',
            'Abdominal compartment syndrome only.',
            'A stiff chest wall only.',
            'Low compliance of the lung parenchyma only.',
          ],
          answer: 'A',
          why: 'Plateau reflects the alveolus and the chest wall. The gap between peak and plateau is resistance.',
        },
      ],
      pearls: [
        'Disconnect and bag if the patient is crashing.',
        'Peak high, plateau normal: resistance. Both high: compliance.',
        'Mainstem intubation is displacement. Check the depth.',
      ],
      pitfalls: [
        'Silencing the alarm and adding sedation as the whole plan.',
        'Raising the rate in a stacking patient.',
        'Forgetting pneumothorax because the story was secretions.',
      ],
      related: [
        { href: '/topics/respiratory-failure/ventilator-waveforms', label: 'Ventilator waveforms' },
        { href: '/topics/icu-procedures', label: 'ICU Procedures' },
      ],
    },
  ),
  'weaning-and-extubation': guide(
    'Weaning',
    'A breathing trial asks whether the patient can ventilate. Extubation asks whether the airway is safe.',
    {
      bedside:
        'Every day, ask if the reason for the tube is gone. The rapid shallow breathing index is frequency divided by tidal volume in liters. It does not replace cough and secretions.',
      rounds:
        '“The cause is better. Awake. The breathing trial passed and the frequency-to-tidal-volume ratio is 70. Cough is weak and secretions are thick. We are not extubating on the number. The order set sets the trial.”',
      mechanism:
        'Yang and Tobin measured the ratio of respiratory frequency to tidal volume in liters during one minute of spontaneous breathing. Points to the left of the isopleth of 100 breaths per minute per liter had a 95 percent likelihood that a weaning trial would fail. Points to the right had an 80 percent likelihood of successful weaning. The authors describe a rounded-off threshold value of 100. In the prospective-validation set, sensitivity of the ratio was 0.97, specificity 0.64, positive predictive value 0.78, and negative predictive value 0.95. Prospective cohort. A passed trial with a weak cough is still an airway problem.',
      algorithm: [
        'Screen daily: the cause is improving, the patient wakes, and shock that still needs the tube is gone.',
        'Do the breathing trial with the awakening trial. The order set sets the length and the support used for the trial.',
        'Stop for distress, a climbing rate, a falling volume, hypoxia, or a mental status that quits.',
        'Use the frequency-to-tidal-volume ratio as Yang and Tobin measured it. A value on the failing side of 100 breaths per minute per liter is a warning. It does not give permission by itself.',
        'Extubate when the trial and the airway are both acceptable: cough, secretions, and wakefulness.',
        'A high risk of reintubation gets immediate high-flow or noninvasive ventilation. The order set sets that support.',
      ],
      table: {
        caption: 'Trial versus extubation',
        headers: ['Question', 'Answered by', 'A no looks like'],
        rows: [
          ['Can they ventilate?', 'Spontaneous breathing trial', 'Rate up, volume down, distress'],
          ['Can they protect the airway?', 'Cough, secretions, wakefulness', 'Weak cough, pouring secretions'],
          ['Will they fail in an hour?', 'The risks you can name', 'Heart failure, obesity, a hard airway'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Pneumonia is improving. The patient follows commands. PEEP is 5 and FiO2 is 0.3. Cough is weak. Secretions are thick and frequent. The trial looks calm and the ratio is 70.`,
        },
        {
          heading: 'Pathophysiology',
          body: `A ratio of 70 sits on the success side of 100 breaths per minute per liter. The airway is a separate question. Reintubation is its own injury.`,
        },
        {
          heading: 'First actions',
          body: `Do not extubate on the number. Treat the secretions and reassess the cough. The order set sets the breathing trial.`,
        },
        {
          heading: 'The error',
          body: `Extubating a weak cough because the ratio looks gentle. Leaving a passed trial on the ventilator all afternoon. Using a cuff-leak test as the only criterion.`,
        },
        {
          heading: 'Who to call',
          body: `Call if you are unsure the airway will stay open after the tube comes out. High-risk extubation gets immediate high-flow or noninvasive ventilation. The order set sets that support.`,
        },
      ],
      caseStem:
        'Pneumonia is improving. The patient follows commands, PEEP is 5, FiO2 is 0.3, cough is weak, and secretions are thick and frequent. The breathing trial looks numerically fine and the frequency-to-tidal-volume ratio is 70.',
      caseMove:
        'The trial says the pump works. The airway says extubation will fail. Do not extubate on the number. Treat secretions and reassess the cough. Seventy is on the success side of the isopleth of 100 breaths per minute per liter. It is not permission.',
      questions: [
        {
          prompt: 'The rapid shallow breathing index is:',
          choices: [
            'Respiratory frequency divided by tidal volume in liters, measured during one minute of spontaneous breathing.',
            'Plateau minus PEEP.',
            'Saturation divided by FiO2.',
            'Peak pressure divided by rate.',
          ],
          answer: 'A',
          why: 'Yang and Tobin. The isopleth of 100 breaths per minute per liter separated a 95 percent likelihood of weaning failure on the left from an 80 percent likelihood of success on the right.',
        },
        {
          prompt: 'A passed breathing trial with a weak cough should lead to:',
          choices: [
            'Delay extubation and treat the airway problem.',
            'Immediate extubation because the number passed.',
            'A paralytic.',
            'A higher tidal volume overnight.',
          ],
          answer: 'A',
          why: 'Ventilation and airway protection are separate questions. The ratio does not clear secretions.',
        },
        {
          prompt: 'A high-risk extubation plan often includes:',
          choices: [
            'Immediate high-flow or noninvasive ventilation. The order set sets that support.',
            'Room air and no observation.',
            'Prophylactic reintubation in the hallway.',
            'Stopping all monitoring.',
          ],
          answer: 'A',
          why: 'Reintubation is the complication you are trying not to discover an hour late.',
        },
      ],
      pearls: [
        'Pair the awakening trial with the breathing trial.',
        'The published isopleth is 100 breaths per minute per liter, not a permission slip.',
        'Say the reintubation risks out loud before the tube comes out.',
      ],
      pitfalls: [
        'Extubating on a number with a weak cough.',
        'Leaving a passed trial on the ventilator all afternoon.',
        'A cuff-leak test as the only extubation criterion.',
      ],
      related: [
        { href: '/topics/sedation-analgesia-and-delirium', label: 'Sedation and Delirium' },
        { href: '/topics/respiratory-failure/ventilator-management', label: 'Ventilator management' },
      ],
    },
  ),
  'complications-mechanical-ventilation': guide(
    'Ventilator harm',
    'Volutrauma, ventilator-associated pneumonia, and what positive pressure does to venous return.',
    {
      bedside:
        'The ventilator saves the patient and can injure the lung, the circulation, and the airway. Tidal volume, plateau pressure, and the head of the bed are the prevention you set today.',
      rounds:
        '“Tidal volume 6 ml/kg predicted body weight, plateau no more than 30 cm of water. Head of the bed 30 to 45 degrees. Oral care done. Awakening and breathing trial this morning. Blood pressure dipped when PEEP rose, so we went back.”',
      mechanism:
        'Volutrauma is overdistension. Barotrauma is rupture, including pneumothorax. Atelectrauma is the shear of units that open and close. Together with the inflammation they cause, they are ventilator-induced lung injury. The lower-tidal-volume protocol used 6 ml per kilogram of predicted body weight and a plateau pressure of no more than 30 cm of water. Positive pressure raises intrathoracic pressure and can cut venous return. The 2022 SHEA/IDSA/APIC guidance: elevate the head of the bed to 30–45 degrees. Quality of Evidence: LOW.',
      algorithm: [
        'Prevent volutrauma with 6 ml/kg predicted body weight and a plateau pressure of no more than 30 cm of water.',
        'Elevate the head of the bed to 30–45 degrees unless it is medically contraindicated. Quality of Evidence: LOW.',
        'Add oral care, a sedation target, and a daily breathing trial. The order set sets the sedation target.',
        'When blood pressure falls after a PEEP increase, think of venous return before a third vasopressor. The order set sets that rate.',
        'A new infiltrate, worse gas exchange, and fever after the tube has been in is a pneumonia question. Treat the source on the sepsis pages.',
      ],
      table: {
        caption: 'How the ventilator hurts',
        headers: ['Injury', 'Mechanism', 'What you change'],
        rows: [
          ['Volutrauma', 'Tidal volume too large for the open lung', '6 ml/kg predicted body weight, plateau ≤30 cm of water'],
          ['Atelectrauma', 'Repeated collapse', 'PEEP, without ignoring the plateau'],
          ['Barotrauma', 'Rupture', 'Lower the pressure. Drain a pneumothorax'],
          ['Pneumonia', 'The tube and the secretions', 'Head of the bed 30–45 degrees, oral care, fewer days'],
          ['Hypotension', 'Less venous return', 'Volume state, auto-PEEP, the PEEP you just added'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `ARDS. PEEP just increased from 10 to 16. Mean arterial pressure falls from 75 to 55 mm Hg. Plateau is 32 cm of water.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The PEEP increase cost venous return and pushed the plateau above 30 cm of water. A mean arterial pressure of 55 mm Hg is not a pressure to push through.`,
        },
        {
          heading: 'First actions',
          body: `Go back toward the previous PEEP. Accept a higher FiO2 for the moment. The order set sets the PEEP/FiO2 pair and any vasopressor rate.`,
        },
        {
          heading: 'The error',
          body: `Pushing through a mean arterial pressure of 55 mm Hg and a plateau of 32 to satisfy a table. A flat head of bed for hours. Calling every new fever pneumonia and skipping the exam.`,
        },
        {
          heading: 'Who to call',
          body: `Call if the blood pressure stays down or the plateau will not come to 30 cm of water even at 4 ml/kg. The order set sets the vasopressor rate.`,
        },
      ],
      caseStem:
        'ARDS. PEEP just increased from 10 to 16. Mean arterial pressure falls from 75 to 55 mm Hg. Plateau is 32 cm of water.',
      caseMove:
        'The PEEP increase cost venous return and a plateau above 30 cm of water. Return toward the previous PEEP and accept a higher FiO2 for the moment. The order set sets the pair. Do not push through a mean arterial pressure of 55 mm Hg.',
      questions: [
        {
          prompt: 'Head-of-bed elevation to prevent ventilator-associated pneumonia is:',
          choices: [
            '30 to 45 degrees, unless medically contraindicated. Quality of Evidence: LOW.',
            '0 degrees.',
            'Trendelenburg.',
            'Whatever is left after the turn, permanently.',
          ],
          answer: 'A',
          why: 'SHEA/IDSA/APIC 2022: elevate the head of the bed to 30–45 degrees. Quality of Evidence: LOW.',
        },
        {
          prompt: 'Blood pressure falls immediately after PEEP is raised. A likely mechanism is:',
          choices: [
            'Reduced venous return.',
            'A nutrition deficit.',
            'Too much spontaneous breathing as the only cause.',
            'The head of the bed being at 30 degrees.',
          ],
          answer: 'A',
          why: 'Positive pressure impedes venous return. Auto-PEEP does the same thing without being set.',
        },
        {
          prompt: 'Volutrauma is limited by:',
          choices: [
            'Tidal volume of 6 ml/kg predicted body weight and a plateau of no more than 30 cm of water.',
            'The largest tidal volume the patient will accept.',
            'Actual body weight in an edematous patient.',
            'Ignoring plateau pressure.',
          ],
          answer: 'A',
          why: 'ARDS Network lower-tidal-volume protocol. If the plateau exceeds 30, reduce by 1 ml/kg steps to a minimum of 4.',
        },
      ],
      pearls: [
        'Days on the ventilator are a complication. Ask about a breathing trial daily.',
        'The head-of-bed range is 30 to 45 degrees. Quality of Evidence: LOW.',
        'PEEP has a blood-pressure effect.',
      ],
      pitfalls: [
        'Treating hypotension from PEEP with more fluid in wet ARDS without looking at the right heart.',
        'A flat head of bed for hours.',
        'Calling every new fever pneumonia and skipping the exam.',
      ],
      related: [
        { href: '/topics/respiratory-failure/ventilator-management', label: 'Ventilator management' },
        { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
      ],
    },
  ),
  'special-situations-respiratory-failure': guide(
    'Special populations',
    'Obesity, the postoperative patient, neuromuscular weakness, and sepsis.',
    {
      bedside:
        'The same blood gas is a different disease in obesity, a fresh incision, a weak diaphragm, or septic shock. Change the support, not only the FiO2.',
      rounds:
        '“Obesity: predicted body weight, a ramp, and PEEP for the chest wall. The myasthenia patient is followed for falling strength, not a film. The neuromuscular protocol sets the vital-capacity and inspiratory-force thresholds. Hypoxia is late.”',
      mechanism:
        'Obesity loads the chest wall and closes dependent lung. Lung size is still height and sex, so tidal volume stays on predicted body weight. Postoperative failure is atelectasis, pain, and residual drug. Neuromuscular failure is a pump that tires while the saturation is still acceptable and the film is still clear. The vital-capacity and inspiratory-force numbers that trigger intubation are the neuromuscular protocol. Sepsis injures the lung and the circulation together.',
      algorithm: [
        'Obesity: ramp before induction, use predicted body weight for tidal volume, and expect to need PEEP. The order set sets that PEEP.',
        'Postoperative: sit the patient up, treat pain enough to breathe and not so much that drive stops, and look for residual neuromuscular blockade.',
        'Neuromuscular: follow vital capacity and inspiratory force. Intubate for a falling trajectory. Do not wait for hypoxia. The protocol sets the thresholds.',
        'Sepsis with an injured lung: 6 ml/kg predicted body weight and a plateau of no more than 30 cm of water. Do not flood a wet lung to chase a lactate.',
      ],
      table: {
        caption: 'What changes',
        headers: ['Patient', 'The trap', 'The adjustment'],
        rows: [
          ['Obesity', 'Actual-weight tidal volume, flat positioning', 'Predicted weight, ramp, PEEP'],
          ['Postoperative', 'Pain, atelectasis, residual paralysis', 'Sit up, balance analgesia, reverse the block'],
          ['Neuromuscular', 'A clear film that reassures you', 'Follow strength. Intubate before hypoxia'],
          ['Sepsis', 'Fluid for the lactate into a wet lung', 'Source control and 6 ml/kg'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Guillain-Barré. Clear chest film. Vital capacity has fallen to 15 ml/kg. Inspiratory force is −20 cm H2O. Saturation is 96% on room air.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The pump is failing. The film and the saturation are the wrong reassurance. Hypoxia arrives after the strength is gone.`,
        },
        {
          heading: 'First actions',
          body: `Intubate for the trajectory. The neuromuscular protocol sets the vital-capacity and inspiratory-force thresholds. These measured values are already a falling pump.`,
        },
        {
          heading: 'The error',
          body: `Actual-weight tidal volumes. Waiting for hypoxia in Guillain-Barré or myasthenia. Flooding septic ARDS to treat a lactate.`,
        },
        {
          heading: 'Who to call',
          body: `Call for the airway when strength or vital capacity is falling, or secretions are no longer handled. The order set sets induction and the ventilator rate.`,
        },
      ],
      caseStem:
        'A patient with Guillain-Barré has a clear chest film, a vital capacity that has fallen to 15 ml/kg, and an inspiratory force of −20 cm H2O. Saturation is 96% on room air.',
      caseMove:
        'The film and the saturation are the wrong reassurance. The pump is failing. Intubate before the arrest. The neuromuscular protocol sets the thresholds. Do not wait for hypoxia.',
      questions: [
        {
          prompt: 'Tidal volume in a patient with obesity is based on:',
          choices: [
            'Predicted body weight from height and sex.',
            'Actual weight.',
            'The largest volume that fits.',
            'BMI times 10 ml.',
          ],
          answer: 'A',
          why: 'Men: 50 + 0.91 × (cm − 152.4). Women: 45.5 + 0.91 × (cm − 152.4). Obesity is chest-wall load, met with position and PEEP.',
        },
        {
          prompt: 'Neuromuscular respiratory failure typically declares itself by:',
          choices: [
            'Falling vital capacity and weak inspiratory force, before hypoxia.',
            'A dense lobar infiltrate first.',
            'A high ROX index.',
            'Isolated metabolic alkalosis.',
          ],
          answer: 'A',
          why: 'The saturation can still be 96% on room air when the pump is failing. The protocol sets the numeric thresholds. Hypoxia is late.',
        },
        {
          prompt: 'Postoperative hypoxemia in the first hours is often:',
          choices: [
            'Atelectasis, pain, or residual anesthesia.',
            'Chronic pulmonary fibrosis that appeared during the case.',
            'A reason to ignore the incision.',
            'Always a pulmonary embolism, with no other possibility.',
          ],
          answer: 'A',
          why: 'Sit the patient up, treat pain, and consider residual paralysis. Pulmonary embolism stays on the list. It is not the only item.',
        },
      ],
      pearls: [
        'Ramp the patient with obesity before induction.',
        'A clear film does not clear a weak diaphragm.',
        'Septic respiratory failure is lung-protective ventilation and source control.',
      ],
      pitfalls: [
        'Actual-weight tidal volumes.',
        'Waiting for hypoxia in Guillain-Barré or myasthenia.',
        'Flooding septic ARDS to treat a lactate.',
      ],
      related: [
        { href: '/topics/airway-management', label: 'Airway Management' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/respiratory-failure/ards-management-icu', label: 'ARDS' },
      ],
    },
  ),
  'advanced-rescue-therapies': guide(
    'Rescue therapies',
    'Prone position after lung-protective ventilation is already honest, then ECMO if gas exchange is still life-threatening.',
    {
      bedside:
        'Rescue starts after 6 ml/kg and a plateau of no more than 30 cm of water. Prone positioning is the next step when the PROSEVA criteria are met. ECMO is for a candidate who is still failing after that.',
      rounds:
        '“PaO2/FiO2 95, FiO2 0.7, PEEP 10, tidal volume 6 ml/kg. Prone this morning for at least 16 hours. An inhaled vasodilator is a bridge, not the plan. If the next turn is still life-threatening, we call for ECMO.”',
      mechanism:
        'PROSEVA randomly assigned patients with PaO2/FiO2 less than 150 mm Hg, FiO2 at least 0.6, PEEP at least 5 cm of water, and tidal volume close to 6 ml per kilogram of predicted body weight to prone sessions of at least 16 hours or to supine care. Twenty-eight-day mortality was 16.0% (38 of 237) versus 32.8% (75 of 229), hazard ratio 0.39, 95% confidence interval 0.25 to 0.63. Randomized trial. A recruitment maneuver raises intrathoracic pressure and can drop venous return. An inhaled pulmonary vasodilator can raise saturation or support the right ventricle. It does not replace prone positioning.',
      algorithm: [
        'Confirm 6 ml/kg predicted body weight, plateau pressure no more than 30 cm of water, a cause that is being treated, and a patient who is not being flooded with crystalloid.',
        'Prone when PaO2/FiO2 is less than 150 mm Hg with FiO2 at least 0.6, PEEP at least 5, and tidal volume close to 6 ml/kg. Sessions of at least 16 hours.',
        'A recruitment maneuver is a blood-pressure risk. Do not repeat a maneuver that only caused hypotension.',
        'An inhaled vasodilator is a bridge for hypoxemia or right-ventricular failure. The order set sets that dose.',
        'Call for ECMO when hypoxemia or hypercapnia remains life-threatening after lung-protective ventilation and prone positioning, and the patient is a candidate.',
      ],
      table: {
        caption: 'Rescue, in order',
        headers: ['Step', 'For', 'Stop if'],
        rows: [
          ['Lung-protective ventilation', 'Injured lung', 'Tidal volume or plateau is still wrong'],
          ['Prone, at least 16 hours', 'PaO2/FiO2 <150 with FiO2 ≥0.6 and PEEP ≥5', 'The team cannot do it safely'],
          ['Inhaled vasodilator', 'A bridge, or right-ventricular failure', 'It is being used instead of prone positioning'],
          ['ECMO referral', 'Life-threatening gas exchange in a candidate', 'The call waits until arrest'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Severe ARDS. PaO2/FiO2 80 after 12 hours of 6 ml/kg. Plateau 28. PEEP from the order set. Still deeply hypoxemic. Not yet prone. Someone suggests ECMO immediately and a larger tidal volume.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The ratio is already below 150. Prone sessions of at least 16 hours are the trial that lowered 28-day mortality. A larger tidal volume leaves the protocol that those patients were on.`,
        },
        {
          heading: 'First actions',
          body: `Prone first, unless there is a contraindication. Do not raise the tidal volume. An inhaled vasodilator can bridge the turn. The order set sets that dose.`,
        },
        {
          heading: 'The error',
          body: `ECMO referral instead of a correct tidal volume. Repeating recruitment maneuvers that cause hypotension. Calling for ECMO only after cardiac arrest.`,
        },
        {
          heading: 'Who to call',
          body: `Call the prone team with a plan for the tube. Call for ECMO when gas exchange is still life-threatening after that, early enough that the team can say yes or no.`,
        },
      ],
      caseStem:
        'Severe ARDS, PaO2/FiO2 80 after 12 hours of 6 ml/kg, plateau 28, FiO2 0.8, PEEP from the order set, still deeply hypoxemic. The patient was not prone. Someone suggests ECMO immediately and a larger tidal volume.',
      caseMove:
        'Prone first, for sessions of at least 16 hours, unless there is a contraindication. Do not raise the tidal volume. If proning fails and the patient is a candidate, call for ECMO. An inhaled vasodilator can be a bridge. The order set sets that dose.',
      questions: [
        {
          prompt: 'Before ECMO referral for ARDS you should already have:',
          choices: [
            'Lung-protective ventilation and, when the PROSEVA criteria are met and it is safe, a prone trial of at least 16 hours.',
            'A tidal volume based on actual weight.',
            'Skipped PEEP because it is complicated.',
            'Waited for cardiac arrest.',
          ],
          answer: 'A',
          why: 'PROSEVA: PaO2/FiO2 less than 150 mm Hg, FiO2 at least 0.6, PEEP at least 5, tidal volume close to 6 ml/kg. ECMO is for failure after that care.',
        },
        {
          prompt: 'A recruitment maneuver’s immediate risk is:',
          choices: [
            'Hypotension from high intrathoracic pressure.',
            'Hypoglycemia.',
            'A mandatory improvement in every patient.',
            'Replacement of prone positioning in every case.',
          ],
          answer: 'A',
          why: 'Watch the blood pressure. A maneuver that only causes shock should not be repeated.',
        },
        {
          prompt: 'An inhaled pulmonary vasodilator in ARDS is:',
          choices: [
            'A bridge, not a substitute for prone positioning. The order set sets the dose.',
            'The first setting you change, before tidal volume.',
            'A reason to skip prone positioning always.',
            'Treatment for a malpositioned endotracheal tube.',
          ],
          answer: 'A',
          why: 'It can raise saturation or help the right ventricle. It does not replace 6 ml/kg or prone sessions of at least 16 hours.',
        },
      ],
      pearls: [
        'Prone positioning is a team procedure. The tube is the part that fails.',
        'Call for ECMO early enough that the team can say yes or no.',
        'Twenty-eight-day mortality in PROSEVA was 16.0% versus 32.8%.',
      ],
      pitfalls: [
        'ECMO referral instead of a correct tidal volume.',
        'Repeating recruitment maneuvers that cause hypotension.',
        'Proning without enough people.',
      ],
      related: [
        { href: '/topics/respiratory-failure/ards-management-icu', label: 'ARDS' },
        { href: '/topics/respiratory-failure/ventilator-management', label: 'Ventilator management' },
        { href: '/topics/goals-of-care', label: 'Goals of Care' },
      ],
    },
  ),
  'respiratory-failure-cases-icu': guide(
    'Cases',
    'Three decisions: a mask that is working, a wrong tidal volume, and a sudden crisis.',
    {
      bedside:
        'A better blood gas on noninvasive ventilation is success. A tidal volume from the previous patient is not 6 ml/kg. A deviated trachea with shock after a line is tension until the air is out.',
      rounds:
        '“Case one stays on the mask. Case two is 439 ml, not 700. Case three is decompression, not a breathing trial.”',
      mechanism:
        'Success on the mask is a rising pH and a patient who is waking. Predicted body weight uses the ARDS Network formulas. Tension physiology is shock from pleural pressure, and the treatment is getting the air out.',
      algorithm: [
        'Say whether the patient is tiring, protecting the airway, and perfusing.',
        'Name hypoxemia, hypercapnia, or both.',
        'Pick the device or the setting change.',
        'Name the check that proves you were right, and when you will do it.',
      ],
      table: {
        caption: 'If you are staring at',
        headers: ['Problem', 'The move'],
        rows: [
          ['A mask that is working', 'Continue it'],
          ['A tidal volume from the last patient', 'Recalculate predicted body weight'],
          ['Shock and a silent chest', 'Decompress'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `COPD, noninvasive ventilation for two hours. The pH was 7.26 and is now 7.34. Rate 22. Awake, mask on, talking.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The pH rose and the patient is awake. That is a mask that is working. Intubation is for the version of this case in which the pH falls and the patient becomes sleepy.`,
        },
        {
          heading: 'First actions',
          body: `Continue the mask and the bronchodilators. The order set sets the pressures. Reassess.`,
        },
        {
          heading: 'The error',
          body: `Intubating a patient whose mask trial is working. Leaving 700 ml on a man whose predicted body weight is 73.1 kg. Waiting for a film in tension physiology.`,
        },
        {
          heading: 'Who to call',
          body: `Call for the airway if the work returns, the mask comes off, or the gas worsens. Call for a chest procedure if the chest is silent and the pressure is falling.`,
        },
      ],
      caseStem:
        'COPD, noninvasive ventilation for two hours, was pH 7.26 and is now pH 7.34, rate 22, awake, mask on, talking.',
      caseMove:
        'This trial is working. Do not intubate a success. Continue noninvasive ventilation and bronchodilators. The order set sets the pressures. The failure version is a falling pH and a sleepy patient, and that version gets a tube.',
      questions: [
        {
          prompt: 'A man who is 5 feet 10 inches tall was just intubated. The tidal volume was left at 700 ml. The lung-protective tidal volume is:',
          choices: [
            '439 ml.',
            '700 ml.',
            '1000 ml.',
            'The actual weight in pounds.',
          ],
          answer: 'A',
          why: '5 feet 10 inches is 177.8 cm. Predicted body weight is 50 + 0.91 × (177.8 − 152.4) = 73.1 kg. Six ml per kilogram is 439 ml.',
        },
        {
          prompt: 'Sudden desaturation, high pressure, trachea deviated, hypotension after a central line. The first move is:',
          choices: [
            'Decompress a tension pneumothorax.',
            'Start a spontaneous breathing trial.',
            'Increase the tidal volume.',
            'A nutrition consult.',
          ],
          answer: 'A',
          why: 'Tension is shock from pleural air. Do not wait on a formal film if the patient is dying.',
        },
        {
          prompt: 'High-flow for pneumonia, rate climbed from 24 to 40, saturation fell to 88% on a high FiO2. The move is:',
          choices: [
            'Intubate. The noninvasive trial has failed.',
            'Add a benzodiazepine so the rate looks better.',
            'Discharge.',
            'Lower the FiO2 to make the ROX index look higher.',
          ],
          answer: 'A',
          why: 'A rising rate and a falling saturation is failure. The 4.88 cutoff is the 12-hour pneumonia result, not a reason to sedate the rate or to lower FiO2 for the arithmetic.',
        },
      ],
      pearls: [
        'A better blood gas on the mask is success.',
        'Do the predicted-body-weight arithmetic out loud.',
        'Tension physiology does not wait on a film.',
      ],
      pitfalls: [
        'Intubating a COPD patient whose mask trial is working.',
        'Sedating a high respiratory rate that was failure.',
        'Skipping DOPES because the alarm is annoying.',
      ],
      related: [
        { href: '/topics/respiratory-failure/noninvasive-ventilation-icu', label: 'Noninvasive ventilation' },
        { href: '/topics/respiratory-failure/initiating-mechanical-ventilation', label: 'First ventilator orders' },
        { href: '/topics/respiratory-failure/ventilator-troubleshooting', label: 'Ventilator troubleshooting' },
      ],
    },
  ),
} as const
