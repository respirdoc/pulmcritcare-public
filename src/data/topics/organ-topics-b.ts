import { renderTeachingPage, type TeachingPageInput } from '../teaching-page'

const bleeding: TeachingPageInput = {
  bedside: 'Decide whether the patient is bleeding, clotting, or both.',
  rounds: 'Name the drug, the last dose, and whether a procedure is planned.',
  mechanism:
    'Replacement restores what bleeding consumed. Reversal stops the drug effect. Anticoagulation limits extension of clot.',
  algorithm: ['Separate a stable patient from hemorrhagic shock before choosing a threshold.'],
  caseStem: 'A stable patient is not bleeding.',
  caseMove: 'Use the restrictive threshold unless shock or ischemia changes it.',
  questions: [],
  pearls: [],
  pitfalls: [],
}

const endocrineHubMap = `## What this hub is for

The metabolic emergency that looks like shock, coma, or fever. Decide which picture it is, whether insulin is safe to start, and which trigger is still untreated.

## When you are here

- Gap acidosis, ketones, and hyperglycemia.
- Extreme glucose, little ketone, and a falling mental status.
- Shock after steroids were stopped.
- Hot and fast, or cold and slow, in a patient with thyroid disease.
- A glucose crash on an insulin infusion.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Diabetic ketoacidosis](/topics/endocrine-emergencies/diabetic-ketoacidosis) | Gap acidosis, ketones, and diabetes or a glucose of at least 200 mg/dL |
| [Hyperosmolar state](/topics/endocrine-emergencies/hyperosmolar-state) | Extreme glucose, little ketone, and a falling mental status |
| [Adrenal crisis](/topics/endocrine-emergencies/adrenal-crisis) | Shock after steroids were stopped, or known adrenal disease with vomiting |
| [Hypoglycemia](/topics/endocrine-emergencies/hypoglycemia-in-the-icu) | The glucose is low, or an insulin infusion is still running |
| [Thyroid storm](/topics/endocrine-emergencies/thyroid-storm) | Febrile, fast, and delirious |
| [Myxedema](/topics/endocrine-emergencies/myxedema) | Cold, slow, and hypoventilating |

## The first moves

| Moment | What you do | Lesson |
| --- | --- | --- |
| Ketoacidosis, potassium under 3.5 mmol/L | Replace potassium at 10 mmol/h. Hold insulin until potassium is above 3.5 mmol/L. Then insulin 0.1 units/kg per hour. | [Diabetic ketoacidosis](/topics/endocrine-emergencies/diabetic-ketoacidosis) |
| Glucose below 250 mg/dL in ketoacidosis | Add 5 to 10 percent dextrose. Reduce insulin to 0.05 units/kg per hour. Keep glucose near 200 mg/dL until the ketone is under 0.6 mmol/L and the venous pH is at least 7.3 or the bicarbonate is at least 18 mmol/L. | [Diabetic ketoacidosis](/topics/endocrine-emergencies/diabetic-ketoacidosis) |
| Hyperosmolar state without much ketosis | Isotonic fluid. If the heart and kidneys allow it, 500 to 1,000 mL/h for the first 2 to 4 hours. Insulin 0.05 units/kg per hour when potassium is above 3.5 mmol/L. | [Hyperosmolar state](/topics/endocrine-emergencies/hyperosmolar-state) |
| Shock after steroids were stopped | Hydrocortisone 100 mg intravenously now, then 200 mg over 24 hours. One liter of isotonic saline in the first hour if the heart can take it. Do not wait on a cortisol level. | [Adrenal crisis](/topics/endocrine-emergencies/adrenal-crisis) |
| Glucose low on an insulin infusion | Stop the insulin. If this is adrenal crisis, the dextrose maximum single dose is 25 g. Otherwise the order set owns the gram dose. Recheck. | [Hypoglycemia](/topics/endocrine-emergencies/hypoglycemia-in-the-icu) |
| Hot, fast, and delirious | Thionamide first. Iodine at least 1 hour later. | [Thyroid storm](/topics/endocrine-emergencies/thyroid-storm) |
| Cold, slow, and hypoventilating | Support ventilation. Hydrocortisone 100 mg intravenously. Levothyroxine 200 to 400 mcg intravenously. | [Myxedema](/topics/endocrine-emergencies/myxedema) |

## Ketoacidosis

Umpierrez and colleagues, the 2024 ADA, EASD, AACE, JBDS, and DTS consensus, define diabetic ketoacidosis as diabetes or a glucose of at least 200 mg/dL, β-hydroxybutyrate of at least 3.0 mmol/L, and a metabolic acidosis. A glucose under 200 mg/dL does not exclude it. That picture is euglycemic ketoacidosis, including after an SGLT2 inhibitor. If potassium is under 3.5 mmol/L, give potassium at 10 mmol/h and hold insulin until potassium is above 3.5 mmol/L. Then start insulin at 0.1 units/kg per hour. In adults without renal or cardiac compromise, start isotonic saline or a balanced crystalloid at 500 to 1,000 mL/h for the first 2 to 4 hours. The order set sets the rate when the heart or the kidney cannot take that volume. Once glucose is under 250 mg/dL, add 5 to 10 percent dextrose and reduce insulin to 0.05 units/kg per hour, aiming near 200 mg/dL until ketoacidosis resolves. Resolution is a plasma ketone under 0.6 mmol/L and a venous pH of at least 7.3 or a bicarbonate of at least 18 mmol/L. Do not use a urine dipstick to decide it is over. Bicarbonate is not routine. If the pH is under 7.0, 100 mmol of 8.4 percent sodium bicarbonate in 400 mL of sterile water can be given every 2 hours until the pH is above 7.0. Find the trigger.

## Adrenal crisis

Bornstein and colleagues, the Endocrine Society 2016 guideline, recommend immediate parenteral hydrocortisone for suspected adrenal crisis, before the cortisol result. The adult dose is 100 mg intravenously, then 200 mg over the next 24 hours as a continuous infusion, or 50 mg every 6 hours. Give 1,000 mL of isotonic saline in the first hour, or 5 percent glucose in isotonic saline, if the circulation can take it. Later saline follows the patient. The order set sets that later rate. If hydrocortisone is unavailable, prednisolone is the alternative. Dexamethasone is the last choice. Mineralocorticoid replacement is not required while the hydrocortisone dose is above 50 mg in 24 hours.

## Hypoglycemia on an insulin infusion

Stop the insulin. During ketoacidosis, the 2024 consensus prevents the next low by adding dextrose and cutting the insulin when glucose is under 250 mg/dL, not by stopping insulin while ketones remain. In adrenal crisis, the Endocrine Society table uses dextrose 0.5 to 1 g/kg, or 2 to 4 mL/kg of 25 percent dextrose, with a maximum single dose of 25 g, infused slowly at 2 to 3 mL per minute. Outside that crisis table, the order set owns the gram dose and the recheck time. Recheck, because an infusion outlasts one push. Sedation hides the symptoms.

## Related

- [Acid-Base Disorders](/topics/acid-base-disorders) for the anion gap and respiratory compensation.
- [AKI and Electrolytes](/topics/aki-and-electrolytes) for potassium and phosphate.
- [Airway Management](/topics/airway-management) when myxedema is an airway problem.
- [Shock & Hemodynamics](/topics/shock-hemodynamics) when adrenal crisis is the shock.

---
`

