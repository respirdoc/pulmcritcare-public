import { teachingLesson } from '../teaching-page'

export const neuroEmergencyLessons = [
  teachingLesson(
    'status-epilepticus',
    'Status epilepticus',
    'A convulsion still going at 5 minutes gets one full benzodiazepine dose. The second drug starts at 20 minutes.',
    1,
    {
      bedside:
        'A convulsion that has not stopped by 5 minutes is status epilepticus. Give one full benzodiazepine dose, not a string of small ones. Intramuscular midazolam is 10 mg if the patient is heavier than 40 kg and 5 mg if the weight is 13 to 40 kg. Intravenous lorazepam in that same trial was 4 mg above 40 kg and 2 mg from 13 to 40 kg. The Veterans Affairs trial used intravenous lorazepam 0.1 mg/kg. Lorazepam or diazepam may be repeated once, at the full dose. If the seizure is still going at 20 minutes, infuse levetiracetam 60 mg/kg (maximum 4500 mg), fosphenytoin 20 mg phenytoin equivalents per kg (maximum 1500 mg), or valproate 40 mg/kg (maximum 3000 mg) over 10 minutes. None of those three is the winner. At 40 minutes, an anesthetic infusion is given with continuous EEG.',
      rounds:
        '“Still seizing at 6 minutes. No intravenous line yet, so intramuscular midazolam 10 mg, he is 80 kg. I will not give 2 mg and wait. If it continues at 20 minutes, levetiracetam 60 mg/kg, maximum 4500 mg, over 10 minutes. Fosphenytoin and valproate are the other two. The airway is ready. No paralytic until there is an EEG plan.”',
      mechanism:
        'A seizure that continues past 5 minutes is unlikely to stop by itself, and the next drug works less well than the first. Glauser and colleagues, the 2016 American Epilepsy Society guideline, start a benzodiazepine when the seizure reaches 5 minutes and expect an answer by 20 minutes. Intramuscular midazolam, intravenous lorazepam, and intravenous diazepam are established initial therapy (Level A). Intramuscular midazolam is superior to intravenous lorazepam when there is no intravenous line (Level A). The RAMPART trial, cited there, used midazolam 10 mg intramuscularly, or 5 mg if the patient weighed 13 to 40 kg, against lorazepam 4 mg intravenously, or 2 mg in that lighter range. The Veterans Affairs trial used lorazepam 0.1 mg/kg. Lorazepam and diazepam may be repeated once at the full dose (Level A). They are not given as a series of partial doses. At 20 minutes the guideline lists fosphenytoin (Level U), valproate (Level B), and levetiracetam (Level U), with no evidence that one is better. Kapur and colleagues, the ESETT trial, gave those three over 10 minutes at 20 mg phenytoin equivalents/kg (maximum 1500 mg), 40 mg/kg (maximum 3000 mg), and 60 mg/kg (maximum 4500 mg). Seizures had stopped and alertness had improved by 60 minutes in 47 percent, 45 percent, and 46 percent. The trial stopped for futility. Adverse events were similar. It did not issue a class. At 40 minutes the guideline has no evidence to pick an anesthetic (Level U). The options named are thiopental, midazolam, pentobarbital, or propofol, each with continuous EEG. Second therapy is less effective than the first, and third therapy is substantially less effective (Level A in adults).',
      algorithm: [
        'From 0 to 5 minutes, support the airway and check glucose. A seizure that reaches 5 minutes gets a benzodiazepine.',
        'No intravenous line, and weight above 40 kg: intramuscular midazolam 10 mg. Weight 13 to 40 kg: 5 mg.',
        'Intravenous lorazepam: 4 mg if heavier than 40 kg, or 2 mg if 13 to 40 kg, from the RAMPART dosing. The Veterans Affairs trial used 0.1 mg/kg. Give one full dose. Repeat lorazepam or diazepam once, at that full dose, if the seizure continues. Do not break the dose into small repeats.',
        'By 20 minutes, if the seizure continues, start one second drug over 10 minutes: levetiracetam 60 mg/kg (maximum 4500 mg), fosphenytoin 20 mg phenytoin equivalents/kg (maximum 1500 mg), or valproate 40 mg/kg (maximum 3000 mg). Do not wait to see which one is “best.”',
        'By 40 minutes, if the seizure continues, repeat a second-line drug or start an anesthetic: thiopental, midazolam, pentobarbital, or propofol. Continuous EEG is part of that step. The order set sets the infusion rate.',
        'Do not give a neuromuscular blocker as the treatment. It hides the convulsion. The EEG has to be the witness.',
      ],
      table: {
        caption: 'The clock',
        headers: ['Time', 'Drug', 'Dose'],
        rows: [
          [
            '5 minutes, no intravenous line',
            'Intramuscular midazolam',
            '10 mg if heavier than 40 kg. 5 mg if 13 to 40 kg',
          ],
          [
            '5 minutes, intravenous line',
            'Lorazepam',
            '4 mg if heavier than 40 kg, or 2 mg if 13 to 40 kg, in the RAMPART dosing. 0.1 mg/kg in the Veterans Affairs trial. Repeat once at the full dose',
          ],
          [
            '20 minutes',
            'One of three, over 10 minutes',
            'Levetiracetam 60 mg/kg, max 4500 mg. Fosphenytoin 20 mg PE/kg, max 1500 mg. Valproate 40 mg/kg, max 3000 mg',
          ],
          [
            '40 minutes',
            'Anesthetic',
            'Thiopental, midazolam, pentobarbital, or propofol, with continuous EEG. The order set sets the rate',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A convulsion that is still going, or seizures that return before the patient wakes. The defining finding is a seizure that has reached 5 minutes. After that, the first drug is already late if it has not been given.`,
        },
        {
          heading: 'The error',
          body: `Two milligrams of lorazepam, then another two, then a pause. Waiting until 20 minutes for the first benzodiazepine. Declaring one of the three second-line drugs the winner. An anesthetic, or a paralytic, with no EEG.`,
        },
        {
          heading: 'Who to call',
          body: `Call neurology for continuous EEG when the seizure reaches the anesthetic step, because the infusion and the tracing are one decision.`,
        },
      ],
      caseStem:
        'A 75 kg patient is still convulsing at 7 minutes. There is no intravenous line. Someone draws up lorazepam 2 mg and says the rest can wait until a line is in. At 25 minutes the seizure has not stopped and the team is debating whether levetiracetam is “better” than fosphenytoin.',
      caseMove:
        'Give intramuscular midazolam 10 mg now. Do not wait on the line for the first dose, and do not split it. If the seizure is still going at 20 minutes, infuse one of the three over 10 minutes: levetiracetam 60 mg/kg up to 4500 mg, fosphenytoin 20 mg phenytoin equivalents/kg up to 1500 mg, or valproate 40 mg/kg up to 3000 mg. ESETT did not find a winner. If it continues to 40 minutes, start an anesthetic with continuous EEG. The order set sets that infusion rate.',
      questions: [
        {
          prompt:
            'A 75 kg patient is still convulsing at 6 minutes and has no intravenous line. The first dose is:',
          choices: [
            'Intramuscular midazolam 10 mg.',
            'Lorazepam 2 mg, with the rest after a line is placed.',
            'Levetiracetam 60 mg/kg before any benzodiazepine.',
            'A neuromuscular blocker so the shaking stops.',
          ],
          answer: 'A',
          why: 'Above 40 kg, the RAMPART dose cited by the American Epilepsy Society is intramuscular midazolam 10 mg. The first dose is a full benzodiazepine dose. A blocker hides the convulsion.',
        },
        {
          prompt:
            'The seizure is still going at 20 minutes. Which second-line statement matches the evidence?',
          choices: [
            'Levetiracetam 60 mg/kg (maximum 4500 mg), fosphenytoin 20 mg phenytoin equivalents/kg (maximum 1500 mg), or valproate 40 mg/kg (maximum 3000 mg), over 10 minutes. None was superior.',
            'Only fosphenytoin, because ESETT showed it was better.',
            'Repeat tiny doses of lorazepam for the next hour.',
            'No second drug until 40 minutes.',
          ],
          answer: 'A',
          why: 'Those are the ESETT doses, infused over 10 minutes. Cessation and improved alertness by 60 minutes were 47, 45, and 46 percent. The trial stopped for futility. The 2016 guideline found no winner among them.',
        },
        {
          prompt: 'The seizure continues at 40 minutes. You should:',
          choices: [
            'Start an anesthetic, thiopental, midazolam, pentobarbital, or propofol, with continuous EEG. The order set sets the rate.',
            'Give a neuromuscular blocker and no EEG.',
            'Stop all antiseizure drugs and observe.',
            'Wait for a serum drug level before any anesthetic.',
          ],
          answer: 'A',
          why: 'The third phase starts at 40 minutes. The guideline has no evidence to prefer one anesthetic (Level U) and names those four, with continuous EEG. A blocker is not the treatment.',
        },
      ],
      pearls: [
        'Five minutes: one full benzodiazepine dose.',
        'Twenty minutes: one of the three loads, over 10 minutes. No winner.',
        'Forty minutes: an anesthetic and continuous EEG.',
      ],
      pitfalls: [
        'Splitting the first benzodiazepine into small doses.',
        'Waiting for a line when intramuscular midazolam can be given.',
        'A paralytic with no EEG.',
      ],
      related: [
        {
          href: '/reading-list/status-epilepticus-icu-2024',
          label: 'Status epilepticus in the ICU, Rossetti 2024',
        },
        { href: '/topics/airway-management', label: 'Airway Management' },
        { href: '/topics/neuro-basics/post-cardiac-arrest-care', label: 'After cardiac arrest' },
      ],
    },
  ),
  teachingLesson(
    'post-cardiac-arrest-care',
    'After cardiac arrest',
    'Mean pressure at least 65. Oxygen 90 to 98 percent once it can be measured. Do not pronounce the brain at hour six.',
    2,
    {
      bedside:
        'After return of circulation, in an adult, avoid hypotension by keeping mean arterial pressure at least 65 mm Hg. Use 100 percent oxygen until saturation or PaO2 can be measured, then titrate to a saturation of 90 to 98 percent, about a PaO2 of 60 to 105 mm Hg. Keep PaCO2 generally 35 to 45 mm Hg. If the patient does not follow commands, hold the temperature between 32 °C and 37.5 °C. It is reasonable to keep that control for at least 36 hours. Treat a clinical seizure. Do not assemble a prognosis from one finding, and do not assemble it before 72 hours after the patient is normothermic and sedatives are stopped. The vasopressor rate and the exact ventilator numbers, inside those targets, are the order set.',
      rounds:
        '“Return of circulation 40 minutes ago. Mean pressure is 68 on norepinephrine. Saturation is reliable, so FiO2 is coming down toward 90 to 98 percent, not left at 100. PaCO2 target is 35 to 45. He does not follow commands, so temperature control is on, between 32 and 37.5 °C, planned for at least 36 hours. No prognosis today. Sedation is still on.”',
      mechanism:
        'The brain after arrest is injured by the no-flow interval and then by what the circulation and the ventilator do next. Hypotension, hypoxemia, and a carbon dioxide that is far from normal each add injury. Fever does too. A very early exam is confounded by sedatives and by the early injury itself, so a single grim finding becomes a self-fulfilling withdrawal. Hirsch and colleagues, Circulation 2025, give the classes below. They separate a favorable-outcome estimate from an unfavorable one, and they still require more than one modality.',
      algorithm: [
        'Keep mean arterial pressure at least 65 mm Hg. That is Class 1. The drug and the rate are the order set.',
        'Give 100 percent oxygen until saturation or PaO2 can be measured (Class 1). Then avoid both hypoxemia and hyperoxemia. It is reasonable to target saturation 90 to 98 percent, PaO2 about 60 to 105 mm Hg (Class 2a).',
        'Keep PaCO2 in a normal range, generally 35 to 45 mm Hg (Class 1).',
        'If the patient does not follow verbal commands, use a protocol for temperature control and hold the temperature between 32 °C and 37.5 °C (Class 1). It is reasonable to continue that control for at least 36 hours (Class 2a).',
        'Obtain and read an EEG promptly if the patient does not follow commands (Class 1). Treat a clinically apparent seizure (Class 1). Treating a seizure seen only on EEG is reasonable (Class 2a).',
        'Prognosis is multimodal. Do not use one finding (Class 1). Delay it until a drug effect or a transiently poor early exam is not the explanation (Class 1). It is reasonable to put the multimodal reading together at a minimum of 72 hours after normothermia and after sedatives are stopped (Class 2a).',
      ],
      table: {
        caption: 'Targets after return of circulation',
        headers: ['Target', 'Number', 'Class'],
        rows: [
          ['Mean arterial pressure', 'At least 65 mm Hg', 'Class 1, LOE B-R'],
          [
            'Oxygen, once it can be measured',
            'Saturation 90 to 98 percent. PaO2 about 60 to 105 mm Hg',
            'Class 2a, LOE B-R',
          ],
          ['PaCO2', 'Generally 35 to 45 mm Hg', 'Class 1, LOE B-R'],
          [
            'Temperature, if commands are not followed',
            '32 °C to 37.5 °C. At least 36 hours is reasonable',
            'Range Class 1. Duration Class 2a',
          ],
          [
            'Prognosis',
            'Multimodal, at least 72 hours after normothermia and after sedatives stop',
            'Multimodal Class 1. The 72-hour timing Class 2a',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `An adult who has a pulse again and does not follow commands. The defining finding of the emergency in the first hour is the circulation and the gas, not a prediction of the outcome. A seizure, or a patient who will not wake after sedation stops, is the later problem.`,
        },
        {
          heading: 'The error',
          body: `Leaving the ventilator on 100 percent oxygen after the saturation can be measured. Letting the mean pressure sit under 65. Letting the temperature climb above 37.5 °C in a patient who does not follow commands. Telling the family the outcome from the exam at hour six, while propofol is still running.`,
        },
        {
          heading: 'Who to call',
          body: `Call neurology for the EEG and the later multimodal reading, because a prognosis from one bedside sign is the harm this guideline is written to prevent.`,
        },
      ],
      caseStem:
        'Ninety minutes after return of circulation the patient does not follow commands. Mean arterial pressure is 58 mm Hg. FiO2 is still 1.0 and the saturation reads 100 percent. Temperature is 38.2 °C. A colleague tells the family the examination at the scene means there will be no recovery. Propofol is infusing.',
      caseMove:
        'Raise the mean pressure to at least 65 mm Hg. The order set sets the norepinephrine rate. Titrate oxygen toward a saturation of 90 to 98 percent now that it can be measured. Start temperature control and bring the temperature into the 32 to 37.5 °C range. Do not give a prognosis. The earliest reasonable time to assemble a multimodal reading is 72 hours after normothermia and after sedatives are stopped.',
      questions: [
        {
          prompt:
            'Saturation is readable and is 100 percent on FiO2 1.0 after return of circulation. You should:',
          choices: [
            'Titrate FiO2 toward a saturation of 90 to 98 percent.',
            'Leave FiO2 at 1.0 until the next day.',
            'Target a saturation of 85 percent.',
            'Ignore oxygen and give a neurologic prognosis now.',
          ],
          answer: 'A',
          why: 'One hundred percent oxygen is for the period before saturation can be measured. Once it can, Class 2a is to target 90 to 98 percent, about a PaO2 of 60 to 105 mm Hg.',
        },
        {
          prompt:
            'The patient does not follow commands. Which temperature statement matches the 2025 guideline?',
          choices: [
            'Hold the temperature between 32 °C and 37.5 °C. Continuing that control for at least 36 hours is reasonable.',
            'There is no temperature target.',
            'The only allowed temperature is 33 °C for 24 hours.',
            'Fever to 38.5 °C is acceptable if the mean pressure is 65.',
          ],
          answer: 'A',
          why: 'Class 1 recommends a temperature between 32 °C and 37.5 °C for adults who do not follow commands. Class 2a says it is reasonable to maintain that control for at least 36 hours.',
        },
        {
          prompt: 'When is it reasonable to assemble the prognostic assessment?',
          choices: [
            'At a minimum of 72 hours after the patient is normothermic and sedatives have been stopped, using more than one modality.',
            'At 6 hours, from the motor exam alone.',
            'As soon as the CT is done, even if propofol is infusing.',
            'Only after 7 days, and only from one blood test.',
          ],
          answer: 'A',
          why: 'Class 1: multimodal, not one finding, and not while a drug effect explains the exam. Class 2a: it is reasonable to consolidate that reading at a minimum of 72 hours after normothermia and discontinuation of sedatives.',
        },
      ],
      pearls: [
        'Mean pressure at least 65. PaCO2 generally 35 to 45.',
        'Once saturation is measured, aim at 90 to 98 percent.',
        'Temperature 32 to 37.5 °C if commands are not followed. Prognosis waits.',
      ],
      pitfalls: [
        'FiO2 left at 1.0 after the saturation is known.',
        'A prognosis during the propofol infusion.',
        'One test offered as the whole answer.',
      ],
      related: [
        {
          href: '/reading-list/post-cardiac-arrest-care-aha-2025',
          label: '2025 AHA post-arrest guideline',
        },
        {
          href: '/reading-list/neurologic-prognosis-after-cardiac-arrest-2009',
          label: 'Young, neurologic prognosis after cardiac arrest',
        },
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
      ],
    },
  ),
  teachingLesson(
    'brain-death',
    'Brain death',
    'Coma, no brainstem reflexes, and apnea. An ancillary test does not replace an exam you can still do.',
    3,
    {
      bedside:
        'Death by neurologic criteria is a clinical determination: coma, absent brainstem reflexes, and apnea, from a cause that can destroy the brain. The core temperature must be at least 36 °C. In adults the systolic pressure must be at least 100 mm Hg and the mean pressure at least 75 mm Hg during the exam and the apnea test. Sedatives, alcohol above 80 mg/dL, and a pentobarbital level of 5 μg/mL or higher have to be out of the way. The apnea test, in a patient without known chronic carbon dioxide retention, is consistent when there are no breaths, the pH is under 7.30, and the PaCO2 is at least 60 mm Hg and at least 20 mm Hg above the pre-test baseline. Do not order an ancillary test to skip a part of the exam you can still perform. The local policy owns who may sign the determination.',
      rounds:
        '“Cause is the hemorrhage, and it is irreversible. Temperature is 36.8. Mean pressure is 80. Toxicology is clear. Pupils, cornea, cough, and gag are absent, and there is no motor response that is not spinal. Apnea test next: preoxygenate, baseline PaCO2 in the normal range, then look for no breaths with pH under 7.30 and PaCO2 at least 60 and at least 20 above baseline. I am not ordering a nuclear scan to avoid the apnea test.”',
      mechanism:
        'The determination is the absence of brain function, including the drive to breathe, not a scan that stands in for the exam. Greer and colleagues, Neurology 2023, wrote one guideline for adults and children because high-quality trials do not exist. The statements are a formal consensus. They are labeled Level A or Level B in the guideline. A low temperature or a sedative can abolish the same findings in a brain that is not dead, which is why those prerequisites come first. Carbon dioxide normally rises about 2 to 3 mm Hg per minute off the ventilator. The threshold is both a pH under 7.30 and a PaCO2 of at least 60 that is also at least 20 above the patient’s own baseline.',
      algorithm: [
        'Name a cause that can destroy the brain, and be sure it is irreversible. Imaging and the history do that. A confounder that has not cleared stops the determination.',
        'Core temperature must be at least 36 °C. If it was 35.5 °C or lower, wait at least 24 hours after rewarming to 36 °C before the exam and the apnea test.',
        'Adults: systolic pressure at least 100 mm Hg and mean pressure at least 75 mm Hg. Children: at least the 5th percentile for age. The vasopressor rate is the order set.',
        'Clear sedatives. That means a negative toxicology screen, alcohol at or below 80 mg/dL, drug levels in or below the therapeutic range, or at least five half-lives, longer if the organs are failing, the patient is cold, or the patient is obese. Pentobarbital must be under 5 μg/mL.',
        'The exam must show no motor response other than spinal reflexes, no pupillary light response, no oculocephalic reflex unless the cervical spine or skull base cannot be moved, and then oculovestibular testing, no corneal reflex, and no gag or cough. Infants under 6 months also have no suck or root.',
        'Adults need one apnea test after the final exam. Children need two exams and an apnea test after each. Before the test, PaCO2 should be 35 to 45 mm Hg and pH 7.35 to 7.45, unless chronic retention is known. Preoxygenate with 100 percent oxygen for at least 10 minutes to a PaO2 above 200 mm Hg.',
        'The test supports the determination if there are no breaths, pH is under 7.30, and PaCO2 is at least 60 mm Hg and at least 20 mm Hg above the pre-test baseline. Stop if the patient breathes, if adult pressure falls under 100 systolic or 75 mean despite support, if saturation falls progressively below 85 percent, or if an arrhythmia makes the pressure unstable.',
        'An ancillary test is for a component that cannot be done or cannot be interpreted, including an unknown chronic carbon dioxide baseline. It is not a way to skip a testable exam, and it is not used to get around hypothermia or a high sedative level.',
      ],
      table: {
        caption: 'What has to be true',
        headers: ['Requirement', 'Adult number'],
        rows: [
          ['Temperature', 'At least 36 °C before the exam and the apnea test'],
          ['Blood pressure', 'Systolic at least 100 mm Hg and mean at least 75 mm Hg'],
          ['Pentobarbital, if it was used', 'Serum level under 5 μg/mL'],
          [
            'Apnea test, no known chronic retention',
            'No breaths, pH under 7.30, PaCO2 at least 60 mm Hg and at least 20 above baseline',
          ],
          ['Ancillary test', 'Only when part of the exam or the apnea test cannot be completed or read'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A patient who does not wake, does not cough on suction, and does not breathe, after a catastrophe that can destroy the brain. The defining finding is the whole set: coma, absent brainstem reflexes, and apnea, with the prerequisites met. One finding is not the determination.`,
        },
        {
          heading: 'The error',
          body: `Starting the exam at 35 °C. Ignoring a recent pentobarbital infusion. Calling spinal reflexes brain function, or calling brain function a spinal reflex without looking. Aborting nothing when the patient takes a breath. Ordering a scan so the apnea test does not have to be done. Using a scan while the patient is still hypothermic or still sedated.`,
        },
        {
          heading: 'Who to call',
          body: `Call the clinician credentialed by hospital policy to complete the determination, because who may sign it is the local rule, and call the organ-donation team only after that determination, not instead of it.`,
        },
      ],
      caseStem:
        'After a catastrophic hemorrhage the team wants to declare death by neurologic criteria. Temperature is 35.2 °C after a long cooling period. Mean pressure is 70 mm Hg. The last pentobarbital level was 8 μg/mL this morning. Someone proposes a nuclear scan today so the apnea test can be skipped.',
      caseMove:
        'Stop. Temperature must be at least 36 °C, and because it is still at or below 35.5 °C the exam waits at least 24 hours after rewarming to 36 °C. Mean pressure must be at least 75 mm Hg. Pentobarbital must be under 5 μg/mL. A nuclear scan cannot replace the exam or the apnea test, and it cannot be used to get around hypothermia or a high sedative level.',
      questions: [
        {
          prompt: 'Which set of adult prerequisites matches the guideline before the exam and the apnea test?',
          choices: [
            'Core temperature at least 36 °C, systolic pressure at least 100 mm Hg, and mean pressure at least 75 mm Hg.',
            'Temperature 35 °C is acceptable if the scan is normal.',
            'Mean pressure 65 mm Hg is the same threshold used here.',
            'No blood pressure requirement if vasopressors are running.',
          ],
          answer: 'A',
          why: 'Level A: temperature at least 36 °C, and in adults systolic pressure at least 100 mm Hg and mean pressure at least 75 mm Hg. A mean pressure of 65 is the post-arrest target, not this one.',
        },
        {
          prompt:
            'No breaths during apnea testing. Baseline PaCO2 was 40 mm Hg. The blood gas shows pH 7.28 and PaCO2 58 mm Hg. The test is:',
          choices: [
            'Not yet consistent. PaCO2 must be at least 60 mm Hg and at least 20 mm Hg above baseline, with pH under 7.30 and no breaths.',
            'Consistent, because the pH is under 7.30.',
            'Consistent, because the patient did not breathe.',
            'Impossible to interpret, so declare death anyway.',
          ],
          answer: 'A',
          why: 'Without known chronic retention, all three are required: no breaths, pH under 7.30, and PaCO2 at least 60 and at least 20 above the pre-test baseline. Here the rise is 18 and the PaCO2 is 58.',
        },
        {
          prompt: 'When is an ancillary test allowed to stand in for the clinical assessment?',
          choices: [
            'It is not. It is used when part of the exam or the apnea test cannot be completed or interpreted, and it must not be used to avoid a test that can still be done, or to bypass hypothermia or sedation.',
            'Whenever the family prefers a scan.',
            'Instead of the apnea test in every patient, to save time.',
            'While the temperature is 34 °C, so the exam can be skipped.',
          ],
          answer: 'A',
          why: 'Ancillary testing is for components that cannot be done or cannot be read. Level A: do not use it to avoid a testable element, and do not use it in hypothermia or high sedative levels.',
        },
      ],
      pearls: [
        'Temperature at least 36 °C. Adults: systolic at least 100 and mean at least 75.',
        'Apnea: no breaths, pH under 7.30, PaCO2 at least 60 and at least 20 above baseline.',
        'A scan does not replace an exam you can still do.',
      ],
      pitfalls: [
        'Examining while cold or while pentobarbital is still high.',
        'Stopping the apnea test early and calling it positive.',
        'A radionuclide scan ordered so the apnea test can be skipped.',
      ],
      related: [
        { href: '/topics/neuro-basics/post-cardiac-arrest-care', label: 'After cardiac arrest' },
        { href: '/topics/neuro-basics/devastating-brain-injury', label: 'Devastating brain injury' },
        { href: '/topics/goals-of-care', label: 'Goals of care' },
      ],
    },
  ),
]
