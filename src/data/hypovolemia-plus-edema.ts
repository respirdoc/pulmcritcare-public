import { renderTeachingPage } from './teaching-page'

export const hypovolemiaPlusEdemaContent = renderTeachingPage({
  bedside:
    'Edema and a low circulating volume can be the same patient. Fluid has left the vessels and is not coming back. Another liter may raise the pressure for a few minutes and swell the tissues further.',
  rounds:
    '“Responsive on the last maneuver and more edematous after the last liter. I am treating failed return, not a simple empty tank. If we diurese, the order set sets the dose.”',
  mechanism:
    'Dull and Hahn describe two drivers. Inflammatory signals loosen the fibroblast attachments that keep interstitial pressure slightly negative, so the matrix sucks fluid out of plasma. Inflammatory nitric oxide slows lymphatic smooth-muscle pumping, so that fluid and albumin do not return. Capillary leak happens, and it is an incomplete explanation: when the lymphatics are working, higher filtration is cleared.',
  algorithm: [
    'See both findings before you argue: a circulation that still looks underfilled, and tissues that are swelling.',
    'Stop treating every bolus as a success if the pressure rise is brief and the edema grows.',
    'Look for congestion with the venous exam before you remove fluid.',
    'If you diurese, the order set sets the dose.',
    'Reassess pressure, skin, and urine after the move.',
  ],
  table: {
    caption: 'What this physiology supports',
    headers: ['Claim', 'What the review supports'],
    rows: [
      [
        'Leak alone',
        'Incomplete. Greater filtration is normally cleared by lymph. Failed return leaves fluid outside the vessels. Dull and Hahn, Critical Care 2023;27:206',
      ],
      [
        'Interstitial pressure',
        'Inflammation lowers interstitial fluid pressure and draws fluid from plasma. No numeric threshold is used here',
      ],
      [
        'Lymphatic pump',
        'Inflammatory nitric oxide slows collecting-lymphatic contractions',
      ],
      [
        'Next dose',
        'The order set sets any diuretic. No dose is stated in the review',
      ],
    ],
  },
  sections: [
    {
      heading: 'Presentation',
      body: 'Sepsis, a major burn, preeclampsia, or the hours after an operation. A passive leg raise or a small bolus still raises output. Pitting edema increases. Albumin falls. A diuretic then drops the blood pressure.',
    },
    {
      heading: 'Pathophysiology',
      body: 'Plasma volume stays low because the filtered fluid is in the interstitium and the lymphatics are not returning it. Albumin falls for the same reason. Hepatic synthetic failure is not required for the acute drop.',
    },
    {
      heading: 'First actions',
      body: 'Name the distribution problem out loud. Give further volume only while the circulation still tolerates it and the tissues are not the price. Remove fluid only when congestion is the dominant problem and the pressure can spare it. The order set sets that dose.',
    },
    {
      heading: 'The error',
      body: 'Calling the picture pure hypovolemia and repeating liters. Calling it pure overload and diuresing an underfilled circulation. Quoting an interstitial pressure number the bedside exam cannot measure.',
    },
    {
      heading: 'Who to call',
      body: 'The attending when the team is split between another liter and a diuretic. Nephrology if the kidney will not answer and ultrafiltration is the next conversation. The order set still sets the rate.',
    },
  ],
  caseStem:
    'Early septic shock. Each crystalloid bolus raises the pressure briefly. The legs are swelling and albumin is falling. A diuretic is suggested and the pressure falls.',
  caseMove:
    'This is failed return with an underfilled circulation. Do not treat the edema as a reason to ignore perfusion, and do not treat the brief pressure rise as a reason for another unexamined liter. The order set sets any diuretic dose.',
  questions: [
    {
      prompt: 'Why can capillary leak alone miss this picture?',
      choices: [
        'Higher filtration is normally cleared by lymph. The problem is return that has failed.',
        'Capillary leak does not occur in sepsis.',
        'Albumin always rises when fluid leaves the vessels.',
        'Edema means total-body sodium excess and nothing else.',
      ],
      answer: 'A',
      why: 'Dull and Hahn, Critical Care 2023. Failed lymphatic return keeps fluid and albumin out of the plasma.',
    },
    {
      prompt: 'A bolus helps for minutes and the edema grows. What is the interpretation?',
      choices: [
        'The circulation is still underfilled and the interstitium is keeping the fluid.',
        'The tank is full and more volume is always safe.',
        'Albumin must be replaced at a fixed gram dose.',
        'The interstitial pressure is known from the ankle exam.',
      ],
      answer: 'A',
      why: 'The review’s kinetic picture is a short plasma expansion and a growing interstitial pool. No albumin dose and no pressure number are taken from the ankle.',
    },
    {
      prompt: 'Who sets the diuretic dose if you decide to remove fluid?',
      choices: [
        'The order set.',
        'A multiple of the home dose written as a rule.',
        'The interstitial pressure.',
        'A urine-output target in milliliters per hour.',
      ],
      answer: 'A',
      why: 'The review explains distribution. The order set sets the diuretic dose.',
    },
  ],
  pearls: [
    'Underfilled and edematous is a distribution problem.',
    'Lymphatic failure, not only leak, keeps albumin out of the plasma.',
    'A brief pressure rise is not proof the next liter stays in the vessels.',
  ],
  pitfalls: [
    'Do not diurese an underfilled patient because the legs are swollen.',
    'Do not keep bolusing because the last bolus worked for ten minutes.',
    'Do not invent an interstitial-pressure cutoff at the bedside.',
  ],
  related: [
    { href: '/topics/fluid-resuscitation/responsiveness-and-tolerance', label: 'Responsiveness and tolerance' },
    { href: '/topics/shock-hemodynamics/volume-status-vexus', label: 'Volume status and VExUS' },
    { href: '/topics/fluid-resuscitation/taking-fluid-off', label: 'Taking fluid off' },
  ],
})
