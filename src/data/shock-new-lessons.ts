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
]