export const endocrineTopic = {
  slug: 'endocrine-emergencies',
  title: 'Endocrine Emergencies',
  description:
    'Ketoacidosis, the hyperosmolar state, adrenal crisis, hypoglycemia, thyroid storm, and myxedema.',
  content: endocrineHubMap,
}

const bleedingHubMap = `## What this hub is for

Bleeding that has to be replaced, a clot that has to be treated, and a drug that has to be reversed. Decide whether the patient is stable before choosing a product.

## When you are here

- A hemoglobin, a platelet count, or an INR is being treated as the whole patient.
- Someone wants a filter instead of anticoagulation.
- The platelet count falls on heparin and a new clot appears.
- Platelets are low, red cells are fragmenting, and the kidney is not the main failure.
- Trauma is bleeding and the blood bank is being called.
- Bleeding starts during a thrombolytic.
- A direct oral anticoagulant and a serious bleed arrive together.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Venous thromboembolism](/topics/bleeding-clots-and-reversal/venous-thromboembolism-treatment) | A confirmed clot, or shock from a pulmonary embolism |
| [Procedure holds](/topics/bleeding-clots-and-reversal/procedure-holds) | A neuraxial needle, or a recent stent and an elective case |
| [Platelets and plasma](/topics/bleeding-clots-and-reversal/platelets-plasma-and-fibrinogen) | A low count and no bleeding, or bleeding with a low fibrinogen |
| [Bleeding after a thrombolytic](/topics/bleeding-clots-and-reversal/bleeding-after-a-thrombolytic) | The headache or the bleed starts during the infusion |
| [Thrombotic thrombocytopenic purpura](/topics/bleeding-clots-and-reversal/thrombotic-thrombocytopenic-purpura) | Fragmented red cells and a low platelet count, and the kidney is not the main failure |
| [Heparin-induced thrombocytopenia](/topics/bleeding-clots-and-reversal/heparin-induced-thrombocytopenia) | The platelet count falls on heparin |
| [Massive transfusion](/topics/bleeding-clots-and-reversal/massive-transfusion) | Trauma is bleeding faster than a type-and-screen |

## The first moves

| Moment | What you do | Lesson |
| --- | --- | --- |
| Stable, no ischemia, hemoglobin below 7 g/dL | Transfuse red cells | Red cells, below |
| Acute coronary syndrome | AABB 2016 gives no ACS threshold. Its 8 g/dL recommendation is for preexisting cardiovascular disease | Red cells, below |
| Hypotensive and bleeding | Activate the hospital massive-transfusion protocol. The lesson has the ABC score, the 1:1:1 comparison, and tranexamic acid | [Massive transfusion](/topics/bleeding-clots-and-reversal/massive-transfusion) |
| Platelets falling on heparin | Stop every heparin, including flushes. A low 4Ts score does not get a HIT workup | [Heparin-induced thrombocytopenia](/topics/bleeding-clots-and-reversal/heparin-induced-thrombocytopenia) |
| Fragmented red cells and a very low platelet count | Draw ADAMTS13 before any blood product. Start plasma exchange and corticosteroids if suspicion is high. Do not wait on the result | [Thrombotic thrombocytopenic purpura](/topics/bleeding-clots-and-reversal/thrombotic-thrombocytopenic-purpura) |
| Serious bleeding on warfarin | Vitamin K 10 mg IV plus four-factor concentrate. The chart sets the concentrate from the INR | Warfarin and the oral anticoagulants, below |
| Serious bleeding on dabigatran | Idarucizumab 5 g IV | Warfarin and the oral anticoagulants, below |
| Stable confirmed clot, clearance at least 30 | Enoxaparin 1 mg/kg subcutaneously every 12 hours | [Venous thromboembolism](/topics/bleeding-clots-and-reversal/venous-thromboembolism-treatment) |
| Systemic thrombolysis chosen for embolism | Alteplase 100 mg IV over 2 hours | [Venous thromboembolism](/topics/bleeding-clots-and-reversal/venous-thromboembolism-treatment) |
| Headache during a thrombolytic | Stop the infusion. Cryoprecipitate 10 units if intracranial hemorrhage is likely | [Bleeding after a thrombolytic](/topics/bleeding-clots-and-reversal/bleeding-after-a-thrombolytic) |

## Red cells

A stable patient without ischemia is transfused at a hemoglobin of 7 g/dL. AABB 2016 also recommends 8 g/dL for orthopedic surgery, cardiac surgery, and preexisting cardiovascular disease (strong recommendation, moderate quality evidence). Those recommendations do not apply to acute coronary syndrome. AABB says an ACS threshold is not recommended because the evidence is insufficient. Massive bleeding ignores both numbers.

## Massive bleeding

Activate the hospital protocol. An ABC score of 2 or more (penetrating mechanism, a positive FAST, systolic pressure 90 mm Hg or less, heart rate at least 120) predicted massive transfusion with 75% sensitivity and 86% specificity in the derivation cohort. PROPPR compared 1:1:1 with 1:1:2 and did not show a significant mortality difference. The protocol owns the pack contents. Tranexamic acid is 1 g over 10 minutes, then 1 g over 8 hours, and the CRASH-2 timing analysis found harm when it was given more than 3 hours after injury. Calcium is on the AKI calcium lesson. The full steps are on [Massive transfusion](/topics/bleeding-clots-and-reversal/massive-transfusion).

## Disseminated intravascular coagulation and liver failure

Disseminated intravascular coagulation consumes platelets and fibrinogen because thrombin is widespread: sepsis, trauma, or an obstetric catastrophe, with falling platelets, falling fibrinogen, and a rising prothrombin time. Liver failure fails to make those proteins. The story separates them. If the patient is bleeding and fibrinogen is low, replace it. AHA/ASA 2018 gives additional cryoprecipitate if fibrinogen is under 200 mg/dL (Class IIb, LOE C-EO). NCS/SCCM 2016 suggests it if fibrinogen is less than 150 mg/dL (conditional recommendation, very low quality evidence).

## Heparin-induced thrombocytopenia

The 4Ts score runs from 0 to 8. Scores of 0 to 3, 4 to 5, and 6 to 8 are low, intermediate, and high. A low score has a negative predictive value of 0.998 in the Cuker meta-analysis. ASH recommends the 4Ts score rather than a gestalt, and recommends against HIT testing and empiric treatment when the score is low. Stop every heparin, including flushes, when the score is intermediate or high, and start a non-heparin anticoagulant. The order set owns that rate. Do not start warfarin until the platelet count has recovered, usually to at least 150 × 10⁹/L. The steps are on [Heparin-induced thrombocytopenia](/topics/bleeding-clots-and-reversal/heparin-induced-thrombocytopenia).

## Thrombotic thrombocytopenic purpura

Thrombocytopenia under 100 × 10⁹/L with microangiopathic hemolysis (schistocytes, low haptoglobin, a high lactate dehydrogenase) and a kidney that is relatively spared is the picture. Draw ADAMTS13 before plasma exchange or any blood product. If clinical suspicion is high, start plasma exchange and corticosteroids without waiting for the result. Activity under 10 IU/dL supports the diagnosis. Activity over 20 IU/dL points elsewhere. The steps are on [Thrombotic thrombocytopenic purpura](/topics/bleeding-clots-and-reversal/thrombotic-thrombocytopenic-purpura).

## Warfarin and the oral anticoagulants

Serious bleeding on warfarin: vitamin K 10 mg intravenously, plus four-factor prothrombin complex concentrate. The chart sets the concentrate dose from the INR and the weight. Serious bleeding on dabigatran: idarucizumab 5 g intravenously. For a factor Xa inhibitor, andexanet has two regimens, and which one depends on the drug, the dose, and the time since the last tablet. The lower regimen is a 400 mg bolus, then 4 mg/min for up to 120 minutes. The higher regimen is an 800 mg bolus, then 8 mg/min for up to 120 minutes.

## Antiplatelet drugs

There is no single reversal product. Platelet transfusion is a selected bleeding decision, not a reflex. A recent coronary stent changes the risk of stopping the P2Y12 inhibitor. That stop is a conversation with the cardiologist.

## Unstable pulmonary embolism

Shock from a pulmonary embolism is resuscitation and reperfusion. Anticoagulation of a stable clot, and alteplase 100 mg over 2 hours when systemic thrombolysis is chosen, are on the venous thromboembolism lesson. If that patient then bleeds, reversal is the decision above.

## Related

- [GI and Liver](/topics/gi-and-liver) when the bleed is gastrointestinal.
- [Shock & Hemodynamics](/topics/shock-hemodynamics) for obstructive clot and bleeding shock.
- [Respiratory Failure](/topics/respiratory-failure) for gas exchange in pulmonary embolism.
- [AKI and Electrolytes](/topics/aki-and-electrolytes) for calcium during massive transfusion.

---
`

