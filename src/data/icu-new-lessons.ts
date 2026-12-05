import { teachingLesson } from './teaching-page'

export const icuNewLessons = [
  teachingLesson(
    'icu-presentation',
    'ICU presentation',
    'One sentence, then the same organ order, then a decision.',
    4,
    {
      bedside:
        'A presentation is how the team hears what is failing and what you are doing about it. If the listener cannot repeat the plan, the presentation was a list.',
      rounds:
        '“Here for septic shock from pneumonia. Overnight the pressure needed more support and the oxygen requirement rose. Lungs are the problem today. The decision is a breathing trial only if the pressure comes down. Call me for a new fever or a falling pressure.”',
      mechanism:
        'A fixed order is a memory check. The same sequence every day makes a skipped organ obvious. A list of pending labs is not a plan, because a plan chooses what happens if the result is abnormal. The nurse’s overnight observation is data the chart does not have yet.',
      algorithm: [
        'One sentence: why they are here, what is failing, and what changed overnight.',
        'Walk the organs in the same order every time. Use the unit’s order. Do not invent a new one for each patient.',
        'For each organ, say the decision, not the pending test. “We are holding the diuretic” is a plan. “Creatinine is pending” is not.',
        'Name the worry that would make you call before the next scheduled round, and who you would call.',
        'Ask the nurse what they saw overnight before you close the plan. Then stop talking.',
      ],
      table: {
        caption: 'One usable order',
        headers: ['Stop', 'Say', 'A decision sounds like'],
        rows: [
          ['Opening', 'Why here, what is failing, what changed', 'One sentence'],
          ['Neurologic', 'Exam and the sedation target', 'Wake up, or stay deep, and why'],
          ['Respiratory', 'Support and the next test of it', 'Trial, or not today'],
          ['Circulation', 'Pressure, rhythm, and perfusion', 'Drug, fluid, or neither'],
          ['The rest', 'Kidney, gut, blood, infection, devices', 'Continue, stop, or call'],
          ['Close', 'The worry and the nurse’s observation', 'What “call me” means'],
        ],
      },
      sections: [
        {
          heading: 'What the listener should be able to repeat',
          body: 'After you stop, the listener should be able to say why the patient is here, which organ matters today, and what would make you call. If they can only repeat a lab, start again with one sentence. The [daily checklist](/topics/icu-fundamentals/daily-icu-checklist) is the list of jobs. Speak them in the same order every day.',
        },
        {
          heading: 'When to stop presenting and act',
          body: 'If the patient in front of you is failing while you talk, the presentation is over. That is the [first 10 minutes](/topics/icu-fundamentals/first-10-minutes) again. Say so, and [escalate](/topics/icu-fundamentals/when-to-escalate).',
        },
      ],
      caseStem:
        'On rounds you report every overnight lab, then say the patient is stable. The nurse says the patient was more confused at 4 a.m. and the family is waiting in the hall.',
      caseMove:
        'Start over with one sentence. Put the confusion in the neurologic line and ask the nurse to finish the observation. End with whether code status and the family’s question are settled today. The [daily checklist](/topics/icu-fundamentals/daily-icu-checklist) is the list. Say it in that order.',
      questions: [
        {
          prompt: 'Which closing line is a plan?',
          choices: [
            '“Cultures are pending and the white count is whatever the lab posted.”',
            '“If the new fever is still here at noon, we redraw cultures and call you before we add a drug.”',
            '“The patient is stable, nothing to do.”',
            '“We will follow labs.”',
          ],
          answer: 'B',
          why: 'A plan names the finding, the action, and when you will not wait for the next round.',
        },
        {
          prompt: 'Why keep the same organ order every day?',
          choices: [
            'So a skipped system is obvious.',
            'Because the chart sorts problems that way.',
            'So the presentation lasts the same number of minutes.',
            'Because the first organ is always the most important.',
          ],
          answer: 'A',
          why: 'The order is a checklist you speak. Importance still belongs in the opening sentence.',
        },
        {
          prompt: 'The nurse was not in the room when you presented. What do you do?',
          choices: [
            'Close the plan. The chart has the vitals.',
            'Find the nurse and hear the overnight observation before the plan is final.',
            'Ask the family to summarize the night.',
            'Repeat the labs more slowly.',
          ],
          answer: 'B',
          why: 'The overnight observation is part of the data. A plan closed without it is missing the person who was there.',
        },
      ],
      pearls: [
        'The opening sentence carries the priority. The organ walk carries the omissions.',
        'Say “call me for” as a specific change, not “call with concerns.”',
        'If you are presenting a new admission, the [first 10 minutes](/topics/icu-fundamentals/first-10-minutes) already happened. Do not re-rescue a stable patient with the presentation.',
      ],
      pitfalls: [
        'Reading the medication administration record in order.',
        'Ending on a pending lab with no owner.',
        'Ignoring a nurse who is trying to add an observation.',
      ],
      related: [
        { href: '/topics/icu-fundamentals/daily-icu-checklist', label: 'Daily checklist' },
        { href: '/topics/icu-fundamentals/first-10-minutes', label: 'First 10 minutes' },
        { href: '/topics/goals-of-care', label: 'Goals of Care' },
      ],
    },
  ),
  teachingLesson(
    'what-the-monitors-are-for',
    'What the monitors are for',
    'Each number answers a different question. A mismatch is a reason to look.',
    5,
    {
      bedside:
        'Believe the patient before the screen. A monitor is a question you asked the machine to keep asking. If the number and the patient disagree, the machine is wrong until you prove it is not.',
      rounds:
        '“The arterial pressure and the cuff do not match, and the patient is warm with a strong pulse. We are checking the line and the cuff before we treat the number. The saturation probe was on a cold finger.”',
      mechanism:
        'Saturation, heart rate, blood pressure, and exhaled carbon dioxide are not four versions of the same fact. Saturation is about oxygen in the blood the probe can see. Heart rate is a count, not a cause. Pressure is a result of flow and resistance, and a cuff and an arterial line can both be wrong. Exhaled carbon dioxide speaks to ventilation and, when it suddenly falls, to whether blood is still reaching the lungs. An alarm is the machine asking you to look. Silencing it is not an assessment.',
      algorithm: [
        'Look at the patient before you look at the number: effort, color, pulse, mental status.',
        'Name which question the alarming number was supposed to answer.',
        'If the number and the patient disagree, check the equipment: probe site, cuff size and limb, arterial line flush and zero, waveform, and the sampling line for carbon dioxide.',
        'Treat the patient while you sort the equipment. Do not chase a number you do not believe, and do not leave a number you do believe.',
        'Alarm limits are the order set. Do not invent a threshold at the bedside.',
      ],
      table: {
        caption: 'What each monitor is asking',
        headers: ['Monitor', 'The question', 'Distrust it when'],
        rows: [
          ['Saturation', 'Is arterial blood carrying oxygen where the probe sits?', 'Poor perfusion, a cold limb, motion, the wrong waveform'],
          ['Heart rate', 'How fast, and is the rhythm regular?', 'The count doubles, or it does not match a pulse you can feel'],
          ['Cuff pressure', 'What is the pressure on a timed cycle?', 'The wrong size, a moving arm, an arrhythmia, a cycle that never finishes'],
          ['Arterial pressure', 'What is the pressure, beat to beat, in this line?', 'A dampened wave, a high transducer, blood that will not draw'],
          ['Exhaled carbon dioxide', 'Is gas moving, and is blood reaching the lungs?', 'A disconnected line, a kinked tube, or a waveform you have not looked at'],
        ],
      },
      sections: [
        {
          heading: 'What to say when the numbers disagree',
          body: '“I do not believe this number yet. The patient is warm and talking. I am checking the line, the cuff, and the probe before we treat the screen.” Name which monitor you trust and why. Alarm limits are the order set. Do not invent a new one because the current alarm is annoying.',
        },
        {
          heading: 'When the number is the emergency',
          body: 'A lost exhaled carbon dioxide waveform in an intubated patient who is deteriorating is the airway and the circulation until you find a harmless disconnection. Stay, call for help, and do not send the only airway person out of the room to look at the chart. Waveform reading lives on [ventilator waveforms](/topics/respiratory-failure/ventilator-waveforms).',
        },
      ],
      caseStem:
        'The arterial pressure reads very low. The cuff on the other arm reads higher and matches a pulse you can feel. The patient is talking and warm. The arterial waveform looks flat.',
      caseMove:
        'Do not start a vasopressor for the arterial number. Re-zero, flush, and compare again. If the cuff and the patient agree, the line is the problem until a good waveform returns. This is the same habit as the doorway exam on [sick versus not sick](/topics/icu-fundamentals/sick-vs-not-sick): the person comes first.',
      questions: [
        {
          prompt: 'The saturation alarm is ringing. The patient is talking, warm, and the probe is on a cold finger with a poor waveform. What is the first move?',
          choices: [
            'Turn the alarm off and leave.',
            'Put the probe on a perfused site and look at the patient again.',
            'Increase the oxygen until the number looks familiar.',
            'Order an arterial blood gas before you enter the room.',
          ],
          answer: 'B',
          why: 'A number that does not match the patient is an equipment problem until you prove otherwise. You still have to look.',
        },
        {
          prompt: 'Which statement about an arterial pressure is the one to teach?',
          choices: [
            'It is a diagnosis.',
            'It is a trend and a perfusion context, and the waveform has to be believable.',
            'It replaces the physical exam.',
            'It should always match the cuff, so any difference is cuff failure.',
          ],
          answer: 'B',
          why: 'The line is a measurement with failure modes. Perfusion is still the exam.',
        },
        {
          prompt: 'Exhaled carbon dioxide falls suddenly in an intubated patient and the waveform disappears. What question is the monitor asking?',
          choices: [
            'Whether gas is still moving between the patient and the ventilator, and whether pulmonary blood flow is still there.',
            'Whether the hemoglobin is low.',
            'Whether the sedation is light.',
            'Whether the sodium is low.',
          ],
          answer: 'A',
          why: 'A lost waveform is a ventilation or circulation emergency until you find a harmless disconnection. It is not a laboratory question.',
        },
      ],
      pearls: [
        'Say which monitor you believe, and why, when two of them disagree.',
        'A silenced alarm you did not investigate is an unexamined patient.',
        'Heart rate from the pulse oximeter can be wrong. Feel a pulse.',
      ],
      pitfalls: [
        'Treating the cuff and ignoring a mottled patient.',
        'Trusting an arterial line with no waveform.',
        'Inventing an alarm limit because the current one is annoying.',
      ],
      related: [
        { href: '/topics/icu-fundamentals/sick-vs-not-sick', label: 'Sick vs. not sick' },
        { href: '/topics/shock-hemodynamics', label: 'Shock & Hemodynamics' },
        { href: '/topics/respiratory-failure/ventilator-waveforms', label: 'Ventilator waveforms' },
      ],
    },
  ),
  teachingLesson(
    'when-to-escalate',
    'When to escalate',
    'Call for a trajectory. Stay in the room while you wait.',
    6,
    {
      bedside:
        'Escalate when the direction is wrong, not only when a single number crosses a line you made up. The call needs a sentence, a request, and a person who is actually coming.',
      rounds:
        '“I called because the work of breathing and the pressure were both worse over an hour. I need you here. Airway help is the backup if you are in a procedure. I am staying in the room.”',
      mechanism:
        'A single bad number can be equipment, a transient, or a patient you already understand. A trajectory is the same problem getting worse despite what you already did. The person you call cannot help if they do not know whether you need advice, hands, or a procedure. While you wait, the patient still needs an airway and a pressure. An unwritten decision disappears at shift change.',
      algorithm: [
        'Name the trajectory in one sentence: what is worse, since when, and what you already did.',
        'Call the person who can do the thing you need. Say whether you need them to come, to advise, or to book a procedure.',
        'While you wait, stay. Support the airway and the blood pressure. Repeat the exam.',
        'If the first person cannot come, call the backup you named before you needed it.',
        'Write the time, who you reached, and the decision, so the next clinician inherits it.',
      ],
      table: {
        caption: 'The call',
        headers: ['Piece', 'Say', 'Leave out'],
        rows: [
          ['Story', 'What is worse, and over what stretch of time', 'The whole admission'],
          ['Ask', 'Come now, advise, or do a procedure', '“Just letting you know” when you need hands'],
          ['While you wait', 'Who is in the room, and what you are supporting', 'A plan to go write notes'],
          ['Backup', 'Who you call if the first person cannot come', 'Hoping they see the message'],
          ['Record', 'Time, name, and the decision', 'A vague “discussed”'],
        ],
      },
      sections: [
        {
          heading: 'What to say on the phone',
          body: '“This is the ICU. Over the last hour the work of breathing is worse and the pressure is lower, after oxygen and the treatment we already started. I need you to come. If you cannot, my backup is airway help. I am staying in the room.” Do not open with the admission history. Do not say “just letting you know” when you need hands.',
        },
        {
          heading: 'While you wait',
          body: 'Support the airway and the blood pressure. Repeat the exam. If the first person cannot come, call the backup you named before you needed it. Write the time, the name, and the decision. A message with no read-back is not a plan.',
        },
      ],
      caseStem:
        'The oxygen requirement has climbed twice since midnight and the patient is now tiring. The blood pressure is lower than it was on arrival. You are not sure the number itself would look dramatic on a screen.',
      caseMove:
        'Call for the trajectory. Lead with tiring and a falling pressure, ask the person to come, and stay to support breathing. Name airway help as the backup. This is the same clock as the [first 10 minutes](/topics/icu-fundamentals/first-10-minutes) if the patient is about to fail.',
      questions: [
        {
          prompt: 'Which patient needs a call now?',
          choices: [
            'A number that is abnormal and unchanged, in a patient you have already examined and planned.',
            'A patient whose work of breathing and pressure are both worse than an hour ago, despite the treatment you started.',
            'A lab you have not looked at yet.',
            'A family question that can wait for rounds.',
          ],
          answer: 'B',
          why: 'Escalate for a trajectory. A stable abnormality already has a plan. A worsening course does not.',
        },
        {
          prompt: 'You reach the fellow and they are in a procedure. What is the next step?',
          choices: [
            'Wait until they are done, and leave the room to write the note.',
            'Use the backup you can name, and keep supporting the airway and the pressure.',
            'Cancel the concern if the latest number looks slightly better.',
            'Ask the family to watch the monitor.',
          ],
          answer: 'B',
          why: 'The backup exists for this moment. Waiting without a person in the room is not a plan.',
        },
        {
          prompt: 'What belongs in the chart after the call?',
          choices: [
            'The time, who you spoke with, and the decision.',
            'Only the new order, with no time.',
            'A copy of the vital-sign flowsheet.',
            'Nothing, if the person said they would come.',
          ],
          answer: 'A',
          why: 'The next clinician has to inherit the decision, not reconstruct it from orders.',
        },
      ],
      pearls: [
        '“I need you to come” is a complete request. “Touching base” is not, when the patient is failing.',
        'Repeat the exam while you wait. The story may change before help arrives.',
        'If you cannot say what you need, you are not ready to hang up. Figure out the ask first.',
      ],
      pitfalls: [
        'Waiting for a number to cross a personal cutoff while the patient tires.',
        'Leaving the bedside to find help and taking the only airway person with you.',
        'A message with no read-back and no backup.',
      ],
      related: [
        { href: '/topics/icu-fundamentals/first-10-minutes', label: 'First 10 minutes' },
        { href: '/topics/icu-fundamentals/sick-vs-not-sick', label: 'Sick vs. not sick' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  teachingLesson(
    'admission-and-handoff',
    'Admission and handoff',
    'Accept a patient you can support. Hand off the worry, and hear it back.',
    7,
    {
      bedside:
        'Do not accept a patient you cannot oxygenate, access, or explain. A handoff is finished when the receiver can say the worrying part back.',
      rounds:
        '“Accepting to our unit. Airway is a plan, not a hope. Two working access sites. Working diagnosis is septic shock. Code status is full treatment, confirmed with the daughter. Call me for a new oxygen requirement or a falling pressure.”',
      mechanism:
        'Transfer is when information is dropped. The sender is done thinking. The receiver has not started. What has to cross that gap is illness severity, the working diagnosis, the jobs that cannot wait until morning, and a definition of “call me.” Devices and drips matter because the next person will inherit the pump, not the intention. A pending study matters only if it would change the night.',
      algorithm: [
        'Before you accept: an airway plan, working access, a working diagnosis, and a code status. If one is missing, fix it or do not move the patient yet.',
        'Give illness severity, the working diagnosis, the overnight jobs, and what “call me” means.',
        'State each device and each drip, including what it is for. A pump with no purpose is a hazard.',
        'Name pending studies that would change the night’s plan. Leave out results that can wait.',
        'The receiver repeats the worrying part back. If they cannot, the handoff is not done.',
      ],
      table: {
        caption: 'What has to cross the gap',
        headers: ['Item', 'Accepting', 'Handing off'],
        rows: [
          ['Airway', 'A plan if it fails in the elevator or on arrival', 'What is in place, and what failed already'],
          ['Access', 'Something you can use for the drug you expect', 'What is in, and what you would not use'],
          ['Diagnosis', 'The working one, not every possibility', 'What you no longer think it is'],
          ['Code status', 'Known, or an honest “not yet known”', 'Who confirmed it'],
          ['The night', 'Jobs and call triggers', 'The receiver says the worry back'],
        ],
      },
      sections: [
        {
          heading: 'What you do not accept yet',
          body: 'Hold the move when there is no airway plan, no access you can use, no working diagnosis, or a code status that is being guessed. A missing diet order can wait. A patient who may tire in the elevator cannot. Say which gap you are holding for, and what would close it.',
        },
        {
          heading: 'What to say at the end of the handoff',
          body: '“Please say back the worrying part and what you will call me for.” If the receiver cannot, the handoff is not done. The morning retelling is the [ICU presentation](/topics/icu-fundamentals/icu-presentation). The call you just defined is [when to escalate](/topics/icu-fundamentals/when-to-escalate).',
        },
      ],
      caseStem:
        'The emergency department wants to send a patient on two infusions. The report is a list of labs. No one has said why the patient is here, whether the airway is safe, or what should make you call.',
      caseMove:
        'Stop the transfer until you have an airway plan, access you trust, a one-sentence diagnosis, and code status. Then take severity, the overnight jobs, and the call trigger. The [presentation](/topics/icu-fundamentals/icu-presentation) is how you retell it in the morning. [When to escalate](/topics/icu-fundamentals/when-to-escalate) is how you use the call trigger you just defined.',
      questions: [
        {
          prompt: 'Which gap should hold an admission?',
          choices: [
            'The diet order is not entered.',
            'There is no airway plan and no one has said what happens if the patient tires on the way.',
            'A routine morning lab is not drawn yet.',
            'The family has not chosen a television channel.',
          ],
          answer: 'B',
          why: 'Airway, access, a working diagnosis, and code status are the conditions of accepting. A diet can wait.',
        },
        {
          prompt: 'A handoff lists six pending studies. Which ones do you keep?',
          choices: [
            'All of them, in the order they were ordered.',
            'The ones that would change what you do tonight.',
            'Only the ones that are already resulted.',
            'None. Pending studies are the day team’s problem.',
          ],
          answer: 'B',
          why: 'A pending study is part of the handoff when the night’s plan depends on it.',
        },
        {
          prompt: 'How do you know the handoff worked?',
          choices: [
            'The sender finished talking.',
            'The receiver repeats the worrying part back.',
            'The patient has arrived in the room.',
            'The infusions are still running.',
          ],
          answer: 'B',
          why: 'Arrival is transport. Understanding is the read-back of the part that can hurt the patient.',
        },
      ],
      pearls: [
        '“Call me if they get worse” is not a trigger. Name the change.',
        'State what a drip is for. The next person may otherwise stop the wrong one.',
        'Code status unknown is a fact. Pretending it is full treatment is not.',
      ],
      pitfalls: [
        'Accepting a crashing patient into a room that is not ready.',
        'A handoff that is only numbers.',
        'No read-back, then surprise at 2 a.m.',
      ],
      related: [
        { href: '/topics/icu-fundamentals/icu-presentation', label: 'ICU presentation' },
        { href: '/topics/icu-fundamentals/when-to-escalate', label: 'When to escalate' },
        { href: '/topics/goals-of-care', label: 'Goals of Care' },
      ],
    },
  ),
]
