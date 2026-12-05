import { renderTeachingPage, type TeachingPageInput } from './teaching-page'

function page(input: TeachingPageInput) {
  return renderTeachingPage(input)
}

export const firstTenMinutes = {
  slug: 'first-10-minutes',
  title: 'First 10 minutes',
  description: 'What you do in the room before the differential gets long.',
  weight: 0,
  content: page({
    bedside:
      'The first 10 minutes are a rescue, not a diagnosis. Keep the airway, the breathing, and the circulation from failing while you learn the patient’s name.',
    rounds:
      '“In the room: oxygen on, pressure cycling, glucose checked, access confirmed, one sentence of the syndrome. Help is coming. The long story can wait until those are true.”',
    mechanism:
      'Patients die in the first minutes from airway loss, apnea, and shock, not from an incomplete problem list. Parallel work beats a sequence that finishes the history before the oxygen. Glucose is a reversible cause of coma and seizure that costs almost nothing to check. A single person narrating the room keeps the team on the same patient.',
    algorithm: [
      'Look. Sick or not is the doorway page. If they look sick, stay.',
      'Airway and breathing: oxygen, position, and a person who can intubate if the effort is failing.',
      'Circulation: pulse, pressure, a monitor, and access. If there is no pulse, start compressions.',
      'Glucose. Treat hypoglycemia.',
      'One sentence: hypoxemic, hypotensive, seizing, or bleeding. Assign the next action to a person.',
      'Then the history, the chart, and the [phases](/topics/icu-fundamentals/phases-of-critical-care-management) framework.',
    ],
    table: {
      caption: 'The first 10 minutes',
      headers: ['Minute', 'You', 'Someone else'],
      rows: [
        ['0–2', 'Look, talk, feel a pulse', 'Monitor and oxygen'],
        ['2–5', 'Airway decision and glucose', 'Access and a blood pressure'],
        ['5–10', 'One-sentence syndrome and the next order', 'The chart, the family, the labs'],
      ],
    },
    sections: [
      {
        heading: 'What to say',
        body: '“Oxygen is on. I need a pressure and a glucose. I am staying. If the work of breathing fails, we intubate — call the airway person now.” Assign the next action to a named person. A room that only watches the monitor does not have a plan.',
      },
      {
        heading: 'When to escalate',
        body: 'Call for hands if effort is failing, the oxygen is not rising, there is no pulse, or you cannot get a pressure. Do not wait for the chart to justify the call. [When to escalate](/topics/icu-fundamentals/when-to-escalate) is the sentence and the backup. You stay in the room.',
      },
    ],
    caseStem:
      'You are called for a new admission who is mumbling, saturation 82% on room air, heart rate 130, blood pressure not yet cycled.',
    caseMove:
      'Stay. Oxygen now. Ask for a pressure and a glucose while you look at the work of breathing. If they are tiring, call the airway team before you open the electronic record. The doorway exam is [sick versus not sick](/topics/icu-fundamentals/sick-vs-not-sick). The job in this window is the clock.',
    questions: [
      {
        prompt: 'The first 10 minutes prioritize:',
        choices: [
          'Airway, breathing, circulation, and glucose',
          'A complete past medical history before oxygen',
          'The discharge summary',
          'A nutrition assessment',
        ],
        answer: 'A',
        why: 'The record is next. Hypoglycemia and hypoxia are now.',
      },
      {
        prompt: 'A patient is unresponsive. Before a clever neurologic localization you:',
        choices: [
          'Check glucose and support the airway',
          'Order an EEG only',
          'Wait for the family to arrive',
          'Start a long differential on the computer',
        ],
        answer: 'A',
        why: 'Glucose and the airway are reversible and immediate. Localization comes after those.',
      },
      {
        prompt: 'Who should stay at the bedside during the first minutes?',
        choices: [
          'At least one clinician, while others fetch',
          'Nobody. The monitor is enough.',
          'Only the person writing the note',
          'The team, in the charting room',
        ],
        answer: 'A',
        why: 'Rescue is a presence. Fetching is parallel, not a substitute.',
      },
    ],
    pearls: [
      'Glucose is part of the primary survey in anyone with a changed mental status.',
      'Say one sentence out loud so the room shares a plan.',
      'The doorway gestalt is the sick-versus-not-sick page. Use it.',
    ],
    pitfalls: [
      'Opening the chart before oxygen.',
      'A blood pressure cuff that never cycles while you talk.',
      'Leaving the room for a specialist before the airway is safe.',
    ],
    related: [
      { href: '/topics/icu-fundamentals/sick-vs-not-sick', label: 'Sick vs. not sick' },
      { href: '/topics/icu-fundamentals/phases-of-critical-care-management', label: 'Phases of critical care' },
      { href: '/topics/airway-management', label: 'Airway Management' },
    ],
  }),
}

