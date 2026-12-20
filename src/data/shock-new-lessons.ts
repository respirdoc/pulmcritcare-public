import { teachingLesson } from './teaching-page'

export const shockNewLessons = [
  teachingLesson(
    'obstructive-shock',
    'Obstructive shock',
    'Four killers. Each one has a maneuver that is the treatment.',
    5,
    {
      bedside:
        'Obstructive shock is tamponade, tension pneumothorax, massive pulmonary embolism, or auto-PEEP. A vasopressor can hold the pressure. The maneuver removes the obstruction.',
      rounds:
        '“Obstructive picture. Tamponade, tension, a massive clot, or auto-PEEP before another vasopressor. Ultrasound decides which call is first. We will not intubate tamponade as the opening move. The order set sets the vasopressor rate.”',
      mechanism:
        'The left ventricle is not filling because something outside the pump is in the way: pressure around the heart, pressure in the pleura, a clot in the pulmonary arteries, or gas stacked in the chest by the ventilator. A vasopressor does not remove that obstruction. Positive pressure and induction drugs can remove the last preload in tamponade and stop the output.',
      algorithm: [
        'Name the four: tamponade, tension pneumothorax, massive pulmonary embolism, and auto-PEEP.',
        'Do the maneuver that belongs to the one you find. The order set sets any vasopressor rate used as a bridge.',
        'Tamponade drainage is the cardiac emergencies problem. Tension drainage is the procedures problem. Auto-PEEP is ventilator troubleshooting. Embolism is pulmonary embolism and acute right ventricular failure.',
        'If ultrasound is in the room, use it to decide which call is first.',
        'Before any induction, say that intubation can precipitate arrest. Fix what you can fix first.',
      ],
      table: {
        caption: 'The maneuver is the treatment',
        headers: ['Cause', 'The move', 'The next call'],
        rows: [
          ['Tamponade', 'Drain the pericardium', 'Cardiac emergencies'],
          ['Tension pneumothorax', 'Decompress the pleura', 'Procedures, and the pleural lesson'],
          ['Massive embolism', 'Support the right heart and call for reperfusion', 'Pulmonary embolism and acute RV failure'],
          ['Auto-PEEP', 'Disconnect and let the chest empty, then change the ventilator', 'Ventilator troubleshooting'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Sudden hypotension, especially on a ventilator, with poor breath sounds, a distended neck, or a right-heart story. The pressure drug is already running and the patient is still falling.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Output falls because filling is blocked. Extra preload does not cross a pericardial or pleural pressure, and it can worsen a dilated right ventricle. Stacked breaths raise intrathoracic pressure until venous return stops.`,
        },
        {
          heading: 'First actions',
          body: `Disconnect the ventilator if breath stacking is possible, and watch whether the pressure returns as the chest empties. Look for pneumothorax and tamponade in the room. Call for the maneuver while the vasopressor runs. The order set sets that rate.`,
        },
        {
          heading: 'The error',
          body: `Raising the vasopressor as the only action. Intubating tamponade before the pericardium is drained. Sending a crashing patient for a confirmatory scan before decompression.`,
        },
        {
          heading: 'Who to call',
          body: `Call the person who can drain the pericardium, the pleura, or reperfuse a massive embolism, and stay until the maneuver is done. Call the airway team before induction if the patient still has tamponade.`,
        },
      ],
      caseStem:
        'A ventilated patient with obstructive lung disease is suddenly hypotensive. Breath sounds are poor and the ventilator is alarming. Someone reaches for a norepinephrine increase as the only action.',
      caseMove:
        'Disconnect the ventilator and see if the pressure returns as the chest empties. If it does not, look for tension and tamponade before you settle on a higher infusion. The order set sets that rate. Phenotypes and drug class are on shock states and vasopressors.',
      questions: [
        {
          prompt: 'What treats obstructive shock?',
          choices: [
            'The maneuver that removes the obstruction. A vasopressor is a bridge.',
            'A higher vasopressor dose alone.',
            'A fluid bolus for every case.',
            'Waiting for a morning echocardiogram.',
          ],
          answer: 'A',
          why: 'The lesion is mechanical. The drug does not move the air, the blood, or the clot. The order set sets the bridge rate.',
        },
        {
          prompt: 'Sudden hypotension in an obstructed, ventilated patient. What do you do with the ventilator?',
          choices: [
            'Disconnect and let the chest empty while you reassess.',
            'Increase the rate.',
            'Ignore it and start an inotrope.',
            'Extubate immediately without a plan.',
          ],
          answer: 'A',
          why: 'Auto-PEEP is treated by letting the trapped gas out, then changing the settings so it does not recur.',
        },
        {
          prompt: 'Why say something about intubation before you induce a patient with tamponade?',
          choices: [
            'Positive pressure and the drugs can remove the last preload and precipitate arrest.',
            'Intubation cures tamponade.',
            'The tube is the drain.',
            'Sedation is optional in tamponade.',
          ],
          answer: 'A',
          why: 'Pericardial pressure was keeping filling pressure above the obstruction. Take venous return away and the output stops.',
        },
      ],
      pearls: [
        'Say the four causes out loud so one of them is not forgotten.',
        'Ultrasound reorders the calls. It does not replace the maneuver.',
        'A rising vasopressor in obstructive shock means the maneuver has not happened yet.',
      ],
      pitfalls: [
        'Another vasopressor while the chest is full of air.',
        'Intubating tamponade as the first move.',
        'A confirmatory scan before decompression in a crashing patient.',
      ],
      related: [
        { href: '/topics/shock-hemodynamics/shock-states-vasopressors', label: 'Shock states and vasopressors' },
        { href: '/topics/shock-hemodynamics/acute-rv-failure', label: 'Acute RV failure' },
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
        { href: '/topics/respiratory-failure/ventilator-troubleshooting', label: 'Ventilator troubleshooting' },
      ],
    },
  ),
  teachingLesson(
    'cardiogenic-shock-before-mechanical-support',
    'Cardiogenic shock before mechanical support',
    'Cold, congested, and a pump that is not filling the pressure. Hold the room until the shock team arrives.',
    6,
    {
      bedside:
        'Cardiogenic shock is a cold, congested patient whose pump is not producing pressure. Support the pressure, do not flood a wet patient, and name the cause while the shock team is coming.',
      rounds:
        '“Cardiogenic shock, likely ischemic. Cold and wet. The vasopressor from the order set is holding the pressure. The order set sets the rate. No liter. The shock team is coming. No device until they are here.”',
      mechanism:
        'When the left ventricle cannot eject, forward flow falls and blood backs into the lungs. The skin is cold because flow is low. More preload does not help a ventricle that is already overfilled. Coronary perfusion still needs an arterial pressure, which is why a vasopressor is the bridge. Ischemia, a valve, a rhythm, and myocarditis change the call. A temporary device is the shock team’s decision.',
      algorithm: [
        'Recognize cold and congested, with a pump that is not filling the arterial pressure.',
        'Support the blood pressure from the order set. The order set sets the vasopressor rate and any inotrope rate.',
        'Do not give a fluid bolus to a wet patient.',
        'Name a cause: ischemia, valve, rhythm, or myocarditis. Ischemia is also a cardiac emergencies problem. A failing right ventricle is acute right ventricular failure.',
        'Call the shock team when the pressure and the perfusion are failing, or when a temporary device is in the conversation. Device settings are theirs.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `A patient with heart failure or an acute coronary syndrome who is cold, breathless, and hypotensive, with wet lungs. The neck veins are up. Someone is about to hang a liter.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Stroke volume is the failed step. Congestion is the backup. A bolus raises pulmonary edema without raising output once the ventricle is on the flat part of its curve. Coronary flow depends on the arterial pressure the pump can no longer make.`,
        },
        {
          heading: 'First actions',
          body: `Start or continue the vasopressor the order set specifies. The order set sets the rate. Get an electrocardiogram and treat a rhythm you can treat. Call the shock team. Do not hang the liter.`,
        },
        {
          heading: 'The error',
          body: `A fluid challenge in a congested patient. An inotrope dose that is not on the order set. Waiting to call until a device is the only remaining option.`,
        },
        {
          heading: 'Who to call',
          body: `Call the shock team and the clinician who can open a coronary artery if ischemia is the cause. Call the right-heart team when the failing chamber is the right ventricle.`,
        },
      ],
      caseStem:
        'A patient with known heart failure is cold, breathless, and hypotensive. Lung ultrasound shows a wet pattern. A colleague asks for a fluid challenge “to be sure,” and no one has called the shock team.',
      caseMove:
        'Do not give the liter. Support the pressure from the order set, call the team, and look for ischemia and a rhythm. Volume tolerance is on responsiveness and tolerance. If the right ventricle is the failing chamber, use the acute right ventricular failure guide.',
      questions: [
        {
          prompt: 'Which picture is cardiogenic shock before a device?',
          choices: [
            'Cold, congested, and a pump that is not producing the pressure.',
            'Warm, vasodilated, with a bounding pulse.',
            'A tense pneumothorax.',
            'Hemorrhage with a flat neck.',
          ],
          answer: 'A',
          why: 'Low flow plus congestion is the pump. The other pictures are different shocks.',
        },
        {
          prompt: 'What do you do with volume in a wet, cold patient?',
          choices: [
            'Be careful. More preload can worsen edema without raising output.',
            'Give a standing bolus because all shock is fluid-responsive.',
            'Ignore congestion.',
            'Start maintenance fluid.',
          ],
          answer: 'A',
          why: 'The ventricle is the problem. Flooding it is not a test the patient needs.',
        },
        {
          prompt: 'Who chooses a temporary mechanical support device, and who sets the drug rate?',
          choices: [
            'The shock team chooses the device. The order set sets the vasopressor and inotrope rates.',
            'Whoever is holding the bag of saline.',
            'A calculator with no protocol.',
            'The family, in the hallway, tonight.',
          ],
          answer: 'A',
          why: 'Hold the room, name the cause, and use the order set for the rate. The device decision belongs to the shock team.',
        },
      ],
      pearls: [
        'Cold and wet is a call, not a fluid order.',
        'Name the cause while the team is driving in. Ischemia and rhythm change what they do on arrival.',
        'A right-sided infarct is the right-ventricular guide, not a reflexive preload load.',
      ],
      pitfalls: [
        'A liter for undifferentiated hypotension in a congested patient.',
        'An inotrope rate that is not on the order set.',
        'Waiting to call until a device is the only remaining option.',
      ],
      related: [
        { href: '/topics/shock-hemodynamics/shock-states-vasopressors', label: 'Shock states and vasopressors' },
        { href: '/topics/shock-hemodynamics/acute-rv-failure', label: 'Acute RV failure' },
        { href: '/topics/fluid-resuscitation/responsiveness-and-tolerance', label: 'Responsiveness and tolerance' },
        { href: '/topics/simulators', label: 'Simulators' },
      ],
    },
  ),
  teachingLesson(
    'perfusion-not-the-blood-pressure',
    'Perfusion, not the blood pressure',
    'Skin, urine, mental status, and the lactate trend. The pressure is one of them.',
    7,
    {
      bedside:
        'Shock is failed perfusion. Mottled skin with a familiar blood pressure is still shock. For septic shock on vasopressors, the initial target is a mean arterial pressure of 65 mm Hg, not a higher target.',
      rounds:
        '“Mean arterial pressure is 65 on norepinephrine. The order set sets the rate. The knees are mottled, urine has stopped, and the lactate is higher than the last one. We are guiding resuscitation to decrease the lactate, and we are using capillary refill as an adjunct. No fluid unless the patient will tolerate it.”',
      mechanism:
        'Blood pressure is flow times resistance. Resistance can hold a number while flow to the skin, the kidney, and the brain is poor. Serum lactate is a marker of cellular stress, not a direct measure of tissue perfusion, and it has causes other than hypoperfusion. Capillary refill, mottling, and the temperature of the extremities are bedside signs of that flow.',
      algorithm: [
        'For adults with septic shock on vasopressors, target an initial mean arterial pressure of 65 mm Hg rather than a higher target. The order set sets the vasopressor rate.',
        'Look at skin, capillary refill, urine, and mental status every time you look at the pressure.',
        'For adults with sepsis or septic shock and an elevated lactate, guide resuscitation to decrease serum lactate. Interpret the lactate with the exam and with other causes of a high lactate.',
        'For adults with septic shock, use capillary refill time as an adjunct to the other perfusion measures.',
        'A falling lactate with wet lungs is not an order for more volume. Stop when the patient will not tolerate another liter.',
      ],
      table: {
        caption: 'What the 2021 Surviving Sepsis Campaign says about the number',
        headers: ['Decision', 'Recommendation'],
        rows: [
          [
            'Initial mean arterial pressure in septic shock on vasopressors',
            '65 mm Hg rather than a higher target. Strong recommendation, moderate-quality evidence',
          ],
          [
            'Elevated lactate',
            'Guide resuscitation to decrease serum lactate. Weak recommendation, low-quality evidence',
          ],
          [
            'Capillary refill',
            'Use it to guide resuscitation as an adjunct. Weak recommendation, low-quality evidence',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `The arterial line looks familiar and the knees are mottled. The patient is newly confused. Urine has stopped. A lactate was sent once and not repeated.`,
        },
        {
          heading: 'Pathophysiology',
          body: `ANDROMEDA-SHOCK compared a strategy targeting capillary-refill normalization with a strategy aiming at lactate normalization or a 20% decrease every 2 hours in the first 8 hours of septic shock. At day 3 the mean SOFA score was 5.6 (SD 4.3) versus 6.6 (SD 4.7). Twenty-eight-day mortality was 34.9% versus 43.4% (hazard ratio 0.75; 95% CI 0.55 to 1.02). That mortality difference did not reach statistical significance.`,
        },
        {
          heading: 'First actions',
          body: `Set the initial mean arterial pressure target at 65 mm Hg if the patient is in septic shock on vasopressors. Repeat the lactate and read it next to the skin and the urine. Use capillary refill as an adjunct. Examine the lungs before any further fluid.`,
        },
        {
          heading: 'The error',
          body: `Reassurance from a normal pressure. A single lactate used as a fluid order. More fluid for a falling lactate in a wet patient. Chasing a mean arterial pressure above 65 mm Hg as the initial target.`,
        },
        {
          heading: 'Who to call',
          body: `Call the shock team when the skin, the urine, and the mental status are worse despite a mean arterial pressure of 65 mm Hg. Say that the pressure target is met and the perfusion is not.`,
        },
      ],
      caseStem:
        'The mean arterial pressure is 65 mm Hg on norepinephrine. The knees are mottled, the patient is newly confused, and urine output has stopped. The lactate was sent once, an hour ago. A fluid bolus is proposed because the lactate “was high.”',
      caseMove:
        'The initial target of 65 mm Hg is already met. Repeat the lactate, check capillary refill, and examine the lungs and the right heart before any liter. Guide resuscitation to decrease the lactate, and stop volume when the patient will not tolerate it. The volume decision is on the next liter.',
      questions: [
        {
          prompt: 'What is the initial mean arterial pressure target for an adult with septic shock on vasopressors?',
          choices: [
            '65 mm Hg, rather than a higher target.',
            '80 to 85 mm Hg for every adult.',
            'Whatever number looks familiar on the monitor.',
            'There is no target once mottling is present.',
          ],
          answer: 'A',
          why: 'The 2021 Surviving Sepsis Campaign recommendation is an initial target mean arterial pressure of 65 mm Hg over higher targets. Strong recommendation, moderate-quality evidence. The order set sets the rate that gets you there.',
        },
        {
          prompt: 'How is an elevated lactate used during resuscitation?',
          choices: [
            'Guide resuscitation to decrease it, and read it with the exam and with other causes of a high lactate.',
            'A single number chooses a fluid volume.',
            'A falling lactate in wet lungs means give another liter.',
            'Lactate replaces looking at the patient.',
          ],
          answer: 'A',
          why: 'The suggestion is to guide resuscitation to decrease serum lactate in patients with an elevated level. Weak recommendation, low-quality evidence. The remark says to interpret it in context. Wet lungs are a reason to stop volume.',
        },
        {
          prompt: 'What did ANDROMEDA-SHOCK show for 28-day mortality?',
          choices: [
            '34.9% with the peripheral-perfusion strategy and 43.4% with the lactate strategy. The hazard ratio was 0.75, 95% CI 0.55 to 1.02.',
            'A statistically significant mortality reduction that replaced every other exam.',
            'Identical mortality and no difference in organ dysfunction.',
            'Capillary refill is contraindicated once a lactate has been sent.',
          ],
          answer: 'A',
          why: 'The mortality difference did not reach statistical significance. Day-3 mean SOFA was lower with the capillary-refill strategy, 5.6 versus 6.6. Capillary refill is an adjunct, not a replacement for the lactate suggestion.',
        },
      ],
      pearls: [
        'Say “perfusing” or “not perfusing.” A mean arterial pressure of 65 mm Hg can still sit next to mottled skin.',
        'Urine that stopped is data. Confirm the bladder before you call it the kidney.',
        'The order set sets the vasopressor rate. The target is 65 mm Hg, not a higher initial target.',
      ],
      pitfalls: [
        'Reassurance from a familiar pressure while the skin is mottled.',
        'A single lactate used as an order for fluid.',
        'More fluid for a falling lactate in a wet patient.',
      ],
      related: [
        { href: '/topics/shock-hemodynamics/modern-hemodynamic-framework', label: 'Beyond classic shock types' },
        { href: '/topics/fluid-resuscitation/the-next-liter', label: 'The next liter' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
      ],
    },
  ),
  teachingLesson(
    'anaphylaxis',
    'Anaphylaxis',
    'Stop the trigger. Intramuscular epinephrine is the first drug, into the anterolateral thigh.',
    8,
    {
      bedside:
        'Anaphylaxis is sudden vasodilated shock with skin or airway findings after a drug, a food, or a transfusion. Stop the trigger. Give intramuscular epinephrine. The intravenous route is not the initial treatment.',
      rounds:
        '“Anaphylaxis after the antibiotic. Infusion stopped. Epinephrine 0.5 mg intramuscularly into the anterolateral thigh, 0.5 mL of 1 mg/mL. We repeat every 5 to 15 minutes if symptoms are refractory. Airway is being watched. Fluids and a vasopressor only if shock remains. The order set sets those rates. The drug is documented as an allergy.”',
      mechanism:
        'Mediators dilate the circulation, leak fluid, and swell the airway. Intramuscular epinephrine reverses that effect. Fluids replace what leaked, and a vasopressor supports the pressure if shock remains, but neither is the first drug. Bolus intravenous epinephrine can cause fatal arrhythmias, which is why the intravenous route is not the initial treatment. Airway edema and vascular tone do not recover on the same clock.',
      algorithm: [
        'Stop the trigger: the infusion, the transfusion, the exposure.',
        'Inject epinephrine intramuscularly into the vastus lateralis of the quadriceps, the anterolateral thigh. The dose is 0.01 mg/kg of body weight, to a maximum total dose of 0.5 mg, of the 1 mg/mL solution.',
        'For teenagers and adults the simplified dose is 0.5 mg, which is 0.5 mL of 1 mg/mL. Repeat every 5 to 15 minutes if symptoms are refractory.',
        'Support the airway. Place the patient supine unless respiratory distress makes sitting the better position. Swelling can progress after the pressure returns.',
        'If shock remains after intramuscular epinephrine, give fluid and a vasopressor. The order set sets the fluid volume and the infusion rate. Intravenous epinephrine is not the opening dose.',
      ],
      table: {
        caption: 'Intramuscular epinephrine, 1 mg/mL (1:1000)',
        headers: ['Who', 'Dose', 'Volume'],
        rows: [
          ['Infants under 10 kg', '0.01 mg/kg', '0.01 mL/kg'],
          ['Children aged 1 to 5 years', '0.15 mg', '0.15 mL'],
          ['Children aged 6 to 12 years', '0.3 mg', '0.3 mL'],
          ['Teenagers and adults', '0.5 mg', '0.5 mL'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Minutes after a drug, a food, or a blood product: hypotension, flush, wheeze, or swelling. The infusion may still be running.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The World Allergy Organization 2020 guidance: the dose for healthcare professionals is 0.01 mg/kg of body weight, to a maximum total dose of 0.5 mg, intramuscularly. Repeat every 5 to 15 minutes if symptoms are refractory. The intravenous route is not recommended for the initial treatment because bolus administration can cause potentially fatal arrhythmias.`,
        },
        {
          heading: 'First actions',
          body: `Stop the trigger with your hand. Give the intramuscular dose into the anterolateral thigh. Watch the airway. Write the culprit in the allergy list before the next shift gives it again.`,
        },
        {
          heading: 'The error',
          body: `Leaving the trigger running. Treating this as a sepsis fluid plan. Giving an intravenous bolus of epinephrine as the first dose. Leaving the bedside when the pressure recovers and the voice is changing.`,
        },
        {
          heading: 'Who to call',
          body: `Call for airway help if there is stridor, swelling, or tiring. If intramuscular doses are refractory, an intravenous infusion is for a monitored patient and a clinician experienced with the dilution. The order set sets that infusion rate.`,
        },
      ],
      caseStem:
        'Minutes after an intravenous antibiotic, the patient is hypotensive, flushed, and wheezing. The infusion is still running. Someone asks for a sepsis fluid order and a broad antibiotic change.',
      caseMove:
        'Stop the antibiotic. Give epinephrine 0.5 mg intramuscularly into the anterolateral thigh. Repeat every 5 to 15 minutes if symptoms are refractory. Watch the airway. Add fluid and a vasopressor only for shock that remains. The order set sets those rates. Record the allergy before any new antibiotic.',
      questions: [
        {
          prompt: 'What is the intramuscular epinephrine dose for a teenager or an adult?',
          choices: [
            '0.5 mg, which is 0.5 mL of the 1 mg/mL solution, into the anterolateral thigh. The weight-based dose is 0.01 mg/kg to a maximum of 0.5 mg.',
            'An intravenous bolus as the first dose.',
            'The sepsis crystalloid volume, and no epinephrine.',
            '0.5 mg subcutaneously into the deltoid.',
          ],
          answer: 'A',
          why: 'World Allergy Organization 2020: 0.01 mg/kg of body weight to a maximum total dose of 0.5 mg, intramuscularly. The simplified adult and teenager dose is 0.5 mg. The intravenous route is not the initial treatment.',
        },
        {
          prompt: 'Symptoms are still present 10 minutes after the first intramuscular dose. What is the repeat interval?',
          choices: [
            'Every 5 to 15 minutes, while symptoms are refractory.',
            'One dose only, regardless of the airway.',
            'A continuous intravenous bolus pushed by hand.',
            'Wait until the next morning.',
          ],
          answer: 'A',
          why: 'Dosing should be repeated every 5 to 15 minutes if symptoms are refractory to treatment. An intravenous infusion, if it is used later, is the order set, in a monitored patient.',
        },
        {
          prompt: 'The blood pressure has recovered. Why are you still at the bedside?',
          choices: [
            'The airway can swell after the pressure returns.',
            'The event is over once the number looks better.',
            'Restart the same infusion to confirm the allergy.',
            'Urine output is the only remaining concern.',
          ],
          answer: 'A',
          why: 'Airway edema and recovery of vascular tone are not the same clock. Document the culprit before you leave.',
        },
      ],
      pearls: [
        'Stop the infusion first. Then give intramuscular epinephrine into the anterolateral thigh.',
        'Teenagers and adults: 0.5 mg of the 1 mg/mL solution. Maximum total dose 0.5 mg.',
        'Write the culprit in the allergy list before the next dose of that drug is drawn up.',
      ],
      pitfalls: [
        'An intravenous bolus as the first epinephrine dose.',
        'A sepsis fluid plan instead of epinephrine.',
        'Leaving when the pressure recovers and the voice is changing.',
      ],
      related: [
        { href: '/topics/airway-management', label: 'Airway Management' },
        { href: '/topics/shock-hemodynamics/shock-states-vasopressors', label: 'Shock states and vasopressors' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
      ],
    },
  ),
  teachingLesson(
    'clinical-ecmo',
    'Clinical ECMO',
    'VV when the lung has failed conventional care. VA when the circulation has failed. The ECMO team owns the cannulas and the heparin target.',
    9,
    {
      bedside:
        'Venovenous ECMO oxygenates blood and removes carbon dioxide when the lung cannot, and the heart still circulates that blood. Venoarterial ECMO takes over circulation when the heart cannot. Sweep gas clears carbon dioxide. Pump flow is the blood flow. The ECMO protocol owns the later rates.',
      rounds:
        '“PaO2/FiO2 is still under 80 after lung-protective ventilation and a prone trial. I am calling the ECMO team for venovenous support, not raising the tidal volume. If this were femoral venoarterial support, I would read the right radial gas for Harlequin physiology. The heparin target is the ECMO protocol, not a number I invent.”',
      mechanism:
        'A circuit is drainage cannula, pump, membrane lung, and return cannula. Sweep gas flow across the membrane removes carbon dioxide. Pump flow is how much blood is oxygenated. In venovenous support the oxygenated blood returns to the right heart and mixes with venous blood the circuit did not capture, so arterial saturation is usually less than 100%. In peripheral venoarterial support, femoral arterial return raises left-ventricular afterload. A recovering left ventricle that ejects through failed lungs can send hypoxemic blood to the coronary arteries, the right arm, and the brain while the lower body is oxygenated by the circuit.',
      algorithm: [
        'For hypoxemic respiratory failure, use lung-protective ventilation first. If prone positioning is not contraindicated, try it before ECMO. ELSO lists venovenous ECMO for PaO2/FiO2 under 80 mm Hg after that care, for pH under 7.25 with a respiratory rate of 35 and a plateau pressure of 30 cm of water or less, or as a bridge to lung transplant.',
        'EOLIA enrolled very severe ARDS with one of three findings: PaO2/FiO2 under 50 mm Hg for more than 3 hours, PaO2/FiO2 under 80 mm Hg for more than 6 hours, or pH under 7.25 with PaCO2 at least 60 mm Hg for more than 6 hours. Immediate venovenous ECMO was compared with conventional ventilation that allowed rescue ECMO.',
        'On the circuit, ELSO says it is reasonable to start sweep at 2 L/min and blood flow at 2 L/min, then titrate so PaCO2 and pH change slowly. A rapid fall in carbon dioxide is associated with neurologic injury. The ECMO protocol owns the later sweep and flow.',
        'Anticoagulation prevents circuit clot in most patients, and bleeding is the common harm. ELSO lists suggested anti-Xa goal ranges of 0.3 to 0.5, 0.4 to 0.6, and 0.5 to 0.7 units/ml. The center’s protocol chooses the range and the heparin rate. An aPTT of 1.5 to 2.5 times baseline comes from a 1972 study that was not done in ECMO patients and was not validated for ECMO.',
        'On femoral venoarterial ECMO, read a right radial arterial gas and a right-hand saturation. Pulmonary edema, a pulse pressure under 5 to 10 mm Hg, left-ventricular smoke, or a closed aortic valve with a distended left ventricle is left-ventricular distension. Call the ECMO team to unload it.',
      ],
      table: {
        caption: 'What the two modes are for',
        headers: ['Mode', 'Who gets it', 'The finding that defines it'],
        rows: [
          [
            'Venovenous',
            'Severe reversible respiratory failure after optimal care, including prone positioning when it is not contraindicated',
            'PaO2/FiO2 under 80 mm Hg, or pH under 7.25 despite a rate of 35 and a plateau of 30 cm of water or less',
          ],
          [
            'Venoarterial',
            'Cardiogenic shock unresponsive to optimal treatment, including severe biventricular failure or malignant arrhythmia',
            'The ELSO interim guideline characterizes it as systolic pressure under 90 mm Hg, urine output under 30 mL/hour, lactate over 2, SvO2 under 60%, and an altered conscious state for 6 hours, unresponsive to optimal treatment',
          ],
        ],
      },
      sections: [
        {
          heading: 'Who this is',
          body: 'Venovenous support is for severe acute reversible respiratory failure that has not responded to optimal medical care. ELSO’s only absolute contraindication is anticipated nonrecovery with no plan for a viable decannulation. Relative contraindications include central nervous system hemorrhage, systemic bleeding, a contraindication to anticoagulation, and more than 7 days of ventilation with plateau pressure over 30 cm of water and FiO2 over 90%. Venoarterial support is a bridge to recovery, transplant, a durable device, or withdrawal. Common situations in the ELSO interim guideline include myocardial infarction, fulminant myocarditis, cardiotoxic drugs, hypothermia with refractory instability, massive pulmonary embolism, and postsurgical shock. Severe aortic regurgitation is listed among the situations where recovery or a durable device is unlikely to be the plan.',
        },
        {
          heading: 'First actions',
          body: 'Do not call for venovenous ECMO instead of a correct tidal volume. The respiratory-failure lessons own 6 ml/kg predicted body weight and the plateau limit. Prone positioning comes before ECMO when it is not contraindicated, because ELSO lists that trial inside the hypoxemic indication. Then call the ECMO team. EOLIA did not show a significant drop in 60-day mortality with immediate venovenous ECMO: 44 of 124 patients (35%) died, versus 57 of 125 (46%) with conventional care that allowed rescue ECMO (relative risk 0.76; 95% confidence interval 0.55 to 1.04; P=0.09). Thirty-five of 125 control patients (28%) crossed over, a mean of 6.5 days later, and 20 of those 35 (57%) died. Bleeding that led to transfusion was more common with ECMO (46% versus 28%). On venoarterial support, sample the right arm. If ventilation does not fix upper-body hypoxemia, the team may add a venous return cannula. The [ECMO simulator](/topics/simulators/ecmo) is where sweep, blood flow, and VV versus VA are on a console.',
        },
        {
          heading: 'The error',
          body: 'A larger tidal volume instead of a prone trial and an ECMO call. A heparin rate that is not the ECMO protocol. Ignoring a low right-radial PaO2 on femoral venoarterial support while the feet look well oxygenated. Leaving a closed aortic valve and a distended left ventricle because the arterial pressure from the circuit looks acceptable. Dropping carbon dioxide in one step at initiation.',
        },
        {
          heading: 'Who to call',
          body: 'Call the ECMO team for cannulation, the circuit, unloading, and the anticoagulation target, because those decisions are theirs and bleeding and vascular injury are the harms.',
        },
        {
          heading: 'Weaning',
          body: 'ELSO’s venovenous weaning trial, for an intubated patient, waits until FiO2 is consistently 60% or less, PEEP is 10 cm of water or less, PaO2 is at least 70 mm Hg, tidal volume is 6 ml/kg predicted body weight or less, plateau pressure is 28 cm of water or less, and the respiratory rate is 28 or less, with an acceptable pH and PaCO2. Oxygenation can be tested by lowering ECMO flow to 1 to 1.5 L/min, or by weaning the oxygen in the sweep. Ventilation is tested with sweep under 2 L/min. The venoarterial figure uses low-dose inotrope or vasopressor, ejection fraction over 30%, and mean arterial pressure over 60 mm Hg at a flow of 1 to 1.5 L/min for hours before a weaning trial. A successful trial on that figure is mean arterial pressure over 60 mm Hg, cardiac index over 2.2, and central venous pressure under 18. The protocol owns the exact inotrope rate.',
        },
        {
          heading: 'Source',
          body: 'Tonna JE, Abrams D, Brodie D, et al. Management of adult patients supported with venovenous extracorporeal membrane oxygenation: guideline from the Extracorporeal Life Support Organization. ASAIO Journal. 2021. Lorusso R, Shekar K, MacLaren G, et al. ELSO interim guidelines for venoarterial extracorporeal membrane oxygenation in adult cardiac patients. ASAIO Journal. 2021. McMichael ABV, Ryerson LM, Ratano D, Fan E, Faraoni D, Annich GM. 2021 ELSO adult and pediatric anticoagulation guidelines. ASAIO Journal. 2022;68:303-310. Combes A, et al. Extracorporeal membrane oxygenation for severe acute respiratory distress syndrome. New England Journal of Medicine. 2018. doi: [10.1056/NEJMoa1800385](https://doi.org/10.1056/NEJMoa1800385).',
        },
      ],
      caseStem:
        'A patient with ARDS has PaO2/FiO2 70 after 6 ml/kg and a plateau under 30. He has not been proned. Someone asks for venovenous ECMO now and a tidal volume of 8 ml/kg. A second patient is on femoral venoarterial ECMO. The feet are pink. The right hand is duskier than the left.',
      caseMove:
        'Prone the first patient if nothing contraindicates it, and do not raise the tidal volume. Call for ECMO if he still meets the ELSO hypoxemic indication after that. On the second patient, send a right radial blood gas. Upper-body hypoxemia with a recovering left ventricle and failed lungs is Harlequin physiology. The ECMO team decides on ventilation, flow, or an added venous return cannula, and on whether the left ventricle needs unloading.',
      questions: [
        {
          prompt: 'Which finding matches the ELSO hypoxemic indication for venovenous ECMO?',
          choices: [
            'PaO2/FiO2 under 80 mm Hg after optimal care, including a prone trial when prone positioning is not contraindicated.',
            'Any patient with a cough and a normal PaO2/FiO2.',
            'A plateau pressure of 18 cm of water on room air.',
            'A request for ECMO before the tidal volume is set.',
          ],
          answer: 'A',
          why: 'ELSO lists PaO2/FiO2 under 80 mm Hg after optimal medical management, and the hypoxemic line includes a prone trial when it is not contraindicated. Tonna and colleagues, ASAIO Journal, 2021.',
        },
        {
          prompt: 'Femoral venoarterial ECMO. The right hand is darker than the feet. What do you check, and what is the problem?',
          choices: [
            'A right radial blood gas. Recovering left-ventricular ejection through failed lungs can leave the upper body hypoxemic.',
            'Only a left-foot saturation, because the circuit oxygenates the whole body equally.',
            'Stop heparin without a protocol.',
            'Raise the tidal volume to 12 ml/kg.',
          ],
          answer: 'A',
          why: 'ELSO says the coronaries, right arm, and brain can receive hypoxemic blood in that pattern, and the right arm is where the gas is sampled. Lorusso and colleagues, ASAIO Journal, 2021.',
        },
        {
          prompt: 'What did EOLIA show for 60-day mortality?',
          choices: [
            '35% with immediate venovenous ECMO versus 46% with conventional care that allowed rescue ECMO. The difference was not significant (P=0.09).',
            'A significant halving of 60-day mortality.',
            'No crossover was allowed.',
            'Bleeding was less common with ECMO.',
          ],
          answer: 'A',
          why: '44 of 124 versus 57 of 125. Relative risk 0.76, 95% confidence interval 0.55 to 1.04, P=0.09. Bleeding that led to transfusion was more common with ECMO. Combes and colleagues, New England Journal of Medicine, 2018.',
        },
      ],
      pearls: [
        'Sweep clears carbon dioxide. Start low and move it slowly. The protocol owns the later rate.',
        'ELSO’s suggested anti-Xa ranges are 0.3 to 0.5, 0.4 to 0.6, or 0.5 to 0.7 units/ml. The protocol picks one.',
        'Pulse pressure under 5 to 10 mm Hg, pulmonary edema, or a closed aortic valve with a distended left ventricle is a call to unload.',
      ],
      pitfalls: [
        'ECMO as a substitute for 6 ml/kg and a prone trial.',
        'A heparin rate that is not the ECMO protocol.',
        'A right radial gas that nobody sends on femoral venoarterial support.',
      ],
      related: [
        { href: '/topics/shock-hemodynamics/mechanical-circulatory-support', label: 'Mechanical circulatory support' },
        { href: '/topics/shock-hemodynamics/cardiogenic-shock-before-mechanical-support', label: 'Cardiogenic shock before a device' },
        { href: '/topics/respiratory-failure', label: 'Respiratory failure' },
        { href: '/topics/simulators/ecmo', label: 'ECMO simulator' },
      ],
    },
  ),
  teachingLesson(
    'mechanical-circulatory-support',
    'Mechanical circulatory support',
    'A balloon, a microaxial pump, and VA-ECMO do different jobs. SCAI stage names how deep the shock is.',
    10,
    {
      bedside:
        'Cardiogenic shock is a pump that is not perfusing the body. The SCAI stage says whether the patient is only at risk, unstable with intact perfusion, hypoperfused, failing the first support, or in collapse. The shock team chooses a balloon, a microaxial pump, or venoarterial ECMO. The order set owns the vasopressor rate.',
      rounds:
        '“STEMI, cold, lactate rising, one vasopressor just started. That is SCAI C until time shows the first drug has failed. Revascularization is the infarct treatment. I am calling the shock team before this is collapse. DanGer is the microaxial-pump trial. ECLS-SHOCK did not lower 30-day death with early ECMO in infarct shock. I am not hanging a liter.”',
      mechanism:
        'Stage is about perfusion and trajectory, not a single blood-pressure cutoff. A balloon counterpulsation may help unload the left ventricle when an inotrope is also running, and the data for that practice are limited. A microaxial pump pulls blood from the left ventricle and ejects it into the aorta. Venoarterial ECMO supports the circulation from outside the heart and can carry both ventricles and a malignant rhythm, at the cost of afterload on the left ventricle. None of these devices opens a coronary artery.',
      algorithm: [
        'Name the SCAI stage. A is at risk and not yet unstable. B is hypotension or a compensatory tachycardia, or clearly abnormal filling pressures, with perfusion still intact. C is hypoperfusion, before treatment or already needing a drug or a device. D is failure of that first support over time. E is collapse or ongoing cardiopulmonary resuscitation.',
        'If the first hour needs two vasopressors, that can still be stage C. Stage D needs time after the first therapy has failed, or escalation of the dose or the device.',
        'Open the artery when the shock is an infarct. That revascularization is the cardiac-emergencies problem. Do not give a fluid bolus to a wet patient.',
        'Support the pressure from the order set. The order set owns the vasopressor rate and any inotrope rate.',
        'Call the shock team for the device. An intra-aortic balloon is an unloading adjunct with limited data. Impella CP is the pump studied in DanGer Shock. Venoarterial ECMO is the circuit for severe biventricular failure or malignant arrhythmia, and ECLS-SHOCK is the infarct-shock trial.',
      ],
      table: {
        caption: 'What each support is for',
        headers: ['Support', 'The job', 'What the trial showed'],
        rows: [
          [
            'Intra-aortic balloon',
            'May assist left-ventricular unloading when an inotrope is also running',
            'ELSO says the data are limited, although the practice is widespread',
          ],
          [
            'Impella CP',
            'Microaxial pump from the left ventricle to the aorta, in the shock team’s hands',
            'DanGer Shock: lower 180-day death in STEMI cardiogenic shock, with more adverse events',
          ],
          [
            'Venoarterial ECMO',
            'Circulation for severe biventricular failure or malignant arrhythmia',
            'ECLS-SHOCK: 30-day death was not lower in infarct shock with planned revascularization, and bleeding was higher',
          ],
        ],
      },
      sections: [
        {
          heading: 'Who this is',
          body: 'The defining finding of cardiogenic shock at SCAI stage C is hypoperfusion, not a low number with warm skin and intact perfusion. That earlier picture is stage B. Stage A is an acute cardiac diagnosis that only puts the patient at risk. Stage E is cardiovascular collapse or ongoing resuscitation. The patient in front of you is usually an infarct, a failing chronic heart, or a rhythm, cold and oliguric, with a rising lactate.',
        },
        {
          heading: 'First actions',
          body: 'Revascularize an infarct. Hold the pressure with the vasopressor on the order set. Do not flood a congested patient. Call the shock team while the stage is still C, not after the first therapy has already failed and the patient is in collapse. DanGer Shock assigned patients with STEMI and cardiogenic shock to Impella CP plus standard care or standard care alone. Death at 180 days occurred in 82 of 179 patients (45.8%) with the pump and in 103 of 176 (58.5%) with standard care (hazard ratio 0.74; 95% confidence interval 0.55 to 0.99; P=0.04). A composite of severe bleeding, limb ischemia, hemolysis, device failure, or worsening aortic regurgitation occurred in 24.0% versus 6.2% (relative risk 4.74; 95% confidence interval 2.36 to 9.55). Renal-replacement therapy was used in 41.9% versus 26.7%. ECLS-SHOCK assigned patients with infarct-related cardiogenic shock and planned early revascularization to early extracorporeal life support plus usual care or usual care alone. Death at 30 days occurred in 100 of 209 (47.8%) and 102 of 208 (49.0%) (relative risk 0.98; 95% confidence interval 0.80 to 1.19; P=0.81). Moderate or severe bleeding occurred in 23.4% versus 9.6%. Peripheral vascular complications that needed a procedure occurred in 11.0% versus 3.8%. The [Impella simulator](/topics/simulators/impella) and the [ECMO simulator](/topics/simulators/ecmo) show the consoles. The shock team sets the device.',
        },
        {
          heading: 'The error',
          body: 'A balloon treated as if it were a full circulatory pump. Impella placed because a trial exists, without the shock team, and without telling the room that the safety composite was higher. Venoarterial ECMO as an automatic next step in every infarct shock, which is the strategy ECLS-SHOCK did not show a mortality benefit for. A liter into wet lungs while the device conversation is happening.',
        },
        {
          heading: 'Who to call',
          body: 'Call the shock team for the device and the access vessel, and the clinician who can open the artery if the shock is an infarct, because the device choice and the reperfusion are what change the outcome.',
        },
        {
          heading: 'Source',
          body: 'Naidu SS, Baran DA, et al. SCAI SHOCK stage classification expert consensus update. Journal of the American College of Cardiology. 2022;79:933-946. Also published in the Journal of the Society for Cardiovascular Angiography and Interventions. 2022. doi: [10.1016/j.jacc.2022.01.018](https://doi.org/10.1016/j.jacc.2022.01.018). Lorusso R, Shekar K, MacLaren G, et al. ELSO interim guidelines for venoarterial extracorporeal membrane oxygenation in adult cardiac patients. ASAIO Journal. 2021. Møller JE, Engstrøm T, Jensen LO, et al. Microaxial flow pump or standard care in infarct-related cardiogenic shock. New England Journal of Medicine. 2024;390:1382-1393. doi: [10.1056/NEJMoa2312572](https://doi.org/10.1056/NEJMoa2312572). Thiele H, et al. Extracorporeal life support in infarct-related cardiogenic shock. New England Journal of Medicine. 2023. doi: [10.1056/NEJMoa2307227](https://doi.org/10.1056/NEJMoa2307227).',
        },
      ],
      caseStem:
        'A man with an anterior ST-elevation infarct is cold, oliguric, and on one vasopressor that was started 20 minutes ago. Lactate is 4. The artery is not yet open. A colleague asks for venoarterial ECMO immediately, a fluid bolus, and no call to the shock team because “the ECMO trial was negative.”',
      caseMove:
        'This is hypoperfusion on the first drug, which is SCAI stage C, not yet stage D, because time has not shown that the first support failed. Open the artery. Do not give the liter. Call the shock team. ECLS-SHOCK did not lower 30-day death with early extracorporeal support in infarct shock, and bleeding was higher, so ECMO is not an automatic next step. DanGer Shock is the trial that lowered 180-day death with Impella CP in STEMI cardiogenic shock, with a higher rate of serious device complications. The team chooses.',
      questions: [
        {
          prompt: 'A patient is hypoperfused and has been on one vasopressor for 20 minutes. Which SCAI stage is that?',
          choices: [
            'Stage C. Stage D requires time after the first support has failed.',
            'Stage A, because a drug is running.',
            'Stage E, because any vasopressor is collapse.',
            'Stage B, because hypoperfusion is still called preshock.',
          ],
          answer: 'A',
          why: 'Stage C is hypoperfusion, untreated or needing support. More than one drug in the first minutes can still be stage C. Stage D is failure of the initial support over time. Naidu and colleagues, Journal of the American College of Cardiology, 2022.',
        },
        {
          prompt: 'What did DanGer Shock show at 180 days?',
          choices: [
            'Death in 45.8% with Impella CP plus standard care versus 58.5% with standard care, and a higher composite of adverse events with the pump.',
            'No difference in death, and fewer complications with the pump.',
            'A balloon pump was the device under study.',
            'The trial excluded ST-elevation infarcts.',
          ],
          answer: 'A',
          why: '82 of 179 versus 103 of 176. Hazard ratio 0.74, 95% confidence interval 0.55 to 0.99, P=0.04. The safety composite was 24.0% versus 6.2%. Møller and colleagues, New England Journal of Medicine, 2024.',
        },
        {
          prompt: 'What did ECLS-SHOCK show at 30 days in infarct-related cardiogenic shock?',
          choices: [
            'Death was 47.8% with early extracorporeal support versus 49.0% with usual care. The difference was not significant, and bleeding was more common with support.',
            'A large mortality benefit for routine early ECMO.',
            'Revascularization was withheld in both arms.',
            'Vascular complications were less common with ECMO.',
          ],
          answer: 'A',
          why: '100 of 209 versus 102 of 208. Relative risk 0.98, 95% confidence interval 0.80 to 1.19, P=0.81. Moderate or severe bleeding was 23.4% versus 9.6%. Thiele and colleagues, New England Journal of Medicine, 2023.',
        },
      ],
      pearls: [
        'Stage C is hypoperfusion. Stage D is the first support failing over time. Stage E is collapse.',
        'DanGer lowered 180-day death and raised device complications. ECLS-SHOCK did not lower 30-day death.',
        'The order set owns the vasopressor rate. The shock team owns the device.',
      ],
      pitfalls: [
        'A fluid bolus in a wet, cold patient while the device is being discussed.',
        'Reading ECLS-SHOCK as a reason never to call the shock team.',
        'Reading DanGer as permission to place Impella without the team.',
      ],
      related: [
        { href: '/topics/shock-hemodynamics/clinical-ecmo', label: 'Clinical ECMO' },
        { href: '/topics/shock-hemodynamics/cardiogenic-shock-before-mechanical-support', label: 'Cardiogenic shock before a device' },
        { href: '/topics/cardiac-emergencies/acute-coronary-syndrome', label: 'Acute coronary syndrome' },
        { href: '/topics/simulators/impella', label: 'Impella simulator' },
        { href: '/topics/simulators/ecmo', label: 'ECMO simulator' },
      ],
    },
  ),
]
