import { teachingLesson } from '../teaching-page'

export const akiLessons = [
  teachingLesson(
    'hypernatremia-and-free-water',
    'Hypernatremia',
    'A water deficit, ongoing losses, or salt gain. Replace free water by the route that works.',
    1,
    {
      bedside:
        'Hypernatremia is a water deficit, ongoing water loss, or salt gain. Replace free water through the gut when the gut works, and intravenously when it does not. A rough deficit, in liters, is the body-water fraction times weight in kilograms times (sodium divided by 140, minus 1). Use 0.5 for many women and 0.6 for many men. Do not lower a chronic elevation faster than 10 mEq/L in 24 hours. Stop a standing saline infusion that is adding salt. Central diabetes insipidus is treated with desmopressin. The usual adult daily dose is 2 to 4 mcg intravenously or subcutaneously, often split into two doses. The order set sets each dose.',
      rounds:
        '“Sodium 156, feeds held, saline still running. The saline stops. Free water goes down the feeding tube. The deficit uses 0.6 times weight because this patient is a man. We are not dropping a chronic number faster than 10 mEq/L today.”',
      mechanism:
        'The sodium concentration is a ratio of salt to water. Water lost from the skin, the kidney, or the gut, and not replaced, raises the ratio. Salt added as saline raises it too. Cells that have lived with a high sodium for days shrink if the number falls too fast. A rough body-water fraction is 0.5 of weight for many women and 0.6 for many men, which is why the deficit is an estimate and not a prescription. Diabetes insipidus keeps the urine dilute, so the deficit returns until the water loss is stopped. Desmopressin replaces antidiuretic hormone in central diabetes insipidus. It does not fix a kidney that cannot respond.',
      algorithm: [
        'Separate a water deficit, ongoing losses, and salt gain.',
        'Stop saline that has no volume job.',
        'Give free water by mouth or feeding tube if the gut works. Use the intravenous route if it does not.',
        'Estimate the deficit as 0.5 or 0.6 times weight in kilograms times (sodium / 140 minus 1). Do not lower a chronic elevation faster than 10 mEq/L in 24 hours.',
        'If the urine stays dilute and the sodium keeps rising, give desmopressin for central diabetes insipidus. The usual adult daily dose is 2 to 4 mcg intravenously or subcutaneously, often in two doses. The order set sets the next dose.',
      ],
      table: {
        caption: 'Which water problem this is',
        headers: ['Pattern', 'What happened', 'The replacement'],
        rows: [
          ['Deficit', 'Losses were not replaced', 'Free water, no faster than 10 mEq/L in 24 hours if chronic'],
          ['Ongoing losses', 'The losses are still happening', 'Replace what is still being lost, and the deficit'],
          ['Salt gain', 'Sodium was added', 'Stop the salt'],
          ['Central diabetes insipidus', 'Dilute urine and a rising sodium', 'Desmopressin, usually 2 to 4 mcg daily, IV or subcutaneous'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Thirst, a rising sodium, or a patient who cannot reach water. The defining finding is a high sodium from too little water or too much salt. Enormous dilute urine means the loss is still happening.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Water leaving the body without replacement concentrates the sodium. Brain cells adapt over days. A rapid fall then swells them. The deficit formula uses a body-water fraction of about half to three-fifths of weight, so the liter total is a starting estimate.`,
        },
        {
          heading: 'First actions',
          body: `Stop unneeded saline. Give free water enterally if the gut works. Use 0.5 times weight for many women and 0.6 for many men in the deficit, times (sodium divided by 140, minus 1). Limit a chronic correction to 10 mEq/L in 24 hours. For central diabetes insipidus, give desmopressin, usually 2 to 4 mcg daily intravenously or subcutaneously, often in two doses.`,
        },
        {
          heading: 'The error',
          body: `More saline in a patient who cannot drink. Correcting a week-long sodium to normal overnight. Desmopressin for a kidney that cannot respond to it, without stopping the lithium or the other cause.`,
        },
        {
          heading: 'Who to call',
          body: `Call the intensivist if the sodium is rising despite matched water replacement, because the urine losses may need a hormone or a change in the fluid.`,
        },
      ],
      caseStem:
        'An intubated man has a sodium of 158 that has climbed over four days. A saline infusion has been running. Tube feeds were held. He is not in shock. Urine output is modest.',
      caseMove:
        'Stop the saline. Restart water through the feeding tube if the gut may be used. Estimate the deficit with 0.6 times his weight. Do not plan a fall faster than 10 mEq/L in 24 hours.',
      questions: [
        {
          prompt:
            'A man who is not in shock has a sodium of 158 and a running saline infusion. Feeds are allowed. The first fluid move is:',
          choices: [
            'Stop the saline and replace free water through the gut.',
            'Increase the saline rate.',
            'Desmopressin for every high sodium.',
            'Drop the sodium to 140 by morning.',
          ],
          answer: 'A',
          why: 'Salt gain and a water deficit are treated by stopping the salt and replacing water. The gut is the route when it works.',
        },
        {
          prompt: 'Which deficit estimate matches a man?',
          choices: [
            '0.6 times weight in kilograms times (sodium divided by 140, minus 1).',
            '0.5 times weight for every man.',
            'The serum sodium alone, in liters.',
            'A fixed 3 liters for every patient.',
          ],
          answer: 'A',
          why: 'The rough body-water fraction is 0.6 for many men and 0.5 for many women. The result is an estimate.',
        },
        {
          prompt: 'The sodium has been high for four days. How fast do you lower it?',
          choices: [
            'No faster than 10 mEq/L in 24 hours.',
            'To normal by the next laboratory draw.',
            '1 mEq/L per hour until it is 140.',
            'Only with saline.',
          ],
          answer: 'A',
          why: 'A chronic elevation is limited to about 10 mEq/L in 24 hours. Faster correction risks cerebral edema.',
        },
      ],
      pearls: [
        'Say deficit, ongoing loss, or salt gain before the fluid name.',
        'Desmopressin, usually 2 to 4 mcg daily, is for central diabetes insipidus, not for every high sodium.',
        'The order set sets how often desmopressin is repeated.',
      ],
      pitfalls: [
        'A standing saline infusion in a patient with no water access.',
        'An overnight correction of a chronic sodium.',
        'Treating the deficit formula as an exact liter order.',
      ],
      related: [
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/fluid-resuscitation/maintenance-fluid', label: 'Maintenance fluid' },
        { href: '/topics/aki-and-electrolytes/sodium-not-seizing', label: 'Sodium, not seizing' },
      ],
    },
  ),
  teachingLesson(
    'hypokalemia-and-hypomagnesemia',
    'Hypokalemia',
    'Replace what is still being lost. Magnesium and potassium often fall together.',
    2,
    {
      bedside:
        'Potassium that was replaced and is low again is still being lost, or the magnesium is low. Replace both. The ECG and muscle weakness set the urgency. For torsades or severe depletion, magnesium sulfate 1 to 2 g intravenously is the usual dose. The order set sets the infusion time. When the potassium is above 2.5 mEq/L, the usual replacement rate does not exceed 10 mEq per hour. A faster rate is for severe depletion and needs monitoring. The order set sets that rate. Do not push a concentrated dose through a peripheral vein.',
      rounds:
        '“Potassium 2.9 again after yesterday’s replacement. Magnesium is 1.3. The diuretic is still on. We are giving magnesium sulfate 2 g and replacing potassium at 10 mEq per hour, because the level is above 2.5 and the ECG is unchanged.”',
      mechanism:
        'Potassium given to a patient who is still wasting it from a diuretic or from diarrhea leaves as fast as it arrives. A low magnesium keeps the distal tubule secreting potassium, so the serum number falls again. The heart and the respiratory muscles care about the level when it is low enough to change the ECG or the strength. A concentrated infusion injures a peripheral vein. When the potassium is above 2.5 mEq/L, the usual rate does not exceed 10 mEq per hour. Severe depletion can justify a faster rate, with monitoring, at the rate the order set allows.',
      algorithm: [
        'Ask whether potassium is still being lost. Replace the deficit and the ongoing loss.',
        'Check magnesium. If it is low, give magnesium sulfate. For torsades or severe depletion, 1 to 2 g intravenously. The order set sets the infusion time.',
        'Let the ECG and weakness set the urgency.',
        'Use the order set for the potassium rate. When the potassium is above 2.5 mEq/L, the usual rate does not exceed 10 mEq per hour.',
        'Stop a diuretic that no longer has a job. On a ventilator, weakness belongs in the weaning differential.',
      ],
      table: {
        caption: 'What to replace',
        headers: ['Finding', 'Action', 'Dose'],
        rows: [
          ['Potassium low again', 'Replace the loss, not only the last number', 'The order set sets the hourly rate'],
          ['Potassium above 2.5 mEq/L', 'Do not concentrate a peripheral infusion', 'Usual rate no more than 10 mEq per hour'],
          ['Low magnesium or torsades', 'Give magnesium with the potassium', 'Magnesium sulfate 1 to 2 g IV'],
          ['Failed breathing trial and weakness', 'Treat the electrolytes', 'Not a lung explanation alone'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A low potassium, weakness, or an ECG that is changing. The defining finding of a failed replacement is the same low number the next day while losses continue.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The kidney secretes potassium when magnesium is low and when a loop diuretic is on. Muscle, including the diaphragm, needs both ions. A peripheral vein is injured by a fast potassium infusion, which is why the hourly cap exists.`,
        },
        {
          heading: 'First actions',
          body: `Check magnesium and replace it. Give magnesium sulfate 1 to 2 g intravenously for torsades or severe depletion. Replace potassium at the order-set rate. When the level is above 2.5 mEq/L, the usual rate does not exceed 10 mEq per hour. Stop the loss you can stop.`,
        },
        {
          heading: 'The error',
          body: `The same 10 mEq written every day while the diuretic continues and the magnesium is never checked. A rapid peripheral push. Calling a failed weaning trial purely pulmonary when the patient is weak.`,
        },
        {
          heading: 'Who to call',
          body: `Call for a central line and a monitored faster rate if the ECG is unstable and 10 mEq per hour cannot keep up.`,
        },
      ],
      caseStem:
        'A patient on a loop diuretic has a potassium of 2.8 that was replaced yesterday and is low again. Magnesium was not checked. She failed a breathing trial. The ECG is normal. The team is discussing only the lung.',
      caseMove:
        'Check magnesium and replace it with magnesium sulfate if it is low, 1 to 2 g intravenously when depletion is severe. Replace potassium at the usual rate of no more than 10 mEq per hour while the level is above 2.5. Put weakness on the weaning differential.',
      questions: [
        {
          prompt: 'Potassium was replaced and is 2.8 again the next morning. The diuretic is still running. What did you miss?',
          choices: [
            'Ongoing losses, and often a low magnesium that needs magnesium sulfate.',
            'That one replacement lasts a week.',
            'That a normal ECG forbids any replacement.',
            'That the ventilator sets the potassium.',
          ],
          answer: 'A',
          why: 'A deficit returns if the loss continues. Magnesium depletion keeps the kidney wasting potassium. Severe depletion is treated with magnesium sulfate 1 to 2 g intravenously.',
        },
        {
          prompt: 'The ECG is stable and the only line is peripheral. The potassium infusion rate is:',
          choices: [
            'The usual rate, no more than 10 mEq per hour, because the potassium is above 2.5. The order set sets a faster monitored rate only for severe depletion.',
            '40 mEq as a push.',
            'Whatever finishes the bag in ten minutes.',
            'No replacement until the patient arrests.',
          ],
          answer: 'A',
          why: 'When the potassium is above 2.5 mEq/L, the usual rate does not exceed 10 mEq per hour. A faster rate is for severe depletion, with monitoring, and the order set sets it. Do not push a concentrated dose through a peripheral vein.',
        },
        {
          prompt: 'A ventilated patient will not wean. Potassium is 2.8 and magnesium is low. What is true?',
          choices: [
            'Weakness belongs in the differential, and both electrolytes are replaced.',
            'Electrolytes cannot affect a breathing trial.',
            'Only the lung can explain a failed trial.',
            'Paralyze the patient to rest the muscles.',
          ],
          answer: 'A',
          why: 'Respiratory muscles need potassium and magnesium. The lung is not the only reason a trial fails.',
        },
      ],
      pearls: [
        'Say whether the potassium is still being lost.',
        'Magnesium sulfate 1 to 2 g is the torsades and severe-depletion dose.',
        'When potassium is above 2.5 mEq/L, the usual rate is no more than 10 mEq per hour.',
      ],
      pitfalls: [
        'Repeating potassium while the diuretic continues and magnesium is ignored.',
        'A concentrated peripheral push.',
        'A failed weaning trial blamed only on the lung.',
      ],
      related: [
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/respiratory-failure/weaning-and-extubation', label: 'Weaning' },
        { href: '/topics/nutrition', label: 'Nutrition' },
      ],
    },
  ),
  teachingLesson(
    'sodium-not-seizing',
    'Sodium, not seizing',
    'An awake patient is not treated with the seizure bolus. High-risk correction stops at 8 mEq/L in a day.',
    3,
    {
      bedside:
        'If the patient is awake and not severely symptomatic, do not give the seizure dose of hypertonic saline. That dose, from the US expert panel, is 100 mL of 3 percent saline over 10 minutes, repeated if seizures continue. The European guideline uses 150 mL over 20 minutes. An awake patient gets neither. For an awake patient, use the volume exam. A dry patient needs salt and volume. An edematous patient needs water restriction, not a salt bolus. When the risk of osmotic demyelination is high, do not raise the sodium more than 8 mEq/L in 24 hours. The European limit for moderate or profound hyponatremia is 10 mmol/L in the first 24 hours and 8 mmol/L in every 24 hours after that. Glucose lowers the measured sodium by about 1.6 mEq/L for each 100 mg/dL the glucose sits above 100. Some clinicians use 2.4 instead of 1.6.',
      rounds:
        '“Sodium 122 for three days, awake, heart failure, no seizure. No 100 mL bolus. Fluid restriction. The ceiling is 8 mEq/L today because this patient is high risk. Glucose is 400, so part of the measured sodium is the glucose shift, about 1.6 per 100 above 100.”',
      mechanism:
        'Brain cells adapt to a sodium that has been low for days. A rapid rise then shrinks them, which is osmotic demyelination. Alcohol use, malnutrition, liver disease, and a very low sodium raise that risk, so the rise is held to 8 mEq/L in 24 hours. Seizures are a different emergency: 100 mL of 3 percent saline over 10 minutes pulls water out of the brain now, and it is the wrong tool for an awake patient. Volume status names the cause. A dry patient has lost salt and water. An edematous patient has too much water for the circulation. Hyperglycemia pulls water out of cells and dilutes the measured sodium. The traditional correction is 1.6 mEq/L for each 100 mg/dL of glucose above 100. A later estimate is 2.4.',
      algorithm: [
        'If the patient is seizing, give 100 mL of 3 percent saline over 10 minutes and reassess. That is not the plan for an awake patient.',
        'For an awake patient, use the volume exam. Dry patients need volume. Edematous patients need restriction.',
        'In a high-risk patient, do not raise the sodium more than 8 mEq/L in 24 hours. If the rise is already past that, stop and ask for desmopressin and free water from the order set.',
        'If the glucose is high, add about 1.6 mEq/L to the measured sodium for each 100 mg/dL of glucose above 100 before you interpret the number. Some use 2.4.',
        'Do not correct an awake chronic patient to normal overnight.',
      ],
      table: {
        caption: 'The sodium you are not rushing',
        headers: ['Clue', 'Think', 'Action'],
        rows: [
          ['Seizing', 'Severe symptoms', '100 mL of 3 percent saline over 10 minutes'],
          ['Awake, high risk, chronic', 'Osmotic demyelination risk', 'No more than 8 mEq/L in 24 hours'],
          ['Dry', 'Salt and water loss', 'Volume, not restriction alone'],
          ['Edematous', 'Too much water', 'Restriction, not a salt bolus'],
          ['Glucose 100 above 100', 'Diluted measurement', 'Add about 1.6 mEq/L, or 2.4 if that factor is the one in use'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A low sodium in a patient who is awake. The defining finding of the non-emergency is the absence of seizures or other severe neurologic symptoms. The defining finding of the emergency, which this awake patient does not have, is a seizure.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Chronic hyponatremia lets brain cells shed solute. A fast correction then dehydrates them. High-risk patients are held to an 8 mEq/L rise in 24 hours. Glucose shifts water and changes the measured sodium without a matching change in body sodium.`,
        },
        {
          heading: 'First actions',
          body: `Confirm the patient is not seizing. Do not give 100 mL of 3 percent saline. Choose restriction or volume from the exam. Cap a high-risk correction at 8 mEq/L in 24 hours. Correct the measured sodium for glucose by about 1.6 mEq/L per 100 mg/dL above 100.`,
        },
        {
          heading: 'The error',
          body: `The seizure bolus in an awake patient. A plan to reach 140 by morning. Ignoring a glucose of 400. Fluid restriction as the only act in a dry patient.`,
        },
        {
          heading: 'Who to call',
          body: `Call the intensivist if the sodium is already rising faster than 8 mEq/L in a high-risk patient, because the overshoot needs desmopressin and free water.`,
        },
      ],
      caseStem:
        'A patient with heart failure has a sodium of 121 that has been low for days. She is awake and has not seized. Glucose is 100. Someone orders 100 mL of 3 percent saline and a goal of a normal sodium by morning. She drinks alcohol heavily and eats poorly.',
      caseMove:
        'Do not give the 100 mL bolus. Restrict water. Do not plan a rise above 8 mEq/L in 24 hours. She is high risk for osmotic demyelination.',
      questions: [
        {
          prompt:
            'Awake, sodium 121 for several days, no seizure, heavy alcohol use. Someone orders 100 mL of 3 percent saline. You should:',
          choices: [
            'Do not give that bolus. Limit the rise to 8 mEq/L in 24 hours.',
            'Give the 100 mL and aim for a normal sodium by morning.',
            'Give 100 mL every 10 minutes until the sodium is 140.',
            'Ignore the chronicity.',
          ],
          answer: 'A',
          why: 'The 100 mL dose over 10 minutes is for seizures. An awake high-risk patient is limited to 8 mEq/L in 24 hours.',
        },
        {
          prompt: 'Heart failure, edema, awake, sodium 124. The fluid plan is:',
          choices: [
            'Restrict water. Do not give a salt bolus for the number.',
            '100 mL of 3 percent saline now.',
            'A large saline bolus because every low sodium is hypovolemia.',
            'Correct to 140 in six hours.',
          ],
          answer: 'A',
          why: 'Edema means too much water for the circulation. The seizure bolus is for severe symptoms.',
        },
        {
          prompt: 'Glucose is 500 mg/dL and the measured sodium is 124. Using the traditional factor, the sodium is higher than it looks by about:',
          choices: [
            '1.6 mEq/L for each 100 mg/dL of glucose above 100, so about 6 mEq/L.',
            'Nothing. Glucose does not change the measured sodium.',
            '10 mEq/L for every 100 mg/dL of glucose.',
            'The entire gap between 124 and 140, regardless of glucose.',
          ],
          answer: 'A',
          why: 'The traditional correction is 1.6 mEq/L per 100 mg/dL above 100. Glucose of 500 is 400 above 100, which is about 6 mEq/L. Some clinicians use 2.4 instead.',
        },
      ],
      pearls: [
        'Ask how long the sodium has been low, and whether the patient is seizing.',
        'High-risk correction stops at 8 mEq/L in 24 hours.',
        'The traditional glucose factor is 1.6. Some use 2.4.',
      ],
      pitfalls: [
        'A 100 mL bolus in an awake patient.',
        'Correcting to normal overnight.',
        'Reading a sodium of 124 at a glucose of 500 as the true sodium.',
      ],
      related: [
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/aki-and-electrolytes/hypernatremia-and-free-water', label: 'Hypernatremia' },
        { href: '/topics/endocrine-emergencies', label: 'Endocrine Emergencies' },
      ],
    },
  ),
  teachingLesson(
    'obstruction-and-the-bland-sediment',
    'Obstruction',
    'A full bladder is reversible. Stage the injury with creatinine and urine output.',
    4,
    {
      bedside:
        'Empty the bladder before you call the kidney dead. Stage the injury with KDIGO. Stage 1 is a creatinine 1.5 to 1.9 times baseline, or a rise of at least 0.3 mg/dL, or urine output under 0.5 mL/kg/h for 6 to 12 hours. Stage 2 is creatinine 2.0 to 2.9 times baseline, or urine output under 0.5 mL/kg/h for at least 12 hours. Stage 3 is creatinine at least 3 times baseline, creatinine at least 4.0 mg/dL, renal replacement, urine output under 0.3 mL/kg/h for at least 24 hours, or anuria for at least 12 hours. Creatinine enters the definition with a rise of at least 0.3 mg/dL within 48 hours, or a rise to at least 1.5 times baseline within 7 days. A fractional excretion of sodium under 1 percent suggests a prerenal state only when the patient is not on a diuretic. One urine electrolyte is not the diagnosis.',
      rounds:
        '“No urine for 14 hours, about 0.2 mL/kg/h, bladder not scanned. That urine output is stage 3 if it lasts 24 hours, and it is obstruction until the bladder is empty. Lungs are wet. No bolus. The sediment is bland. He is on a loop diuretic, so a fractional excretion under 1 percent would not prove a prerenal kidney.”',
      mechanism:
        'Urine that cannot leave raises tubular pressure until filtration stops. A Foley, a kinked tube, or a blocked ureter is that lesion, and fluid will not drain it. Creatinine lags the fall in filtration. Urine output does not, which is why KDIGO uses both. Muddy brown casts fit tubular injury. Red-cell casts fit glomerular inflammation. White-cell casts fit interstitial inflammation. A bland sediment does not by itself clear a vasculitis story. The fractional excretion of sodium is urine sodium times plasma creatinine, divided by plasma sodium times urine creatinine, times 100. Below 1 percent fits a sodium-avid kidney, and a diuretic breaks that reading.',
      algorithm: [
        'Scan and drain a full bladder before you give a liter or call the kidney dead.',
        'Stage with KDIGO creatinine and urine-output rows. Creatinine of at least 0.3 mg/dL within 48 hours, or 1.5 times baseline, is the creatinine entry into stage 1.',
        'Read the sediment. Red-cell casts or a vasculitis story is a call to nephrology, not more fluid.',
        'Do not treat a fractional excretion under 1 percent as proof of a prerenal state if a diuretic is on.',
        'Do not give liters to open the kidney when the bladder is full or the lungs are wet.',
      ],
      table: {
        caption: 'KDIGO stage',
        headers: ['Stage', 'Creatinine', 'Urine output'],
        rows: [
          ['1', '1.5 to 1.9 times baseline, or a rise of at least 0.3 mg/dL', 'Under 0.5 mL/kg/h for 6 to 12 hours'],
          ['2', '2.0 to 2.9 times baseline', 'Under 0.5 mL/kg/h for at least 12 hours'],
          ['3', 'At least 3 times baseline, at least 4.0 mg/dL, or renal replacement', 'Under 0.3 mL/kg/h for at least 24 hours, or anuria for at least 12 hours'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Urine output has fallen or creatinine has jumped. The defining finding of obstruction is a full bladder or hydronephrosis. The defining finding of stage 2 by urine output is less than 0.5 mL/kg/h for at least 12 hours.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Back-pressure stops filtration. Creatinine rises later. A diuretic makes the fractional excretion of sodium unreadable as a prerenal test. An inflamed filter needs a specialist, not a bolus into wet lungs.`,
        },
        {
          heading: 'First actions',
          body: `Scan the bladder and drain it if it is full. Stage the injury with the KDIGO table. Send a sediment if the story could be glomerular. Stop a nephrotoxin you can name. Do not bolus a wet patient to open the kidney.`,
        },
        {
          heading: 'The error',
          body: `Liters for anuria before anyone checks the bladder. Calling stage 3 tubular necrosis because the creatinine doubled, without the urine output or the bladder. Trusting a fractional excretion under 1 percent in a patient on furosemide.`,
        },
        {
          heading: 'Who to call',
          body: `Call urology if the kidney is blocked and a Foley will not relieve it, and call nephrology if the sediment and the story are glomerular.`,
        },
      ],
      caseStem:
        'Urine output is 10 mL/h for 14 hours in an 80 kg patient. Nobody has scanned the bladder. The lungs are wet. A bolus is proposed. He takes furosemide. The sediment has not been sent.',
      caseMove:
        'Scan and drain the bladder first. Output of about 0.1 mL/kg/h for 14 hours is already past the stage 2 urine-output row and is heading toward stage 3 if it continues. Do not give a liter to wet lungs. Do not read a fractional excretion of sodium while furosemide is on.',
      questions: [
        {
          prompt:
            'Urine output has been under 0.5 mL/kg/h for 14 hours. Creatinine is 1.3 times baseline. The KDIGO urine-output stage is:',
          choices: [
            'Stage 2. Under 0.5 mL/kg/h for at least 12 hours is stage 2.',
            'No injury, because creatinine has not tripled.',
            'Stage 3, because any oliguria is stage 3.',
            'Stage 1, because 14 hours is still inside 6 to 12 hours.',
          ],
          answer: 'A',
          why: 'Stage 2 urine output is under 0.5 mL/kg/h for at least 12 hours. Stage 1 is 6 to 12 hours. Stage 3 urine output is under 0.3 mL/kg/h for at least 24 hours, or anuria for at least 12 hours.',
        },
        {
          prompt: 'Urine output has stopped and the lungs are wet. What do you do before a bolus?',
          choices: [
            'Scan and drain the bladder.',
            'Give a liter to open the kidney.',
            'Start dialysis for the missing urine alone.',
            'Trust a fractional excretion of sodium while a loop diuretic is infusing.',
          ],
          answer: 'A',
          why: 'A full bladder is reversible. Fluid does not drain it, and wet lungs do not need the liter. A diuretic invalidates the fractional excretion cutoff of 1 percent.',
        },
        {
          prompt: 'The sediment has red-cell casts and the story fits vasculitis. The next call is:',
          choices: [
            'Nephrology. Not another liter.',
            'More crystalloid until the creatinine falls.',
            'Reassurance, because the bladder was empty.',
            'A standing diuretic with no exam.',
          ],
          answer: 'A',
          why: 'Red-cell casts and a vasculitis story are glomerular inflammation. That is not treated with volume.',
        },
      ],
      pearls: [
        'A kinked Foley is still obstruction.',
        'Stage from the worse of the creatinine row and the urine-output row.',
        'Fractional excretion of sodium under 1 percent is not proof while a diuretic is on.',
      ],
      pitfalls: [
        'Liters for anuria before a bladder scan.',
        'Staging from creatinine alone when the urine output already meets a higher stage.',
        'Another contrast load you do not need.',
      ],
      related: [
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/pocus', label: 'POCUS' },
        { href: '/topics/aki-and-electrolytes/when-to-start-renal-replacement', label: 'Renal replacement' },
      ],
    },
  ),
  teachingLesson(
    'when-to-start-renal-replacement',
    'Renal replacement',
    'A refractory emergency starts dialysis. A creatinine number does not.',
    5,
    {
      bedside:
        'Start renal replacement for a refractory emergency: acid you cannot ventilate away, hyperkalemia you cannot shift, volume you cannot move with diuretics, a uremic complication such as pericarditis or encephalopathy, or a selected intoxication. A creatinine number is not an indication. If the QRS is wide, give calcium gluconate 1 g intravenously before a binder, and shift with 10 units of regular insulin intravenously plus 25 g of dextrose when the glucose is not already high. Choose intermittent hemodialysis when the blood pressure can tolerate a fast shift. Choose continuous therapy when it cannot. Dialysis does not treat the cause.',
      rounds:
        '“Potassium 6.9, QRS wide, no urine, lungs wet. Calcium gluconate 1 g is in. Insulin 10 units is in with dextrose. This is a dialysis indication if the ECG stays wide, because the kidney will not clear it. Continuous therapy, because the pressure falls with any shift. Not for the creatinine.”',
      mechanism:
        'Dialysis replaces filtration for a while. It removes potassium, acid, some drugs, and volume. It does not heal tubules or open a blocked ureter. Accelerating the start in the absence of an emergency has not been shown to save lives, which is why a rising creatinine alone is a trajectory conversation. A fast treatment drops the pressure in a patient who cannot spare it. Calcium stabilizes the cardiac membrane within minutes and does not lower the potassium. Insulin shifts potassium into cells. Dextrose keeps the glucose up. A binder is too slow for a widening QRS.',
      algorithm: [
        'Name a refractory emergency or say this is a later conversation. The emergencies are acid, hyperkalemia, volume, uremia, and selected intoxications.',
        'Do not start for a creatinine alone.',
        'If the QRS is wide, give calcium gluconate 1 g intravenously. Give 10 units of regular insulin intravenously, with 25 g of dextrose if the glucose is not already high.',
        'Choose intermittent hemodialysis if the blood pressure tolerates a fast shift. Choose continuous therapy if it does not.',
        'Drain the bladder before you call oliguria a dialysis emergency. Say the cause. Dialysis does not treat it.',
      ],
      table: {
        caption: 'Why the machine is being asked for',
        headers: ['Situation', 'Decision', 'Not the decision'],
        rows: [
          ['Wide QRS from hyperkalemia', 'Calcium gluconate 1 g, then insulin 10 units, and dialysis if it will not clear', 'A binder as the only action'],
          ['Acid you cannot ventilate away', 'Renal replacement', 'A creatinine threshold'],
          ['Wet lungs, diuretic already failed', 'Renal replacement for volume', 'Another creatinine check'],
          ['Pressure falls with any fluid shift', 'Continuous therapy', 'The fastest intermittent run'],
          ['Creatinine rose, no emergency', 'Wait and treat the cause', 'Dialysis tonight for the number'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Oliguria, a rising creatinine, or a potassium and an ECG that are changing. The defining finding of an emergency start is a refractory threat: acid, potassium, volume, uremia, or a selected intoxication. The defining finding of a non-emergency is a creatinine change without one of those.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Filtration removes solute and water. It does not reverse the disease that stopped the kidney. Membrane stabilization is immediate and temporary. Insulin shifts potassium and can drop the glucose, which is why 25 g of dextrose goes with 10 units when the glucose is not high.`,
        },
        {
          heading: 'First actions',
          body: `If the QRS is wide, give calcium gluconate 1 g intravenously and 10 units of regular insulin with 25 g of dextrose when needed. Call for dialysis if the kidney will not clear a refractory emergency. Pick continuous therapy when the blood pressure will not tolerate a fast shift. Do not start for creatinine alone.`,
        },
        {
          heading: 'The error',
          body: `A binder alone for a wide QRS. Dialysis because the creatinine doubled while acid, potassium, and volume are controlled. A fast intermittent run in a patient on rising norepinephrine.`,
        },
        {
          heading: 'Who to call',
          body: `Call nephrology for the prescription and the timing when an emergency is present or the trajectory is becoming one, because the machine settings are theirs.`,
        },
      ],
      caseStem:
        'After septic shock the creatinine has doubled and urine output is low. Potassium is 4.8, the pH is 7.32 and stable on the ventilator, the lungs are acceptable, and there is no pericardial rub. Someone asks for dialysis tonight because of the creatinine. Blood pressure is normal.',
      caseMove:
        'Do not start tonight for the creatinine. There is no refractory acid, potassium, volume, or uremic complication. Treat the cause and watch the trajectory.',
      questions: [
        {
          prompt: 'Which patient needs renal replacement now?',
          choices: [
            'A wide QRS from hyperkalemia that the kidney will not clear, after calcium and insulin.',
            'Any doubling of creatinine with a normal ECG and controlled volume.',
            'A full bladder that has not been drained.',
            'A stable chronic creatinine with no new threat.',
          ],
          answer: 'A',
          why: 'The emergencies are refractory acid, hyperkalemia, volume, uremic complications, and selected intoxications. Calcium gluconate 1 g and 10 units of insulin come before a binder. Creatinine alone is not an indication.',
        },
        {
          prompt: 'Potassium is 7.0 and the QRS is wide. Glucose is 110 mg/dL. The immediate drugs are:',
          choices: [
            'Calcium gluconate 1 g intravenously, then 10 units of regular insulin with 25 g of dextrose.',
            'A potassium binder alone.',
            'Insulin without glucose, because the glucose is normal.',
            'No treatment until the morning laboratory redraw.',
          ],
          answer: 'A',
          why: 'Calcium stabilizes the membrane. Ten units of regular insulin shifts potassium. At a glucose of 110, 25 g of dextrose is given so the shift does not cause hypoglycemia.',
        },
        {
          prompt: 'Blood pressure falls whenever fluid is removed. Which modality fits?',
          choices: [
            'Continuous therapy, because a fast shift is not tolerated.',
            'The fastest intermittent treatment.',
            'No treatment, because the pressure is low and the potassium is 7 with a wide QRS.',
            'A prescription written from memory without nephrology.',
          ],
          answer: 'A',
          why: 'Continuous therapy removes solute and volume more slowly. The emergency indication still stands. The prescription is nephrology’s.',
        },
      ],
      pearls: [
        'Say the indication in one line before you ask for a machine.',
        'Calcium gluconate 1 g is for the wide QRS. It does not lower the potassium.',
        'Drain the bladder before you call oliguria a dialysis emergency.',
      ],
      pitfalls: [
        'Starting for a creatinine alone.',
        'A binder as the only treatment of a wide QRS.',
        'A fast treatment in a patient who loses pressure with every shift.',
      ],
      related: [
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/icu-procedures/dialysis-catheter', label: 'Dialysis catheter' },
        { href: '/topics/aki-and-electrolytes/obstruction-and-the-bland-sediment', label: 'Obstruction' },
      ],
    },
  ),
  teachingLesson(
    'calcium-magnesium-and-the-transfusion',
    'Calcium and transfusion',
    'Citrate binds ionized calcium. Replace it for symptoms, the ECG, or a massive transfusion.',
    6,
    {
      bedside:
        'Check ionized calcium when shock will not turn and when blood products are pouring in. Citrate in the preservative binds calcium. The European trauma guideline recommends keeping ionized calcium in the normal range during massive transfusion and correcting a low value with calcium chloride. It names no gram dose. A common protocol floor is an ionized calcium above 1.0 mmol/L. A common peripheral dose is calcium gluconate 1 to 2 g intravenously. Calcium chloride 1 g is the concentrated salt and goes through a central line. The order set sets the rate. Do not write a standing daily calcium for a normal ECG and no symptoms. A high calcium with polyuria gets saline only if the patient is dry and can tolerate the volume.',
      rounds:
        '“Massive transfusion, pressure still poor, ionized calcium 0.85. Calcium gluconate 2 g is going in through the existing line. We are aiming above 1.0 mmol/L. This is not the ward’s daily tablet. If the calcium were high and the lungs were wet, saline would wait.”',
      mechanism:
        'The heart and the vessels use ionized calcium. Citrate binds that fraction, so the total calcium can look less alarming than the ionized value during transfusion. A low ionized calcium worsens contractility and vascular tone. Gluconate can be given through a peripheral vein. Chloride is more concentrated and scleroses a peripheral vein, so 1 g of chloride is a central-line dose. A high calcium makes the kidney dump water. Saline helps only when the patient is actually volume-down.',
      algorithm: [
        'In refractory shock or a massive transfusion, check ionized calcium.',
        'A common floor during massive transfusion is above 1.0 mmol/L.',
        'Give calcium gluconate 1 to 2 g intravenously for symptoms, ECG changes, or a low ionized value. Give calcium chloride 1 g only through a central line.',
        'Do not continue a standing daily calcium when the ECG is normal and there are no symptoms.',
        'For hypercalcemia with polyuria, give saline only if the patient is dry enough to tolerate it.',
      ],
      table: {
        caption: 'Which calcium problem',
        headers: ['Setting', 'Action', 'Dose'],
        rows: [
          ['Massive transfusion, ionized calcium low', 'Replace the ionized fraction', 'Gluconate 1 to 2 g IV. A common floor is above 1.0 mmol/L'],
          ['Central line, concentrated salt needed', 'Calcium chloride', '1 g through the central line'],
          ['Normal ECG, no symptoms', 'No standing replacement', 'Stop the ward tablet if it has no job'],
          ['High calcium, dry, lungs clear', 'Saline if volume is tolerated', 'Not a bolus into wet lungs'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Shock that will not turn, or a massive transfusion. The defining finding is a low ionized calcium, tetany, or an ECG change. Polyuria with a high calcium is the opposite problem.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Citrate chelates ionized calcium. The myocardium needs that ionized fraction. Gluconate and chloride are not interchangeable by vein: chloride 1 g is a central-line dose.`,
        },
        {
          heading: 'First actions',
          body: `Check an ionized calcium. If it is low during transfusion, give calcium gluconate 1 to 2 g intravenously and recheck toward a floor above 1.0 mmol/L. Use calcium chloride 1 g only in a central line. Do not treat hypercalcemia with saline when the lungs are wet.`,
        },
        {
          heading: 'The error',
          body: `A massive transfusion with no ionized calcium checked. Calcium chloride through a small peripheral vein. A daily calcium tablet continued for no reason. Saline for hypercalcemia in pulmonary edema.`,
        },
        {
          heading: 'Who to call',
          body: `Call the clinician running the transfusion if the pressure stays down, because calcium is one part of bleeding resuscitation and not the whole of it.`,
        },
      ],
      caseStem:
        'During a massive transfusion the blood pressure stays low. Ionized calcium is 0.8 mmol/L. A daily oral calcium from the ward is still on the list. The only line is peripheral. The ECG is prolonged.',
      caseMove:
        'Give calcium gluconate 1 to 2 g intravenously through the peripheral line. Recheck toward an ionized calcium above 1.0 mmol/L. Do not push calcium chloride 1 g into that peripheral vein. The oral tablet is not the treatment.',
      questions: [
        {
          prompt: 'Why does a massive transfusion lower ionized calcium, and what is a common floor?',
          choices: [
            'Citrate binds it. A common floor during massive transfusion is above 1.0 mmol/L.',
            'Transfusion raises ionized calcium, so replacement is never needed.',
            'Only the total calcium matters.',
            'The floor is a normal total calcium on a chemistry panel.',
          ],
          answer: 'A',
          why: 'Citrate binds the ionized fraction the heart uses. Many transfusion pathways replete toward an ionized calcium above 1.0 mmol/L.',
        },
        {
          prompt: 'Ionized calcium is 0.8 mmol/L during transfusion. The only line is peripheral. You give:',
          choices: [
            'Calcium gluconate 1 to 2 g intravenously.',
            'Calcium chloride 1 g through that peripheral vein.',
            'The ward oral tablet only.',
            'No calcium, because the total calcium has not returned.',
          ],
          answer: 'A',
          why: 'Gluconate 1 to 2 g is the peripheral dose. Calcium chloride 1 g is given through a central line.',
        },
        {
          prompt: 'High calcium, polyuria, and wet lungs. When is saline appropriate?',
          choices: [
            'It is not, while the lungs are wet. Saline is for a dry patient who can tolerate the volume.',
            'Always, including pulmonary edema.',
            'As a standing order for every high calcium, without an exam.',
            'Together with calcium chloride.',
          ],
          answer: 'A',
          why: 'Saline treats hypercalcemia only when the patient is volume-down and can take the volume.',
        },
      ],
      pearls: [
        'Say ionized, not total, during a transfusion.',
        'Gluconate 1 to 2 g is peripheral. Chloride 1 g is central.',
        'A common massive-transfusion floor is an ionized calcium above 1.0 mmol/L.',
      ],
      pitfalls: [
        'No ionized calcium during a massive transfusion.',
        'Calcium chloride in a peripheral vein.',
        'Saline for hypercalcemia in a wet patient.',
      ],
      related: [
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/aki-and-electrolytes/hypokalemia-and-hypomagnesemia', label: 'Hypokalemia' },
      ],
    },
  ),
]