export const dailyChecklist = {
  slug: 'daily-icu-checklist',
  title: 'Daily checklist',
  description: 'The round that keeps a stable patient from growing new complications.',
  weight: 3,
  content: page({
    bedside:
      'Once the rescue is over, the day is a checklist. Say each line. The line you skip is the line that becomes a complication.',
    rounds:
      '“Awakening and breathing trial done, RASS target 0, head of bed up, DVT prophylaxis on, ulcer prophylaxis still indicated, feeds restarted, Foley out, family updated, code status confirmed.”',
    mechanism:
      'ICU harm accumulates from devices, drugs, and immobility that outlast their indication. A checklist is a memory prosthesis. It does not replace judgment. It forces the question. The details of each line live on the sedation, prophylaxis, nutrition, and weaning pages. Ask the lines in the same order every day.',
    algorithm: [
      'Neurologic status and the sedation target. Pain first.',
      'Can we do an awakening trial and a breathing trial today?',
      'Head of bed, oral care, and the ventilator settings if the tube is still in.',
      'DVT prophylaxis and stress-ulcer prophylaxis: still indicated?',
      'Feeds: running, held for a reason, or forgotten?',
      'Lines, tubes, and the Foley: what comes out?',
      'Antibiotics: day number and an end date.',
      'Family and code status: does everyone share the plan?',
    ],
    table: {
      caption: 'The daily lines',
      headers: ['Line', 'Ask', 'Page if you need it'],
      rows: [
        ['Sedation', 'What is the RASS target?', 'Sedation and Delirium'],
        ['Ventilator', 'Trial today? Head of bed up?', 'Respiratory Failure'],
        ['Prophylaxis', 'DVT and ulcer drug still indicated?', 'Prophylaxis'],
        ['Feeds', 'Enteral, and were electrolytes checked?', 'Nutrition'],
        ['Devices', 'What comes out?', 'ICU Procedures'],
        ['People', 'Does the family know the plan?', 'Goals of Care'],
      ],
    },
    sections: [
      {
        heading: 'What to say',
        body: 'Walk the lines in order and answer each one with continue, stop, or not today. “We will follow” is not an answer. If a line has a drug or a device, say what it is for. The method for each line lives on the linked hub. The dose lives on the order set.',
      },
      {
        heading: 'When the checklist stops',
        body: 'A new failure takes you off the list: a tiring patient, a pressure that now needs a drug, a fever you cannot explain, or a family who does not share the code status. That is [when to escalate](/topics/icu-fundamentals/when-to-escalate) or [goals of care](/topics/goals-of-care), not another quiet box to tick.',
      },
    ],
    caseStem:
      'A patient is “stable” on hospital day 6 of a ventilator course. No one can say the RASS target. The Foley has been in since admission. Feeds have been held since a procedure two days ago. The daughter has not been updated since the night of intubation.',
    caseMove:
      'Run the list. Set the sedation target and do the paired trials if the lungs allow. Pull the Foley unless hourly urine is still required. Restart feeds and check phosphate. Call the daughter. Stability is when the checklist gets done, not when the alarms are quiet.',
    questions: [
      {
        prompt: 'A daily ICU checklist is mainly:',
        choices: [
          'A way to remove what no longer has an indication',
          'A list of drugs to add every morning',
          'A substitute for examining the patient',
          'Only for the day of admission',
        ],
        answer: 'A',
        why: 'The useful lines are the ones that stop a drug or pull a device.',
      },
      {
        prompt: 'Which pair belongs on the same morning?',
        choices: [
          'Spontaneous awakening trial and spontaneous breathing trial',
          'A paralytic and a family meeting with no sedation plan',
          'Stopping all prophylaxis on day 1 of shock',
          'Nutrition and a permanent NPO order',
        ],
        answer: 'A',
        why: 'ABCDEF puts the awakening trial and the breathing trial on the same morning.',
      },
      {
        prompt: 'Feeds held for a procedure two days ago should prompt you to:',
        choices: [
          'Restart them unless a new reason exists, and check refeeding electrolytes',
          'Leave them off until discharge',
          'Start parenteral nutrition without asking',
          'Ignore phosphate',
        ],
        answer: 'A',
        why: 'A hold is not a plan. Phosphate is the ventilator-relevant refeeding electrolyte.',
      },
    ],
    pearls: [
      'Say the RASS target every day. “Sedation as needed” is not a target.',
      'The checklist is short on purpose. The long pages are one click away.',
      'Update the family even on a quiet day. Quiet days are when the plan drifts.',
    ],
    pitfalls: [
      'Skipping the list because the patient is “stable.”',
      'A Foley that survives the shock that justified it.',
      'Feeds that stay held because the order was never restarted.',
    ],
    related: [
      { href: '/topics/sedation-analgesia-and-delirium', label: 'Sedation and Delirium' },
      { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis' },
      { href: '/topics/nutrition', label: 'Nutrition' },
      { href: '/topics/goals-of-care', label: 'Goals of Care' },
      { href: '/topics/respiratory-failure/weaning-and-extubation', label: 'Weaning' },
    ],
  }),
}
