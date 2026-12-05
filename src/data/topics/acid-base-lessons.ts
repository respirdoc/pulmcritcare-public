import { teachingLesson } from '../teaching-page'

export const acidBaseLessons = [
  teachingLesson(
    'a-gas-on-a-ventilated-patient',
    'A gas on the ventilator',
    'Read the minute ventilation, then Winter’s formula if the acidosis is metabolic.',
    1,
    {
      bedside:
        'On a ventilator, confirm the minute ventilation before you interpret the carbon dioxide. If the primary process is a metabolic acidosis, Winter’s formula gives the expected PaCO2: 1.5 times the bicarbonate, plus 8, plus or minus 2. A measured PaCO2 above that range is also a respiratory acidosis. In acute respiratory acidosis, pH falls about 0.08 and bicarbonate rises about 1 mEq/L for each 10 mm Hg rise in PaCO2. In chronic respiratory acidosis, bicarbonate rises about 3.5 mEq/L for each 10 mm Hg. After intubation for metabolic acidosis, replace the minute ventilation the patient was making. Permissive hypercapnia is the wrong trade when arrhythmia, right-heart failure, or high intracranial pressure will not tolerate the pH. Bicarbonate is not the opening move.',
      rounds:
        '“Bicarbonate 10. Winter’s expected PaCO2 is 1.5 times 10 plus 8, which is 23, plus or minus 2. The gas shows 40 because the rate is a resting rate. That is a second respiratory acidosis. I am raising the minute ventilation. Not a bicarbonate infusion as the plan.”',
      mechanism:
        'Arterial carbon dioxide falls when alveolar ventilation rises, and it rises when ventilation falls or dead space rises. A metabolic acidosis normally drives ventilation up. Winter’s formula is that expected PaCO2. If the ventilator does not deliver it, the pH falls further. Acute respiratory acidosis buffers with a small bicarbonate rise, about 1 mEq/L per 10 mm Hg of PaCO2, and the pH falls about 0.08. Over days the kidney raises bicarbonate by about 3.5 mEq/L per 10 mm Hg. An injured lung is sometimes ventilated with a lower minute ventilation on purpose. That trade is unsafe when a low pH is driving arrhythmia, failing the right ventricle, or raising intracranial pressure.',
      algorithm: [
        'Check rate, tidal volume, and whether the patient is receiving that minute ventilation.',
        'For a metabolic acidosis, expected PaCO2 = 1.5 × bicarbonate + 8 ± 2. Above that range, there is also a respiratory acidosis.',
        'Acute respiratory acidosis: pH down about 0.08 and bicarbonate up about 1 for each 10 mm Hg of PaCO2. Chronic: bicarbonate up about 3.5.',
        'After intubation for metabolic acidosis, match the patient’s previous minute ventilation.',
        'Do not accept permissive hypercapnia when the rhythm, the right heart, or intracranial pressure cannot tolerate the pH.',
      ],
      table: {
        caption: 'What the gas should show',
        headers: ['Process', 'Expected change', 'If it does not match'],
        rows: [
          ['Metabolic acidosis', 'PaCO2 = 1.5 × bicarbonate + 8 ± 2', 'A second respiratory disorder'],
          ['Acute respiratory acidosis', 'pH down 0.08 and bicarbonate up 1 per 10 mm Hg', 'A chronic or mixed process if the bicarbonate moved more'],
          ['Chronic respiratory acidosis', 'Bicarbonate up about 3.5 per 10 mm Hg', 'An acute worsening if the pH fell 0.08 instead'],
          ['Just intubated for metabolic acidosis', 'Replace the prior minute ventilation', 'A resting rate drops the pH'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A rising carbon dioxide or a falling pH on a ventilator. The defining finding of a missed metabolic compensation is a PaCO2 above Winter’s range. The defining finding of lost ventilation after intubation is a resting rate in a patient who had been breathing off a metabolic acid.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Carbon dioxide is ventilation and dead space. Winter’s formula is the ventilation a metabolic acidosis should produce. Acute buffering moves bicarbonate only about 1 mEq/L per 10 mm Hg. The kidney needs days to move it about 3.5.`,
        },
        {
          heading: 'First actions',
          body: `Say the minute ventilation. If bicarbonate is 10, expected PaCO2 is 23 ± 2. If the measured value is 40, raise the ventilation. Do not open with bicarbonate. Do not accept hypercapnia in a failing right heart, an arrhythmia, or high intracranial pressure.`,
        },
        {
          heading: 'The error',
          body: `A formula applied to a ventilator that is not delivering the ordered minute ventilation. A resting rate after intubating a profoundly acidemic patient. Bicarbonate as the whole plan while the rate is still too low.`,
        },
        {
          heading: 'Who to call',
          body: `Call the intensivist if you cannot ventilate the acidosis or the right heart is failing, because the minute ventilation and the circulation are one decision.`,
        },
      ],
      caseStem:
        'A patient with bicarbonate 12 is intubated for fatigue. The ventilator rate is 12 and the tidal volume is modest. The next gas shows pH 7.05 and PaCO2 40. Someone starts a bicarbonate infusion and a new toxin search.',
      caseMove:
        'Winter’s expected PaCO2 is 1.5 × 12 + 8 ± 2, about 26 ± 2. A PaCO2 of 40 is an added respiratory acidosis. Raise the minute ventilation to replace what the patient was doing. Bicarbonate is not the opening move.',
      questions: [
        {
          prompt: 'Bicarbonate is 10 mEq/L and PaCO2 is 40 mm Hg on the ventilator. Using Winter’s formula, this gas shows:',
          choices: [
            'A metabolic acidosis plus a respiratory acidosis. Expected PaCO2 is 23 ± 2, not 40.',
            'Appropriate compensation, because 40 is the normal PaCO2.',
            'A pure respiratory alkalosis.',
            'No disorder, because the bicarbonate is the only number that matters.',
          ],
          answer: 'A',
          why: 'Expected PaCO2 = 1.5 × 10 + 8 ± 2 = 23 ± 2. A measured PaCO2 of 40 is above that range, so ventilation is also failing.',
        },
        {
          prompt: 'Carbon dioxide rises on the ventilator. What do you confirm before you trust the formula?',
          choices: [
            'That minute ventilation is the rate and tidal volume you think the patient is receiving.',
            'Only the serum sodium.',
            'A new bicarbonate infusion as the first action.',
            'The diet order.',
          ],
          answer: 'A',
          why: 'The gas cannot be interpreted if the ventilator is not delivering the ventilation you assume. Obstruction, weakness, a low set rate, and dead space all raise carbon dioxide.',
        },
        {
          prompt: 'When is permissive hypercapnia the wrong trade?',
          choices: [
            'When arrhythmia, right-heart failure, or high intracranial pressure will not tolerate the low pH.',
            'In every injured lung, with no exceptions.',
            'Only when the sodium is low.',
            'Never. Carbon dioxide does not matter.',
          ],
          answer: 'A',
          why: 'A lung-protective rise in carbon dioxide is unsafe when the pH itself is causing harm. Acute respiratory acidosis drops pH about 0.08 for each 10 mm Hg rise in PaCO2.',
        },
      ],
      pearls: [
        'Say the minute ventilation before the carbon dioxide.',
        'Winter’s formula is 1.5 × bicarbonate + 8 ± 2.',
        'Acute bicarbonate change is about 1 per 10 mm Hg. Chronic is about 3.5.',
      ],
      pitfalls: [
        'A resting rate after intubating a metabolic acidosis.',
        'Calling PaCO2 40 “normal” when Winter’s expected value is in the 20s.',
        'Accepting hypercapnia in a failing right heart.',
      ],
      related: [
        { href: '/topics/acid-base-disorders', label: 'Acid-Base Disorders' },
        { href: '/topics/respiratory-failure/ventilator-waveforms', label: 'Ventilator waveforms' },
        { href: '/topics/respiratory-failure/hypercapnic-respiratory-failure-management', label: 'Hypercapnic failure' },
      ],
    },
  ),
  teachingLesson(
    'lactate-in-the-icu',
    'Lactate',
    'The company the number keeps is the diagnosis. Above 2 mmol/L is elevated.',
    2,
    {
      bedside:
        'A lactate above 2 mmol/L is elevated. Above 4 mmol/L marks higher risk and is not a diagnosis. Shock, gut ischemia, a seizure, a beta-agonist, metformin, and liver failure can all raise it. Read the trend next to the skin, the urine, and the pressure. After a seizure, repeat the lactate before you open a sepsis resuscitation in a patient who is warm and making urine. Do not give fluid for a falling lactate in wet lungs.',
      rounds:
        '“Lactate 6 after a seizure, now awake, warm, urine flowing. That number is elevated, and above 4 is a risk marker, not septic shock by itself. I am repeating it. No fluid bolus for the number. If the skin were mottled, this would be a perfusion problem.”',
      mechanism:
        'Lactate rises when production increases or clearance falls. Hypoperfusion and gut ischemia increase production and must not be missed. A seizure and beta-agonists raise it without shock, and the liver clears it, so liver failure slows the fall. A value above 2 mmol/L is above the usual reference range. A value above 4 mmol/L is associated with higher mortality and still does not name the cause. One number cannot separate those stories. The trend beside the exam can. Fluid into wet lungs does not treat a falling number.',
      algorithm: [
        'Call a lactate above 2 mmol/L elevated. Treat a value above 4 mmol/L as a risk marker, not a diagnosis.',
        'Name the company: shock, gut ischemia, seizure, beta-agonist, metformin, or liver failure.',
        'After a seizure, in a warm patient who is making urine, repeat the lactate before a sepsis fluid plan.',
        'Do not give fluid because a lactate is falling in a patient with wet lungs.',
        'If the skin is mottled or the urine has stopped, treat perfusion. The number alone is not a fluid prescription.',
      ],
      table: {
        caption: 'The company the lactate keeps',
        headers: ['Company', 'What you see', 'Action'],
        rows: [
          ['Above 2 mmol/L', 'Elevated', 'Find the cause. Do not treat the digit alone'],
          ['Above 4 mmol/L', 'Higher risk, not a diagnosis', 'The exam still decides'],
          ['Seizure, warm, making urine', 'A post-ictal rise', 'Repeat it before a sepsis bolus'],
          ['Mottled skin, no urine', 'Perfusion', 'Resuscitate the shock'],
          ['Falling number, wet lungs', 'The chase is over', 'Stop the fluid'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A lactate that is high. The defining finding of an elevated lactate is a value above 2 mmol/L. The defining finding of shock is the exam and the pressure, not the digit alone.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Anaerobic metabolism, a seizure, beta-agonists, and metformin raise lactate. The liver clears it. A threshold of 4 mmol/L tracks risk. It does not name sepsis, ischemia, or a toxin.`,
        },
        {
          heading: 'First actions',
          body: `Look at the skin, the urine, and the pressure. If the patient just seized and is perfusing, repeat the lactate. If the lungs are wet and the number is falling, stop fluid. If the patient is mottled, treat shock. Do not start bicarbonate for the lactate number.`,
        },
        {
          heading: 'The error',
          body: `A fluid bolus for a post-ictal lactate in a warm patient. More fluid for a falling lactate in wet lungs. Calling every value above 4 mmol/L septic shock.`,
        },
        {
          heading: 'Who to call',
          body: `Call surgery if the abdomen is the company and pain is out of proportion, because gut ischemia will not clear with a repeat laboratory draw.`,
        },
      ],
      caseStem:
        'After a generalized seizure the lactate is 7 mmol/L. The patient is warm, awake, and making urine. The lungs are clear. Someone orders a 30 mL/kg fluid bolus for the number and labels it septic shock.',
      caseMove:
        'The lactate is elevated, and above 4 mmol/L is a risk marker, not the diagnosis. The company is the seizure. Repeat the lactate. Do not start that fluid bolus for the number.',
      questions: [
        {
          prompt: 'Lactate is 5 mmol/L after a seizure. The patient is warm, awake, and making urine. You should:',
          choices: [
            'Repeat the lactate. Above 2 mmol/L is elevated, and above 4 is not itself septic shock.',
            'Give a large fluid bolus because every value above 4 mmol/L is septic shock.',
            'Start bicarbonate for the number.',
            'Ignore it, because lactate never rises after a seizure.',
          ],
          answer: 'A',
          why: 'A lactate above 2 mmol/L is elevated. Above 4 mmol/L marks risk and does not name the cause. A post-ictal rise in a perfusing patient is repeated, not resuscitated as shock.',
        },
        {
          prompt: 'The lactate is falling and the lungs are wetter. The fluid order is:',
          choices: [
            'Stop. Do not chase the number with more fluid.',
            'Another liter.',
            'Free water for blood pressure.',
            'A transfusion for the lactate.',
          ],
          answer: 'A',
          why: 'A falling lactate with intolerant lungs is the end of that fluid chase.',
        },
        {
          prompt: 'Which list matches the company a high lactate can keep?',
          choices: [
            'Shock, gut ischemia, seizure, a beta-agonist, metformin, or liver failure.',
            'Only sepsis.',
            'Only a laboratory error.',
            'Only a high bicarbonate.',
          ],
          answer: 'A',
          why: 'Production and clearance both change the number. The exam picks which one is in front of you.',
        },
      ],
      pearls: [
        'Above 2 mmol/L is elevated. Above 4 mmol/L is a risk marker.',
        'A seizure lactate in a well-perfused patient is not septic shock.',
        'Gut ischemia stays on the list when pain is out of proportion.',
      ],
      pitfalls: [
        'Fluid for a number that is already falling in wet lungs.',
        'A sepsis bundle for a post-ictal lactate.',
        'Bicarbonate aimed at the lactate digit.',
      ],
      related: [
        { href: '/topics/acid-base-disorders', label: 'Acid-Base Disorders' },
        { href: '/topics/shock-hemodynamics/perfusion-not-the-blood-pressure', label: 'Perfusion, not the blood pressure' },
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
      ],
    },
  ),
  teachingLesson(
    'metabolic-alkalosis',
    'Metabolic alkalosis',
    'Vomiting, diuretics, and contraction. Urine chloride below 20 mEq/L usually responds to chloride.',
    3,
    {
      bedside:
        'The usual ICU alkalosis is vomiting, a diuretic, or volume contraction. Urine chloride below 20 mEq/L points to a chloride-responsive alkalosis. Replace chloride and potassium. Expected PaCO2 rises about 0.7 mm Hg for each 1 mEq/L the bicarbonate sits above normal. If the measured PaCO2 is much higher, there is also a respiratory acidosis. A high bicarbonate can suppress the drive to breathe and fail a weaning trial. Acetazolamide 250 to 500 mg is for the volume-overloaded patient, not the dry one. The order set sets that dose.',
      rounds:
        '“Bicarbonate 36, urine chloride 12, on a loop diuretic, lungs clear, potassium 3.0. This should respond to chloride. Expected PaCO2 is about 0.7 times 12 above a normal bicarbonate of 24, which is about 8 mm Hg above 40. The weaning failure is the alkalosis until the lungs prove otherwise. No acetazolamide while he is dry.”',
      mechanism:
        'Losing acid from the stomach, losing chloride from a diuretic, or contracting the volume around a constant bicarbonate all raise the bicarbonate concentration. A urine chloride below 20 mEq/L means the kidney is conserving chloride, and saline plus potassium chloride can repair that state. A higher urine chloride means the kidney is being told to hold bicarbonate, and saline alone will not fix it. Ventilation falls as bicarbonate rises, about 0.7 mm Hg of PaCO2 per 1 mEq/L, which is enough to fail a breathing trial. Potassium and magnesium leave with the same losses. Acetazolamide makes the kidney waste bicarbonate and is a tool for the patient who cannot take more saline.',
      algorithm: [
        'Name vomiting, a diuretic, or volume contraction before a rare cause.',
        'Urine chloride below 20 mEq/L: replace chloride and potassium if the patient can take volume.',
        'Expected PaCO2 rises about 0.7 mm Hg per 1 mEq/L of bicarbonate above normal. A much higher PaCO2 is also a respiratory acidosis.',
        'If weaning fails, treat the alkalosis. Do not blame only the lung.',
        'Acetazolamide 250 to 500 mg is for volume overload. Do not give it as the first move in a dry patient.',
      ],
      table: {
        caption: 'Will chloride fix it',
        headers: ['Urine chloride', 'Meaning', 'Treatment'],
        rows: [
          ['Below 20 mEq/L', 'Chloride-responsive', 'Saline and potassium chloride if volume is tolerated'],
          ['Not low', 'Chloride-resistant', 'Do not expect saline alone to fix it'],
          ['Volume overloaded', 'Cannot take saline', 'Acetazolamide 250 to 500 mg if that is the chosen drug'],
          ['PaCO2 much higher than 0.7 per mEq', 'Added respiratory acidosis', 'A ventilation problem as well'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A high bicarbonate, often with a diuretic or nasogastric losses, and sometimes a failed breathing trial. The defining finding of a chloride-responsive alkalosis is urine chloride below 20 mEq/L.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Chloride depletion keeps the kidney generating bicarbonate. The respiratory drive falls as the bicarbonate rises, about 0.7 mm Hg of PaCO2 per 1 mEq/L. That is enough to fail a spontaneous breathing trial.`,
        },
        {
          heading: 'First actions',
          body: `Send a urine chloride. Below 20 mEq/L, give chloride and potassium if the patient is not volume overloaded. Check the PaCO2 against a rise of about 0.7 mm Hg per 1 mEq/L of extra bicarbonate. Use acetazolamide 250 to 500 mg only when the patient cannot take saline.`,
        },
        {
          heading: 'The error',
          body: `Acetazolamide in a dry patient. A failed weaning trial blamed only on the lung. Ignoring a PaCO2 that is far above the 0.7 compensation.`,
        },
        {
          heading: 'Who to call',
          body: `Call the intensivist if the patient is failing ventilation from the alkalosis, because the diuretic, the chloride, and the weaning plan have to change together.`,
        },
      ],
      caseStem:
        'A patient on a loop diuretic has bicarbonate 34 and fails a spontaneous breathing trial. The lungs look acceptable. Potassium is 3.1. Urine chloride is 15 mEq/L. He is not edematous.',
      caseMove:
        'This is chloride-responsive. Replace chloride and potassium. Expected extra PaCO2 is about 0.7 × (34 − 24), about 7 mm Hg. Do not give acetazolamide to a dry patient. Do not blame only the lung.',
      questions: [
        {
          prompt: 'Urine chloride is 12 mEq/L and the patient is not volume overloaded. The alkalosis is:',
          choices: [
            'Chloride-responsive. Replace chloride and potassium.',
            'Chloride-resistant. Saline cannot help.',
            'Treated first with acetazolamide 500 mg.',
            'A reason to increase the loop diuretic.',
          ],
          answer: 'A',
          why: 'Urine chloride below 20 mEq/L points to a chloride-responsive alkalosis. Acetazolamide 250 to 500 mg is for the volume-overloaded patient.',
        },
        {
          prompt: 'Bicarbonate is 34 mEq/L. The expected rise in PaCO2 from a normal bicarbonate of 24 is about:',
          choices: [
            '0.7 mm Hg for each 1 mEq/L, about 7 mm Hg.',
            '0.7 mm Hg total, regardless of the bicarbonate.',
            '10 mm Hg for each 1 mEq/L.',
            'No change in PaCO2. Alkalosis does not affect ventilation.',
          ],
          answer: 'A',
          why: 'Expected PaCO2 rises about 0.7 mm Hg per 1 mEq/L of bicarbonate above normal. A much higher PaCO2 means a respiratory acidosis is also present.',
        },
        {
          prompt: 'Why does metabolic alkalosis fail a weaning trial?',
          choices: [
            'A high bicarbonate can suppress the drive to breathe.',
            'It increases respiratory muscle strength.',
            'It only affects the kidney.',
            'It forces a high minute ventilation.',
          ],
          answer: 'A',
          why: 'The drive is part of the trial. Fix chloride, potassium, and volume before you blame only the lung.',
        },
      ],
      pearls: [
        'Urine chloride below 20 mEq/L is the responsive pattern.',
        'Compensation is about 0.7 mm Hg of PaCO2 per 1 mEq/L of bicarbonate.',
        'Acetazolamide 250 to 500 mg is not the first move in a dry patient.',
      ],
      pitfalls: [
        'A failed weaning trial called purely pulmonary.',
        'Acetazolamide while the patient is volume-down.',
        'Ignoring a PaCO2 far above the 0.7 rule.',
      ],
      related: [
        { href: '/topics/acid-base-disorders', label: 'Acid-Base Disorders' },
        { href: '/topics/aki-and-electrolytes/hypokalemia-and-hypomagnesemia', label: 'Hypokalemia' },
        { href: '/topics/respiratory-failure/weaning-and-extubation', label: 'Weaning' },
      ],
    },
  ),
  teachingLesson(
    'non-anion-gap-acidosis',
    'Non-anion-gap acidosis',
    'Diarrhea, saline, and renal tubular acidosis. Correct the gap for albumin before you call it normal.',
    4,
    {
      bedside:
        'The anion gap is sodium minus chloride minus bicarbonate. For the ratio below, a usual normal gap is 10. Add about 2.5 to the gap for each 1 g/dL the albumin sits below 4 before you call the gap normal. The delta ratio is the rise in the gap above 10, divided by the fall in bicarbonate below 24. Below 1, a non-gap acidosis is also present. Above 2, a metabolic alkalosis is also present. The everyday non-gap acidosis is diarrhea, saline, or a renal tubular acidosis. The urine anion gap is urine sodium plus urine potassium minus urine chloride. A negative urine anion gap fits gastrointestinal bicarbonate loss. A positive one fits renal tubular acidosis. Bicarbonate is a bridge. The order set sets the dose.',
      rounds:
        '“Sodium 140, chloride 115, bicarbonate 14. Gap is 140 minus 115 minus 14, which is 11. Albumin is 4, so we do not add 2.5. This is a non-gap acidosis. Large diarrhea, saline running. Urine anion gap is negative, which fits the stool. Stop the saline. Bicarbonate only as a bridge.”',
      mechanism:
        'A non-gap acidosis means bicarbonate was lost or chloride was gained, so unmeasured anions did not open the gap. Diarrhea loses bicarbonate. Saline adds chloride. Some kidney diseases waste bicarbonate or fail to excrete acid. Albumin is a normal unmeasured anion. When it is low, the measured gap underestimates the true gap by about 2.5 for each 1 g/dL below 4, and a “normal” gap can hide a high-gap acidosis. The delta ratio compares how much the gap rose above a usual normal of 10 with how much bicarbonate fell below 24. The urine anion gap estimates ammonium: a negative value means the kidney is excreting acid, so the loss is more likely the gut.',
      algorithm: [
        'Calculate sodium minus (chloride + bicarbonate). Add about 2.5 for each 1 g/dL albumin is below 4.',
        'If you are testing for a mixed disorder, delta ratio = (gap − 10) / (24 − bicarbonate). Below 1 adds a non-gap acidosis. Above 2 adds a metabolic alkalosis.',
        'Start with diarrhea, saline, and renal tubular acidosis.',
        'Urine anion gap = urine sodium + urine potassium − urine chloride. Negative fits diarrhea. Positive fits renal tubular acidosis.',
        'Stop saline that has no job. Treat the diarrhea. Bicarbonate is a bridge, and the order set sets the dose.',
      ],
      table: {
        caption: 'Gap or not',
        headers: ['Calculation', 'Result', 'Meaning'],
        rows: [
          ['Na − (Cl + HCO3)', 'Near 10 after the albumin correction', 'Non-gap acidosis if bicarbonate is low'],
          ['Albumin 1 g/dL below 4', 'Add about 2.5 to the gap', 'A low albumin hides a gap'],
          ['(Gap − 10) / (24 − HCO3) below 1', 'Delta ratio below 1', 'A non-gap acidosis is also present'],
          ['Urine Na + K − Cl negative', 'Kidney is excreting acid', 'Gastrointestinal bicarbonate loss'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A low bicarbonate with a gap that is not high. The defining finding is bicarbonate loss or chloride gain: diarrhea, saline, or renal tubular acidosis. A low albumin can make a high gap look normal until 2.5 is added for each missing 1 g/dL.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Chloride replaces bicarbonate in the measured anions, so the gap stays near 10. The kidney responds to diarrhea by excreting ammonium, which makes the urine anion gap negative. A positive urine anion gap means that response failed.`,
        },
        {
          heading: 'First actions',
          body: `Calculate the gap and correct it for albumin. Look at the infusion and the stool. Send a urine anion gap if the source is unclear. Stop saline that is the cause. Use bicarbonate only as a bridge at the order-set dose.`,
        },
        {
          heading: 'The error',
          body: `Calling the gap normal at an albumin of 2 without adding 2.5 per missing gram. A bicarbonate infusion as the only plan while saline and diarrhea continue. Treating every non-gap acidosis as a toxic alcohol.`,
        },
        {
          heading: 'Who to call',
          body: `Call nephrology if the urine anion gap is positive and the cause is not diarrhea or saline, because renal tubular acidosis needs a diagnosis beyond the infusion.`,
        },
      ],
      caseStem:
        'Sodium is 138, chloride is 112, and bicarbonate is 14. Albumin is 2 g/dL. Large-volume diarrhea is charted, and saline is running. Someone calls the gap normal and starts only a bicarbonate drip.',
      caseMove:
        'The raw gap is 138 − (112 + 14) = 12. Albumin is 2 g/dL below 4, so add about 5. The corrected gap is about 17, which is not a simple non-gap acidosis. Do not stop at the raw number. Still treat the diarrhea and stop unneeded saline. Bicarbonate is only a bridge.',
      questions: [
        {
          prompt:
            'Sodium 140, chloride 114, bicarbonate 16, albumin 4 g/dL. The gap and the everyday cause list are:',
          choices: [
            'The gap is 10. Think diarrhea, saline, or renal tubular acidosis.',
            'The gap is 30. Think only a toxic alcohol.',
            'The gap cannot be calculated without an osmolal gap.',
            'Albumin of 4 means you add 2.5 before you believe the gap.',
          ],
          answer: 'A',
          why: 'Gap = 140 − (114 + 16) = 10. At a normal albumin you do not add 2.5. A gap near 10 with a low bicarbonate is a non-gap acidosis. The everyday causes are diarrhea, saline, and renal tubular acidosis.',
        },
        {
          prompt: 'Albumin is 2 g/dL and the raw gap is 12. What do you add before you call the gap normal?',
          choices: [
            'About 2.5 for each 1 g/dL below 4, so about 5. The corrected gap is about 17.',
            'Nothing. Albumin does not affect the gap.',
            '10, because the normal gap is always added twice.',
            'The serum bicarbonate.',
          ],
          answer: 'A',
          why: 'Albumin is an unmeasured anion. About 2.5 is added for each 1 g/dL below 4. A raw gap of 12 at an albumin of 2 is not a normal gap.',
        },
        {
          prompt: 'Urine sodium plus urine potassium minus urine chloride is negative. The bicarbonate loss fits:',
          choices: [
            'The gastrointestinal tract, such as diarrhea.',
            'Renal tubular acidosis as the only explanation.',
            'A high anion gap from lactate.',
            'A metabolic alkalosis.',
          ],
          answer: 'A',
          why: 'A negative urine anion gap means the kidney is excreting acid. That fits gastrointestinal bicarbonate loss. A positive urine anion gap fits renal tubular acidosis.',
        },
      ],
      pearls: [
        'Gap = sodium − (chloride + bicarbonate). The delta ratio uses a normal of 10 and a bicarbonate of 24.',
        'Add about 2.5 to the gap for each 1 g/dL of albumin below 4.',
        'A negative urine anion gap fits diarrhea. A positive one fits renal tubular acidosis.',
      ],
      pitfalls: [
        'A raw gap called normal while the albumin is 2.',
        'A bicarbonate drip while saline keeps running.',
        'A toxic-alcohol workup as the first explanation of diarrhea.',
      ],
      related: [
        { href: '/topics/acid-base-disorders', label: 'Acid-Base Disorders' },
        { href: '/topics/fluid-resuscitation/crystalloid-and-albumin', label: 'Crystalloid and albumin' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
      ],
    },
  ),
  teachingLesson(
    'severe-metabolic-acidemia',
    'Severe metabolic acidemia',
    'pH under 7.20 from a metabolic acid. Treat the cause. Bicarbonate is a bridge in selected patients, not the disease.',
    5,
    {
      bedside:
        'Severe metabolic acidemia is a plasma pH under 7.20 from a metabolic process. Jung and colleagues treat the cause first. In selected patients with shock and acute kidney injury, and no reason bicarbonate is unsafe, they give hypertonic sodium bicarbonate to raise the pH toward about 7.30 while that treatment proceeds. Renal replacement is for acidemia that does not rise, or for another established indication. The order set owns the exact infusion if it differs from the amounts below.',
      rounds:
        '“pH 7.19, bicarbonate 12, high anion gap, lactate 3, ketones negative, shock and a failing kidney. Not ketoacidosis and not tumor lysis. Potassium and ionized calcium are acceptable. I am giving 250 mL of 4.2% sodium bicarbonate over 60 minutes, aiming at a pH of about 7.30, not a normal pH. Source control is the real treatment. I will call for renal replacement if the pH does not move.”',
      mechanism:
        'Acidosis is any process that tends to lower plasma pH. Acidemia is a measured plasma pH under 7.38. Severe metabolic acidemia, pH under 7.20 of metabolic origin, is seen in about 2% to 10% of ICU patients and is associated with high mortality, sometimes reaching 60%, depending on the cause. Cardiovascular effects, vasodilation, weaker contractility, and ventricular arrhythmias, become more pronounced as pH falls to about 7.10 to 7.20, and catecholamines work less well. Treating the cause remains the cornerstone. Bicarbonate and renal replacement are adjuncts. Two large randomized trials and one target-trial emulation did not show a consistent mortality benefit from sodium bicarbonate. They suggested less use of renal replacement, without major safety problems when contraindications are respected. The optimal dose and duration are not established.',
      algorithm: [
        'Name severe metabolic acidemia only when the pH is under 7.20 and the process is metabolic. Measure the anion gap, lactate, and ketones. For a bicarbonate of 12 mM, Winter’s expected PCO2 is 1.5 × 12 + 8 = 26 mm Hg. Jung and colleagues treat a measured PCO2 within 5 mm Hg of that value as no major added respiratory disorder.',
        'Treat the cause while you phenotype. Gastrointestinal bicarbonate loss is treated with isotonic sodium bicarbonate. That situation is not the hypertonic infusion below.',
        'If the patient is intubated for this acidemia, match the preintubation PCO2. Jung and colleagues use tidal volumes of 8 to 10 mL/kg predicted body weight for a short initial period, then tailor the settings. They do not try to normalize pH by driving minute ventilation. The usual lung-protective volume on the ventilator page is a different decision.',
        'Correct hypokalemia before any sodium bicarbonate. If ionized calcium is low, give intravenous calcium before the infusion. Then, for a low pH with ongoing shock that is not gastrointestinal loss, they may give 250 mL of 4.2% sodium bicarbonate over 60 minutes. A second 250 mL may follow if acidemia persists. The aim is an arterial pH of about 7.30, not a normal pH. The total is generally limited to 1,000 mL of 4.2% in 24 hours.',
        'Call for renal replacement if the acidemia stays refractory or another indication appears: severe hyperkalemia, uremic complications, refractory pulmonary edema, or a dialyzable toxin. In unstable patients they suggest continuous therapy at 25 to 30 mL/kg/h. In stable patients they suggest intermittent hemodialysis at moderate blood and dialysate flows of 200 to 300 mL/min, with dialysate bicarbonate 15 to 20 mM above the plasma bicarbonate and not above 35 mM, rechecked every 2 to 4 hours at the start.',
      ],
      table: {
        caption: 'What Jung and colleagues do, and what they avoid',
        headers: ['Situation', 'Their move'],
        rows: [
          [
            'pH under 7.20, shock, acute kidney injury, no contraindication',
            '250 mL of 4.2% sodium bicarbonate over 60 minutes. Repeat once if needed. Aim at a pH of about 7.30. Stop at 1,000 mL of 4.2% in 24 hours',
          ],
          [
            'Gastrointestinal bicarbonate loss',
            'Isotonic sodium bicarbonate. Not the hypertonic infusion',
          ],
          [
            'Just intubated',
            'Match the preintubation PCO2. Tidal volume 8 to 10 mL/kg predicted body weight only for a short initial period',
          ],
          [
            'Unstable, acidemia refractory or another renal-replacement indication',
            'Continuous therapy, 25 to 30 mL/kg/h',
          ],
          [
            'Stable intermittent hemodialysis',
            'Blood and dialysate flow 200 to 300 mL/min. Dialysate bicarbonate 15 to 20 mM above plasma, and not above 35 mM',
          ],
        ],
      },
      sections: [
        {
          heading: 'Who this is',
          body: 'The defining finding is a plasma pH under 7.20 caused by a metabolic acidosis. Jung, Fosset, Fujii, Kraut, and Jaber describe a How I Do It practice for that finding when shock and acute kidney injury are present and the cause is being treated. A high corrected anion gap, which they call elevated above 12 mM, with lactate and a check for ketones, is how they separate the process. Ketoacidosis and tumor lysis are named so they are not treated with this infusion.',
        },
        {
          heading: 'First actions',
          body: 'Source control, antibiotics, and perfusion come first. Bicarbonate does not replace them. Before any bicarbonate, correct hypokalemia, and give intravenous calcium if the ionized calcium is low. Hypertonic 4.2% sodium bicarbonate, 250 mL over 60 minutes, is their temporizing infusion when the pH is low and shock is ongoing and the loss is not from the gut. They recheck the gas, the electrolytes, and the blood pressure. A second 250 mL is allowed if the acidemia persists. The ceiling they use, taken from the BICAR-ICU and BICAR-ICU 2 trials, is 1,000 mL of 4.2% in 24 hours. The target they describe at the bedside is an arterial pH of about 7.30. The BICAR-ICU infusion targeted a pH above 7.30. The order set owns the exact rate if the unit’s protocol is different. The authors state that the optimal dose and duration are not established.',
        },
        {
          heading: 'The error',
          body: 'Bicarbonate as the whole plan while the ventilator rate is still a resting rate. The gas lesson owns that problem. Using the ventilator to chase a normal pH. Giving bicarbonate in diabetic ketoacidosis: a review they cite did not find a meaningful shortening of acidosis, ketosis, or hyperglycemia, and found more hypokalemia. Giving it in tumor lysis with acute kidney injury: they say it is no longer recommended, because calcium phosphate can precipitate, and rasburicase is the uric-acid treatment. Giving it when ionized calcium is already low, or before hypokalemia is corrected. Pouring sodium and water into severe pulmonary edema with no urine. Starting renal replacement for every pH under 7.20. Early renal replacement did not improve outcomes in the major trials, which used a pH of 7.15 to 7.20 among the criteria to start, and the authors say no evidence-supported pH trigger exists.',
        },
        {
          heading: 'Who to call',
          body: 'Call the people who can start renal replacement when the pH does not rise with bicarbonate, or when severe hyperkalemia, uremia, refractory pulmonary edema, or a dialyzable toxin is the indication. Call the team that can remove the source, because a stone, a collection, or ischemia is the treatment. The infusion is a bridge.',
        },
        {
          heading: 'What the trials showed, in their words',
          body: 'BICAR-ICU was an open-label trial of 4.2% intravenous sodium bicarbonate in severe metabolic acidemia, targeting an arterial pH above 7.30. The primary composite, death by day 28, at least one organ failure at day 7, or both, was not significantly affected in the whole trial. In a prespecified subgroup with moderate to severe acute kidney injury, bicarbonate was associated with a reduction in that composite and in 28-day mortality. BICAR-ICU 2, in severe metabolic acidemia with moderate to severe acute kidney injury, did not reduce 90-day mortality and was associated with less renal replacement, without more adverse events. Both trials were open-label, so the decision to start renal replacement could be biased. Two further trials, MOSAICC and SODa-BIC, were still underway when they wrote.',
        },
        {
          heading: 'Source',
          body: 'Jung B, Fosset M, Fujii T, Kraut JA, Jaber S. Severe metabolic acidosis in the ICU. CHEST Critical Care. 2026;4(3):100271. doi: [10.1016/j.chstcc.2026.100271](https://doi.org/10.1016/j.chstcc.2026.100271). This is their How I Do It practice, not a new trial.',
        },
      ],
      caseStem:
        'A man in septic shock has a ureteral stone. pH is 7.19, bicarbonate is 12 mM, PCO2 is 30 mm Hg, and lactate is 3 mM. Ketones are negative. He is intubated. Potassium and ionized calcium do not need replacement. Someone orders renal replacement immediately and a bicarbonate drip with no volume or stop point.',
      caseMove:
        'Expected PCO2 is 26 mm Hg. A measured value of 30 is within the 5 mm Hg they allow, so this is not a second respiratory acidosis. Give 250 mL of 4.2% sodium bicarbonate over 60 minutes, aim at a pH of about 7.30, and do not pass 1,000 mL of 4.2% in 24 hours. Source control is the treatment. Renal replacement is for a pH that does not rise or for another indication. Match his preintubation ventilation rather than leaving a resting rate.',
      questions: [
        {
          prompt: 'Which patient matches the severe metabolic acidemia Jung and colleagues are treating?',
          choices: [
            'Plasma pH under 7.20 from a metabolic process.',
            'Any bicarbonate under 22 mEq/L with a normal pH.',
            'A pH of 7.35 from chronic respiratory acidosis.',
            'A high bicarbonate after a diuretic.',
          ],
          answer: 'A',
          why: 'They define severe metabolic acidemia as pH under 7.20 of metabolic origin. Acidemia itself is any plasma pH under 7.38. Jung and colleagues, CHEST Critical Care, 2026.',
        },
        {
          prompt: 'Shock, acute kidney injury, pH 7.19, no ketoacidosis, potassium and ionized calcium acceptable. What infusion do they describe?',
          choices: [
            '250 mL of 4.2% sodium bicarbonate over 60 minutes, aiming at a pH of about 7.30, with a 24-hour ceiling of 1,000 mL of 4.2%.',
            'Isotonic sodium bicarbonate, because every acidosis is gastrointestinal loss.',
            'Bicarbonate until the pH is 7.40, with no volume limit.',
            'Renal replacement as the automatic first drug.',
          ],
          answer: 'A',
          why: 'That is their bedside description for hypertonic bicarbonate when the pH is low and shock continues and the loss is not from the gut. A second 250 mL may follow. The order set owns a different local rate. The optimal dose and duration are not established.',
        },
        {
          prompt: 'When do they say sodium bicarbonate is the wrong next infusion?',
          choices: [
            'Diabetic ketoacidosis, tumor lysis with acute kidney injury, or a low ionized calcium that has not been replaced.',
            'Whenever the pH is under 7.20 and the kidney is failing.',
            'Only when the lactate is under 2 mM.',
            'Whenever renal replacement is unavailable.',
          ],
          answer: 'A',
          why: 'They list those settings as unfavorable. Hypokalemia is corrected before any bicarbonate. Severe pulmonary edema with no urine is a fluid-loading problem. Renal replacement is for refractory acidemia or another indication, not for every low pH.',
        },
      ],
      pearls: [
        'pH under 7.20, metabolic. Cause first.',
        '250 mL of 4.2% over 60 minutes. About 7.30, not normal. 1,000 mL of 4.2% is the 24-hour ceiling they use.',
        'Correct potassium and ionized calcium before the infusion.',
      ],
      pitfalls: [
        'A resting ventilator rate after intubation, with bicarbonate as the substitute.',
        'Bicarbonate for diabetic ketoacidosis or tumor lysis, or before calcium when the ionized calcium is low.',
        'Renal replacement for every pH under 7.20.',
      ],
      related: [
        { href: '/topics/acid-base-disorders/a-gas-on-a-ventilated-patient', label: 'A gas on the ventilator' },
        { href: '/topics/acid-base-disorders/lactate-in-the-icu', label: 'Lactate' },
        { href: '/topics/endocrine-emergencies', label: 'Endocrine emergencies' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and electrolytes' },
      ],
    },
  ),
]
