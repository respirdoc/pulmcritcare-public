import { teachingLesson } from '../teaching-page'

export const endocrineLessons = [
  teachingLesson(
    'diabetic-ketoacidosis',
    'Diabetic ketoacidosis',
    'Gap acidosis and ketones in a person with diabetes. Hold insulin until potassium is above 3.5 mmol/L.',
    1,
    {
      bedside:
        'Diabetic ketoacidosis is diabetes, or a glucose of at least 200 mg/dL, with β-hydroxybutyrate of at least 3.0 mmol/L and a metabolic acidosis. A glucose under 200 mg/dL does not clear the diagnosis. That is euglycemic ketoacidosis, including after an SGLT2 inhibitor. If potassium is under 3.5 mmol/L, replace it at 10 mmol/h and hold insulin until potassium is above 3.5 mmol/L. Then infuse insulin at 0.1 units/kg per hour. In an adult whose heart and kidneys can take the volume, start isotonic saline or a balanced crystalloid at 500 to 1,000 mL/h for the first 2 to 4 hours. The order set sets the rate when they cannot. When glucose falls under 250 mg/dL, add 5 to 10 percent dextrose and reduce insulin to 0.05 units/kg per hour. The hyperosmolar state without this acidosis is a different lesson.',
      rounds:
        '“Ketoacidosis. Glucose 280, β-hydroxybutyrate 5.4, venous pH 7.12, bicarbonate 8, potassium 3.1. I am replacing potassium at 10 mmol/h and holding insulin until potassium is above 3.5. Then 0.1 units/kg per hour. Saline at 500 to 1,000 mL/h for the first few hours if the heart and kidneys allow it. The order set sets the rate if they do not. No bicarbonate unless the pH is under 7.0. The trigger is the missed insulin.”',
      mechanism:
        'Insulin deficiency and counter-regulatory hormones drive lipolysis. The liver makes ketones, and the anion gap rises. Fluid loss comes with the glucose. Insulin moves potassium into cells, so a low potassium can fall further and stop the heart or the respiratory muscles. Glucose falls before the ketones clear, which is why dextrose is added while insulin continues. Urine ketones measure acetoacetate, not β-hydroxybutyrate, and they rise later as β-hydroxybutyrate is converted, so a dipstick can look worse while the patient is improving. Umpierrez and colleagues, Diabetes Care 2024, is the consensus for these thresholds. It is a consensus report. It does not assign a GRADE rating.',
      algorithm: [
        'Name ketoacidosis: known diabetes or glucose at least 200 mg/dL, β-hydroxybutyrate at least 3.0 mmol/L, and a metabolic acidosis. Glucose under 200 mg/dL with those ketones and that acidosis is still ketoacidosis.',
        'Send potassium, venous pH, bicarbonate, and β-hydroxybutyrate. Severe disease is a pH under 7.0 or a bicarbonate under 10 mmol/L, often with stupor or coma, and belongs in intensive care.',
        'If potassium is under 3.5 mmol/L, give potassium at 10 mmol/h and do not start insulin until potassium is above 3.5 mmol/L.',
        'Then start intravenous insulin at 0.1 units/kg per hour. Give a 0.1 unit/kg bolus only if venous access will be delayed.',
        'If the heart and kidneys allow it, start isotonic saline or a balanced crystalloid at 500 to 1,000 mL/h for the first 2 to 4 hours. The order set sets the rate when they do not.',
        'Once potassium is falling below 5.0 mmol/L, replace it to hold a level of 4 to 5 mmol/L. For most patients, 20 to 30 mmol of potassium per liter of intravenous fluid is enough. Recheck potassium 2 hours after insulin starts, then every 4 hours until resolution.',
        'When glucose is under 250 mg/dL, add 5 to 10 percent dextrose and reduce insulin to 0.05 units/kg per hour. Hold glucose near 200 mg/dL until the ketoacidosis has resolved.',
        'Resolution is a plasma ketone under 0.6 mmol/L and a venous pH of at least 7.3, or a bicarbonate of at least 18 mmol/L. Do not use a urine dipstick. Do not stop insulin because the glucose fell.',
        'Bicarbonate is not routine. If the pH is under 7.0, 100 mmol of 8.4 percent sodium bicarbonate in 400 mL of sterile water may be given every 2 hours until the pH is above 7.0.',
        'Treat the trigger in the same hours: missed insulin, infection, or an SGLT2 inhibitor.',
      ],
      table: {
        caption: 'Ketoacidosis, in order',
        headers: ['Step', 'Threshold', 'Action'],
        rows: [
          [
            'Potassium before insulin',
            'Under 3.5 mmol/L',
            '10 mmol/h. Hold insulin until potassium is above 3.5 mmol/L',
          ],
          ['Insulin', 'Potassium above 3.5 mmol/L', '0.1 units/kg per hour intravenously'],
          [
            'Fluid, if heart and kidneys allow',
            'First 2 to 4 hours',
            'Isotonic saline or a balanced crystalloid, 500 to 1,000 mL/h. The order set sets the rate when they do not allow it',
          ],
          [
            'Dextrose',
            'Glucose under 250 mg/dL',
            'Add 5 to 10 percent dextrose. Insulin 0.05 units/kg per hour. Aim near 200 mg/dL',
          ],
          [
            'Resolution',
            'Ketone under 0.6 mmol/L, and venous pH at least 7.3 or bicarbonate at least 18 mmol/L',
            'Then basal insulin. Do not use a urine dipstick to make this call',
          ],
          [
            'Bicarbonate',
            'pH under 7.0',
            '100 mmol of 8.4 percent sodium bicarbonate in 400 mL sterile water every 2 hours until pH is above 7.0. Not routine',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A person with diabetes, or a new glucose of at least 200 mg/dL, who is acidemic, volume-depleted, and ketotic. The defining finding is β-hydroxybutyrate of at least 3.0 mmol/L with a metabolic acidosis, not the glucose alone. Glucose under 200 mg/dL still counts when the ketones and the acidosis are present. Mild disease is a pH above 7.25 and under 7.3 with a bicarbonate of 15 to 18 mmol/L and an alert patient. Moderate disease is a pH of 7.0 to 7.25 and a bicarbonate of 10 to under 15 mmol/L. Severe disease is a pH under 7.0 or a bicarbonate under 10 mmol/L, often with stupor or coma.`,
        },
        {
          heading: 'Where this overlaps the hyperosmolar state',
          body: `The hyperosmolar state is extreme hyperglycemia with little ketone and a pH of at least 7.3 and a bicarbonate of at least 18 mmol/L. Its insulin infusion, when ketosis is absent or mild, starts at 0.05 units/kg per hour. Mixed disease is β-hydroxybutyrate of at least 3.0 mmol/L, a pH under 7.30, or a bicarbonate under 18 mmol/L. Mixed disease uses the 0.1 unit/kg per hour infusion on this page. The bedside picture of the hyperosmolar state is on Hyperosmolar state.`,
        },
        {
          heading: 'The error',
          body: `Starting insulin while potassium is under 3.5 mmol/L. Stopping insulin because the glucose fell while the ketone is still high. Calling the episode over because a urine dipstick changed. Giving bicarbonate for an ordinary pH of 7.1. Flooding a failing heart at 1,000 mL/h.`,
        },
        {
          heading: 'Who to call',
          body: `Call endocrinology when the ketone or the pH is not moving, and call the team treating the trigger, because missed insulin and infection are one decision.`,
        },
      ],
      caseStem:
        'A person who takes an SGLT2 inhibitor is vomiting. Glucose is 180 mg/dL, β-hydroxybutyrate is 4.8 mmol/L, venous pH is 7.18, bicarbonate is 12 mmol/L, and potassium is 3.2 mmol/L. Someone orders insulin at 0.1 units/kg per hour and a urine ketone as the only follow-up.',
      caseMove:
        'This is ketoacidosis despite a glucose under 200 mg/dL. Hold insulin. Replace potassium at 10 mmol/h until it is above 3.5 mmol/L, then start 0.1 units/kg per hour. Follow venous β-hydroxybutyrate and pH, not a urine dipstick. Add dextrose and cut the insulin to 0.05 units/kg per hour when glucose is under 250 mg/dL. The heart and kidneys decide whether 500 to 1,000 mL/h is safe. The order set sets the rate when they are not.',
      questions: [
        {
          prompt:
            'Glucose is 180 mg/dL, β-hydroxybutyrate is 4.8 mmol/L, venous pH is 7.18, and potassium is 3.2 mmol/L. What is the insulin order?',
          choices: [
            'Hold insulin. Replace potassium at 10 mmol/h until potassium is above 3.5 mmol/L, then infuse 0.1 units/kg per hour.',
            'Start 0.1 units/kg per hour now, because the glucose is already under 200 mg/dL.',
            'No insulin, because a glucose under 200 mg/dL excludes ketoacidosis.',
            'A bicarbonate infusion first, and insulin only after the pH is normal.',
          ],
          answer: 'A',
          why: 'Potassium under 3.5 mmol/L holds insulin. The consensus replacement rate is 10 mmol/h until potassium is above 3.5 mmol/L. Glucose under 200 mg/dL does not exclude ketoacidosis.',
        },
        {
          prompt: 'Glucose has fallen to 220 mg/dL. β-hydroxybutyrate is still 3.2 mmol/L. You should:',
          choices: [
            'Add 5 to 10 percent dextrose and reduce insulin to 0.05 units/kg per hour.',
            'Stop insulin, because the glucose is under 250 mg/dL.',
            'Declare resolution from a negative urine dipstick.',
            'Give bicarbonate, because the glucose fell.',
          ],
          answer: 'A',
          why: 'Under 250 mg/dL, add dextrose and cut the infusion to 0.05 units/kg per hour. Insulin continues until the plasma ketone is under 0.6 mmol/L and the venous pH is at least 7.3 or the bicarbonate is at least 18 mmol/L.',
        },
        {
          prompt: 'When is intravenous bicarbonate part of this consensus?',
          choices: [
            'When the pH is under 7.0: 100 mmol of 8.4 percent sodium bicarbonate in 400 mL of sterile water every 2 hours until the pH is above 7.0.',
            'For every anion-gap acidosis, as the opening drug.',
            'Whenever the glucose is under 200 mg/dL.',
            'Instead of insulin, so the potassium does not need to be checked.',
          ],
          answer: 'A',
          why: 'Bicarbonate is not routine. The consensus considers it when the pH is under 7.0, at that dose and interval, until the pH is above 7.0.',
        },
      ],
      pearls: [
        'Potassium under 3.5 mmol/L holds the insulin.',
        'Glucose under 200 mg/dL can still be ketoacidosis.',
        'Resolution is a plasma ketone under 0.6 mmol/L plus the pH or the bicarbonate, not a urine dipstick.',
      ],
      pitfalls: [
        'Insulin before the potassium is above 3.5 mmol/L.',
        'Stopping insulin because the glucose improved.',
        'A liter an hour into a failing heart.',
      ],
      related: [
        { href: '/topics/endocrine-emergencies/hyperosmolar-state', label: 'Hyperosmolar state' },
        { href: '/topics/endocrine-emergencies/hypoglycemia-in-the-icu', label: 'Hypoglycemia' },
        { href: '/topics/acid-base-disorders/severe-metabolic-acidemia', label: 'Severe metabolic acidemia' },
      ],
    },
  ),
  teachingLesson(
    'hyperosmolar-state',
    'Hyperosmolar state',
    'Profoundly dry, little ketoacidosis. Fluid first. Insulin at 0.05 units/kg per hour after potassium is above 3.5 mmol/L.',
    3,
    {
      bedside:
        'The hyperosmolar hyperglycemic state is profound water loss, marked hyperglycemia, high serum osmolality, and little ketoacidosis. Mental status is the severity signal. Most of these patients have a pH of at least 7.3 and a bicarbonate of at least 18 mmol/L. If the heart and kidneys allow it, start isotonic saline or a balanced crystalloid at 500 to 1,000 mL/h for the first 2 to 4 hours. The order set sets the rate when they do not. If potassium is under 3.5 mmol/L, replace it and hold insulin until potassium is above 3.5 mmol/L. With little ketosis and no acidosis, insulin starts at 0.05 units/kg per hour. Mixed disease, with β-hydroxybutyrate of at least 3.0 mmol/L, a pH under 7.30, or a bicarbonate under 18 mmol/L, uses 0.1 units/kg per hour and is on Diabetic ketoacidosis. Do not drop the glucose faster than 90 to 120 mg/dL per hour.',
      rounds:
        '“Hyperosmolar state. Glucose is 980 mg/dL, β-hydroxybutyrate is 1.2, pH is 7.34, bicarbonate is 22, and the patient is drowsy. Mental status is the severity. Potassium is 3.8, so insulin can run at 0.05 units/kg per hour after the fluid is in. This is not mixed ketoacidosis. The glucose must not fall faster than 90 to 120 mg/dL per hour. The trigger looks like infection. If the heart were failing, the order set would set the fluid rate.”',
      mechanism:
        'These patients have enough insulin to limit ketogenesis and not enough to prevent extreme hyperglycemia. The kidney wastes water with the glucose. The brain reads the osmolality, which is why drowsiness and coma mark severity better than the pH. Insulin drives potassium into cells, so a potassium under 3.5 mmol/L can stop the heart if insulin is started. Umpierrez and colleagues, Diabetes Care 2024, start insulin at 0.05 units/kg per hour when ketosis is absent or mild and there is no acidosis, and at 0.1 units/kg per hour when the picture is mixed with ketoacidosis. Glucose should fall no faster than 90 to 120 mg/dL per hour. Sodium should fall no faster than 10 mmol/L in 24 hours, and osmolality no faster than 3 to 8 mOsm/kg per hour. The same report considers the hyperosmolar state resolved when measured or calculated osmolality is under 300 mOsm/kg, urine output is above 0.5 mL/kg per hour, cognition has improved, and glucose is under 250 mg/dL. There is no single consensus definition beyond that working list. The trigger, often infection, a stroke, or a missed drug, is why the patient presented.',
      algorithm: [
        'Treat the patient as profoundly dry. Mental status is the severity signal. Do not require ketoacidosis to make the diagnosis. Most have a pH of at least 7.3 and a bicarbonate of at least 18 mmol/L.',
        'If the heart and kidneys allow it, start isotonic saline or a balanced crystalloid at 500 to 1,000 mL/h for the first 2 to 4 hours. The order set sets the rate when they do not.',
        'If potassium is under 3.5 mmol/L, hold insulin and replace potassium until it is above 3.5 mmol/L.',
        'With little ketosis and no acidosis, start insulin at 0.05 units/kg per hour. If β-hydroxybutyrate is at least 3.0 mmol/L, the pH is under 7.30, or the bicarbonate is under 18 mmol/L, this is mixed disease: use 0.1 units/kg per hour and open Diabetic ketoacidosis.',
        'Do not drop glucose faster than 90 to 120 mg/dL per hour. Do not drop sodium faster than 10 mmol/L in 24 hours, or osmolality faster than 3 to 8 mOsm/kg per hour.',
        'The working resolution list is osmolality under 300 mOsm/kg, glucose under 250 mg/dL, urine output above 0.5 mL/kg per hour, and a clearer mental status. Do not stop insulin because the glucose alone improved.',
        'Find the trigger: infection, stroke, or a missed drug.',
      ],
      table: {
        caption: 'Hyperosmolar state, in order',
        headers: ['Step', 'Threshold', 'Action'],
        rows: [
          [
            'Fluid',
            'Heart and kidneys allow volume',
            '500 to 1,000 mL/h for the first 2 to 4 hours. The order set sets the rate when they do not',
          ],
          ['Potassium', 'Under 3.5 mmol/L', 'Hold insulin and replace potassium'],
          [
            'Insulin, little ketosis',
            'pH at least 7.3 and bicarbonate at least 18 mmol/L',
            '0.05 units/kg per hour',
          ],
          [
            'Insulin, mixed with ketoacidosis',
            'β-hydroxybutyrate at least 3.0 mmol/L, pH under 7.30, or bicarbonate under 18 mmol/L',
            '0.1 units/kg per hour. That pathway is Diabetic ketoacidosis',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `An older patient, often, with glucose in the hundreds or higher, a high osmolality, little ketone, and a falling mental status. The defining finding is dehydration and depressed consciousness without the acidemia of ketoacidosis.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Residual insulin suppresses ketogenesis. Hyperglycemia pulls water into the urine. The brain fails as osmolality rises. Insulin cannot be given safely when potassium is under 3.5 mmol/L, because the shift into cells can cause arrhythmia.`,
        },
        {
          heading: 'First actions',
          body: `Give isotonic fluid at 500 to 1,000 mL/h for the first 2 to 4 hours when the heart and kidneys allow it. Hold insulin until potassium is above 3.5 mmol/L. Then infuse insulin at 0.05 units/kg per hour if ketosis is mild and there is no acidosis. Use 0.1 units/kg per hour only for mixed ketoacidosis. Do not force the glucose down faster than 90 to 120 mg/dL per hour. Hunt the infection, the stroke, or the missed drug.`,
        },
        {
          heading: 'The error',
          body: `Insulin while potassium is under 3.5 mmol/L. Using the ketoacidosis infusion of 0.1 units/kg per hour when there is little ketone and no acidosis. Stopping insulin because the glucose fell while the osmolality is still high. Forcing the glucose down faster than 90 to 120 mg/dL per hour.`,
        },
        {
          heading: 'Who to call',
          body: `Call endocrinology if the osmolality or the mental status is not moving, and call the clinicians treating the trigger, usually infection.`,
        },
      ],
      caseStem:
        'An older patient has a glucose of 900 mg/dL, β-hydroxybutyrate 1.1 mmol/L, a pH of 7.35, a bicarbonate of 22 mmol/L, and is drowsy. After the first fluid, someone increases the insulin to force the glucose down as fast as possible. Potassium is 3.0 mmol/L. No one has looked for a trigger.',
      caseMove:
        'Hold insulin until potassium is above 3.5 mmol/L. Continue isotonic fluid at 500 to 1,000 mL/h for the first 2 to 4 hours if the heart and kidneys allow it. Then use 0.05 units/kg per hour, because this is not mixed ketoacidosis. Do not drop the glucose faster than 90 to 120 mg/dL per hour. Look for infection or a stroke.',
      questions: [
        {
          prompt:
            'Glucose is 900 mg/dL, ketones are small, pH is 7.35, bicarbonate is 22 mmol/L, and potassium is 3.0 mmol/L. The patient is drowsy. You should:',
          choices: [
            'Hold insulin, replace potassium until it is above 3.5 mmol/L, and continue isotonic fluid. Mental status is the severity signal.',
            'Start insulin at 0.1 units/kg per hour now, because the glucose is the only priority.',
            'Give bicarbonate, because this is ketoacidosis.',
            'Stop fluids and wait for the glucose to fall on its own.',
          ],
          answer: 'A',
          why: 'This is the hyperosmolar state: little acidemia, profound dehydration, and a depressed mental status. Insulin waits until potassium is above 3.5 mmol/L.',
        },
        {
          prompt:
            'Potassium is now 3.8 mmol/L. pH is 7.34 and bicarbonate is 22 mmol/L. β-hydroxybutyrate is 1.2 mmol/L. Which insulin infusion matches this picture?',
          choices: [
            '0.05 units/kg per hour.',
            '0.1 units/kg per hour, because every high glucose uses the ketoacidosis rate.',
            'No insulin, because ketones are small.',
            'A bolus sized to drop the glucose as fast as possible, with no infusion.',
          ],
          answer: 'A',
          why: 'Little ketosis and no acidosis uses 0.05 units/kg per hour. The 0.1 unit rate is for mixed ketoacidosis. Do not drop glucose faster than 90 to 120 mg/dL per hour.',
        },
        {
          prompt:
            'Glucose has fallen from 900 to 700 mg/dL in one hour. The patient is still drowsy. You should:',
          choices: [
            'Slow the fall. The limit is 90 to 120 mg/dL per hour, and insulin continues while the osmolality is still high.',
            'Increase the insulin, because a faster fall is safer.',
            'Stop insulin, because the glucose improved.',
            'Start bicarbonate because the glucose fell.',
          ],
          answer: 'A',
          why: 'A fall of 200 mg/dL in one hour is faster than 90 to 120 mg/dL per hour. Insulin continues until osmolality, cognition, urine output, and glucose meet the resolution list. Stopping because the glucose number improved leaves the hyperosmolar state untreated.',
        },
      ],
      pearls: [
        'Fluid first. Mental status is the severity signal.',
        'Little ketosis and no acidosis: insulin 0.05 units/kg per hour, after potassium is above 3.5 mmol/L.',
        'Do not drop the glucose faster than 90 to 120 mg/dL per hour.',
      ],
      pitfalls: [
        'Insulin before the potassium is safe.',
        'Stopping insulin because the glucose number improved.',
        'Ignoring the infection or the stroke.',
      ],
      related: [
        { href: '/topics/endocrine-emergencies/diabetic-ketoacidosis', label: 'Diabetic ketoacidosis' },
        { href: '/topics/aki-and-electrolytes/sodium-not-seizing', label: 'Sodium, not seizing' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
      ],
    },
  ),
  teachingLesson(
    'adrenal-crisis',
    'Adrenal crisis',
    'Shock or vomiting when cortisol is missing. Hydrocortisone before the laboratory.',
    4,
    {
      bedside:
        'Adrenal crisis is unexplained shock, vomiting, or collapse in a person with known adrenal insufficiency, stopped steroids, or a pituitary problem. Give hydrocortisone 100 mg intravenously now. Do not wait on a cortisol level. Follow with 200 mg over 24 hours, as a continuous infusion or 50 mg every 6 hours. Give 1,000 mL of isotonic saline in the first hour, or 5 percent glucose in isotonic saline, if the heart can take it. The order set sets the later rate. If the glucose is low, the dextrose dose is on the hypoglycemia lesson.',
      rounds:
        '“Crisis. Steroids stopped three days ago. Pressure is 70 systolic and he is vomiting. Hydrocortisone 100 mg is in, then 200 mg over 24 hours. One liter of isotonic saline this hour if the lungs stay clear. I am not waiting on the cortisol. The trigger is the gastroenteritis.”',
      mechanism:
        'Cortisol supports vascular tone and glucose. Without it, infection, vomiting, surgery, or a missed dose produces shock that fluid alone may not hold. Hydrocortisone above 50 mg in 24 hours covers the mineralocorticoid effect, so fludrocortisone is not added during that dose. Bornstein and colleagues, the Endocrine Society guideline, Journal of Clinical Endocrinology and Metabolism 2016, recommendation 4.1, is a strong recommendation with moderate-quality evidence, written as 1|⊕⊕⊕○. Recommendation 1.3 is the same strength: treat before the diagnostic result when the patient is in crisis.',
      algorithm: [
        'Treat suspected crisis before the cortisol returns. The picture is shock, vomiting, or collapse with known adrenal disease, stopped steroids, or a pituitary problem.',
        'Give hydrocortisone 100 mg intravenously, intramuscularly, or subcutaneously now.',
        'Then 200 mg over 24 hours as a continuous infusion, or 50 mg every 6 hours intravenously or intramuscularly. The next day the guideline reduces the continuous infusion to 100 mg if the patient is improving. The order set sets the taper after that.',
        'Give 1,000 mL of isotonic saline in the first hour, or 5 percent glucose in isotonic saline. Continue isotonic saline according to the patient. The order set sets that rate when the heart cannot take a liter.',
        'If hydrocortisone is unavailable, use prednisolone. Use dexamethasone only when no other glucocorticoid is available.',
        'Do not add fludrocortisone while hydrocortisone exceeds 50 mg in 24 hours.',
        'Name the trigger: gastroenteritis, another infection, surgery, or a drug that speeds cortisol metabolism.',
      ],
      table: {
        caption: 'Adult crisis doses',
        headers: ['Drug or fluid', 'Dose', 'When'],
        rows: [
          ['Hydrocortisone', '100 mg IV, IM, or subcutaneous', 'Immediately, before the cortisol result'],
          [
            'Hydrocortisone, next 24 hours',
            '200 mg as a continuous infusion, or 50 mg every 6 hours',
            'After the first injection. Reduce toward 100 mg the next day if improving',
          ],
          [
            'Isotonic saline',
            '1,000 mL in the first hour, or 5 percent glucose in isotonic saline',
            'If the heart can take it. Later rate is the order set',
          ],
          [
            'If hydrocortisone is missing',
            'Prednisolone. Dexamethasone only if nothing else is available',
            'Same indication',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Shock, vomiting, abdominal pain, or fever in a person who cannot make cortisol, or who has stopped long-term steroids. The defining finding is circulatory collapse from missing cortisol, not a low cortisol number that arrives after the hour has passed. About one in 12 people with primary adrenal insufficiency has a crisis in a given year. Gastrointestinal illness and other infections are the usual triggers.`,
        },
        {
          heading: 'The error',
          body: `Waiting on the send-out cortisol while the pressure is failing. Fluid without glucocorticoid. Dexamethasone as the first choice when hydrocortisone or prednisolone is in the cupboard. Adding fludrocortisone on top of a hydrocortisone dose already above 50 mg in 24 hours. A liter of saline into florid pulmonary edema.`,
        },
        {
          heading: 'Who to call',
          body: `Call endocrinology because the taper and the trigger need a specialist, and call the ICU lead if the pressure is not moving after the first 100 mg and the first liter.`,
        },
      ],
      caseStem:
        'A person with known primary adrenal insufficiency has been vomiting for a day and is now hypotensive. The only order is a cortisol level and a liter of saline. Hydrocortisone is in the cupboard. Someone also asks for dexamethasone because it “lasts longer,” and for fludrocortisone at the same time.',
      caseMove:
        'Give hydrocortisone 100 mg now. Do not wait on the cortisol. Follow with 200 mg over 24 hours. The liter of isotonic saline is the first-hour fluid if the lungs are clear. Skip dexamethasone. Skip fludrocortisone while the hydrocortisone dose is above 50 mg in 24 hours. The gastroenteritis is the trigger.',
      questions: [
        {
          prompt:
            'Suspected adrenal crisis, blood pressure 72 systolic, cortisol not back. Hydrocortisone is available. You should:',
          choices: [
            'Give hydrocortisone 100 mg now, then 200 mg over 24 hours, and do not wait on the cortisol.',
            'Wait for the cortisol, then choose a dose.',
            'Give dexamethasone first, because it lasts longer than hydrocortisone.',
            'Give fludrocortisone only, and no glucocorticoid.',
          ],
          answer: 'A',
          why: 'Recommendation 4.1 is immediate parenteral hydrocortisone 100 mg, then 200 mg over 24 hours. Treatment does not wait on the laboratory. Dexamethasone is the last choice.',
        },
        {
          prompt: 'The lungs are clear and the heart is not failing. What fluid matches the first hour?',
          choices: [
            '1,000 mL of isotonic saline, or 5 percent glucose in isotonic saline.',
            'No fluid until the sodium returns.',
            'A free-water infusion as the only volume.',
            'Albumin 25 percent as the required first bag.',
          ],
          answer: 'A',
          why: 'The guideline’s crisis row is 1,000 mL of isotonic saline in the first hour, or 5 percent glucose in isotonic saline, then more saline guided by the patient. The order set sets the later rate.',
        },
        {
          prompt:
            'Hydrocortisone is running at 200 mg over 24 hours. Should you add fludrocortisone now?',
          choices: [
            'No. Mineralocorticoid replacement is not required while hydrocortisone exceeds 50 mg in 24 hours.',
            'Yes, at the usual outpatient dose, in every crisis.',
            'Yes, but only if dexamethasone was used.',
            'Yes, instead of the second 100 mg of hydrocortisone.',
          ],
          answer: 'A',
          why: 'Above 50 mg of hydrocortisone in 24 hours, the glucocorticoid dose covers mineralocorticoid activity. Fludrocortisone is not added on top.',
        },
      ],
      pearls: [
        '100 mg now, then 200 mg over 24 hours.',
        'One liter of isotonic saline in the first hour if the heart can take it.',
        'Do not wait on the cortisol.',
      ],
      pitfalls: [
        'A cortisol send-out as the only order.',
        'Dexamethasone when hydrocortisone is available.',
        'Fludrocortisone on top of a high hydrocortisone dose.',
      ],
      related: [
        { href: '/topics/endocrine-emergencies/hypoglycemia-in-the-icu', label: 'Hypoglycemia' },
        { href: '/topics/shock-hemodynamics/shock-states-vasopressors', label: 'Shock states and vasopressors' },
        { href: '/topics/endocrine-emergencies/myxedema', label: 'Myxedema' },
      ],
    },
  ),
  teachingLesson(
    'hypoglycemia-in-the-icu',
    'Hypoglycemia',
    'Stop the insulin. Dextrose if the patient cannot eat. In adrenal crisis the maximum single dose is 25 g.',
    5,
    {
      bedside:
        'A low glucose in a sedated patient, or a glucose falling on an insulin infusion, is hypoglycemia until you have stopped the insulin and rechecked. During ketoacidosis, when glucose is under 250 mg/dL, add 5 to 10 percent dextrose and reduce insulin to 0.05 units/kg per hour. Do not stop insulin while the ketone is still high. In adrenal crisis the dextrose dose is 0.5 to 1 g/kg, or 2 to 4 mL/kg of 25 percent dextrose, with a maximum single dose of 25 g, infused slowly at 2 to 3 mL per minute, together with hydrocortisone. Outside that crisis table, the order set owns the gram dose.',
      rounds:
        '“Glucose 48 on the ketoacidosis infusion. I am not stopping insulin. Glucose is under 250, so I am adding 10 percent dextrose and cutting the infusion to 0.05 units/kg per hour. I will recheck. This is not adrenal crisis, so I am not using the 25 g crisis maximum as a reflex.”',
      mechanism:
        'Insulin and glucose move together. In ketoacidosis the glucose falls hours before the ketones clear, so dextrose protects the brain while insulin continues. A sedative or a ventilator hides the sweating and the confusion. In adrenal crisis, cortisol is missing and the liver cannot defend the glucose, so hydrocortisone and dextrose are one treatment. Umpierrez and colleagues, Diabetes Care 2024, describe the dextrose-and-insulin step that prevents hypoglycemia during ketoacidosis. Bornstein and colleagues, the Endocrine Society 2016 guideline, Table 3, give the dextrose dose used when hypoglycemia sits inside adrenal crisis.',
      algorithm: [
        'Stop and look. A sedated patient will not report the low. Read the glucose and whether an insulin infusion is still running.',
        'If this is ketoacidosis and glucose is under 250 mg/dL, add 5 to 10 percent dextrose and reduce insulin to 0.05 units/kg per hour. Do not stop insulin while the plasma ketone is still at least 0.6 mmol/L.',
        'If this is adrenal crisis, give hydrocortisone as on that lesson and give dextrose 0.5 to 1 g/kg, or 2 to 4 mL/kg of 25 percent dextrose. The maximum single dose is 25 g. Infuse it slowly at 2 to 3 mL per minute.',
        'If neither of those protocols applies, stop the insulin infusion and give intravenous dextrose. The order set owns the gram dose and the recheck time.',
        'Recheck. One push does not cover an infusion that is still running.',
        'Ask why the glucose fell: too much insulin, no dextrose after the glucose fell, a stopped feed, or missing cortisol.',
      ],
      table: {
        caption: 'Which dextrose order',
        headers: ['Picture', 'Insulin', 'Dextrose'],
        rows: [
          [
            'Ketoacidosis, glucose under 250 mg/dL, ketone still high',
            'Reduce to 0.05 units/kg per hour. Do not stop',
            'Add 5 to 10 percent dextrose to the fluid',
          ],
          [
            'Adrenal crisis with a low glucose',
            'Not the problem. Give hydrocortisone',
            '0.5 to 1 g/kg, or 2 to 4 mL/kg of 25 percent dextrose. Maximum single dose 25 g. Rate 2 to 3 mL per minute',
          ],
          [
            'Insulin infusion, sedated, not in those two protocols',
            'Stop the infusion',
            'The order set owns the gram dose. Recheck',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A falling or low glucose, a sudden change in heart rate or consciousness, or a sedated patient whose infusion was never turned down. The defining finding is a glucose that is too low for the brain while insulin is still on, or cortisol is missing. Sweating is unreliable once the patient is sedated.`,
        },
        {
          heading: 'The error',
          body: `Leaving the insulin infusion on after the glucose has crashed. Stopping insulin in ketoacidosis because the glucose fell, while the ketone is still high. Giving the adrenal-crisis 25 g maximum to every low glucose. A benzodiazepine for the agitation of a low glucose. Not looking again after one push.`,
        },
        {
          heading: 'Who to call',
          body: `Call the person responsible for the insulin protocol, and call endocrinology if the glucose will not stay up or the picture is adrenal crisis, because the drip and the cortisol are one decision.`,
        },
      ],
      caseStem:
        'Glucose is 46 mg/dL. The ketoacidosis insulin infusion is still at 0.1 units/kg per hour. β-hydroxybutyrate is 2.4 mmol/L. The patient is intubated and sedated. A colleague wants to stop the insulin and give a reflex 25 g of dextrose because “that is the crisis dose.”',
      caseMove:
        'This is hypoglycemia during ketoacidosis, not adrenal crisis. Add 5 to 10 percent dextrose and reduce insulin to 0.05 units/kg per hour. Do not stop insulin while the ketone is still above 0.6 mmol/L. Do not borrow the 25 g maximum from the adrenal-crisis table. Recheck the glucose. The order set owns any extra gram dose beyond that dextrose-containing fluid.',
      questions: [
        {
          prompt:
            'Ketoacidosis, glucose 210 mg/dL, β-hydroxybutyrate 2.1 mmol/L, insulin still at 0.1 units/kg per hour. You should:',
          choices: [
            'Add 5 to 10 percent dextrose and reduce insulin to 0.05 units/kg per hour.',
            'Stop insulin until the glucose is above 250 mg/dL.',
            'Give the adrenal-crisis maximum of 25 g and leave the 0.1 unit infusion unchanged.',
            'Ignore the glucose until the ketone is under 0.6 mmol/L.',
          ],
          answer: 'A',
          why: 'Under 250 mg/dL, add dextrose and cut the infusion to 0.05 units/kg per hour. Insulin continues while the ketone is still high.',
        },
        {
          prompt: 'Adrenal crisis and a low glucose. Which dextrose order matches the guideline table?',
          choices: [
            '0.5 to 1 g/kg, or 2 to 4 mL/kg of 25 percent dextrose, maximum single dose 25 g, infused at 2 to 3 mL per minute, with hydrocortisone.',
            'Oral juice, because every low glucose is treated the same way.',
            'No dextrose until a cortisol level returns.',
            '25 percent dextrose as a rapid push with no maximum.',
          ],
          answer: 'A',
          why: 'Table 3 of the Endocrine Society guideline gives that dextrose dose for hypoglycemia in acute adrenal crisis, and the maximum single dose is 25 g.',
        },
        {
          prompt:
            'A sedated patient on an ordinary insulin infusion has a glucose of 42 mg/dL. There is no ketoacidosis and no adrenal crisis. The first move is:',
          choices: [
            'Stop the insulin infusion, give intravenous dextrose at the order-set dose, and recheck.',
            'Continue the infusion and add a sedative for the agitation.',
            'Use the adrenal-crisis 25 g maximum automatically.',
            'Wait for the next scheduled glucose in 4 hours.',
          ],
          answer: 'A',
          why: 'Stop the infusion first. Outside ketoacidosis and adrenal crisis, the order set owns the gram dose. One push does not cover an infusion that is still running, so recheck.',
        },
      ],
      pearls: [
        'Under 250 mg/dL in ketoacidosis: dextrose in the fluid, insulin down to 0.05 units/kg per hour, insulin not stopped.',
        'The 25 g maximum belongs to adrenal crisis.',
        'Sedation hides hypoglycemia. Recheck.',
      ],
      pitfalls: [
        'Stopping insulin in ketoacidosis because the glucose fell.',
        'A reflex 25 g for every low glucose.',
        'Leaving the infusion on.',
      ],
      related: [
        { href: '/topics/endocrine-emergencies/diabetic-ketoacidosis', label: 'Diabetic ketoacidosis' },
        { href: '/topics/endocrine-emergencies/adrenal-crisis', label: 'Adrenal crisis' },
        { href: '/topics/endocrine-emergencies/hyperosmolar-state', label: 'Hyperosmolar state' },
      ],
    },
  ),
  teachingLesson(
    'thyroid-storm',
    'Thyroid storm',
    'Hot, fast, and delirious, with a trigger. Thionamide before iodine.',
    1,
    {
      bedside:
        'Thyroid storm is a hot, fast, delirious patient with thyrotoxicosis and a trigger. The trigger is often infection, surgery, a missed dose, or iodine. Give a thionamide before iodine, and wait at least 1 hour between them. Propylthiouracil is loaded at 500 to 1000 mg, then 250 mg every 4 hours. Methimazole, 60 to 80 mg daily, is the alternative. A beta blocker slows the rate. Propranolol also blocks conversion of T4 to T3. ATA 2016 Table 7 lists propranolol 60 to 80 mg by mouth every 4 hours. If the heart is failing, the local order set sets the milligrams. Hydrocortisone 300 mg intravenously, then 100 mg every 8 hours, is a common stress dose.',
      rounds:
        '“Storm. The trigger is the pneumonia. Propylthiouracil 500 mg is in, and iodine waits at least an hour. Propranolol is next if the heart can take it. Hydrocortisone 300 mg is ordered. We are cooling and supporting the rate. Antibiotics are for the pneumonia, not for the hormone.”',
      mechanism:
        'Excess thyroid hormone drives heart rate, temperature, and agitation. A trigger tips a vulnerable patient into storm. A thionamide blocks new hormone synthesis. Iodine blocks release of hormone that is already made. If iodine is given first, the gland can use that iodine to make more hormone. Propranolol slows the heart and reduces conversion of T4 to T3. A failing heart may not tolerate a full oral dose, which is why the milligrams change. Glucocorticoids cover coexisting adrenal insufficiency and also reduce conversion of T4 to T3. Treating the hormone and missing the pneumonia leaves the patient in storm.',
      algorithm: [
        'Recognize hot, fast, and delirious in a patient with known or suspected thyrotoxicosis. Name the trigger: infection, surgery, a missed drug, or iodine.',
        'Support the airway, cool the patient, and treat the rate while the drugs are drawn.',
        'Give a thionamide first. Propylthiouracil: 500 to 1000 mg load, then 250 mg every 4 hours. Or methimazole 60 to 80 mg daily.',
        'Give iodine at least 1 hour after the thionamide. The local order set sets the drops.',
        'Give a beta blocker unless the heart is in shock. Propranolol 60 to 80 mg by mouth every 4 hours is the Table 7 dose and also blocks T4 to T3 conversion. If the heart is failing, the local order set sets the milligrams.',
        'Give hydrocortisone 300 mg intravenously, then 100 mg every 8 hours.',
        'Treat the trigger in the same hour as the hormone.',
      ],
      table: {
        caption: 'The blocking order',
        headers: ['Drug', 'Dose', 'When'],
        rows: [
          ['Propylthiouracil', '500 to 1000 mg, then 250 mg every 4 hours', 'First'],
          ['Methimazole', '60 to 80 mg daily', 'Alternative to propylthiouracil'],
          ['Iodine', 'The local order set sets the drops', 'At least 1 hour after the thionamide'],
          ['Propranolol', '60 to 80 mg by mouth every 4 hours', 'If the heart can tolerate it'],
          ['Hydrocortisone', '300 mg IV, then 100 mg every 8 hours', 'With the antithyroid drugs'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Fever, a fast rate, and delirium in a patient with thyrotoxicosis, usually after infection, surgery, a missed dose, or iodine. The defining finding is the decompensation, not a mildly elevated hormone in a calm patient.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Thyroid hormone increases heart rate, temperature, and agitation. Stored hormone is released if iodine reaches a gland that is still synthesizing. That is why the thionamide comes first. Peripheral conversion of T4 to T3 continues unless a beta blocker and a glucocorticoid are part of the plan.`,
        },
        {
          heading: 'First actions',
          body: `Cool the patient, support the airway and the rate, and treat the trigger. Give propylthiouracil 500 to 1000 mg, then 250 mg every 4 hours, or methimazole 60 to 80 mg daily. Wait at least 1 hour before iodine. Give propranolol 60 to 80 mg every 4 hours if the heart can take it, and hydrocortisone 300 mg intravenously followed by 100 mg every 8 hours.`,
        },
        {
          heading: 'The error',
          body: `Iodine before the thionamide. A sedative as the only order. A full dose of beta blocker in a heart that is already failing. Missing the pneumonia, the wound, or the missed pills.`,
        },
        {
          heading: 'Who to call',
          body: `Call endocrinology because the blocking order and the trigger both need a specialist, and call the ICU lead if the airway or the rate is failing.`,
        },
      ],
      caseStem:
        'A patient with known hyperthyroidism is febrile, tachycardic, and delirious after an operation. The only orders are a benzodiazepine and iodine drops. Nobody has given a thionamide or looked for pneumonia.',
      caseMove:
        'Hold the iodine until a thionamide has been in for at least an hour. Give propylthiouracil or methimazole now. Examine and treat the trigger. Cool the patient. Add propranolol only if the heart can tolerate it, and give hydrocortisone.',
      questions: [
        {
          prompt: 'Iodine has been drawn up, and no thionamide has been given. What do you do?',
          choices: [
            'Give the thionamide now and wait at least 1 hour before iodine.',
            'Give the iodine immediately so release stops first.',
            'Give neither drug until a send-out thyroid panel returns.',
            'Give a benzodiazepine as the only treatment.',
          ],
          answer: 'A',
          why: 'A thionamide blocks synthesis. Iodine given first can feed more hormone production. The interval is at least 1 hour.',
        },
        {
          prompt: 'Which propylthiouracil regimen is the usual start in storm?',
          choices: [
            '500 to 1000 mg, then 250 mg every 4 hours. Methimazole 60 to 80 mg daily is the alternative.',
            '250 mg once, with iodine in the same syringe.',
            'A beta blocker only, with no thionamide.',
            'Whatever dose was used for ordinary hyperthyroidism last year, with no load.',
          ],
          answer: 'A',
          why: 'Storm is treated with a load, then 250 mg every 4 hours. Methimazole 60 to 80 mg daily is the other thionamide option. Iodine still waits.',
        },
        {
          prompt:
            'The patient is in storm and the chest radiograph shows pneumonia. A sedative is the only order. The missing actions are:',
          choices: [
            'Treat the pneumonia, give a thionamide, and support temperature and rate.',
            'More sedation, because agitation is the disease.',
            'Iodine first, then decide about antibiotics tomorrow.',
            'A fluid bolus as the specific treatment of storm.',
          ],
          answer: 'A',
          why: 'Storm has a trigger. The hormone sequence and the infection are treated together. Sedation does not block synthesis or release.',
        },
      ],
      pearls: [
        'Say the trigger in the same sentence as the storm.',
        'Thionamide first. Iodine at least an hour later.',
        'Propranolol milligrams fall if the heart is failing. The local order set sets them.',
      ],
      pitfalls: [
        'Iodine before the thionamide.',
        'A beta blocker as the only drug in a failing heart.',
        'Missing the infection.',
      ],
      related: [
        { href: '/topics/endocrine-emergencies', label: 'Endocrine Emergencies' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  teachingLesson(
    'myxedema',
    'Myxedema',
    'Cold, slow, and often a carbon dioxide problem. Hormone and steroid together.',
    2,
    {
      bedside:
        'Myxedema coma is hypothermia, bradycardia, and a falling mental status from severe lack of thyroid hormone. It is often an airway and a carbon dioxide problem. Give intravenous levothyroxine. The loading dose is 200 to 400 mcg, lower if the patient is small, older, or has coronary disease or an arrhythmia. Thereafter give about 1.6 mcg/kg per day, reduced to 75 percent while it is intravenous. Give hydrocortisone 100 mg intravenously before or with the thyroid hormone, until adrenal insufficiency is excluded. Severe cases may also get liothyronine: load 5 to 20 mcg, then 2.5 to 10 mcg every 8 hours. Do not flood the patient with crystalloid. Do not wait on a send-out TSH if the patient is crashing.',
      rounds:
        '“Myxedema. The carbon dioxide is 78 and the patient is barely breathing. Ventilation is being supported. Hydrocortisone 100 mg is in. Levothyroxine 300 mcg intravenously is the load, inside the 200 to 400 mcg range. We are looking for infection and a sedative. Fluids are careful. The TSH will not change the first hour.”',
      mechanism:
        'Severe lack of thyroid hormone slows breathing, heart rate, and thought. The respiratory drive fails, so carbon dioxide rises. Replacing hormone too fast, or with a large volume load, stresses a heart that is already slow and stiff. Adrenal insufficiency can sit beside myxedema. Thyroid hormone can increase cortisol clearance, so a glucocorticoid is given until adrenal failure is excluded. Infection, a sedative, and cold exposure are common reasons the patient tipped into coma. Liothyronine is active hormone. It is added in severe cases because conversion of T4 to T3 is impaired, and the dose is kept small because the heart is fragile.',
      algorithm: [
        'Support the airway and the ventilation. A rising carbon dioxide is part of the disease, not an incidental blood gas.',
        'Give hydrocortisone 100 mg intravenously before or with thyroid hormone.',
        'Give levothyroxine 200 to 400 mcg intravenously as a load. Use a lower load if the patient is small, older, or has coronary disease or an arrhythmia. Thereafter give about 1.6 mcg/kg per day, reduced to 75 percent while it is intravenous.',
        'In a severe case, endocrine may add liothyronine: load 5 to 20 mcg, then 2.5 to 10 mcg every 8 hours. Do not stack a large dose.',
        'Look for infection, a sedative, and cold exposure. Treat what you find.',
        'Warm the patient. Give fluid carefully. Do not give a large crystalloid bolus as the treatment.',
        'Do not wait on a send-out TSH to treat a crashing patient.',
      ],
      table: {
        caption: 'Replacement in myxedema coma',
        headers: ['Drug', 'Dose', 'Why'],
        rows: [
          ['Hydrocortisone', '100 mg IV', 'Before or with thyroid hormone, until adrenal failure is excluded'],
          ['Levothyroxine', 'Load 200 to 400 mcg IV, then about 1.6 mcg/kg per day, reduced to 75 percent while intravenous', 'The hormone that is missing'],
          ['Liothyronine', 'Load 5 to 20 mcg, then 2.5 to 10 mcg every 8 hours', 'Severe cases, with endocrine'],
          ['Crystalloid', 'Careful, not a flood', 'The heart does not tolerate a large bolus'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `An older patient, or any patient with hypothyroidism, who is hypothermic, bradycardic, and altered. The defining finding is hypoventilation with a high carbon dioxide, not a low TSH from last year in a patient who is awake.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Thyroid hormone deficiency slows the respiratory drive and the heart. Carbon dioxide retention follows. Cortisol reserve may be low, and thyroid hormone replacement increases cortisol demand. A large fluid load fills a heart that cannot move it forward.`,
        },
        {
          heading: 'First actions',
          body: `Support ventilation. Give hydrocortisone 100 mg intravenously. Give levothyroxine 200 to 400 mcg intravenously, lower if the patient is small, older, or has coronary disease or an arrhythmia, then about 1.6 mcg/kg per day reduced to 75 percent while intravenous. Add liothyronine only in a severe case: load 5 to 20 mcg, then 2.5 to 10 mcg every 8 hours, with endocrine. Warm the patient, look for infection and a sedative, and do not give a large crystalloid bolus.`,
        },
        {
          heading: 'The error',
          body: `A wide-open fluid bolus. Thyroid hormone with no glucocorticoid. Waiting on a send-out laboratory result while the patient is not protecting the airway.`,
        },
        {
          heading: 'Who to call',
          body: `Call the airway team for hypoventilation, and call endocrinology because the levothyroxine load and any liothyronine are their range to narrow.`,
        },
      ],
      caseStem:
        'An older patient is hypothermic, bradycardic, and hypoventilating, with a carbon dioxide of 80 mm Hg. A colleague orders two liters of crystalloid and no hormone, and plans to wait for a TSH before any drug.',
      caseMove:
        'Support ventilation now. Give hydrocortisone 100 mg intravenously and levothyroxine 200 to 400 mcg intravenously. Do not wait for the TSH. Do not flood the heart. Look for infection and a sedative.',
      questions: [
        {
          prompt:
            'Hypothermia, bradycardia, a carbon dioxide of 80 mm Hg, and coma. The first drug orders are:',
          choices: [
            'Hydrocortisone 100 mg intravenously, and levothyroxine 200 to 400 mcg intravenously, while ventilation is supported.',
            'A TSH, and no drug until it returns.',
            'Two liters of crystalloid, and no hormone.',
            'Liothyronine 100 mcg as the only drug.',
          ],
          answer: 'A',
          why: 'Ventilation comes first. Hydrocortisone 100 mg accompanies thyroid hormone until adrenal insufficiency is excluded. The levothyroxine load is 200 to 400 mcg. Treatment does not wait on a send-out TSH in a crashing patient.',
        },
        {
          prompt: 'Why not give a large crystalloid bolus as the treatment of myxedema?',
          choices: [
            'The heart is slow and does not tolerate a flood. Fluid is given carefully.',
            'These patients are always volume-overloaded, so no fluid is ever given.',
            'Crystalloid replaces thyroid hormone.',
            'A bolus is required before any glucocorticoid.',
          ],
          answer: 'A',
          why: 'Hypothermia and bradycardia do not mean the tank is empty. A large bolus worsens congestion in a heart that cannot move the volume.',
        },
        {
          prompt: 'When is liothyronine added, and at what dose?',
          choices: [
            'In severe cases, load 5 to 20 mcg, then 2.5 to 10 mcg every 8 hours, with endocrinology. It is not a large substitute for levothyroxine.',
            'In every patient, 100 mcg, before hydrocortisone.',
            'Only after the TSH returns, at whatever dose is on the outpatient bottle.',
            'Never, because T3 worsens carbon dioxide clearance by definition.',
          ],
          answer: 'A',
          why: 'The ATA 2014 note for severe myxedema is a liothyronine load of 5 to 20 mcg, then 2.5 to 10 mcg every 8 hours, because conversion of T4 to T3 is impaired. The dose stays in that range. Hydrocortisone and levothyroxine are still given.',
        },
      ],
      pearls: [
        'Carbon dioxide is the clue.',
        'Hydrocortisone 100 mg before or with the thyroid hormone.',
        'The TSH does not gate treatment of a crashing patient.',
      ],
      pitfalls: [
        'A flood of crystalloid.',
        'Hormone with no search for infection or a sedative.',
        'Waiting on the laboratory while the airway fails.',
      ],
      related: [
        { href: '/topics/endocrine-emergencies', label: 'Endocrine Emergencies' },
        { href: '/topics/airway-management', label: 'Airway Management' },
        { href: '/topics/respiratory-failure/hypercapnic-respiratory-failure-management', label: 'Hypercapnic failure' },
      ],
    },
  ),
]
