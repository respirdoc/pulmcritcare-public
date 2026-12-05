import { renderTeachingPage, type TeachingPageInput } from './teaching-page'

export interface FluidBasic {
  slug: string
  title: string
  description: string
  content: string
  weight: number
}

function page(
  slug: string,
  title: string,
  description: string,
  weight: number,
  input: TeachingPageInput,
): FluidBasic {
  return { slug, title, description, weight, content: renderTeachingPage(input) }
}

export const fluidBasics: FluidBasic[] = [
  page(
    'body-water',
    'Body water',
    'Where a liter goes after you infuse it.',
    1,
    {
      bedside:
        'In the average 70-kilogram adult man, total body water is about 60 percent of body weight, or about 42 liters. Most of an isotonic crystalloid liter stays in the extracellular fluid, and most of that extracellular fluid is interstitial.',
      rounds:
        '“Average 70-kilogram man: total body water about 42 liters, about 60 percent of body weight. About 28 of those 42 liters are intracellular. Extracellular fluid is about 14 liters. Interstitial fluid is more than three fourths of that. Plasma is almost one fourth, about 3 liters. The bolus is not filling 42 liters.”',
      mechanism:
        'Guyton and Hall: in the average 70-kilogram adult man, total body water is about 60 percent of body weight, or about 42 liters. The percentage changes with age, gender, and degree of obesity, and it gradually decreases as a person grows older. About 28 of the 42 liters are intracellular. Extracellular fluid is about 20 percent of body weight, or about 14 liters. Interstitial fluid makes up more than three fourths of the extracellular fluid, about 11 liters. Plasma makes up almost one fourth, about 3 liters. An isotonic crystalloid distributes through the extracellular fluid, so most of it is not plasma.',
      algorithm: [
        'Name the compartment you are trying to fill: plasma, not total body water.',
        'Use the 70-kilogram man as the reference: about 42 liters total, about 28 intracellular, about 14 extracellular, about 3 liters plasma.',
        'Expect an isotonic crystalloid liter to expand interstitial fluid more than plasma.',
        'Look at the lungs, the abdomen, and the right heart before you add to the interstitial space.',
        'When the patient is both empty and edematous, use the hypovolemia-plus-edema guide.',
      ],
      table: {
        caption: 'Average 70-kilogram adult man',
        headers: ['Compartment', 'Guyton and Hall', 'What a crystalloid does'],
        rows: [
          ['Total body water', 'About 60 percent of body weight, about 42 liters', 'Not the tank a bolus fills'],
          ['Intracellular', 'About 28 of the 42 liters', 'Not where isotonic crystalloid goes'],
          ['Extracellular', 'About 14 liters, about 20 percent of body weight', 'Where the liter distributes'],
          ['Interstitial', 'More than three fourths of extracellular fluid, about 11 liters', 'Where most of the liter ends up'],
          ['Plasma', 'Almost one fourth of extracellular fluid, about 3 liters', 'The fraction that was the goal'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Several liters of crystalloid are in, the pressure is still low, and the flanks are edematous. The team is treating total body water as if it were plasma.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Plasma and interstitial fluid mix across capillary pores that are permeable to everything except protein. An isotonic sodium solution therefore expands the whole extracellular compartment. Plasma is almost one fourth of that compartment, so most of the liter is interstitial by the time the bag is empty.`,
        },
        {
          heading: 'First actions',
          body: `Stop counting liters as if each one stayed in the vessels. Reassess perfusion, the lungs, and the right heart before another liter.`,
        },
        {
          heading: 'The error',
          body: `Equating a low urine output with an empty plasma volume. Assuming the whole liter stayed intravascular. Ignoring the lungs because the blood pressure is still low.`,
        },
        {
          heading: 'Who to call',
          body: `Call the shock team when the patient is still under-perfused and already wet. The next drug rate is the order set.`,
        },
      ],
      caseStem:
        'A 70 kg man has received 4 liters of crystalloid since arrival. The team is surprised he is still hypotensive and now has edematous flanks.',
      caseMove:
        'His total body water started near 42 liters, and his plasma near 3 liters. Most of those 4 liters were never going to remain in the plasma. Reassess perfusion and tolerance before a fifth liter.',
      questions: [
        {
          prompt: 'In the average 70-kilogram adult man, total body water is:',
          choices: [
            'About 60 percent of body weight, or about 42 liters.',
            'About 10 percent of body weight.',
            'Equal to the plasma volume.',
            'About 90 percent of body weight at every age.',
          ],
          answer: 'A',
          why: 'Guyton and Hall: about 60 percent of body weight, or about 42 liters. The percentage changes with age, gender, and obesity, and it gradually decreases with age.',
        },
        {
          prompt: 'How is that 42 liters split, and where is the plasma?',
          choices: [
            'About 28 liters intracellular and about 14 liters extracellular. Plasma is almost one fourth of the extracellular fluid, about 3 liters.',
            'All 42 liters are plasma.',
            'Plasma is more than three fourths of total body water.',
            'Intracellular fluid is about 3 liters.',
          ],
          answer: 'A',
          why: 'Interstitial fluid is more than three fourths of the extracellular fluid, about 11 liters. Plasma is almost one fourth, about 3 liters.',
        },
        {
          prompt: 'A liter of isotonic crystalloid largely distributes to:',
          choices: [
            'The extracellular fluid, and most of that is interstitial.',
            'The intracellular fluid only.',
            'The plasma only.',
            'The cerebrospinal fluid only.',
          ],
          answer: 'A',
          why: 'Plasma is almost one fourth of the extracellular fluid. Most of the liter becomes interstitial fluid.',
        },
      ],
      pearls: [
        'Say plasma, not the whole body, when you talk about a bolus.',
        'Edema is where the previous liters went.',
        'Age, gender, and obesity change the 60 percent. The reference is the average 70-kilogram man.',
      ],
      pitfalls: [
        'Equating urine output with a full plasma volume.',
        'Assuming the whole liter stayed intravascular.',
        'Ignoring the lungs because the blood pressure is still low.',
      ],
      related: [
        { href: '/topics/fluid-resuscitation/hypovolemia-plus-edema', label: 'Hypovolemia plus edema' },
        { href: '/topics/shock-hemodynamics/volume-status-vexus', label: 'Volume status and VExUS' },
      ],
    },
  ),
  page(
    'crystalloid-and-albumin',
    'Crystalloid and albumin',
    'Crystalloid is first-line in sepsis. Balanced crystalloid is suggested over saline. Albumin is selected.',
    2,
    {
      bedside:
        'For adults with sepsis or septic shock, crystalloid is the first-line resuscitation fluid. Balanced crystalloid is suggested instead of normal saline. Albumin is suggested after large volumes of crystalloid, not as the opening liter.',
      rounds:
        '“Sepsis with hypoperfusion. Crystalloid first. Balanced, not saline, unless there is a specific reason for saline. At least 30 mL/kg within the first 3 hours if this is sepsis-induced hypoperfusion or septic shock, and only while the patient tolerates it. Albumin is not the first bag.”',
      mechanism:
        'Normal saline’s chloride load can produce a hyperchloremic metabolic acidosis. The 2021 Surviving Sepsis Campaign suggests balanced crystalloids instead of normal saline for that reason. Weak recommendation, low quality of evidence. Albumin raises blood pressure and filling pressure and lowers net fluid balance compared with crystalloid alone, but the campaign found no cutoff volume of crystalloid above which albumin must start. After a large-volume paracentesis, albumin has a different job.',
      algorithm: [
        'For adults with sepsis or septic shock, use a crystalloid as the first-line fluid.',
        'Suggest a balanced crystalloid instead of normal saline. Use saline when there is a specific reason, such as a team plan for a higher sodium.',
        'For sepsis-induced hypoperfusion or septic shock, suggest at least 30 mL/kg of intravenous crystalloid within the first 3 hours, and stop if the lungs, the right ventricle, or the abdomen will not tolerate it.',
        'Consider albumin in patients who have already received large volumes of crystalloid. There is no cutoff volume that makes albumin mandatory.',
        'After removal of more than 5 L of ascites, give 6 to 8 g of albumin per liter of ascites removed.',
      ],
      table: {
        caption: '2021 Surviving Sepsis Campaign fluid choice',
        headers: ['Choice', 'Wording'],
        rows: [
          [
            'First fluid',
            'Crystalloids as first-line fluid for resuscitation. Strong recommendation, moderate quality of evidence',
          ],
          [
            'Balanced versus saline',
            'Balanced crystalloids instead of normal saline. Weak recommendation, low quality of evidence',
          ],
          [
            'Initial volume',
            'At least 30 mL/kg of IV crystalloid within the first 3 hours, for sepsis-induced hypoperfusion or septic shock. Weak recommendation, low-quality evidence',
          ],
          [
            'Albumin',
            'In patients who received large volumes of crystalloids, over crystalloids alone. Weak recommendation, moderate quality of evidence',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `The first hour of septic shock. Someone asks for albumin so the fluid “stays intravascular,” and for saline because it is what the drawer has.`,
        },
        {
          heading: 'Pathophysiology',
          body: `AASLD 2021 practice guidance: albumin is particularly important if more than 5 L of ascites are removed. The administration of 6 to 8 g of albumin per liter of ascites removed has been recommended. After 5 L, about 40 g. After 8 L, about 64 g. That dose is for paracentesis, not for the opening liter of sepsis.`,
        },
        {
          heading: 'First actions',
          body: `Hang a balanced crystalloid if a bolus is indicated. Skip albumin as the opening move. Reassess perfusion and tolerance before the next bag. The order set sets any infusion rate after the bolus.`,
        },
        {
          heading: 'The error',
          body: `Albumin as the first liter of ordinary septic shock. Liters of saline by habit. Giving the full 30 mL/kg to a patient with wet lungs and a dilated right ventricle.`,
        },
        {
          heading: 'Who to call',
          body: `Call the shock team if perfusion is worse after a real fluid challenge. That is a vasopressor conversation. For adults with septic shock, norepinephrine is the first-line agent over other vasopressors. Strong recommendation. High quality evidence versus dopamine. Moderate-quality evidence versus vasopressin. Low-quality evidence versus epinephrine. Low-quality evidence versus selepressin. Very low-quality evidence versus angiotensin II. The order set sets the rate.`,
        },
      ],
      caseStem:
        'Septic shock with hypoperfusion, first hour. Someone asks for albumin “so it stays intravascular” and saline “because it is what the drawer has.” The lungs are clear and the right ventricle is not dilated.',
      caseMove:
        'Use a balanced crystalloid. The suggestion is at least 30 mL/kg within the first 3 hours for sepsis-induced hypoperfusion or septic shock. Skip albumin as the opening move. Reassess before you finish that volume if the lungs or the right heart change.',
      questions: [
        {
          prompt: 'What is the first-line resuscitation fluid for an adult with sepsis or septic shock?',
          choices: [
            'A crystalloid. Balanced crystalloid is suggested instead of normal saline.',
            'Albumin for every patient, as the first liter.',
            'Free water.',
            'A blood product for every low urine output.',
          ],
          answer: 'A',
          why: 'Crystalloids as first-line fluid: strong recommendation, moderate quality of evidence. Balanced crystalloids instead of normal saline: weak recommendation, low quality of evidence.',
        },
        {
          prompt: 'For sepsis-induced hypoperfusion or septic shock, what initial crystalloid volume is suggested?',
          choices: [
            'At least 30 mL/kg of intravenous crystalloid within the first 3 hours, unless the patient will not tolerate it.',
            'A single 250 mL bolus and then stop, regardless of perfusion.',
            'Albumin 6 to 8 g/kg as the sepsis dose.',
            'No crystalloid is ever suggested.',
          ],
          answer: 'A',
          why: 'Weak recommendation, low-quality evidence. The 6 to 8 g per liter figure is albumin after more than 5 L of ascites are removed, not the sepsis bolus.',
        },
        {
          prompt: 'When is 6 to 8 g of albumin per liter the cited dose?',
          choices: [
            'Per liter of ascites removed, particularly when more than 5 L are removed.',
            'As the first liter in every sepsis admission.',
            'Instead of blood in hemorrhagic shock.',
            'As a nutrition replacement.',
          ],
          answer: 'A',
          why: 'AASLD 2021: 6 to 8 g of albumin per liter of ascites removed. About 40 g after 5 L and about 64 g after 8 L. Sepsis albumin is a separate suggestion, after large volumes of crystalloid, with no mandatory cutoff.',
        },
      ],
      pearls: [
        'Crystalloid first. Balanced over saline. Albumin is later, or it is for a large-volume paracentesis.',
        'At least 30 mL/kg in 3 hours is the sepsis suggestion, not a reason to flood an intolerant right ventricle.',
        'The order set sets any later infusion rate.',
      ],
      pitfalls: [
        'Albumin as the opening liter of ordinary shock.',
        'Saline by habit.',
        'Finishing 30 mL/kg after the lungs are wet and the right ventricle is dilated.',
      ],
      related: [
        { href: '/topics/acid-base-disorders', label: 'Acid-Base Disorders' },
        { href: '/topics/shock-hemodynamics', label: 'Shock & Hemodynamics' },
        { href: '/topics/fluid-resuscitation/responsiveness-and-tolerance', label: 'Responsiveness and tolerance' },
      ],
    },
  ),
  page(
    'resuscitation-and-deresuscitation',
    'Resuscitation and de-resuscitation',
    'Fill while the patient is in shock and will tolerate it. Remove fluid when the shock has turned.',
    3,
    {
      bedside:
        'Resuscitation and de-resuscitation are sequential. Early sepsis-induced hypoperfusion may need at least 30 mL/kg of crystalloid in the first 3 hours. After shock has turned, that same fluid is edema.',
      rounds:
        '“Shock is over. Vasopressors have been off for 12 hours. Edema and wet lungs. De-resuscitation. No more boluses. The order set sets the diuretic dose if the pressure allows.”',
      mechanism:
        'Early shock may convert a crystalloid into stroke volume. Later, the fluid that left the plasma sits in the interstitium. The same liter is then harm. De-resuscitation is stopping input, then removing fluid when perfusion can tolerate it. A falling pressure during removal means the heart still needed that preload.',
      algorithm: [
        'In sepsis-induced hypoperfusion or septic shock, suggest at least 30 mL/kg of intravenous crystalloid within the first 3 hours if the patient will tolerate it.',
        'Stop when perfusion no longer improves, or when the lungs, the right heart, or the abdomen will not take more.',
        'When shock has resolved and edema remains, stop a maintenance infusion that has no loss to replace.',
        'Then remove fluid if perfusion allows. The order set sets the diuretic dose. Ultrafiltration is the acute kidney injury conversation if the kidney does not respond.',
        'If pressure or perfusion falls during removal, stop. You went too fast, or the patient still needs the preload.',
      ],
      table: {
        caption: 'Direction of fluid',
        headers: ['Phase', 'Direction', 'Stop'],
        rows: [
          ['Sepsis-induced hypoperfusion, still tolerant', 'In: at least 30 mL/kg in the first 3 hours', 'Intolerance, or perfusion no longer rising'],
          ['Shock resolved, edema remains', 'Out', 'Pressure or perfusion falls'],
          ['Eating, no named loss', 'Stop the standing infusion', 'There is nothing to replace'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Day 3. The vasopressor has been off for hours. Anasarca, a new oxygen need, and a low urine output. Someone proposes another bolus for the urine.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The initial 30 mL/kg suggestion is for the first 3 hours of sepsis-induced hypoperfusion or septic shock. It is a weak recommendation on low-quality evidence. It is not an instruction for day 3 oliguria after the vasopressor is off.`,
        },
        {
          heading: 'First actions',
          body: `Stop crystalloid. If blood pressure allows, give the diuretic on the order set and follow urine, oxygen, and pressure.`,
        },
        {
          heading: 'The error',
          body: `A bolus for day-3 oliguria in a patient who is no longer in shock. Diuresing a patient who is still vasodilated and empty. A maintenance infusion that nobody reordered on purpose.`,
        },
        {
          heading: 'Who to call',
          body: `If urine has stopped and the lungs are wet, call nephrology with the perfusion exam. The start rules for ultrafiltration are the order set and the acute kidney injury guide.`,
        },
      ],
      caseStem:
        'Day 3 of pneumonia and septic shock. Norepinephrine has been off for 12 hours. The patient has anasarca and a new oxygen need. Urine output is 20 mL/h. Creatinine is stable.',
      caseMove:
        'This is de-resuscitation. Stop crystalloid. Give a diuretic if blood pressure allows. The order set sets that dose. Do not give a bolus for the low urine output. The 30 mL/kg suggestion was for the first 3 hours of hypoperfusion.',
      questions: [
        {
          prompt: 'Vasopressors are off, and the patient is edematous and more hypoxemic. The fluid direction is:',
          choices: [
            'Out, if perfusion tolerates removal.',
            'Another 30 mL/kg, because that suggestion has no time limit.',
            'Albumin as a habit.',
            'Free water for the blood pressure.',
          ],
          answer: 'A',
          why: 'The 30 mL/kg suggestion is for the first 3 hours of sepsis-induced hypoperfusion or septic shock. Shock has turned. Edema and wet lungs are the indication to remove fluid if perfusion allows.',
        },
        {
          prompt: 'De-resuscitation should pause when:',
          choices: [
            'Blood pressure or perfusion falls.',
            'The urine output rises.',
            'The oxygen requirement falls.',
            'The family prefers more edema.',
          ],
          answer: 'A',
          why: 'A falling pressure means you took preload the circulation still needed.',
        },
        {
          prompt: 'A crystalloid bolus still belongs when:',
          choices: [
            'The patient has sepsis-induced hypoperfusion or septic shock, is still inside the first 3 hours, and will tolerate at least 30 mL/kg.',
            'The lactate is any number above normal on day 4 with wet lungs.',
            'Urine output is low and the patient is edematous and off vasopressors.',
            'A standing order is still on the chart.',
          ],
          answer: 'A',
          why: 'Direction follows the phase. The volume suggestion is at least 30 mL/kg within the first 3 hours, weak recommendation, low-quality evidence.',
        },
      ],
      pearls: [
        'Name the phase before you touch the fluid.',
        'Stopping intake is the first de-resuscitation order.',
        'The order set sets the diuretic dose.',
      ],
      pitfalls: [
        'Bolusing day-3 oliguria after shock has resolved.',
        'Diuresing a patient who is still vasodilated and empty.',
        'A maintenance infusion with no loss to replace.',
      ],
      related: [
        { href: '/topics/icu-fundamentals/phases-of-critical-care-management', label: 'Phases of critical care' },
        { href: '/topics/shock-hemodynamics', label: 'Shock & Hemodynamics' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
      ],
    },
  ),
  page(
    'responsiveness-and-tolerance',
    'Responsiveness and tolerance',
    'A patient can raise stroke volume with fluid and still be harmed by it.',
    4,
    {
      bedside:
        'Ask two questions. Will stroke volume rise? Can the right heart and the lungs accept the volume? The sepsis suggestion of at least 30 mL/kg does not override intolerance.',
      rounds:
        '“The story might be fluid-responsive, but the right ventricle is dilated and the lungs are wet. Intolerant. No further crystalloid. Vasopressor from the order set. The order set sets the rate. Look for embolism and a high airway pressure.”',
      mechanism:
        'Fluid responsiveness means a bolus will increase stroke volume. It is not, by itself, an indication. Fluid tolerance is whether the right ventricle, the lungs, and the abdomen can take the volume without congestion. A responsive, intolerant patient gets a higher number on paper and worse gas exchange in the room. The 2021 campaign suggests dynamic measures to guide fluid resuscitation over physical examination or static parameters alone. Weak recommendation, very low-quality evidence. That suggestion does not authorize a bolus into wet lungs.',
      algorithm: [
        'If the patient is not in shock, do not give a bolus only because stroke volume might rise.',
        'If the patient has sepsis-induced hypoperfusion or septic shock, the suggested volume is at least 30 mL/kg of intravenous crystalloid within the first 3 hours.',
        'Stop that volume when the lungs, the right ventricle, or the abdomen will not tolerate it.',
        'Give more only if stroke volume is likely to rise and the patient will tolerate it. Reassess. Do not plan the night’s fluids in advance.',
        'If intolerant, use the vasopressor. For adults with septic shock, norepinephrine is the first-line agent over other vasopressors. The order set sets the rate.',
      ],
      table: {
        caption: 'Both questions',
        headers: ['', 'Tolerant', 'Intolerant'],
        rows: [
          ['Responsive, sepsis-induced hypoperfusion', 'At least 30 mL/kg in the first 3 hours is the suggestion', 'Do not give that volume. Treat the limit.'],
          ['Not responsive', 'More fluid will not help', 'More fluid will hurt'],
          ['Not in shock', 'No bolus', 'No bolus'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Septic shock on norepinephrine. The belly is soft. Lung ultrasound shows bilateral B lines. The right ventricle is dilated. Someone asks for fluid because “sepsis needs 30 mL/kg.”`,
        },
        {
          heading: 'Pathophysiology',
          body: `The 30 mL/kg suggestion is for patients with sepsis-induced hypoperfusion or septic shock who can take the volume. Bilateral B lines and a dilated right ventricle are intolerance. Dynamic measures are suggested over examination or static parameters alone. Weak recommendation, very low-quality evidence.`,
        },
        {
          heading: 'First actions',
          body: `Skip the next liter. Continue norepinephrine. The order set sets the rate. Look at airway pressure and at pulmonary embolism. Use volume status and VExUS and the acute right ventricular failure guide.`,
        },
        {
          heading: 'The error',
          body: `A fluid challenge in pulmonary edema. Treating responsiveness as an order. Skipping the right ventricle because the diagnosis says sepsis.`,
        },
        {
          heading: 'Who to call',
          body: `If you cannot tell responsive from intolerant, get another set of eyes and ultrasound. Call the shock team rather than settling it with a large bolus.`,
        },
        {
          heading: 'Which preload responsiveness test?',
          body: `A positive test means stroke volume is likely to rise. It is not an order to give fluid. If the right ventricle is dilated or the lungs are wet, hold the liter. Fluid that does not raise output accumulates.

Ask three questions. Is the patient breathing spontaneously, including an intubated patient who is triggering? What monitor is already on the patient? Do this test's conditions still hold? Pulse-pressure variation misleads when the rhythm is irregular, the patient is taking breaths, the tidal volume is low, the lung is stiff, or the rate is very high. A tense abdomen can make a passive leg raise falsely negative. Do not use a passive leg raise if the patient is prone.

A passive leg raise and a mini-fluid challenge do not need a ventilator. Tests that use the ventilator need a machine breath the patient is not fighting. An end-expiratory occlusion has to last 10 to 12 seconds. A patient who is triggering will break that hold. Thermodilution is too slow for these brief changes. When echocardiography is the monitor, one person does the maneuver and another keeps the probe still. The smallest velocity-time integral change echocardiography detects is 10 percent. A 5 percent change in cardiac output is harder for echocardiography to see. A passive leg raise or a mini-fluid challenge read as cardiac index or velocity-time integral remains reliable when the rhythm is irregular. Right ventricular failure can spoil a ventilator test, especially pulse-pressure variation.

If the number lands near the cutoff and another liter would flood the lung, repeat the question with a second test that works by a different principle. Preload responsiveness is a range, not a switch.

| Ventilation and spontaneous breathing | Cardiac output monitor | Test | Positive threshold |
| --- | --- | --- | --- |
| Not mechanically ventilated | Yes | Passive leg raise | Cardiac index rises by at least 10% |
| Not mechanically ventilated | Yes | Mini-fluid challenge | Cardiac index rises by at least 5% |
| Not mechanically ventilated | No | Passive leg raise | Velocity-time integral rises by at least 10% |
| Not mechanically ventilated | No | Mini-fluid challenge | Velocity-time integral rises by at least 5%, probe kept still |
| Mechanically ventilated, spontaneous breaths | Yes | Passive leg raise | Cardiac index rises by at least 10% |
| Mechanically ventilated, spontaneous breaths | Yes | Mini-fluid challenge | Cardiac index rises by at least 5% |
| Mechanically ventilated, spontaneous breaths | No | Passive leg raise | Velocity-time integral rises by at least 10% |
| Mechanically ventilated, spontaneous breaths | No | Sigh test | Pulse pressure falls by at least 30% |
| Mechanically ventilated, no spontaneous breaths | Yes | Passive leg raise | Cardiac index rises by at least 10% |
| Mechanically ventilated, no spontaneous breaths | Yes | Mini-fluid challenge | Cardiac index rises by at least 5% |
| Mechanically ventilated, no spontaneous breaths | Yes | End-expiratory occlusion | Cardiac index rises by at least 5% |
| Mechanically ventilated, no spontaneous breaths | No | Passive leg raise | Pulse-pressure variation falls by at least 2%, or the perfusion index rises by at least 9%, or end-tidal carbon dioxide rises by at least 2 mm Hg |
| Mechanically ventilated, no spontaneous breaths | No | End-expiratory occlusion | Pulse-pressure variation falls by at least 2%, or the perfusion index rises by at least 3% |
| Mechanically ventilated, no spontaneous breaths | No | End-expiratory and end-inspiratory occlusion | Velocity-time integral changes by at least 13% |
| Mechanically ventilated, no spontaneous breaths | No | Tidal volume challenge | Pulse-pressure variation falls by at least 3.5% |

Lai C, Monnet X. Which preload responsiveness test should I use? Hemodynamics. 2025;1:e0003. doi:10.1097/hd9.0000000000000003. Expert opinion.`,
        },
      ],
      caseStem:
        'Septic shock on norepinephrine. The belly is soft. Lung ultrasound shows bilateral B lines. The right ventricle is dilated. Someone asks for 30 mL/kg because “sepsis needs fluid.”',
      caseMove:
        'The patient may or may not be responsive. The patient is not tolerant. Do not give the 30 mL/kg. Continue norepinephrine. The order set sets the rate. Open volume status and VExUS and acute right ventricular failure.',
      questions: [
        {
          prompt: 'Fluid responsiveness means:',
          choices: [
            'Stroke volume will rise if you give a bolus.',
            'The patient must receive at least 30 mL/kg regardless of the lungs.',
            'The lungs are dry.',
            'The right ventricle is failing.',
          ],
          answer: 'A',
          why: 'It is a prediction, not an order. Tolerance is the second question. The 30 mL/kg suggestion applies when the patient will tolerate the volume.',
        },
        {
          prompt: 'Bilateral B lines and a dilated right ventricle in septic shock mean:',
          choices: [
            'Intolerant of further volume. Do not give the 30 mL/kg while that picture is present.',
            'An automatic 30 mL/kg, because the suggestion has no exception.',
            'A reason to ignore blood pressure.',
            'Dehydration by definition.',
          ],
          answer: 'A',
          why: 'The suggestion of at least 30 mL/kg within 3 hours is for sepsis-induced hypoperfusion or septic shock. Wet lungs and a strained right heart are a reason to stop.',
        },
        {
          prompt: 'Which measure does the 2021 campaign suggest for guiding further fluid, and at what grade?',
          choices: [
            'Dynamic measures over physical examination or static parameters alone. Weak recommendation, very low-quality evidence.',
            'A single central venous pressure, strong recommendation.',
            'Urine output alone, strong recommendation.',
            'The history of the last liter, with no reassessment.',
          ],
          answer: 'A',
          why: 'That suggestion does not replace the intolerance exam. A dilated right ventricle and bilateral B lines still stop the bolus.',
        },
      ],
      pearls: [
        'Responsive is not the same word as indicated.',
        'At least 30 mL/kg is the sepsis suggestion for a tolerant patient in the first 3 hours.',
        'Right ventricular failure is intolerance even when the inferior vena cava is small.',
      ],
      pitfalls: [
        'A fluid challenge in pulmonary edema.',
        'Treating the 30 mL/kg suggestion as a duty after the lungs are wet.',
        'Skipping the right ventricle because the diagnosis says sepsis.',
      ],
      related: [
        { href: '/topics/shock-hemodynamics/volume-status-vexus', label: 'Volume status and VExUS' },
        { href: '/topics/shock-hemodynamics/acute-rv-failure', label: 'Acute RV failure' },
        { href: '/topics/shock-hemodynamics', label: 'Shock & Hemodynamics' },
      ],
    },
  ),
  page(
    'the-next-liter',
    'The next liter',
    'The decision before the bag is hung, not after it is empty.',
    5,
    {
      bedside:
        'Do not give the next liter for a low urine output, a lactate that is already falling, or a sepsis label alone. Give volume for sepsis-induced hypoperfusion the heart and lungs can accept.',
      rounds:
        '“No bolus. Urine is low because of tubular injury, lungs are wet, mean arterial pressure is 68 on a stable norepinephrine dose. The initial target is 65 mm Hg. The lactate is falling. The next liter would be habit.”',
      mechanism:
        'Oliguria from acute tubular injury will not become urine because of a liter the pulmonary capillaries cannot hold. The campaign suggests guiding resuscitation to decrease an elevated lactate, and it says to interpret lactate with the clinical context. A falling lactate next to wet lungs is not an indication. The initial mean arterial pressure target in septic shock on vasopressors is 65 mm Hg.',
      algorithm: [
        'Name the indication in one sentence. “The urine,” “the lactate is already falling,” or “the chart says sepsis” is not yet an indication.',
        'If this is the first 3 hours of sepsis-induced hypoperfusion or septic shock, and the patient will tolerate it, the suggested volume is at least 30 mL/kg of intravenous crystalloid.',
        'Confirm the heart and lungs can take it. Use the tolerance guide.',
        'For septic shock on vasopressors, the initial mean arterial pressure target is 65 mm Hg. The order set sets the rate.',
        'If perfusion does not improve and the oxygen requirement rises, stop. The next liter is the wrong drug.',
      ],
      table: {
        caption: 'Reasons that are not an indication',
        headers: ['You heard', 'Ask instead'],
        rows: [
          ['The urine output is low', 'Tubular injury, obstruction, or real hypovolemia?'],
          ['The lactate was high', 'Is it falling, and is volume the missing piece?'],
          ['The chart says sepsis', 'Is there hypoperfusion now, and is the tank empty?'],
          ['The pressure looks low', 'The initial septic-shock target is 65 mm Hg. Is the patient below it?'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Cross-cover. The note says give a liter for urine output. The patient is on a stable norepinephrine dose, the lungs are wet, and the lactate is already falling.`,
        },
        {
          heading: 'Pathophysiology',
          body: `A liter given for oliguria in tubular injury expands the interstitium. It does not restart tubular function. The 30 mL/kg suggestion has already either been given or been stopped for intolerance. A falling lactate is the direction the lactate suggestion asked for.`,
        },
        {
          heading: 'First actions',
          body: `Do not hang the liter. Write the reason: mean arterial pressure is already above the 65 mm Hg initial target, the lactate is falling, and the lungs are wet.`,
        },
        {
          heading: 'The error',
          body: `Fluid for urine output in tubular injury. Fluid for a lactate that is already falling. A night-float liter because the day team did not say no.`,
        },
        {
          heading: 'Who to call',
          body: `Call if the lactate is rising and the exam disagrees with the blood pressure. The vasopressor rate is the order set.`,
        },
      ],
      caseStem:
        'Mean arterial pressure 68 mm Hg on norepinephrine, lactate 3.2 mmol/L down from 5 mmol/L, urine 10 mL/h, diffuse B lines, soft abdomen. The cross-cover note says “give a liter for urine output.”',
      caseMove:
        'Do not give it. The initial target is 65 mm Hg and the pressure is already 68. The lactate is falling. The lungs are wet. The urine is the kidney injury. If the mean arterial pressure were below 65 mm Hg, the lungs were dry, and this were the first 3 hours of sepsis-induced hypoperfusion, at least 30 mL/kg would be the suggestion.',
      questions: [
        {
          prompt: 'Which sentence is an indication for the suggested crystalloid volume?',
          choices: [
            'Sepsis-induced hypoperfusion or septic shock, within the first 3 hours, dry lungs, and a right ventricle that is not failing: at least 30 mL/kg.',
            'Oliguria from tubular injury with pulmonary edema.',
            'A sepsis label and a normal exam on day 4.',
            'A standing order.',
          ],
          answer: 'A',
          why: 'Weak recommendation, low-quality evidence, for that phase and that patient. The other three are habits.',
        },
        {
          prompt: 'After a bolus, perfusion is unchanged and the oxygen requirement rose. You should:',
          choices: [
            'Stop. The next liter is the wrong drug.',
            'Repeat until the urine picks up.',
            'Switch to albumin and continue the same plan without reassessment.',
            'Ignore the oxygen.',
          ],
          answer: 'A',
          why: 'A failed test is information. Albumin after large volumes of crystalloid is a separate suggestion, not a reason to ignore rising oxygen.',
        },
        {
          prompt: 'A falling lactate, a mean arterial pressure of 68 mm Hg, and wet lungs mean:',
          choices: [
            'You do not need a bolus for the lactate. The initial target of 65 mm Hg is already met.',
            'You must give fluid until the lactate is normal.',
            'The patient is hypovolemic by definition.',
            'Dialysis is mandatory tonight.',
          ],
          answer: 'A',
          why: 'Guide resuscitation to decrease lactate, and interpret it in context. Wet lungs are a reason to stop. The initial mean arterial pressure target is 65 mm Hg, strong recommendation, moderate-quality evidence.',
        },
      ],
      pearls: [
        'One sentence indication, or no liter.',
        'At least 30 mL/kg in the first 3 hours is the sepsis suggestion for a tolerant patient.',
        'Write the “no” in the chart. Habits fill silence.',
      ],
      pitfalls: [
        'Fluid for urine output in tubular injury.',
        'Fluid for a lactate that is already falling.',
        'A night-float liter because nobody wrote the reason to stop.',
      ],
      related: [
        { href: '/topics/fluid-resuscitation/responsiveness-and-tolerance', label: 'Responsiveness and tolerance' },
        { href: '/topics/shock-hemodynamics/perfusion-not-the-blood-pressure', label: 'Perfusion, not the blood pressure' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
      ],
    },
  ),
]
