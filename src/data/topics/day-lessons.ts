import { teachingLesson } from '../teaching-page'

export const sedationLessons = [
  teachingLesson(
    'delirium-workup',
    'Delirium workup',
    'A positive screen is a symptom. Find the cause. Do not add a benzodiazepine or routine haloperidol.',
    1,
    {
      bedside:
        'CAM-ICU is positive when there is an acute change or fluctuation and inattention, plus either disorganized thinking or an altered level of consciousness. That screen is a symptom. PADIS 2018 suggests a multicomponent nonpharmacologic plan focused on risk factors, cognition, sleep, mobility, hearing, and vision (conditional recommendation, low quality of evidence). It suggests not routinely using haloperidol, an atypical antipsychotic, or a statin to treat delirium (conditional recommendation, low quality of evidence). A benzodiazepine is for withdrawal or seizures, not for ordinary delirium.',
      rounds:
        '“CAM-ICU is positive: acute change, inattention, and disorganized thinking. The bladder is empty. Sodium and carbon dioxide are checked. Drugs were reviewed. There is no focal exam. We are doing the non-drug plan. No new benzodiazepine and no routine haloperidol.”',
      mechanism:
        'Delirium is an acute failure of attention. The screen finds it and does not say why. Infection, a drug, withdrawal, sodium, carbon dioxide, a full bladder, and a new stroke are causes you can still change. Benzodiazepines treat a withdrawal state and can deepen ordinary delirium. An antipsychotic does not fix the cause, and the guideline suggests not using one routinely as treatment.',
      algorithm: [
        'Confirm the screen: acute change or fluctuation, plus inattention, plus either disorganized thinking or an altered level of consciousness.',
        'Look for infection, a new or accumulating drug, withdrawal, sodium, carbon dioxide, a full bladder, pain, and a focal exam.',
        'Use the nonpharmacologic plan: sleep, day-night light, glasses, hearing aids, family, and mobilization (conditional recommendation, low quality of evidence).',
        'Do not add a benzodiazepine unless the cause is withdrawal or seizures. Do not routinely start haloperidol, an atypical antipsychotic, or a statin to treat delirium (conditional recommendation, low quality of evidence).',
        'A focal exam or a seizure is the neuro pathway. Agitation that is preventing extubation is the dexmedetomidine situation on the hub map, not a new benzodiazepine.',
      ],
      table: {
        caption: 'What a positive screen changes',
        headers: ['Finding', 'Move', 'What you do not add'],
        rows: [
          ['CAM-ICU positive, no withdrawal', 'Cause, then the non-drug plan', 'A benzodiazepine or routine haloperidol'],
          ['Alcohol or benzodiazepine withdrawal', 'A benzodiazepine, symptom-triggered', 'An antipsychotic as the only drug'],
          ['Focal exam or a seizure', 'The neuro pathway', 'A sedative as the workup'],
          ['Agitation blocking extubation', 'Dexmedetomidine is the suggestion for that situation', 'A deeper benzodiazepine infusion'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Inattention that was not there yesterday, a fluctuating course, and thinking that will not stay in order. A quiet, hypoactive patient counts. Agitation is not required.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Attention depends on a network that sleep loss, drugs, infection, and metabolic stress all disrupt. The screen is a detector. Treating the detector with a sedative adds another disruptor unless the disruptor is withdrawal.`,
        },
        {
          heading: 'First actions',
          body: `Empty the bladder. Check glucose, sodium, and carbon dioxide. Review the drug list, including benzodiazepines and anticholinergics. Examine for a line, the lung, the urine, and a focal deficit. Start the non-drug plan the same day. Hold routine haloperidol.`,
        },
        {
          heading: 'The error',
          body: `A new benzodiazepine for ordinary delirium. Routine haloperidol as the treatment. Calling hypoactive delirium “just sleepy” and skipping the cause. Missing withdrawal and withholding the benzodiazepine that illness actually needs.`,
        },
        {
          heading: 'Who to call',
          body: `Call if the patient is unsafe, the airway is failing, or a focal exam or a seizure has appeared. Neurology takes a focal exam or a seizure. Pharmacy helps when the list of contributing drugs is long.`,
        },
      ],
      caseStem:
        'CAM-ICU is positive on day four of a benzodiazepine infusion. The patient is inattentive and quiet. A colleague orders more benzodiazepine for “agitation” and haloperidol around the clock. The bladder has not been checked.',
      caseMove:
        'Stop the extra benzodiazepine. This is not withdrawal treatment. It is more of the drug associated with the screen. Check the bladder, sodium, and carbon dioxide, and examine for a new source and a focal deficit. Use the non-drug plan. Do not start routine haloperidol.',
      questions: [
        {
          prompt: 'CAM-ICU is positive. There is no withdrawal and no seizure. The drug plan is:',
          choices: [
            'Find the cause and use the nonpharmacologic plan. Do not routinely use haloperidol to treat delirium (conditional recommendation, low quality of evidence). A benzodiazepine is not the treatment.',
            'Start a benzodiazepine infusion because the screen is positive.',
            'Scheduled haloperidol as the required treatment.',
            'No exam, because a positive screen is always dementia.',
          ],
          answer: 'A',
          why: 'PADIS suggests the non-drug plan and suggests against routine haloperidol, an atypical antipsychotic, or a statin as treatment. Both are conditional, low quality of evidence.',
        },
        {
          prompt: 'Which set of features makes CAM-ICU positive?',
          choices: [
            'An acute change or fluctuation, and inattention, plus either disorganized thinking or an altered level of consciousness.',
            'A fever alone.',
            'A RASS of zero with a normal exam.',
            'A normal scan.',
          ],
          answer: 'A',
          why: 'Features 1 and 2 are required. Feature 3 or feature 4 completes the screen. Then find the cause.',
        },
        {
          prompt: 'The history is alcohol withdrawal, with tremor and a seizure. The benzodiazepine decision changes because:',
          choices: [
            'Withdrawal and seizures are the indication for a benzodiazepine. Ordinary delirium is not.',
            'No delirious patient may receive a benzodiazepine, including withdrawal.',
            'Haloperidol replaces the benzodiazepine for the seizure.',
            'The screen cancels the withdrawal diagnosis.',
          ],
          answer: 'A',
          why: 'The forbidden move is a benzodiazepine for ordinary delirium. Withdrawal is the illness the benzodiazepine treats.',
        },
      ],
      pearls: [
        'Hypoactive delirium is still delirium.',
        'Glasses, hearing aids, and a family voice are part of the conditional recommendation, not comfort extras.',
        'A focal exam leaves this pathway for stroke or seizure.',
      ],
      pitfalls: [
        'More benzodiazepine for a positive screen.',
        'Routine haloperidol before the bladder and the sodium are checked.',
        'Missing withdrawal and withholding the benzodiazepine.',
      ],
      related: [
        { href: '/topics/sedation-analgesia-and-delirium', label: 'Sedation and Delirium' },
        { href: '/topics/neuro-basics', label: 'Neuro Basics' },
        { href: '/topics/neuro-basics/stroke-alerts', label: 'Stroke alerts' },
      ],
    },
  ),
  teachingLesson(
    'icu-weakness-and-mobility',
    'ICU weakness',
    'Sit the patient up when the pressure allows. Steroids, paralytics, and days in bed are the causes you can change.',
    2,
    {
      bedside:
        'Weakness after days of critical illness is the muscles and the nerves, not a personality. PADIS 2018 suggests rehabilitation or mobilization in critically ill adults (conditional recommendation, low quality of evidence). Glucose that stays high, ongoing corticosteroids, neuromuscular blockers, sepsis, and immobility are the contributors you can still change. A fall is the complication. Someone is at the bedside.',
      rounds:
        '“Awake, pressure is stable, and they have not sat up in four days. The steroid is still on without a current indication. No paralytic is running. Physical therapy is sitting them at the edge of the bed today. A fall plan is in the order.”',
      mechanism:
        'Critical illness, steroids, and neuromuscular blockers injure muscle and nerve. The diaphragm is one of those muscles, so weakness shows up as a failed breathing trial as often as a weak handgrip. Bed rest adds unloading. Mobilization is the intervention the guideline suggests. It does not reverse a new spinal cord lesion, which is a different exam.',
      algorithm: [
        'Separate new focal or ascending weakness from the diffuse weakness of a long ICU stay. A sensory level or a falling neuromuscular disease is the neuro pathway.',
        'Name the contributors you can change: hyperglycemia, corticosteroids without a current indication, neuromuscular blockade, untreated sepsis, and days without sitting.',
        'Suggest rehabilitation or mobilization (conditional recommendation, low quality of evidence). Sit the patient up once the pressure and the airway allow. Someone is at the bedside so a fall is not the outcome.',
        'Pair the sit with the morning awakening. A patient who is too deep to follow a command cannot mobilize.',
        'Call if strength is falling in a new pattern or the patient cannot protect the airway when they sit.',
      ],
      table: {
        caption: 'Weakness you can still change',
        headers: ['Contributor', 'What you do', 'What it is not'],
        rows: [
          ['Days in bed, stable pressure', 'Sit at the edge of the bed', 'A gym session'],
          ['Steroid with no current indication', 'Stop it or name the indication', 'A permanent order'],
          ['Neuromuscular blocker still running', 'Stop it unless the indication is current', 'A sedative'],
          ['Sensory level or ascending paralysis', 'The neuro pathway', 'More physical therapy as the only plan'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A patient who cannot sit, grip, or lift the leg against gravity after days of ventilation. The breathing trial fails because the diaphragm is weak, not because the film suddenly changed.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Inflammation, steroids, neuromuscular blockers, and unloading shrink muscle and injure nerve. Hyperglycemia is associated with the same weakness. The result is a patient who is awake and still cannot stand.`,
        },
        {
          heading: 'First actions',
          body: `Stop contributors that no longer have an indication. Screen glucose. Sit the patient up when blood pressure and the airway allow, with a person at the bedside (conditional recommendation, low quality of evidence). Lighten sedation so they can participate.`,
        },
        {
          heading: 'The error',
          body: `Leaving a steroid and a paralytic running after the indication has ended. Calling all weakness “deconditioning” and missing a sensory level. Mobilizing an unstable patient and causing a fall. Keeping the patient deeply sedated and then wondering why therapy cannot work.`,
        },
        {
          heading: 'Who to call',
          body: `Physical therapy for the sit. The intensivist if the pressure will not tolerate it. Neurology or spine if the pattern is focal, ascending, or a sensory level rather than diffuse ICU weakness.`,
        },
      ],
      caseStem:
        'A patient is awake after five days of ventilation for septic shock. They cannot lift either leg off the bed. A corticosteroid started for shock is still running. Blood pressure is stable. No one has sat them up. The pattern is symmetric, reflexes are reduced, and there is no sensory level.',
      caseMove:
        'This is ICU weakness, not a spinal level. Stop the steroid unless a current indication is named. Sit them at the edge of the bed with someone there. Do not add a neuromuscular blocker. A new sensory level would change this to the spine pathway.',
      questions: [
        {
          prompt: 'Symmetric weakness after days of ventilation, no sensory level, pressure stable. The mobility move is:',
          choices: [
            'Sit them up, with someone at the bedside. Rehabilitation or mobilization is a conditional recommendation, low quality of evidence.',
            'Bed rest until discharge.',
            'A neuromuscular blocker so therapy is easier.',
            'Ignore the steroid that no longer has an indication.',
          ],
          answer: 'A',
          why: 'PADIS suggests mobilization. A fall is the harm, so a person stays at the bedside. Stop contributors that are no longer indicated.',
        },
        {
          prompt: 'Which contributors belong in the same review as the bed rest?',
          choices: [
            'Hyperglycemia, a corticosteroid without a current indication, and a neuromuscular blocker.',
            'Only the family’s visiting hours.',
            'A statin, as the cause you must start.',
            'None. Weakness in the ICU is always a stroke.',
          ],
          answer: 'A',
          why: 'Those are the exposures you can still change. A sensory level or a focal exam is a different disease.',
        },
        {
          prompt: 'A new sensory level appears while you are planning to sit the patient up. You should:',
          choices: [
            'Treat it as spinal cord until imaging says otherwise. Mobilization is not the workup.',
            'Continue the sit as if the finding were ordinary ICU weakness.',
            'Start immunoglobulin without an exam.',
            'Add a benzodiazepine.',
          ],
          answer: 'A',
          why: 'Diffuse weakness after a long stay is the mobilization problem. A sensory level is the spine.',
        },
      ],
      pearls: [
        'A failed breathing trial may be the diaphragm, not the lung.',
        'Lighten sedation before you declare that therapy failed.',
        'Someone stays at the bedside. A fall undoes the recommendation.',
      ],
      pitfalls: [
        'A steroid and a paralytic that outlast their indications.',
        'Missing a sensory level.',
        'Deep sedation on the morning you meant to mobilize.',
      ],
      related: [
        { href: '/topics/sedation-analgesia-and-delirium', label: 'Sedation and Delirium' },
        { href: '/topics/prophylaxis-and-bundles/early-mobility', label: 'Early mobility' },
        { href: '/topics/neuro-basics/weakness-and-the-diaphragm', label: 'Weakness and the diaphragm' },
      ],
    },
  ),
  teachingLesson(
    'sedative-withdrawal-and-infusion-harm',
    'Sedative withdrawal',
    'A rising infusion means change the strategy. Stopping a long infusion can look like the agitation you were treating.',
    3,
    {
      bedside:
        'A climbing sedative dose and a slow wake-up mean change the drug plan, not add another infusion. PADIS suggests propofol or dexmedetomidine over a benzodiazepine for sedation in mechanically ventilated adults (conditional recommendation, low quality of evidence). Stopping a long benzodiazepine or dexmedetomidine infusion can produce agitation, tremor, or tachycardia. Propofol infusion syndrome is worsening metabolic acidosis, arrhythmia, and organ failure during a prolonged infusion. Stop the drug. Do not wait on a cutoff you compose.',
      rounds:
        '“The benzodiazepine has been increased every day and wake-up takes all morning. We are switching the strategy rather than adding a third drug. The stop will be a taper because the exposure was long. Triglycerides are checked on the propofol. Acidosis would stop that infusion.”',
      mechanism:
        'Tolerance means more drug does less. Accumulation means the wake-up gets longer. A sudden stop after a long exposure removes a drug the brain has adapted to, so heart rate, blood pressure, and agitation rise. Propofol, given long enough at high dose, can uncouple metabolism and fail the heart. The syndrome is recognized by the organ failures, not by crossing a number you made up.',
      algorithm: [
        'If the dose is rising and wake-up is slower, change strategy. Prefer propofol or dexmedetomidine over a benzodiazepine infusion (conditional recommendation, low quality of evidence). Do not add a third sedative.',
        'If a long benzodiazepine or dexmedetomidine infusion is stopping, expect withdrawal. Taper a long exposure. The order set sets the taper steps.',
        'If metabolic acidosis, arrhythmia, and organ failure appear on a prolonged propofol infusion, stop propofol and support the organs.',
        'Check triglycerides and blood pressure while propofol or dexmedetomidine runs. Dexmedetomidine can slow the heart rate and will not reliably produce deep sedation.',
        'Tell the dietitian when the propofol infusion is a meaningful calorie source.',
      ],
      table: {
        caption: 'Infusion harm',
        headers: ['Picture', 'What it is', 'Move'],
        rows: [
          ['Rising benzodiazepine, slow wake-up', 'Tolerance and accumulation', 'Change strategy. Do not add a third drug'],
          ['Tachycardia after a long dexmedetomidine stop', 'Withdrawal', 'Taper a long exposure'],
          ['Acidosis, arrhythmia, organ failure on propofol', 'Propofol infusion syndrome', 'Stop the drug and support the organs'],
          ['Need for deep sedation', 'Dexmedetomidine will not reliably get there', 'Propofol, with the syndrome in mind'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `The same infusion is higher every day, and the patient is not awake for the breathing trial. Or the infusion was stopped and the heart rate, blood pressure, or agitation rose. Or the lactate and the rhythm worsen on a propofol infusion that has been running a long time.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Benzodiazepines accumulate in fat and prolong delirium and ventilation. Dexmedetomidine withdrawal is sympathetic. Propofol infusion syndrome is mitochondrial failure: acidosis, arrhythmia, and organ failure. More of the same drug does not fix any of the three.`,
        },
        {
          heading: 'First actions',
          body: `Stop adding sedatives. If a benzodiazepine infusion is the default, change to propofol or dexmedetomidine when the indication is ordinary sedation. Taper a long stop. Stop propofol if acidosis, arrhythmia, and organ failure are the picture. Check triglycerides.`,
        },
        {
          heading: 'The error',
          body: `A third infusion. An abrupt stop after weeks. Raising propofol in the face of new acidosis and a widening rhythm. Using dexmedetomidine when you actually need the patient deep.`,
        },
        {
          heading: 'Who to call',
          body: `Call if they seize, the airway fails, or someone wants a paralytic for withdrawal. Pharmacy helps with the taper. The dietitian needs to know when propofol calories are large.`,
        },
      ],
      caseStem:
        'A benzodiazepine infusion has been increased every day. Wake-up takes all morning. Propofol is also running. Triglycerides have not been checked. The plan offered on rounds is to add dexmedetomidine as a third infusion and to stop the benzodiazepine tonight with no taper.',
      caseMove:
        'Do not add the third drug. Change the strategy: propofol or dexmedetomidine over the benzodiazepine for ordinary sedation, and taper the benzodiazepine because the exposure was long. Check triglycerides. If acidosis, arrhythmia, and organ failure appear, stop the propofol.',
      questions: [
        {
          prompt: 'The benzodiazepine infusion keeps rising and wake-up is slower. There is no withdrawal seizure. The move is:',
          choices: [
            'Change strategy. Propofol or dexmedetomidine is suggested over a benzodiazepine (conditional recommendation, low quality of evidence). Do not add a third sedative.',
            'Add a third infusion and leave all three running.',
            'Stop a weeks-long infusion in one step.',
            'Start a paralytic for the slow wake-up.',
          ],
          answer: 'A',
          why: 'Tolerance and accumulation are the problem. Another infusion stacks the harm. A long exposure is tapered.',
        },
        {
          prompt: 'A long dexmedetomidine infusion is stopped and the heart rate rises. This can be:',
          choices: [
            'Withdrawal. Taper a long exposure. The order set sets the steps.',
            'Proof that a third sedative is required forever.',
            'A reason to ignore the blood pressure.',
            'Unrelated to the infusion.',
          ],
          answer: 'A',
          why: 'The stop can look like the agitation you were treating. Dexmedetomidine also slows the heart rate while it is running, so the rise after a stop is a clue.',
        },
        {
          prompt: 'Metabolic acidosis, a new arrhythmia, and organ failure develop on a prolonged propofol infusion. You should:',
          choices: [
            'Stop propofol and support the organs. Do not wait for a cutoff you composed.',
            'Increase the infusion until a number you invented is reached.',
            'Add a benzodiazepine and continue propofol.',
            'Ignore triglycerides and the rhythm.',
          ],
          answer: 'A',
          why: 'That picture is propofol infusion syndrome. The action is to stop the drug. There is no graded dose cutoff to wait for.',
        },
      ],
      pearls: [
        'A taper is an order after a long exposure. It is not a sudden stop.',
        'Triglycerides are a check while propofol runs.',
        'Dexmedetomidine is for light sedation. It does not replace propofol when the patient must be deep.',
      ],
      pitfalls: [
        'A third sedative.',
        'An abrupt stop after weeks.',
        'More propofol after the acidosis and the rhythm have broken.',
      ],
      related: [
        { href: '/topics/sedation-analgesia-and-delirium', label: 'Sedation and Delirium' },
        { href: '/topics/nutrition', label: 'Nutrition' },
        { href: '/topics/acid-base-disorders/lactate-in-the-icu', label: 'Lactate' },
      ],
    },
  ),
]

export const procedureLessons = [
  teachingLesson(
    'dialysis-catheter',
    'Dialysis catheter',
    'Site, wire, and confirmation before the machine is attached. The indication is on the AKI page.',
    1,
    {
      bedside:
        'Place a dialysis catheter only when the AKI page has an indication. Choose a site you can compress, that is not infected, and that nephrology can use. Confirm the wire and the tip before the machine is attached.',
      rounds:
        '“Indication is refractory hyperkalemia, on the AKI page. Site is one we can compress and that is not infected. Wire rules match the central-line lesson. Bleeding, arterial puncture, and pneumothorax are the same killers. The machine waits for confirmation. The kit lists the size.”',
      mechanism:
        'A dialysis catheter is a large venous line. It has the same ways to kill: the artery, the pleura, and bleeding you cannot compress. The indication is not “the creatinine.” It is the emergency or the trajectory decision on the AKI page. Nephrology needs a site their circuit can use. An infected site seeds the new line. Confirmation that the tip is venous and where you think it is comes before blood leaves the patient into a machine.',
      algorithm: [
        'Take the indication from [renal replacement](/topics/aki-and-electrolytes/when-to-start-renal-replacement). Do not place the catheter for a creatinine alone.',
        'Choose a site you can compress, that is not infected, and that the nephrologist can use.',
        'Wire confirmation and dilation follow the central-line lesson on [ICU Procedures](/topics/icu-procedures).',
        'Watch for bleeding, arterial puncture, and pneumothorax, the same killers as any large vein.',
        'Confirm position before the machine is attached. The kit lists the catheter size.',
      ],
      sections: [
        {
          heading: 'What to say',
          body: `Not the infected groin. The indication is the AKI page. This is the site and the immediate complications. I see the wire in the vein before I dilate.`,
        },
        {
          heading: 'When to escalate',
          body: `Stop and call if you lose the wire, the patient crashes, or you are not sure the wire is venous. Do not dilate a wire you cannot see.`,
        },
      ],
      caseStem:
        'The creatinine rose and a dialysis catheter is about to be placed in an obviously infected groin, with no wire ultrasound and no indication beyond the number. The machine is being primed.',
      caseMove:
        'Stop. Confirm there is an indication on the AKI page. Pick a compressible, uninfected site nephrology will accept. Use the central-line wire rules. Do not attach the machine until the tip is confirmed.',
      questions: [
        {
          prompt: 'The creatinine rose, and that is the only reason given for a dialysis catheter. What do you do?',
          choices: [
            'Do not place it for the creatinine alone. Name an indication before you open the kit.',
            'Place it in the infected groin because the kit is open.',
            'Prime the machine and attach it before you see the wire.',
            'Whoever finds a kit decides the indication.',
          ],
          answer: 'A',
          why: 'A catheter without an indication is a complication waiting. The creatinine by itself is not the indication.',
        },
        {
          prompt: 'Which site problems matter?',
          choices: [
            'Whether you can compress it, whether it is infected, and whether nephrology can use it.',
            'Only convenience.',
            'The infected groin is preferred.',
            'None, if the creatinine is high.',
          ],
          answer: 'A',
          why: 'Bleeding, infection, and a useless site are the placement failures.',
        },
        {
          prompt: 'When may the machine be attached?',
          choices: [
            'After the tip is confirmed.',
            'As soon as the dilator is opened.',
            'Before the wire is seen in the vein.',
            'If the patient is hypotensive, without confirmation, to save time.',
          ],
          answer: 'A',
          why: 'An arterial or misplaced catheter on a dialysis circuit is a disaster. Confirm first.',
        },
      ],
      pearls: [
        'Say the indication in one line before you open the kit.',
        'The wire rules are the same as a central line. Do not invent easier ones because the catheter is larger.',
        'Pneumothorax is still on the list after a neck or chest attempt.',
      ],
      pitfalls: [
        'A line for a number.',
        'An infected site.',
        'Starting the machine before confirmation.',
      ],
      related: [
        { href: '/topics/icu-procedures', label: 'ICU Procedures' },
        { href: '/topics/aki-and-electrolytes/when-to-start-renal-replacement', label: 'Renal replacement' },
        { href: '/topics/icu-procedures/bedside-confirmation', label: 'Bedside confirmation' },
      ],
    },
  ),
  teachingLesson(
    'pericardiocentesis',
    'Pericardiocentesis',
    'The diagnosis is tamponade, on the cardiac page. The procedure is the drain.',
    2,
    {
      bedside:
        'Drain tamponade with ultrasound, a kit you have opened, and a person who has done it or is on the way. Clotting blood that does not belong in the pericardium may be a surgical heart. Do not intubate as the first move.',
      rounds:
        '“Tamponade is the cardiac page’s diagnosis. We are draining under ultrasound with someone who has done this, or who is coming. If the blood clots and the story is trauma or a procedure, surgery may own the heart. We recheck the pressure and the right ventricle after fluid comes out. Intubation is not the first move.”',
      mechanism:
        'Tamponade is a diagnosis made on the cardiac page: a pericardium under pressure that is stopping filling. The drain removes that pressure. Ultrasound shows you where the fluid is and where the needle is going. A kit that is still in the cabinet is not a plan. Blood that clots in the syringe may be the heart chamber or a wound that a needle will not fix, and a surgeon should be the one deciding. After fluid comes out, the pressure and the right ventricle should change. If they do not, you are not in the pericardium or the cause remains. Positive-pressure ventilation can remove the last preload. The physiology lesson says so.',
      algorithm: [
        'Confirm you are treating tamponade as diagnosed on [Cardiac Emergencies](/topics/cardiac-emergencies). Then drain.',
        'Use ultrasound. Have the kit open. Have a person who has done it, or one who is on the way.',
        'If the blood clots and the story is a wound or a chamber, stop and get a surgeon. A needle may be the wrong tool.',
        'Recheck the blood pressure and the right ventricle after fluid comes out.',
        'Do not intubate as the first move. Read [the physiologically difficult airway](/topics/airway-management/the-physiologically-difficult-airway) and [obstructive shock](/topics/shock-hemodynamics/obstructive-shock).',
      ],
      sections: [
        {
          heading: 'What to say',
          body: `Do not take away their breathing so they will tolerate the drain. Positive pressure can remove the filling that is left. The person who can drain the pericardium is the call.`,
        },
        {
          heading: 'When to escalate',
          body: `Call that operator now, with airway help standing by. If they lose a pulse, this is the arrest pathway, not a deeper sedative.`,
        },
      ],
      caseStem:
        'A patient with tamponade physiology is about to be intubated so they will “tolerate the procedure.” The kit is still closed. Ultrasound is in the room. Nobody who has drained a pericardium has been called.',
      caseMove:
        'Do not intubate first. Open the kit, put the probe on, and get the person who can drain it. If what you aspirate is clotting blood in the wrong story, call a surgeon instead of persisting.',
      questions: [
        {
          prompt: 'When do you establish that this is tamponade?',
          choices: [
            'Before the needle, from the ultrasound and the clinical picture.',
            'Only after a successful aspiration.',
            'By intubating so the patient will tolerate the drain.',
            'After the kit is opened, as the first look.',
          ],
          answer: 'A',
          why: 'You do not learn the diagnosis while the needle is in your hand. Intubation is not the opening move.',
        },
        {
          prompt: 'Clotting blood that may be the heart chamber. What do you do?',
          choices: [
            'Stop and get a surgeon. This may not be a needle problem.',
            'Keep advancing.',
            'Intubate and try again.',
            'Ignore clotting.',
          ],
          answer: 'A',
          why: 'A chamber or a wound is an operation. More needle is the injury.',
        },
        {
          prompt: 'Why is intubation a dangerous first move?',
          choices: [
            'Positive pressure can remove the last preload and precipitate arrest.',
            'The tube drains the pericardium.',
            'Sedation treats tamponade.',
            'It is required before ultrasound.',
          ],
          answer: 'A',
          why: 'Positive pressure can remove the last preload. The drain comes first.',
        },
      ],
      pearls: [
        'Ultrasound, an open kit, and a qualified person. All three.',
        'If the pressure does not change, you are not done and you may not be in the right space.',
        'Say “no intubation first” in the brief.',
      ],
      pitfalls: [
        'Intubating before the drain.',
        'A closed kit.',
        'Persisting when the blood is clotting and the story is surgical.',
      ],
      related: [
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
        { href: '/topics/shock-hemodynamics/obstructive-shock', label: 'Obstructive shock' },
        { href: '/topics/airway-management/the-physiologically-difficult-airway', label: 'The physiologically difficult airway' },
      ],
    },
  ),
  teachingLesson(
    'bedside-confirmation',
    'Bedside confirmation',
    'Look again before you leave. The steps of each procedure stay on the procedures hub.',
    3,
    {
      bedside:
        'Before you leave, confirm the thing you just did. Lung sliding or a film after a neck or chest procedure. Every lumen aspirates and the tip is not an artery after a line. The patient is not more short of breath after a tap, and you know where the fluid went.',
      rounds:
        '“Line is in. Both lumens aspirate venous blood, the tip is confirmed, lung sliding is present. The note says the indication, the ultrasound finding, and the complication we watched for. The nurse read it back.”',
      mechanism:
        'The complication declares itself in the minutes after the procedure, which is when people leave. A pneumothorax, an arterial placement, and a reaccumulating or reexpanded space are visible if you look. Writing the indication, the ultrasound finding, and the complication you watched for is how the next clinician knows what was done. A checklist the nurse can read back catches the step you skipped. The steps of each procedure stay on the procedures hub.',
      algorithm: [
        'After a neck or chest procedure, look for lung sliding or get a film before you leave.',
        'After a line, every lumen aspirates, the tip is where you think, and the site is not an artery.',
        'After a tap, the patient is not more short of breath, and you know where the fluid went.',
        'Write the indication, the ultrasound finding, and the complication you watched for.',
        'Use a checklist the nurse can read back. The procedure steps stay on [ICU Procedures](/topics/icu-procedures).',
      ],
      table: {
        caption: 'Before you leave',
        headers: ['You just did', 'Confirm', 'The note'],
        rows: [
          ['Neck or chest procedure', 'Lung sliding or a film', 'Which side you watched'],
          ['A line', 'Every lumen, a venous tip, not an artery', 'The ultrasound of the wire'],
          ['A tap', 'Breathing is not worse, and where the fluid went', 'Diagnostic or therapeutic'],
        ],
      },
      sections: [
        {
          heading: 'What to say',
          body: `The line is in and lung sliding has not been looked at. I look before I leave. The note comes after the look.`,
        },
        {
          heading: 'When to escalate',
          body: `If sliding is gone and the pressure is falling, treat tension. Do not walk away to write the note.`,
        },
      ],
      caseStem:
        'A subclavian line is in. The operator leaves to write the note from memory. Lung sliding was not looked at. One lumen does not aspirate. The nurse was not asked to read anything back.',
      caseMove:
        'Stay. Aspirate every lumen, confirm the tip is venous, and look at that lung. Then write the indication and the complication you watched for, and have the nurse read the checklist back. The steps of the line itself stay on the procedures page.',
      questions: [
        {
          prompt: 'After an internal jugular line, what do you confirm before leaving?',
          choices: [
            'Lumens aspirate, the tip is venous, and that lung is sliding or filmed.',
            'Only that the kit is discarded.',
            'Nothing, if the procedure felt easy.',
            'The patient’s diet.',
          ],
          answer: 'A',
          why: 'Artery and pneumothorax are the killers. They are checked before you go.',
        },
        {
          prompt: 'What is the job after the procedure is in?',
          choices: [
            'Confirm the lung, the lumens, and the tip. The steps of the procedure stay on the procedures hub.',
            'Copy every procedural step into a second note and leave.',
            'Skip the lung because the stick felt easy.',
            'Leave the confirmation for the next shift.',
          ],
          answer: 'A',
          why: 'The procedures hub has the steps. The last look is the lung, the lumens, and a venous tip.',
        },
        {
          prompt: 'After a thoracentesis the patient is more short of breath. What is true?',
          choices: [
            'You are not done. Look for pneumothorax or reaccumulation.',
            'Shortness of breath is expected and ignored.',
            'The fluid’s destination does not matter.',
            'Leave and write the note later.',
          ],
          answer: 'A',
          why: 'A change in breathing is the complication until you look.',
        },
      ],
      pearls: [
        'The nurse’s read-back is part of the procedure.',
        '“Felt easy” is not confirmation.',
        'Write the complication you watched for, so the next person knows you looked.',
      ],
      pitfalls: [
        'Leaving before lung sliding.',
        'A lumen that was never aspirated.',
        'A note with no indication.',
      ],
      related: [
        { href: '/topics/icu-procedures', label: 'ICU Procedures' },
        { href: '/topics/respiratory-failure/pneumothorax-and-pleural-effusion', label: 'Pneumothorax and pleural effusion' },
        { href: '/topics/pocus', label: 'POCUS' },
      ],
    },
  ),
]

export const prophylaxisLessons = [
  teachingLesson(
    'pressure-injury-and-the-turn',
    'Pressure injury',
    'Look at the sacrum, the heels, and under every tube. A turn still respects prone position and an unstable spine.',
    1,
    {
      bedside:
        'Devices, edema, and vasopressors are the risk. Look at the sacrum, the heels, and the skin under every tube. Turn on a schedule that still respects prone positioning or an unstable spine. A new wound is a failure of the checklist.',
      rounds:
        '“Sacrum, heels, and the tube sites were looked at. The turn schedule holds, and it respects the prone plan. Nutrition and moisture are part of this, not a dressing algorithm. A new wound is ours, not a nursing-only finding.”',
      mechanism:
        'Pressure over bone, moisture, and poor perfusion from edema or vasopressors kill skin. Tubes hide the skin they sit on. Turning redistributes pressure, except when the position is itself a treatment, as in prone ventilation, or when the spine is unstable and turning is a harm. A wound that appears was missed on a previous look. Calories and moisture change whether skin can heal. Dressing choice is a local protocol, not a lesson to invent.',
      algorithm: [
        'Look at the sacrum, the heels, and under every tube in patients with devices, edema, or vasopressors.',
        'Turn on a schedule. If the patient is prone or the spine is unstable, the schedule respects that plan.',
        'A new wound is a checklist failure for the team, not a finding to delegate and forget.',
        'Nutrition and moisture are prevention. Feeds are [Nutrition](/topics/nutrition).',
        'The unit protocol sets the dressing. Do not invent one.',
      ],
      sections: [
        {
          heading: 'What to say',
          body: `Unstable does not mean the sacrum goes unseen. I am looking at the sacrum, the heels, and under the tube. The turn still respects prone position and the spine.`,
        },
        {
          heading: 'When to escalate',
          body: `Call wound care if there is a new deep injury, or the team if you cannot turn them because of the spine or the prone plan. Do not skip the look.`,
        },
      ],
      caseStem:
        'A patient on vasopressors has not had the sacral skin looked at because they are unstable. A tube is taped over the lip with no one checking underneath. The turn was cancelled all day.',
      caseMove:
        'Look now, including under the tape. Turn in a way that the pressure and the airway allow. If they are prone for lung injury, the turn schedule is the prone schedule, not a cancellation. A wound you find is written as the team’s miss.',
      questions: [
        {
          prompt: 'Where do you look?',
          choices: [
            'Sacrum, heels, and under every tube.',
            'Only the face.',
            'Only if a wound is already documented.',
            'Nowhere, if vasopressors are running.',
          ],
          answer: 'A',
          why: 'Those are the surfaces pressure and devices destroy.',
        },
        {
          prompt: 'When does a turn schedule change?',
          choices: [
            'When the patient is prone or the spine is unstable. It does not disappear.',
            'Whenever the day is busy.',
            'Never, even if the spine is unstable.',
            'Only after a wound is advanced.',
          ],
          answer: 'A',
          why: 'The schedule adapts to the treatment. Cancelling it is how skin dies.',
        },
        {
          prompt: 'A new wound means what?',
          choices: [
            'The checklist failed. It is the team’s problem.',
            'A nursing-only issue the physicians ignore.',
            'Proof that dressings were inventive enough.',
            'Nothing, if nutrition is unrelated.',
          ],
          answer: 'A',
          why: 'Skin is a rounds item. Nutrition and moisture are part of it.',
        },
      ],
      pearls: [
        'Lift the tape. The skin under it is part of the exam.',
        'Edema and vasopressors are the risk, not a reason to skip the look.',
        'Dressings are the unit’s protocol.',
      ],
      pitfalls: [
        'Cancelling turns because the patient is sick.',
        'Ignoring prone positioning or an unstable spine.',
        'An invented dressing ladder.',
      ],
      related: [
        { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis' },
        { href: '/topics/nutrition', label: 'Nutrition' },
        { href: '/topics/icu-fundamentals/daily-icu-checklist', label: 'Daily checklist' },
      ],
    },
  ),
  teachingLesson(
    'early-mobility',
    'Early mobility',
    'The patient who can sit up today should not wait. A fall is the complication.',
    2,
    {
      bedside:
        'If they can sit up today, do not wait until later in the week. The airway is secure or they are safely extubated, the pressure tolerates the effort, and the sedation target allows it. Someone is at the bedside.',
      rounds:
        '“Sitting at the edge today. Airway is secure, pressure tolerates it, sedation target allows it. Lines are secured, not a reason to cancel. This is the same mobility line as the sedation page and the daily bundle. A fall is what we are preventing by being there.”',
      mechanism:
        'Immobility starts the day you postpone a position change the patient could have done. The limits are real: an airway that is not safe, a pressure that will not tolerate the work, and a sedation depth that makes participation impossible. Lines and tubes are secured so they are not an excuse. Weakness and its contributors are on the sedation hub. The prevention is the person who stands next to the bed.',
      algorithm: [
        'If the patient can sit up today, do it. Do not schedule the first attempt for later in the week.',
        'Require a secure airway or a safe extubation, a pressure that tolerates the effort, and a sedation target that allows it.',
        'Secure lines and tubes. Do not cancel because a line exists.',
        'This is the mobility line on [Sedation and Delirium](/topics/sedation-analgesia-and-delirium) and the [daily checklist](/topics/icu-fundamentals/daily-icu-checklist).',
        'A fall is the complication. State who is at the bedside.',
      ],
      sections: [
        {
          heading: 'What to say',
          body: `Extubated, pressure steady, sedation light. They sit up today. A fall is the complication we are preventing, not a reason to stay in bed by default.`,
        },
        {
          heading: 'When to escalate',
          body: `Stop and call if the pressure falls, the airway fails, or they cannot hold a sit. The sedation target is the sedation page.`,
        },
      ],
      caseStem:
        'A patient has been extubated, the pressure is steady, and the sedation target is light. Mobility is written as “later this week” because a central line is in place. No one is assigned to the bedside.',
      caseMove:
        'Sit them up today. Secure the line. Name the person at the bedside. Weakness contributors, if they are accumulating, are the sedation lesson. Do not invent a distance or a duration.',
      questions: [
        {
          prompt: 'What has to be true first?',
          choices: [
            'A safe airway, a pressure that tolerates the effort, and a sedation target that allows it.',
            'A gym and a full rehabilitation team.',
            'The absence of every line.',
            'A perfect week with no other work.',
          ],
          answer: 'A',
          why: 'Those are the safety conditions. A line is not one of them if it can be secured.',
        },
        {
          prompt: 'Why name who is at the bedside?',
          choices: [
            'A fall is the complication.',
            'It is a courtesy with no safety meaning.',
            'So the patient can be left alone once sitting.',
            'To delay the attempt.',
          ],
          answer: 'A',
          why: 'The prevention act includes the person who stops the fall.',
        },
        {
          prompt: 'A central line is present. What do you do?',
          choices: [
            'Secure it. Do not cancel.',
            'Cancel until the line is removed, regardless of indication.',
            'Pull the line without a reason so mobility can happen.',
            'Ignore whether it is sutured.',
          ],
          answer: 'A',
          why: 'The line is a securement problem. It is not a veto.',
        },
      ],
      pearls: [
        'Today if the three conditions are true.',
        'Say the person’s name who is at the bed.',
        'Pair it with the awakening and breathing trial when the lungs allow.',
      ],
      pitfalls: [
        '“Later this week” as a reflex.',
        'Cancelling for a line.',
        'Sitting a deeply sedated patient up with nobody watching.',
      ],
      related: [
        { href: '/topics/sedation-analgesia-and-delirium/icu-weakness-and-mobility', label: 'ICU weakness' },
        { href: '/topics/icu-fundamentals/daily-icu-checklist', label: 'Daily checklist' },
        { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis' },
      ],
    },
  ),
  teachingLesson(
    'restraints-eyes-and-bowels',
    'Restraints, eyes, and bowels',
    'A restraint needs a reason and a stop time. Eyes and bowels are daily lines.',
    3,
    {
      bedside:
        'A restraint needs a current reason and a stop time. Agitation is a delirium workup, not a knot. Eyes in sedated and proned patients need closure and lubrication from the protocol. A bowel regimen starts before obstruction and stops for an acute abdomen.',
      rounds:
        '“Restraint has a reason and a stop time. The agitation is a delirium workup. Eyes are closed and lubricated from the order set because the patient is proned and sedated. Bowel regimen is on, and it stops if the abdomen becomes surgical. If the restraint is standing in for an unclear plan, that is a goals-of-care conversation.”',
      mechanism:
        'Restraints injure skin and they hide delirium. A reason that expired yesterday is not a reason today. Eyes that stay open on a sedated or proned patient dry and ulcerate. Lubrication and closure are the prevention. The product is the protocol. Bowels that are never prompted become obstruction. A regimen continued into an acute abdomen worsens a surgical problem. Sometimes a restraint is how the team avoids a conversation about what the patient actually wants. That conversation is the goals-of-care hub.',
      algorithm: [
        'Write a current reason and a stop time for every restraint. Agitation goes to [delirium workup](/topics/sedation-analgesia-and-delirium/delirium-workup).',
        'In sedated and proned patients, close and lubricate the eyes. The order set sets the product.',
        'Start a bowel regimen before obstruction. Hold it for an acute abdomen. That exam is [feeding intolerance](/topics/gi-and-liver/feeding-intolerance-and-the-acute-abdomen).',
        'These are daily checklist lines. Ask them on [the daily checklist](/topics/icu-fundamentals/daily-icu-checklist).',
        'If the restraint is standing in for an unclear plan, open [Goals of Care](/topics/goals-of-care).',
      ],
      sections: [
        {
          heading: 'What to say',
          body: `Two days of restraints and no stop time. I am naming the reason and when they come off. Eyes and bowels are on the same round.`,
        },
        {
          heading: 'When to escalate',
          body: `Call if they are harming themselves and you cannot find a safer plan, or the restraint is standing in for untreated pain and delirium.`,
        },
      ],
      caseStem:
        'A patient has been in wrist restraints for two days with no stop time. They are proned and sedated and the eyes are open and dry. A bowel regimen was never started. The note says “agitated, restrain.”',
      caseMove:
        'Do the delirium workup and put a stop time on any restraint that still has a reason. Close and lubricate the eyes from the protocol. Start a bowel regimen unless the abdomen is surgical. If the restraint is really uncertainty about the plan of care, have that conversation.',
      questions: [
        {
          prompt: 'What does a restraint order need?',
          choices: [
            'A current reason and a stop time.',
            'Only the word agitated.',
            'An indefinite duration.',
            'No alternative search for a cause.',
          ],
          answer: 'A',
          why: 'An open-ended restraint is how it outlasts the reason.',
        },
        {
          prompt: 'Sedated and proned. What about the eyes?',
          choices: [
            'Closure and lubrication. The order set sets the product.',
            'Nothing. They will close themselves.',
            'A dressing algorithm you invent.',
            'Restraints on the eyelids without lubrication.',
          ],
          answer: 'A',
          why: 'Open eyes dry. The product is the order set.',
        },
        {
          prompt: 'When do you hold the bowel regimen?',
          choices: [
            'When there is an acute abdomen.',
            'Never.',
            'On admission, before any stool, in a soft belly, with no reason.',
            'Only after obstruction is established.',
          ],
          answer: 'A',
          why: 'The regimen prevents obstruction. It is harmful when the abdomen is surgical.',
        },
      ],
      pearls: [
        'Say the stop time out loud on rounds.',
        'Proning is an eye exam.',
        'A restraint that replaces a goals conversation will not come off.',
      ],
      pitfalls: [
        '“Agitated” with no workup.',
        'Dry open eyes under a prone patient.',
        'A bowel regimen continued into peritonitis.',
      ],
      related: [
        { href: '/topics/sedation-analgesia-and-delirium/delirium-workup', label: 'Delirium workup' },
        { href: '/topics/goals-of-care', label: 'Goals of Care' },
        { href: '/topics/icu-fundamentals/daily-icu-checklist', label: 'Daily checklist' },
      ],
    },
  ),
]

export const nutritionLessons = [
  teachingLesson(
    'feeds-during-unstable-shock',
    'Feeds in shock',
    'Full calories are not the job in the first hour. Feed when the vasopressor is not climbing.',
    1,
    {
      bedside:
        'Do not push full calories in the first hour of uncontrolled shock. Feed when the vasopressor is not climbing, the abdomen is soft, and the gut can be used. The dietitian sets trophic versus full.',
      rounds:
        '“Shock is still escalating, so we are not starting full feeds. When the vasopressor is flat, the belly is soft, and the gut is allowed, we start what the protocol calls trophic or full. Prone positioning follows the unit’s rule, not an automatic stop. Feeding is not a separate religion from the phase of illness.”',
      mechanism:
        'A gut in escalating shock is not a reliable route, and full calories are not the resuscitation. Once the vasopressor requirement is stable, the abdomen is soft, and there is no surgical prohibition, enteral feeding is the route the nutrition page already prefers. The dietitian sets how much to start. Prone positioning does not automatically forbid feeds. The unit either continues or holds, and you follow that rule rather than inventing one. The phase of illness, on the fundamentals page, is the same phase that decides fluids.',
      algorithm: [
        'In the first hour of uncontrolled shock, full calories are not the job.',
        'Start when the vasopressor is not climbing, the abdomen is soft, and you are allowed to use the gut.',
        'The dietitian sets trophic versus full. Do not invent a calorie target.',
        'Prone positioning is not an automatic stop. Follow the local rule.',
        'Keep this consistent with [Sepsis](/topics/sepsis-and-source-control) and [phases of critical care](/topics/icu-fundamentals/phases-of-critical-care-management).',
      ],
      sections: [
        {
          heading: 'What to say',
          body: `The pressure drug is still rising. Full calories are not the first hour. I will feed when it is not climbing. The rate is the dietitian's, not a target I invent.`,
        },
        {
          heading: 'When to escalate',
          body: `Call the dietitian when shock has settled and feeds start. Call surgery if the belly becomes peritonitic. Do not invent a calorie goal.`,
        },
      ],
      caseStem:
        'A patient has just been placed on a rapidly rising vasopressor for septic shock. A full feeding goal is ordered immediately. The abdomen has not been examined. They may be proned later.',
      caseMove:
        'Do not start full feeds in escalating shock. Examine the abdomen. When the vasopressor is stable and the gut is allowed, ask the dietitian what the protocol starts. If they are proned, follow the unit’s rule instead of an automatic hold.',
      questions: [
        {
          prompt: 'When are full calories not the job?',
          choices: [
            'In the first hour of uncontrolled shock.',
            'Once shock has resolved and the gut works.',
            'Never, even in escalating shock.',
            'Only after a month.',
          ],
          answer: 'A',
          why: 'Resuscitation comes first. Feeding starts when the circulation is no longer escalating.',
        },
        {
          prompt: 'What does “stable enough to feed” mean here?',
          choices: [
            'A vasopressor that is not climbing, a soft abdomen, and a gut you are allowed to use.',
            'Any blood pressure.',
            'A rigid abdomen.',
            'A calorie number you invent.',
          ],
          answer: 'A',
          why: 'Those three are the bedside gate. The amount is the protocol.',
        },
        {
          prompt: 'The patient is proned. What do you do with feeds?',
          choices: [
            'Follow the local rule. Prone is not an automatic stop.',
            'Always stop.',
            'Always give full calories regardless of shock.',
            'Invent a prone calorie target.',
          ],
          answer: 'A',
          why: 'Prone positioning is not an automatic stop, and it is not a reason to give full calories in shock. Follow the unit’s rule for whether feeds continue.',
        },
      ],
      pearls: [
        'Say whether the vasopressor is climbing.',
        'The dietitian sets the calorie target.',
        'Feeding follows the phase of illness, the same phase as fluids.',
      ],
      pitfalls: [
        'Full feeds in escalating shock.',
        'An automatic prone hold that contradicts the unit.',
        'An invented calorie number.',
      ],
      related: [
        { href: '/topics/nutrition', label: 'Nutrition' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/icu-fundamentals/phases-of-critical-care-management', label: 'Phases of critical care' },
      ],
    },
  ),
  teachingLesson(
    'diarrhea-residuals-and-aspiration',
    'Diarrhea and residuals',
    'Do not stop feeds for one loose stool. Aspiration is position, tube place, and a cough.',
    2,
    {
      bedside:
        'Diarrhea is a drug, an infection, or the formula. Do not stop feeds for one loose stool. The unit protocol sets any residual threshold. Aspiration risk is the head of the bed, a tube in the right place, and a sedation level that allows a cough.',
      rounds:
        '“One loose stool, feeds stay on. We are looking at the antibiotic and at whether this is colitis before we stop anything. The unit protocol sets any residual threshold. Head of bed is up, the tube is confirmed, and sedation allows a cough.”',
      mechanism:
        'Feeds cause diarrhea less often than drugs and infection do. Stopping nutrition for a single loose stool creates a new problem. Some units still measure residuals and compare them with a threshold. That threshold is local. A high residual is a reason to examine the abdomen, not an automatic stop forever. Aspiration happens when the head is flat, the tube is in the wrong place, or the patient is too sedated to cough. Diarrhea that is colitis is a reason to test and sometimes to stop a drug. Diarrhea that is the formula is a dietitian problem.',
      algorithm: [
        'Do not stop feeds for one loose stool. Ask whether the cause is a drug, an infection, or the formula.',
        'If you measure residuals, the unit protocol sets the threshold. Do not invent one.',
        'For aspiration risk, raise the head of the bed, confirm the tube, and keep a sedation level that allows a cough.',
        'Decide when diarrhea means testing for colitis versus stopping a drug. The abdominal exam is [GI and Liver](/topics/gi-and-liver).',
        'Prevention of aspiration is also the [prophylaxis](/topics/prophylaxis-and-bundles) head-of-bed line.',
      ],
      sections: [
        {
          heading: 'What to say',
          body: `One loose stool on an antibiotic is not a reason to stop feeds. I am checking the tube, the position, and the cough before I call it aspiration.`,
        },
        {
          heading: 'When to escalate',
          body: `Stop and call if the belly is peritonitic, they are vomiting, or they aspirate. A single loose stool is not that call.`,
        },
      ],
      caseStem:
        'Feeds were stopped after one loose stool. The patient is on an antibiotic known to cause diarrhea. The head of the bed is flat and the sedation is deep. Nobody confirmed the tube.',
      caseMove:
        'Restart the feeds unless the abdomen is surgical or you are testing for colitis and the protocol says to hold. Review the antibiotic. Sit the head up, confirm the tube, and lighten sedation toward a cough. The unit protocol sets any residual threshold.',
      questions: [
        {
          prompt: 'One loose stool. What do you do with feeds?',
          choices: [
            'Do not stop them. Look for a drug, an infection, or the formula.',
            'Stop permanently.',
            'Ignore the antibiotic list.',
            'Invent a residual threshold and act on it.',
          ],
          answer: 'A',
          why: 'A single stool is not an indication to starve the patient.',
        },
        {
          prompt: 'The measured residual is high and the abdomen is soft. What is the next move?',
          choices: [
            'Examine the abdomen. A high residual is not an automatic permanent stop.',
            'Stop feeds forever.',
            'Ignore the abdomen and keep the same rate.',
            'Invent a new residual number and act on that.',
          ],
          answer: 'A',
          why: 'A high residual is a reason to examine the abdomen. The unit protocol sets the number you compare with. It is not a reason to starve the patient.',
        },
        {
          prompt: 'What lowers aspiration risk?',
          choices: [
            'Head of the bed up, a tube in the right place, and a sedation level that allows a cough.',
            'A flat bed and deep sedation.',
            'An unconfirmed tube.',
            'Stopping feeds for one stool while leaving the head flat.',
          ],
          answer: 'A',
          why: 'Position, location, and the ability to cough are the prevention.',
        },
      ],
      pearls: [
        'Read the antibiotic before you blame the formula.',
        'A residual, if you use one, leads to an abdominal exam.',
        'Head of bed is a prophylaxis line and a nutrition line.',
      ],
      pitfalls: [
        'Stopping feeds for one stool.',
        'An invented residual cutoff.',
        'A flat, deeply sedated patient with an unconfirmed tube.',
      ],
      related: [
        { href: '/topics/nutrition', label: 'Nutrition' },
        { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis' },
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
      ],
    },
  ),
]

export const goalsLessons = [
  teachingLesson(
    'capacity-and-the-surrogate',
    'Capacity and the surrogate',
    'Capacity is for this decision, today. A named form outranks a hallway consensus.',
    1,
    {
      bedside:
        'Capacity is the ability to make this decision at this time. It can be present for a transfusion and absent for a ventilator, and it can return tomorrow. The abilities are to communicate a choice, understand the relevant information, appreciate the situation and its consequences, and reason about the options. If the patient cannot do that, the person named on a legal form is the surrogate. If no form exists, state law names the order. Ask what the patient would have wanted.',
      rounds:
        '“They cannot decide about intubation today. They could still discuss a transfusion yesterday, so this is one decision, not a label. The form names their sister. We asked what the patient would have wanted, not only what the family hopes. Both siblings were in the room. The chart says who decided.”',
      mechanism:
        'Capacity is a clinical judgment about one choice, not a diagnosis that sticks to the person. Delirium, sedation, and shock remove it and can give it back. A surrogate’s job is substituted judgment: the patient’s values, not the family’s hopes alone. A form is the patient’s own instruction about who speaks. Inventing a national order of relatives is how the wrong person consents.',
      algorithm: [
        'Name the decision. Ask whether the patient can communicate a choice, understand the information, appreciate the consequences, and reason about the options, today.',
        'Reassess when the facts or the drugs change. One capable decision does not cover every later decision.',
        'If they cannot decide, use the person the legal form names. If there is no form, follow the order state law sets. Do not invent a hierarchy.',
        'Ask what the patient would have wanted. Document who was in the room and what was decided.',
        'If people with standing disagree and the decision can wait, hold another meeting. If it cannot wait, use the hospital’s ethics or legal path. Do not take the agreeing relative into the hall and write the order.',
      ],
      table: {
        caption: 'Who decides',
        headers: ['Situation', 'Who speaks', 'The question'],
        rows: [
          ['Can understand, appreciate, reason, and choose', 'The patient, for this decision', 'What they choose after the facts'],
          ['Cannot, and a form names someone', 'The named person', 'What the patient would have wanted'],
          ['Cannot, and no form exists', 'The person state law names', 'The same question'],
          ['Two people with standing disagree', 'A meeting, or ethics if it cannot wait', 'Not a hallway side conversation'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A decision is in front of you and the patient is encephalopathic, sedated, or too dyspneic to reason. Or the patient is clear about one treatment and lost about another. Or two relatives disagree and a form is in the chart.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Attention, memory, and judgment are what capacity uses. Delirium and sedatives remove them without erasing the person’s prior values. That is why the surrogate reports those values, and why tomorrow’s exam can restore the patient’s own voice.`,
        },
        {
          heading: 'First actions',
          body: `Name the decision. Test the four abilities for that decision. If they fail, find the form. If there is no form, ask which person state law designates. Ask what the patient would have wanted. Write the names and the decision.`,
        },
        {
          heading: 'The error',
          body: `A permanent label of “no capacity” after one conversation. A hallway consensus that ignores a form. A side conversation with the relative who already agrees. An invented order of spouse, then child, then sibling, offered as if it were national law.`,
        },
        {
          heading: 'Who to call',
          body: `Ethics or the hospital’s legal path when people with standing disagree and a decision cannot wait. Social work helps find the form. The intensivist still treats the emergency that was already agreed.`,
        },
      ],
      caseStem:
        'A patient is too encephalopathic to discuss intubation. They discussed antibiotics clearly yesterday. Two relatives disagree. A form names one of them. A clinician takes the agreeing relative into the hall and writes the order.',
      caseMove:
        'Capacity for antibiotics yesterday is not capacity for intubation today. Use the person the form names. Ask what the patient would have wanted, with both relatives hearing the answer if they are present. Do not hold the side conversation. Document who was in the room.',
      questions: [
        {
          prompt: 'What are you testing when you assess capacity for intubation?',
          choices: [
            'Whether they can communicate a choice, understand the information, appreciate the consequences, and reason about the options, for this decision, today.',
            'A permanent label that covers every future decision.',
            'Whatever the loudest relative prefers.',
            'A national hierarchy of relatives you compose.',
          ],
          answer: 'A',
          why: 'Those four abilities are the clinical standard for this decision at this time. Capacity for one treatment does not transfer to the next.',
        },
        {
          prompt: 'A form names a surrogate, and the hallway disagrees. Who decides?',
          choices: [
            'The person the form names. If no form exists, state law sets the order. Do not invent one.',
            'The relative who agrees with the team, in the corridor.',
            'Whoever spoke last.',
            'A hierarchy written from memory and applied in every state.',
          ],
          answer: 'A',
          why: 'The form is the patient’s instruction. The fallback is local law, not a hallway consensus.',
        },
        {
          prompt: 'What do you ask the surrogate?',
          choices: [
            'What the patient would have wanted, not only what the family hopes.',
            'What would be easiest for the team.',
            'Only the hope, with no reference to the patient.',
            'Nothing. Decide alone.',
          ],
          answer: 'A',
          why: 'Substituted judgment reports the patient’s values. The chart records who was present and what was decided.',
        },
      ],
      pearls: [
        'Write the decision you assessed, not “capacity: no.”',
        'A clear conversation yesterday does not settle intubation today.',
        'Conflict is another meeting, or ethics if the patient is crashing.',
      ],
      pitfalls: [
        'Ignoring a signed form.',
        'A side conversation with the relative who agrees.',
        'An invented legal hierarchy.',
      ],
      related: [
        { href: '/topics/goals-of-care', label: 'Goals of Care' },
        { href: '/topics/goals-of-care/conflict-and-a-second-opinion', label: 'Conflict and a second opinion' },
      ],
    },
  ),
  teachingLesson(
    'comfort-focused-care',
    'Comfort-focused care',
    'Name what stops and what continues. An opioid is titrated to pain and air hunger. A DNR order is not this plan.',
    2,
    {
      bedside:
        'Comfort-focused care is a decision about what you stop and what you continue on purpose. Continue treatment of pain, air hunger, and anxiety. An opioid is titrated to those symptoms and reassessed. There is no single labeled milligram that fits every patient. Stop monitors and treatments that will not change a comfort plan, and say why. An order not to attempt resuscitation is not this plan unless comfort was the decision.',
      rounds:
        '“Comfort is the goal. The ventilator is stopping because it is not serving comfort, and the family has heard why. Morphine is ordered and will be reassessed for pain and air hunger. The alarms that would not change a plan are coming off. The do-not-resuscitate order from last week is not this plan. This order is.”',
      mechanism:
        'Air hunger is a symptom opioids relieve, the same way they relieve pain. Underdosing leaves the symptom in the room. Monitors that no one will answer become noise without a decision. A limit on chest compressions does not, by itself, stop antibiotics, dialysis, or symptom treatment. Those are separate orders.',
      algorithm: [
        'Say what stops and what continues. Continue opioid treatment of pain and air hunger, and treatment of anxiety. Titrate to the symptom and reassess. The first dose is the order set because no single milligram is the recommendation.',
        'Remove monitors and labs that will not change a comfort plan. Tell the family why.',
        'Keep the people: the nurse, the family, and a room that does not sound like an emergency they are not treating.',
        'Do not treat a do-not-resuscitate order as comfort-focused care. Write the comfort order if comfort was the decision.',
        'Call if pain or air hunger is uncontrolled, or if the family did not actually choose this.',
      ],
      table: {
        caption: 'What comfort continues',
        headers: ['Need', 'Continue', 'Stop when it does not serve comfort'],
        rows: [
          ['Pain or air hunger', 'An opioid, titrated and reassessed', 'A number you never return to check'],
          ['Anxiety', 'Treat it', 'A benzodiazepine holiday as a goal in itself'],
          ['A monitor no one will answer', 'Explain, then turn it off', 'Alarms as a substitute for relief'],
          ['Do not resuscitate, and the goal is still cure', 'The disease treatment', 'Do not convert that order into comfort without a decision'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `The family has chosen comfort, or you are about to recommend it. The patient is short of breath, in pain, or both. Monitors are still alarming. Someone believes last week’s resuscitation limit already did this work.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Air hunger is processed as a threat. Opioids reduce the drive and the sensation. Anxiety amplifies both. A monitor does not treat either one. Leaving the symptom untreated because of fear of the opioid misses the goal that was just chosen.`,
        },
        {
          heading: 'First actions',
          body: `Write the order. Name the ventilator, the dialysis, the labs, and the alarms that stop. Start or continue an opioid for pain and air hunger and reassess in minutes, not on the next shift. Treat anxiety. Tell the family which alarms are going off and why.`,
        },
        {
          heading: 'The error',
          body: `Equating do-not-resuscitate with comfort. Leaving alarms on that nobody will answer. Undertreating air hunger. Inventing a large opioid dose and not reassessing. Stopping symptom treatment because “we are not doing anything.”`,
        },
        {
          heading: 'Who to call',
          body: `The nurse who will be in the room. Palliative care when symptoms are hard to control or the family needs more time than this shift has. The intensivist if the goal is being confused with a resuscitation limit.`,
        },
      ],
      caseStem:
        'The family has chosen comfort. The monitor alarms continue. No one has ordered treatment for air hunger. A colleague says last week’s do-not-resuscitate order already was this plan, so nothing else needs to be written.',
      caseMove:
        'Write the comfort order. Start an opioid and reassess pain and air hunger. Take off the alarms that will not change an action, and explain that. A resuscitation limit is not this plan.',
      questions: [
        {
          prompt: 'Comfort is the goal and the patient is short of breath. What do you deliberately continue?',
          choices: [
            'An opioid titrated to pain and air hunger, reassessed, plus treatment of anxiety. No single milligram fits every patient.',
            'Every monitor, because data are always the plan.',
            'Nothing, including symptom treatment.',
            'A large opioid dose you never reassess.',
          ],
          answer: 'A',
          why: 'Comfort is active treatment of symptoms. The dose is titrated. The order set supplies the starting milligram because the recommendation is the titration, not one number.',
        },
        {
          prompt: 'Why turn a monitor off?',
          choices: [
            'It will not change the comfort plan. Say why.',
            'To hide dying from the family.',
            'Because alarms treat air hunger.',
            'Without telling anyone.',
          ],
          answer: 'A',
          why: 'The family hears the reason. An alarm no one will answer is not a treatment.',
        },
        {
          prompt: 'A do-not-resuscitate order from last week, and the goal is still to cure the pneumonia. That order means:',
          choices: [
            'No chest compressions. It is not comfort-focused care unless comfort was the decision.',
            'Stop the antibiotic and all symptom treatment.',
            'Stop opioids.',
            'Start a comfort plan you do not discuss.',
          ],
          answer: 'A',
          why: 'The resuscitation limit and the goal of care are different orders. Write the comfort plan only when comfort is the decision.',
        },
      ],
      pearls: [
        'Name the symptoms: pain, air hunger, anxiety.',
        'Reassess the opioid. Undertreatment is the common failure.',
        'The nurse and the family are in the order, not beside it.',
      ],
      pitfalls: [
        'Alarms left on that nobody will answer.',
        'Treating a resuscitation limit as a comfort plan.',
        'An opioid dose that is never reassessed.',
      ],
      related: [
        { href: '/topics/goals-of-care', label: 'Goals of Care' },
        { href: '/topics/sedation-analgesia-and-delirium', label: 'Sedation and Delirium' },
      ],
    },
  ),
  teachingLesson(
    'conflict-and-a-second-opinion',
    'Conflict and a second opinion',
    'Restate both goals. A second clinician is not a vote against the family. Offer a time-limited trial with four lines.',
    3,
    {
      bedside:
        'When the team and the family want different plans, restate their goal and yours in one sentence each. A time-limited trial has four lines: the support that continues, the sign that would show it is working, the time you will look again, and what you recommend if that sign is absent. A second clinician is there to think with you, not to outvote the family. Do not change code status in a hallway.',
      rounds:
        '“Their goal is more time. Ours is to stop a treatment that is only prolonging dying. We offered 48 hours of the current support, a sign of improving blood pressure off the high-dose vasopressor, and a recommendation for comfort if that sign is absent. A second clinician is coming to think with us. Ethics is the next call if we are still stuck, and we will name the question.”',
      mechanism:
        'Conflict is usually two real goals described in different words. Restating both makes the difference something you can plan around. A trial works when the sign and the time are concrete. A vague “we’ll see” is not a trial. Another clinician adds expertise. They do not create a majority over the person authorized to decide. Ethics consultation is for an impasse, and it needs a question.',
      algorithm: [
        'Restate the family’s goal in one sentence and yours in one sentence.',
        'Offer a time-limited trial in four lines: the support, the sign it is working, the time you will look, and the recommendation if the sign is absent.',
        'Ask a second clinician when the disagreement is real. They are not recruited to outvote the family.',
        'If you remain stuck, request ethics and say the question you need answered.',
        'Do not change code status in a hallway. The person authorized to decide is the patient or the surrogate.',
      ],
      table: {
        caption: 'Four lines of a time-limited trial',
        headers: ['Line', 'Example', 'What fails'],
        rows: [
          ['Support', 'Current vasopressors and the ventilator', '“Do everything” with no list'],
          ['Sign it is working', 'Off the high-dose vasopressor', '“Improvement” with no meaning'],
          ['When you look', '48 hours', '“We’ll see”'],
          ['If the sign is absent', 'Recommend comfort', 'A new hallway code status'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `The team believes continued life support is prolonging dying. The family wants more time. Or two clinicians disagree with each other. Or someone proposes to change the code status in the corridor.`,
        },
        {
          heading: 'Pathophysiology',
          body: `People under threat hear a different sentence than the one you thought you said. A written sign and a written time reduce that gap. A second voice helps when it reasons. It harms when it is recruited as a vote.`,
        },
        {
          heading: 'First actions',
          body: `Write both goals. Offer the four lines. If you ask another clinician, say you want their reasoning. If you call ethics, write the question. Any change in code status happens with the patient or the surrogate, not in the corridor.`,
        },
        {
          heading: 'The error',
          body: `A second opinion recruited to defeat the family. A code status changed in the hallway. A trial with no sign and no time. An ethics call that says only “the family is difficult,” with no question.`,
        },
        {
          heading: 'Who to call',
          body: `A colleague whose judgment you want. Ethics when the impasse remains, with a specific question. The surrogate pathway if the question is who is allowed to decide. Keep treating the emergency you have already agreed to treat.`,
        },
      ],
      caseStem:
        'The team wants to move to comfort. The family wants to continue. A colleague suggests changing the code status in the corridor and finding a second physician who will back the team against the family.',
      caseMove:
        'Stop. Restate both goals. Offer four lines: what continues, what sign would count, when you look, and what you recommend if the sign is absent. A second clinician may think with you. They do not outvote the family. Ethics comes if you are still stuck, and you name the question.',
      questions: [
        {
          prompt: 'What do you say first when the plans disagree?',
          choices: [
            'Their goal in one sentence, and yours in one sentence.',
            'A new code status, in the hallway.',
            'That the family is wrong.',
            'Nothing, until the conflict goes away on its own.',
          ],
          answer: 'A',
          why: 'The disagreement has to be visible before a trial or a consult can help.',
        },
        {
          prompt: 'A time-limited trial is concrete when it includes:',
          choices: [
            'The support that continues, the sign it is working, the time you will look, and the recommendation if that sign is absent.',
            'Only the phrase “we’ll see.”',
            'A code-status change made in the corridor.',
            'A second clinician recruited as a vote against the surrogate.',
          ],
          answer: 'A',
          why: 'Those four lines are the trial. A vague promise to reassess is not.',
        },
        {
          prompt: 'What is a second clinician for, and when do you call ethics?',
          choices: [
            'To think through a real disagreement, not to outvote the family. Ethics is for the impasse that remains, and you name the question.',
            'To outvote the surrogate.',
            'To change code status without a meeting.',
            'As the first step, before either goal has been restated.',
          ],
          answer: 'A',
          why: 'Another view is not majority rule over the person authorized to decide. Ethics needs a question.',
        },
      ],
      pearls: [
        'Write the two sentences and the four lines in the chart.',
        'Keep treating what you have already agreed to treat while the meeting continues.',
        'Hallway code status is not a decision.',
      ],
      pitfalls: [
        'A second opinion recruited as a vote.',
        'A trial with no sign and no clock.',
        'An ethics call with no question.',
      ],
      related: [
        { href: '/topics/goals-of-care', label: 'Goals of Care' },
        { href: '/topics/goals-of-care/capacity-and-the-surrogate', label: 'Capacity and the surrogate' },
        { href: '/topics/goals-of-care/comfort-focused-care', label: 'Comfort-focused care' },
      ],
    },
  ),
]
