import { teachingLesson } from '../teaching-page'

export const toxLessons = [
  teachingLesson(
    'the-unknown-ingestion',
    'The unknown ingestion',
    'Airway and glucose first. Then what, when, how much, and Poison Control.',
    1,
    {
      bedside:
        'An unknown ingestion is a somnolent patient, empty bottles, or a history that does not name the drug. Secure the airway and check glucose before naming a toxin. In an adult, hypoglycemia is 25 g of intravenous dextrose. In the United States call Poison Control at 1-800-222-1222. Slow breathing and small pupils are naloxone: 0.4 to 2 mg intravenously, repeated every 2 to 3 minutes. No response after 10 mg means the diagnosis should be reconsidered.',
      rounds:
        '“Unknown pills, somnolent, glucose is normal, airway is protected. Poison Control is on the phone at 1-800-222-1222. No charcoal, because the patient cannot protect the airway. Pupils are midsize, so naloxone is not the first drug. No other antidote until the center names one.”',
      mechanism:
        'Sedation and shock from an ingestion fail in the same order as any other coma: airway, breathing, circulation, and glucose. The history narrows the toxin. A level means something only in the assay and the time window Poison Control uses. Activated charcoal binds many drugs and almost none of the caustics, and it is an aspiration hazard when the airway is unprotected. Naloxone displaces opioids from the receptor. The injection label starts at 0.4 to 2 mg intravenously and repeats that dose every 2 to 3 minutes. If 10 mg has no effect, the diagnosis of opioid toxicity should be questioned. The same label says to give it cautiously when the patient is opioid-dependent, because abrupt reversal can precipitate withdrawal. It does not name a 0.04 mg dose.',
      algorithm: [
        'Airway, breathing, circulation, and a glucose. In an adult, treat hypoglycemia with 25 g of intravenous dextrose, then recheck.',
        'Ask what, when, how much, what else, and whether the ingestion was intentional. Write “unknown” rather than a guessed time.',
        'Call Poison Control at 1-800-222-1222. Do it early if the patient is unstable, pregnant, or the drug is unknown.',
        'Slow breathing and small pupils: naloxone 0.4 to 2 mg intravenously, repeated every 2 to 3 minutes. If there is no response after 10 mg, reconsider the diagnosis. Give it cautiously if the patient is opioid-dependent, because abrupt reversal can precipitate withdrawal. The label does not name a 0.04 mg dose.',
        'Activated charcoal, about 1 g/kg, only if the patient can protect the airway, the drug binds charcoal, and Poison Control agrees. Not for a caustic. Not for a somnolent patient. A late ingestion is not an automatic yes or no. Poison Control decides whether charcoal is still worth giving.',
        'Do not induce vomiting. Do not give an antidote that does not match the exam.',
      ],
      table: {
        caption: 'The first orders',
        headers: ['Finding', 'Action', 'Dose'],
        rows: [
          ['Glucose low, adult', 'Intravenous dextrose', '25 g'],
          ['Slow breathing, small pupils', 'Naloxone', '0.4 to 2 mg IV, every 2 to 3 min'],
          ['No response after 10 mg of naloxone', 'Reconsider the diagnosis', 'Stop stacking the same drug'],
          ['Airway protected, drug binds charcoal', 'Activated charcoal', 'About 1 g/kg'],
          ['Somnolent, or a caustic', 'No charcoal', 'Airway support instead'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Empty bottles, a somnolent patient, or a history that cannot name the drug, the time, or the amount. The defining finding is that the toxin is unknown, so the syndrome and the airway come before a label.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Most deaths are from the airway, the breathing, the pressure, or the rhythm. Hypoglycemia mimics every sedative. Opioids slow the respiratory drive. Charcoal does not bind every drug, and it enters the lung if the patient cannot protect the airway.`,
        },
        {
          heading: 'First actions',
          body: `Support the airway and check glucose. Give 25 g of intravenous dextrose if the adult is hypoglycemic. Ask what, when, how much, and what else. Call Poison Control at 1-800-222-1222. If breathing is slow and the pupils are small, give naloxone 0.4 to 2 mg intravenously and repeat every 2 to 3 minutes, and reconsider the diagnosis if 10 mg has done nothing. Give charcoal, about 1 g/kg, only when the airway is protected and Poison Control agrees the drug binds it.`,
        },
        {
          heading: 'The error',
          body: `Charcoal in a somnolent patient, a guessed ingestion time, or an antidote that does not match the exam. A 0.04 mg naloxone dose is not on the injection label. The labeled start for inadequate breathing is 0.4 to 2 mg intravenously.`,
        },
        {
          heading: 'Who to call',
          body: `Call Poison Control at 1-800-222-1222 because identification and any later rate are theirs, and call the airway team if the patient is tiring or vomiting.`,
        },
      ],
      caseStem:
        'A somnolent adult arrives with empty bottles and slow breathing. Glucose has not been checked. Charcoal is ordered. A colleague suggests 0.04 mg of naloxone because the patient might be opioid-dependent. Poison Control has not been called.',
      caseMove:
        'Check glucose and support the airway. Hold the charcoal. Call Poison Control at 1-800-222-1222. If the pupils are small and the patient is not breathing adequately, give naloxone 0.4 to 2 mg intravenously and repeat every 2 to 3 minutes. The label does not name 0.04 mg. Give naloxone cautiously if the patient is opioid-dependent, because abrupt reversal can precipitate withdrawal.',
      questions: [
        {
          prompt:
            'An adult is apneic with pinpoint pupils after an unknown ingestion. The first naloxone order is:',
          choices: [
            '0.4 to 2 mg intravenously, repeated every 2 to 3 minutes. Reconsider the diagnosis if 10 mg has no effect.',
            '0.04 mg once, then observation, because every opioid patient starts there.',
            '10 mg as a single push, with no reassessment.',
            'No naloxone until a send-out panel returns.',
          ],
          answer: 'A',
          why: 'The naloxone injection label starts at 0.4 to 2 mg intravenously and repeats every 2 to 3 minutes. No response after 10 mg means question opioid toxicity. The label warns that abrupt reversal can precipitate withdrawal in an opioid-dependent patient. It does not name 0.04 mg.',
        },
        {
          prompt: 'Fingerstick glucose is 32 mg/dL in an adult with an unknown ingestion. You give:',
          choices: [
            '25 g of intravenous dextrose, then recheck.',
            'Charcoal first, because the glucose can wait.',
            'Insulin, because the history said overdose.',
            'Nothing until the serum sample returns from the lab.',
          ],
          answer: 'A',
          why: 'Hypoglycemia is treated at the bedside. The adult dose is 25 g of intravenous dextrose.',
        },
        {
          prompt:
            'The patient is somnolent and vomiting, and charcoal has been ordered for an unknown ingestion. You should:',
          choices: [
            'Hold the charcoal, support the airway, check glucose, and call Poison Control.',
            'Give about 1 g/kg through a nasogastric tube while the patient is vomiting.',
            'Double the charcoal dose to compensate for vomiting.',
            'Induce vomiting so the charcoal is unnecessary.',
          ],
          answer: 'A',
          why: 'Charcoal, about 1 g/kg, requires a protected airway and a drug that binds it. A somnolent, vomiting patient gets airway support and a call to Poison Control, not charcoal.',
        },
      ],
      pearls: [
        'Say 1-800-222-1222 out loud so a second person can dial.',
        'Unknown is an acceptable answer. A guessed time is not.',
        'The label starts at 0.4 to 2 mg. It does not name 0.04 mg.',
      ],
      pitfalls: [
        'Charcoal in an unprotected airway.',
        'Skipping glucose because the story was overdose.',
        'An antidote that does not match the pupils and the respiratory rate.',
      ],
      related: [
        { href: '/topics/toxicology', label: 'Toxicology' },
        { href: '/topics/toxicology/toxidromes', label: 'Toxidromes' },
        { href: '/topics/airway-management', label: 'Airway Management' },
        { href: '/topics/neuro-basics', label: 'Neuro Basics' },
      ],
    },
  ),
  teachingLesson(
    'toxidromes',
    'Toxidromes',
    'Pupils, skin, lungs, and bowel sounds choose the antidote.',
    2,
    {
      bedside:
        'Name the pattern before naming a drug. Slow breathing and small pupils are an opioid. Hot, wet, and agitated is sympathomimetic. Hot, dry, delirious, and a quiet bowel is anticholinergic. Wet lungs, weakness, and small pupils are cholinergic. A quiet coma without pinpoint pupils is a sedative. Smoke, soot, a high lactate, and shock are cyanide until proved otherwise.',
      rounds:
        '“Hot, dry, delirious, dilated pupils, quiet bowel. Anticholinergic pattern. Cooling is started. A benzodiazepine is ready for the agitation, and the order set sets the milligrams. Poison Control is on the line. Naloxone does not fit this exam. The QRS is narrow, so physostigmine is a question for them, not a reflex.”',
      mechanism:
        'Toxidromes are receptor patterns. Opioids slow the rate and shrink the pupils. Sympathomimetics speed the heart and soak the skin. Anticholinergic drugs speed the heart, dry the skin, dilate the pupils, and quiet the bowel. Cholinergic poisoning does the opposite: wet skin, wet lungs, small pupils, and weakness, because acetylcholine is not being broken down. Sedatives depress consciousness without the pinpoint opioid pupil. Cyanide stops cellular respiration, so lactate rises and the venous blood stays oxygenated. Mixed ingestions break a clean pattern. A beta blocker given alone for cocaine can leave alpha stimulation unopposed. Flumazenil can precipitate a seizure when the ingestion is unknown or a convulsant is on board. Physostigmine can worsen a sodium-channel blockade.',
      algorithm: [
        'Write vital signs, pupils, skin, lung sounds, bowel sounds, and mental status before looking up a drug.',
        'Opioid: naloxone 0.4 to 2 mg intravenously, every 2 to 3 minutes. Reconsider the diagnosis after 10 mg with no response.',
        'Sympathomimetic agitation or seizure: a benzodiazepine and cooling. The local order set sets the benzodiazepine milligrams. Do not give a beta blocker as the treatment of cocaine toxicity.',
        'Anticholinergic: cool, support the airway, and a benzodiazepine for severe agitation. Do not give physostigmine when the QRS is wide or the patient has seized. Poison Control decides whether physostigmine is safe in a pure anticholinergic delirium.',
        'Cholinergic, including insecticide: atropine 1 to 3 mg intravenously, then double every 5 minutes until the lungs are dry. Pralidoxime 1000 to 2000 mg intravenously over 15 to 30 minutes for organophosphate poisoning. Poison Control stays on the line because the atropine requirement can be very large.',
        'Sedative coma: support the airway. Do not give flumazenil for an unknown ingestion or after a seizure.',
        'Smoke exposure with soot, lactate, and shock: hydroxocobalamin 5 g intravenously over 15 minutes. Give a second 5 g if the patient is still unstable.',
        'Call Poison Control at 1-800-222-1222 for any mixed picture.',
      ],
      table: {
        caption: 'Pattern and the first drug',
        headers: ['Pattern', 'What you see', 'First drug'],
        rows: [
          ['Opioid', 'Slow breathing, small pupils', 'Naloxone 0.4 to 2 mg IV'],
          ['Sympathomimetic', 'Hot, fast, wet, agitated', 'Benzodiazepine and cooling'],
          ['Anticholinergic', 'Hot, dry, delirious, quiet bowel', 'Cooling and a benzodiazepine'],
          ['Cholinergic', 'Wet lungs, weak, small pupils', 'Atropine 1 to 3 mg IV, then double'],
          ['Cyanide, smoke', 'Soot, lactate, shock', 'Hydroxocobalamin 5 g IV over 15 min'],
          ['Sedative', 'Sleepy, slow breathing, pupils not pinpoint', 'Airway support, not flumazenil'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `The exam sorts the poison. Slow and pinpoint, hot and wet, hot and dry, wet and weak, or a quiet coma. Smoke with soot, a high lactate, and shock is the cyanide pattern. The defining finding is the cluster, not a single vital sign.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Each pattern is a receptor or a metabolic block. Skin and bowel sounds separate anticholinergic from sympathomimetic, because both can be hot and fast. Atropine dries cholinergic secretions but does not restore the acetylcholinesterase enzyme. Pralidoxime reactivates the enzyme if it is given before aging is complete. Hydroxocobalamin binds cyanide. Flumazenil antagonizes benzodiazepines and can unmask a seizure.`,
        },
        {
          heading: 'First actions',
          body: `Match the table, support the airway and the temperature, and call Poison Control. Give naloxone 0.4 to 2 mg intravenously for the opioid pattern. Start atropine at 1 to 3 mg intravenously and double every 5 minutes until the lungs are dry for the cholinergic pattern, and give pralidoxime 1000 to 2000 mg over 15 to 30 minutes for an organophosphate. Give hydroxocobalamin 5 g over 15 minutes for smoke with soot, lactate, and shock. Use a benzodiazepine for sympathomimetic or anticholinergic agitation. The local order set sets those milligrams.`,
        },
        {
          heading: 'The error',
          body: `Naloxone for a dry, delirious patient. A beta blocker as the only drug for cocaine. Flumazenil after an unknown ingestion or a seizure. Physostigmine when the QRS is wide. Atropine stopped while the lungs are still wet.`,
        },
        {
          heading: 'Who to call',
          body: `Call Poison Control at 1-800-222-1222 because mixed pictures and the atropine total are theirs, and call the airway team for secretions, weakness, or a tiring patient.`,
        },
      ],
      caseStem:
        'A farm worker is weak, bradycardic, and wheezing, with small pupils and wet lungs. Someone asks for naloxone because the pupils are small, and for a single 0.5 mg dose of atropine “to see what happens.”',
      caseMove:
        'This is cholinergic poisoning, not an opioid toxidrome. Start atropine at 1 to 3 mg intravenously and double every 5 minutes until the lungs are dry. Give pralidoxime 1000 to 2000 mg intravenously over 15 to 30 minutes. Call Poison Control. Support the airway.',
      questions: [
        {
          prompt:
            'Wet lungs, weakness, bradycardia, and small pupils after an insecticide exposure. The atropine plan is:',
          choices: [
            'Start with 1 to 3 mg intravenously and double every 5 minutes until the lungs are dry. Add pralidoxime 1000 to 2000 mg intravenously over 15 to 30 minutes.',
            'One dose of 0.5 mg, then stop if the heart rate rises.',
            'Naloxone 0.4 mg, because the pupils are small.',
            'A beta blocker, because the story might be cocaine.',
          ],
          answer: 'A',
          why: 'Eddleston and colleagues, Lancet 2008, start atropine at 1 to 3 mg intravenously and double every 5 minutes until the chest is clear. The pralidoxime label is an initial 1000 to 2000 mg infused over 15 to 30 minutes. Naloxone fits slow breathing from an opioid, not wet lungs and weakness.',
        },
        {
          prompt:
            'A house-fire victim has soot in the mouth, lactate 14 mmol/L, and shock. The antidote and dose are:',
          choices: [
            'Hydroxocobalamin 5 g intravenously over 15 minutes. A second 5 g if the patient is still unstable.',
            'Naloxone 2 mg, repeated until the lactate falls.',
            'Atropine 1 mg, because smoke is cholinergic.',
            'Flumazenil, because the patient is unresponsive.',
          ],
          answer: 'A',
          why: 'Soot, lactate, and shock after smoke is cyanide. Hydroxocobalamin 5 g over 15 minutes is the labeled dose, and a second 5 g is given if instability continues.',
        },
        {
          prompt:
            'Hot, dry, delirious, dilated pupils, and a quiet bowel. The QRS is wide. Which drug do you avoid?',
          choices: [
            'Physostigmine. Cool the patient and use a benzodiazepine for severe agitation.',
            'Cooling, because the temperature is part of the pattern.',
            'Poison Control, because the pattern is already named.',
            'Airway support, because the patient is delirious rather than somnolent.',
          ],
          answer: 'A',
          why: 'This is the anticholinergic pattern. Physostigmine is unsafe when the QRS is wide. Naloxone does not fit a dry, delirious exam either. Cooling and a benzodiazepine are the bedside treatment while Poison Control advises.',
        },
      ],
      pearls: [
        'Skin and bowel sounds split anticholinergic from sympathomimetic.',
        'Atropine is titrated to dry lungs, not to a normal heart rate alone.',
        'A second 5 g of hydroxocobalamin is for the patient who is still unstable.',
      ],
      pitfalls: [
        'Flumazenil for an unknown coma.',
        'A beta blocker as the only treatment of cocaine toxicity.',
        'Stopping atropine while secretions are still flooding the lungs.',
      ],
      related: [
        { href: '/topics/toxicology', label: 'Toxicology' },
        { href: '/topics/toxicology/the-unknown-ingestion', label: 'The unknown ingestion' },
        { href: '/topics/toxicology/sodium-channel-toxicity', label: 'Sodium-channel toxicity' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  teachingLesson(
    'sodium-channel-toxicity',
    'Sodium-channel toxicity',
    'A widening QRS or a seizure after an overdose. Bicarbonate, not phenytoin.',
    3,
    {
      bedside:
        'After an overdose, a widening QRS or a seizure is sodium-channel toxicity until Poison Control says otherwise. Tricyclic antidepressants are the classic cause. Other sodium-channel blockers do the same thing. Boehnert and Lovejoy, New England Journal of Medicine 1985, found seizures when the QRS was wider than 100 ms and ventricular arrhythmias when it was wider than 160 ms. That study did not test a bicarbonate cutoff. A 2024 survey of United States poison-center directors found a median QRS of 120 ms, interquartile range 100 to 160 ms, as the point at which they recommend sodium bicarbonate. The bolus is 1 to 2 mEq/kg of sodium bicarbonate intravenously. The infusion rate is the local order set. Seizures are treated with a benzodiazepine. Phenytoin and fosphenytoin can worsen the block.',
      rounds:
        '“Tricyclic overdose. The QRS is 140 ms, wider than the tracing an hour ago. One seizure has stopped. Bicarbonate 1 to 2 mEq/kg is going in as a bolus. The infusion rate is the order set. If another seizure comes, it is a benzodiazepine, not phenytoin. Poison Control is on the line. Airway is here because the seizure may return.”',
      mechanism:
        'Sodium-channel blockade slows phase 0 of the cardiac action potential. The QRS widens, the terminal R wave in aVR may grow, and the rhythm can deteriorate into ventricular tachycardia or asystole. Sodium bicarbonate narrows the QRS by providing sodium and by raising the pH, which reduces drug binding to the channel. The same drugs cause seizures. Phenytoin blocks sodium channels too, so it can widen the QRS further. A bolus is the emergency. The infusion that follows is adjusted to the QRS and the pH, which is why the rate is not one number for every patient.',
      algorithm: [
        'Compare the QRS with the last tracing. Seizure risk in the 1985 study rose once the QRS was wider than 100 ms. The 2024 poison-center median for recommending bicarbonate was 120 ms. Neither figure is a single mandated millisecond.',
        'Give sodium bicarbonate 1 to 2 mEq/kg intravenously as a bolus. The infusion that follows is the local order set.',
        'If the patient is seizing, protect the airway and give a benzodiazepine. The local order set sets the milligrams. Do not give phenytoin or fosphenytoin.',
        'If the pulse is lost, start compressions and defibrillate. Epinephrine is 1 mg intravenously every 3 to 5 minutes.',
        'Call Poison Control at 1-800-222-1222 if they are not already on the line.',
        'A wide rhythm with a pulse and no overdose is a different problem: do not give a nodal blocker, and do not treat it as bicarbonate deficiency.',
      ],
      table: {
        caption: 'Overdose and a wide QRS',
        headers: ['Situation', 'Treatment', 'Do not use'],
        rows: [
          ['Widening QRS after an overdose', 'Bicarbonate 1 to 2 mEq/kg IV bolus. Seizure risk rose above 100 ms in 1985. Poison-center median threshold was 120 ms in 2024.', 'A recipe mixed from memory for the infusion'],
          ['Seizure', 'Benzodiazepine', 'Phenytoin or fosphenytoin'],
          ['No pulse', 'Compressions and defibrillation', 'A delay for a 12-lead'],
          ['Wide rhythm, pulse, no overdose', 'Treat as ventricular tachycardia until proved otherwise', 'Bicarbonate as a reflex'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `An overdose, often a tricyclic antidepressant, with a QRS that is widening or a seizure. The defining finding is the membrane effect: a QRS that has grown, not a stable narrow-complex tachycardia.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The drug blocks cardiac sodium channels. Conduction slows, the QRS widens, and ventricular arrhythmias follow. Alkalinization and a sodium load reduce that block. A seizure drug that also blocks sodium channels makes the conduction worse.`,
        },
        {
          heading: 'First actions',
          body: `Put the old tracing next to the new one. Give sodium bicarbonate 1 to 2 mEq/kg intravenously for a widening QRS. Seizure risk rose above 100 ms in the 1985 study, and the 2024 poison-center median for bicarbonate was 120 ms. The local order set sets the infusion rate. Treat a seizure with a benzodiazepine. If the pulse disappears, start compressions and defibrillate, and give epinephrine 1 mg intravenously every 3 to 5 minutes.`,
        },
        {
          heading: 'The error',
          body: `Phenytoin or fosphenytoin for the seizure. A bicarbonate infusion mixed without a bolus in a patient whose QRS is already wide. Waiting on a send-out drug level while the QRS is widening.`,
        },
        {
          heading: 'Who to call',
          body: `Call Poison Control for the infusion and for any drug after the benzodiazepine, and call the resuscitation team if the pulse is lost.`,
        },
      ],
      caseStem:
        'A patient who took an unknown antidepressant seizes once and stops. The QRS is 140 ms, wider than the tracing from an hour ago. A colleague reaches for phenytoin and asks for “some bicarbonate” without a dose. Poison Control has not been called.',
      caseMove:
        'Give sodium bicarbonate 1 to 2 mEq/kg intravenously now. Do not give phenytoin. If the seizure returns, give a benzodiazepine. Ask the local order set for the bicarbonate infusion rate. Call Poison Control. If the pulse disappears, defibrillate.',
      questions: [
        {
          prompt:
            'A tricyclic overdose, one seizure that has stopped, and a QRS of 140 ms. The next drug is:',
          choices: [
            'Sodium bicarbonate 1 to 2 mEq/kg intravenously. The infusion rate comes from the local order set.',
            'Phenytoin, because a seizure has occurred.',
            'A nodal blocker, because the rhythm is wide and might be supraventricular.',
            'No treatment until the serum drug level returns.',
          ],
          answer: 'A',
          why: 'A QRS of 140 ms is above both published figures. Seizure risk rose above 100 ms in Boehnert and Lovejoy, New England Journal of Medicine 1985, and a 2024 poison-center survey used a median bicarbonate threshold of 120 ms. The bolus is 1 to 2 mEq/kg. Phenytoin can worsen the sodium-channel block. Neither figure is a graded treatment mandate.',
        },
        {
          prompt: 'The seizure returns after a tricyclic overdose. Which drug do you avoid, and why?',
          choices: [
            'Phenytoin. It blocks sodium channels and can widen the QRS further. Use a benzodiazepine.',
            'A benzodiazepine. It is contraindicated once bicarbonate has been given.',
            'Sodium bicarbonate. It treats only the seizure, not the QRS.',
            'Airway support. The seizure is self-limited by definition.',
          ],
          answer: 'A',
          why: 'Seizures from sodium-channel toxicity are treated with a benzodiazepine. Phenytoin and fosphenytoin add more channel block.',
        },
        {
          prompt: 'The pulse is lost during a tricyclic overdose. The immediate actions are:',
          choices: [
            'Compressions and defibrillation, with epinephrine 1 mg intravenously every 3 to 5 minutes.',
            'A 12-lead and a phone call before any shock.',
            'Phenytoin through the defibrillation pads.',
            'Observation, because the QRS was the only problem.',
          ],
          answer: 'A',
          why: 'Pulseless ventricular arrhythmia is an arrest. Compressions, defibrillation, and epinephrine 1 mg every 3 to 5 minutes come before another diagnostic pause.',
        },
      ],
      pearls: [
        'A resolved seizure is not a resolved QRS.',
        'The bolus is 1 to 2 mEq/kg. The infusion rate is the local order set.',
        'No response to bicarbonate is a reason to call Poison Control again, not a reason to add phenytoin.',
      ],
      pitfalls: [
        'Phenytoin for the seizure.',
        'A guessed ingestion time used in place of the tracing.',
        'A nodal blocker for a wide complex after an overdose.',
      ],
      related: [
        { href: '/topics/toxicology', label: 'Toxicology' },
        { href: '/topics/cardiac-emergencies/wide-complex-tachycardia', label: 'Wide-complex tachycardia' },
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  teachingLesson(
    'acetaminophen-and-removal',
    'Acetaminophen and removal',
    'Plot a known time. Start intravenous N-acetylcysteine when the line is crossed.',
    4,
    {
      bedside:
        'Acetaminophen injury is delayed. A comfortable patient can still need the antidote. Plot a level on the treatment nomogram only when the time of a single acute ingestion is known and is at least 4 hours after the ingestion. The treatment line is 150 mcg/mL at 4 hours. Intravenous N-acetylcysteine is 150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours. If the time is unknown and the history makes a toxic ingestion plausible, start N-acetylcysteine while Poison Control confirms. Do not chart a guessed time.',
      rounds:
        '“Single acute ingestion at a known time. The 4-hour level is 220 mcg/mL. The treatment line at 4 hours is 150 mcg/mL, so intravenous N-acetylcysteine is starting: 150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours. The airway is protected, so charcoal is a separate question for Poison Control. We are not drawing our own line.”',
      mechanism:
        'Acetaminophen is metabolized to a toxic intermediate. Glutathione normally clears it. A large ingestion exhausts glutathione, and the intermediate injures the liver. The injury shows up hours later, which is why a normal early exam does not clear the patient. N-acetylcysteine restores glutathione. It is most useful early and it still helps after liver injury has started. The Rumack-Matthew treatment line applies to a single acute ingestion with a known time. A staggered ingestion, an unknown time, or a level drawn before 4 hours cannot be plotted on that line. Activated charcoal can bind acetaminophen that is still in the gut. Dialysis removes a limited amount of drug and is a decision for Poison Control and nephrology when the ingestion is massive and the patient is acidemic or the liver is failing.',
      algorithm: [
        'Record the time and the amount. If either is unknown, write unknown. Do not fill in a guessed hour.',
        'A single acute ingestion with a known time: draw a level at 4 hours or later and plot it. Treat if the level is on or above the line that starts at 150 mcg/mL at 4 hours.',
        'Start intravenous N-acetylcysteine: 150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours.',
        'Time unknown, or a staggered ingestion, and the history makes a toxic dose plausible: start N-acetylcysteine while Poison Control confirms. Do not plot a guessed time.',
        'Activated charcoal, about 1 g/kg, only if the patient can protect the airway and Poison Control agrees. Never for a caustic. Hold it if the patient is drowsy or vomiting.',
        'Call Poison Control at 1-800-222-1222. If the INR is rising or the patient is becoming confused, call hepatology. Dialysis, if it is used, is agreed with Poison Control and nephrology.',
      ],
      table: {
        caption: 'Intravenous N-acetylcysteine',
        headers: ['Step', 'Dose', 'Time'],
        rows: [
          ['First', '150 mg/kg', 'Over 1 hour'],
          ['Second', '50 mg/kg', 'Over 4 hours'],
          ['Third', '100 mg/kg', 'Over 16 hours'],
          ['Nomogram, known time', 'Treat on or above 150 mcg/mL at 4 hours', 'Do not plot before 4 hours'],
          ['Time unknown', 'Start if a toxic ingestion is plausible', 'Poison Control confirms'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A stated acetaminophen ingestion, a level above the treatment line, or a patient who looks well after a large ingestion. The defining finding is the clock and the level, not the early exam. Vomiting may be the only symptom while glutathione is being exhausted.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The toxic metabolite accumulates when glutathione is gone. Centrilobular liver injury follows. N-acetylcysteine replaces glutathione. The nomogram estimates risk for one ingestion at one known time. It does not apply to a time that was invented to make the plot work.`,
        },
        {
          heading: 'First actions',
          body: `If the time of a single acute ingestion is known, plot a level drawn at 4 hours or later. Treat at or above 150 mcg/mL at 4 hours. Give intravenous N-acetylcysteine 150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours. If the time is unknown and a toxic ingestion is plausible, start the same regimen while Poison Control confirms. Give charcoal, about 1 g/kg, only when the airway is protected.`,
        },
        {
          heading: 'The error',
          body: `Charting a guessed time on the nomogram, withholding N-acetylcysteine because the patient looks comfortable, or giving charcoal to a drowsy, vomiting patient.`,
        },
        {
          heading: 'Who to call',
          body: `Call Poison Control to confirm the nomogram and any later bag, and call hepatology if the INR is rising or confusion appears.`,
        },
      ],
      caseStem:
        'A patient took a large amount of acetaminophen at an unknown time and looks comfortable. A colleague plots the pending level at “about two hours ago” and orders charcoal. The patient is now drowsy and vomiting.',
      caseMove:
        'Do not plot a guessed time. Start intravenous N-acetylcysteine because a toxic ingestion is plausible, and confirm with Poison Control. Hold the charcoal until the airway is protected. Recheck the patient. A comfortable early exam does not clear the ingestion.',
      questions: [
        {
          prompt:
            'A single acute ingestion at a known time. The 4-hour level is 200 mcg/mL. The treatment line at 4 hours is 150 mcg/mL. You start:',
          choices: [
            'Intravenous N-acetylcysteine, 150 mg/kg over 1 hour, then 50 mg/kg over 4 hours, then 100 mg/kg over 16 hours.',
            'Observation, because the patient feels well.',
            'A nomogram drawn from a guessed earlier time, to see if the level would have been lower.',
            'Charcoal as the only antidote, in a patient who is vomiting and drowsy.',
          ],
          answer: 'A',
          why: 'A 4-hour level of 200 mcg/mL is above the 150 mcg/mL treatment line. The intravenous regimen is 150 mg/kg, then 50 mg/kg, then 100 mg/kg, over 1, 4, and 16 hours.',
        },
        {
          prompt:
            'The time of a large acetaminophen ingestion is unknown. The patient looks well. The correct move is:',
          choices: [
            'Start intravenous N-acetylcysteine while Poison Control confirms. Do not plot a guessed time.',
            'Discharge, because the exam is normal.',
            'Wait for tomorrow’s transaminases before any antidote.',
            'Invent an ingestion time so the nomogram can be used.',
          ],
          answer: 'A',
          why: 'The nomogram needs a known time at least 4 hours after a single acute ingestion. An unknown time with a plausible toxic ingestion is a reason to start N-acetylcysteine, not a reason to guess.',
        },
        {
          prompt: 'The patient is drowsy and vomiting, and charcoal is ordered after acetaminophen. You should:',
          choices: [
            'Hold the charcoal. Give it, about 1 g/kg, only if the airway is protected and Poison Control agrees.',
            'Give a double dose through a straw.',
            'Give charcoal instead of N-acetylcysteine.',
            'Ignore vomiting because charcoal is always first.',
          ],
          answer: 'A',
          why: 'Charcoal in an unprotected airway causes aspiration. The antidote for the absorbed drug is N-acetylcysteine.',
        },
      ],
      pearls: [
        'Write “time unknown” rather than a guessed hour.',
        'A normal early exam does not end the case.',
        'The three intravenous doses are 150, 50, and 100 mg/kg.',
      ],
      pitfalls: [
        'A nomogram built on an invented time.',
        'Charcoal in a vomiting, drowsy patient.',
        'Stopping after the first bag because the patient looks better.',
      ],
      related: [
        { href: '/topics/toxicology', label: 'Toxicology' },
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
        { href: '/topics/aki-and-electrolytes/when-to-start-renal-replacement', label: 'Renal replacement' },
        { href: '/topics/acid-base-disorders', label: 'Acid-Base Disorders' },
      ],
    },
  ),
]