export const bleedingTopic = {
  slug: 'bleeding-clots-and-reversal',
  title: 'Bleeding and Clots',
  description:
    'Transfusion thresholds, massive transfusion, HIT, and reversal of warfarin, dabigatran, and factor Xa inhibitors.',
  // Empty questions keep this hub to the map. The object stays so the endocrine and cardiac blocks can merge around it.
  content:
    bleeding.questions.length > 0
      ? `${bleedingHubMap}\n${renderTeachingPage(bleeding)}`
      : bleedingHubMap,
}

const cardiacHubMap = `## What this hub is for

The coronary occlusion, the flooded lung, the wide rhythm, the pressure that is injuring an organ, and the rhythm or the pericardium that is causing shock.

## When you are here

- Crushing pain and a diagnostic electrocardiogram.
- Upright, hypertensive, and drowning in edema.
- A wide rhythm, and the pulse is the first question.
- A very high blood pressure, and the exam decides whether it is an emergency.
- Atrial fibrillation or a slow rate that is itself the cause of shock.
- Hypotension, distended neck veins, and a pericardial effusion.
- The first hour after the pulse returns.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Acute coronary syndrome](/topics/cardiac-emergencies/acute-coronary-syndrome) | Ongoing pain and a diagnostic tracing |
| [Flash edema](/topics/cardiac-emergencies/flash-edema) | Upright, hypertensive, and drowning |
| [Wide-complex tachycardia](/topics/cardiac-emergencies/wide-complex-tachycardia) | A wide rhythm, with or without a pulse |
| [Hypertensive emergency](/topics/cardiac-emergencies/hypertensive-emergency) | A high number, and you need to know whether an organ is injured |

## The first moves

| Moment | What you do | Lesson |
| --- | --- | --- |
| Ongoing pain and ST elevation | Aspirin 162 to 325 mg chewed. Activate reperfusion. | [Acute coronary syndrome](/topics/cardiac-emergencies/acute-coronary-syndrome) |
| Wet and hypertensive | Sit up, noninvasive ventilation, and nitroglycerin | [Flash edema](/topics/cardiac-emergencies/flash-edema) |
| Wide complex, no pulse | Compressions and defibrillation. Epinephrine 1 mg intravenously every 3 to 5 minutes. | [Wide-complex tachycardia](/topics/cardiac-emergencies/wide-complex-tachycardia) |
| High pressure, no organ injury | Do not start an infusion to normalize the number | [Hypertensive emergency](/topics/cardiac-emergencies/hypertensive-emergency) |
| Atrial fibrillation causing shock or ischemia | Synchronized cardioversion | Unstable atrial fibrillation |
| Heart rate 28, shock, altered | Atropine 1 mg intravenously while pacing is prepared | Unstable bradycardia |
| Hypotension, distended neck veins, right-chamber collapse | Drain. Do not intubate first. | Tamponade |
| The pulse just returned | Airway, blood pressure, prevent fever, and hunt the cause | After the pulse returns |

## Unstable atrial fibrillation

Atrial fibrillation with a pulse that is causing shock, ischemia, or acute pulmonary edema is synchronized cardioversion. Do not spend hypotensive minutes on an oral rate-control drug. The energy is the adult setting on the defibrillator. If the blood pressure is acceptable and there is no ischemia or edema from the rate, control the rate and treat the trigger: infection, embolism, ischemia, withdrawal, or volume loss. The local order set sets the rate-control drug. Anticoagulation follows the hospital protocol, because the duration of the arrhythmia changes the clot risk.

## Unstable bradycardia

A slow rate that is itself the cause of shock, ischemia, or pulmonary edema is treated with atropine 1 mg intravenously, repeated every 3 to 5 minutes, to a maximum of 3 mg, while pacing is prepared. Pace if atropine is not the answer. Do not give a beta blocker. A stable slow rate is a search for a drug, ischemia, or a high potassium.

## After the pulse returns

Secure the airway, support the blood pressure, prevent fever, and hunt the cause, including coronary occlusion and pulmonary embolism. Do not declare a neurologic outcome in the first hour. Do not choose 33°C or 36°C as if one number were mandatory.

## Tamponade

Hypotension, distended neck veins, and a pericardial effusion with right-chamber collapse. This is obstructive shock. Drain it. Do not intubate as the first move. Positive-pressure ventilation can drop the remaining preload.

## Related

- [Shock & Hemodynamics](/topics/shock-hemodynamics) for vasopressors and for obstructive shock.
- [Neuro Basics](/topics/neuro-basics) for prognosis after the first hour.
- [Respiratory Failure](/topics/respiratory-failure) when the mask is failing in flash edema.
- [AKI and Electrolytes](/topics/aki-and-electrolytes) when potassium is the rhythm.

---
`

export const cardiacTopic = {
  slug: 'cardiac-emergencies',
  title: 'Cardiac Emergencies',
  description:
    'Acute coronary syndromes, flash edema, wide-complex tachycardia, hypertensive emergency, unstable atrial fibrillation, bradycardia, post-arrest care, and tamponade.',
  content: cardiacHubMap,
}
