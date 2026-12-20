const akiHubMap = `## What this hub is for

This is the kidney that has stopped keeping up, and the electrolyte that will hurt the patient tonight. The decision is whether the kidney is under-filled, obstructed, or already hurt, and whether dialysis is for a refractory emergency.

## When you are here

- Urine output has fallen or creatinine has jumped.
- Potassium, sodium, phosphate, or calcium is the threat in front of you.
- Someone is about to give a liter to wet lungs.
- Dialysis is being requested for a laboratory number.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Hypernatremia](/topics/aki-and-electrolytes/hypernatremia-and-free-water) | The sodium is rising |
| [Hypokalemia](/topics/aki-and-electrolytes/hypokalemia-and-hypomagnesemia) | The potassium will not stay up |
| [Sodium, not seizing](/topics/aki-and-electrolytes/sodium-not-seizing) | The sodium is low and the patient is awake |
| [Obstruction](/topics/aki-and-electrolytes/obstruction-and-the-bland-sediment) | Urine has stopped and the bladder is unchecked |
| [Hyperkalemia](/topics/aki-and-electrolytes/hyperkalemia) | The potassium or the ECG is the threat |
| [Renal replacement](/topics/aki-and-electrolytes/when-to-start-renal-replacement) | Someone wants dialysis for a laboratory number |
| [Continuous renal replacement](/topics/aki-and-electrolytes/continuous-renal-replacement) | The prescription, the citrate, or the effluent dose is the question |
| [Calcium and transfusion](/topics/aki-and-electrolytes/calcium-magnesium-and-the-transfusion) | The pressure stays down during transfusion |

## The first moves

| Moment | What you do | Lesson |
| --- | --- | --- |
| Wide QRS or other ECG change from potassium | 30 mL of 10% calcium gluconate over 10 minutes, then 10 units of soluble insulin in 25 g of glucose. The hyperkalemia lesson owns the rest | [Hyperkalemia](/topics/aki-and-electrolytes/hyperkalemia) |
| Seizure from a low sodium | 100 mL of 3 percent saline over 10 minutes, then stop pushing. A high-risk rise is no more than 8 mEq/L in 24 hours | [Sodium, not seizing](/topics/aki-and-electrolytes/sodium-not-seizing) |
| No urine | Empty the bladder. Stage with KDIGO before a bolus into wet lungs | [Obstruction](/topics/aki-and-electrolytes/obstruction-and-the-bland-sediment) |
| Rising sodium | Stop unneeded saline. Replace free water. A chronic fall is no faster than 10 mEq/L in 24 hours | [Hypernatremia](/topics/aki-and-electrolytes/hypernatremia-and-free-water) |
| Dialysis question | A refractory emergency, not the creatinine. The effluent dose and the citrate protocol are on the continuous-therapy lesson | [Renal replacement](/topics/aki-and-electrolytes/when-to-start-renal-replacement) |

## KDIGO stage

Creatinine enters the definition with a rise of at least 0.3 mg/dL within 48 hours, or a rise to at least 1.5 times baseline within 7 days.

| Stage | Creatinine | Urine output |
| --- | --- | --- |
| 1 | 1.5 to 1.9 times baseline, or a rise of at least 0.3 mg/dL | Under 0.5 mL/kg/h for 6 to 12 hours |
| 2 | 2.0 to 2.9 times baseline | Under 0.5 mL/kg/h for at least 12 hours |
| 3 | At least 3 times baseline, at least 4.0 mg/dL, or renal replacement | Under 0.3 mL/kg/h for at least 24 hours, or anuria for at least 12 hours |

A fractional excretion of sodium under 1 percent suggests a prerenal state only when no diuretic is on. The fraction is urine sodium times plasma creatinine, divided by plasma sodium times urine creatinine, times 100.

## Hyperkalemia

Severe hyperkalemia is a potassium of at least 6.5 mmol/L. An urgent 12-lead ECG is for a potassium of at least 6.0 mmol/L. ECG changes, including a peaked T wave, get 30 mL of 10% calcium gluconate over 10 minutes. Calcium chloride, 10 mL of 10% over 5 minutes, is for resuscitation. Then 10 units of soluble insulin in 25 g of glucose. If the glucose is under 7.0 mmol/L, follow with 10% glucose at 50 mL/hour for 5 hours. Nebulized salbutamol 10 to 20 mg is an adjunct, not the only drug. The steps, the binder, and the dialysis call are on [Hyperkalemia](/topics/aki-and-electrolytes/hyperkalemia).

## Hyponatremia with seizures

Give 100 mL of 3 percent saline over 10 minutes. Repeat if seizures continue, then stop pushing. The European bolus is 150 mL over 20 minutes. When the risk of osmotic demyelination is high, do not raise the sodium more than 8 mEq/L in 24 hours. Alcohol use, malnutrition, liver disease, and a very low sodium mark that risk.

## Hypophosphatemia on the ventilator

A phosphate below 1.0 mg/dL is a common threshold for severe depletion. Respiratory muscles fail in that range. Look for it during refeeding, treatment of diabetic ketoacidosis, and a patient who will not wean. The order set sets the phosphate product and the millimoles.

## Calcium during transfusion

Citrate binds ionized calcium. The European trauma guideline recommends keeping ionized calcium in the normal range during massive transfusion and correcting a low value with calcium chloride. A common protocol floor is above 1.0 mmol/L. Calcium gluconate 1 to 2 g can be given through a peripheral vein. Calcium chloride 1 g goes through a central line.

## Related

- [Acid-Base Disorders](/topics/acid-base-disorders) for the gap and the compensation.
- [Shock and Hemodynamics](/topics/shock-hemodynamics) when perfusion is why the kidney failed.
- [Fluid Resuscitation](/topics/fluid-resuscitation) for the next liter.
- [Sepsis](/topics/sepsis-and-source-control) when infection is the cause.

---
`

export const akiTopic = {
  slug: 'aki-and-electrolytes',
  title: 'AKI and Electrolytes',
  description:
    'Stage AKI, separate a kidney that is under-filled from one that is already hurt, and treat the electrolyte emergency in front of you.',
  content: akiHubMap,
}

const neuroHubMap = `## What this hub is for

The patient who will not wake, will not stop seizing, or is herniating. The decision is the exam, the airway, and whether the next call is neurosurgery or a toxic-metabolic plan.

## When you are here

- The patient will not wake, or the seizure will not stop.
- A pupil changes and the exam falls.
- Sudden weakness, and the note is being finished before the stroke alert.
- Hours after cardiac arrest, someone wants a prognosis.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Status epilepticus](/topics/neuro-basics/status-epilepticus) | The seizure will not stop |
| [After cardiac arrest](/topics/neuro-basics/post-cardiac-arrest-care) | Hours after return of circulation |
| [Brain death](/topics/neuro-basics/brain-death) | Death by neurologic criteria is the question |
| [Stroke alerts](/topics/neuro-basics/stroke-alerts) | Sudden deficit |
| [Raised intracranial pressure](/topics/neuro-basics/raised-intracranial-pressure) | Herniation |
| [Meningitis](/topics/neuro-basics/meningitis-at-the-bedside) | Fever, a stiff neck, and shock |
| [Weakness and the diaphragm](/topics/neuro-basics/weakness-and-the-diaphragm) | The pump is failing before the saturation |
| [Devastating brain injury](/topics/neuro-basics/devastating-brain-injury) | You are being asked for an outcome too early |

## The first moves

| Moment | What you do | Lesson |
| --- | --- | --- |
| Will not wake | Glucose. If it is low, 25 g intravenous dextrose. Protect the airway. Examine arousal, pupils, cornea, motor response, and breathing | Coma, below |
| Still seizing | IM midazolam 10 mg if heavier than 40 kg, or IV lorazepam. One full dose, and lorazepam may be repeated once. Then levetiracetam, fosphenytoin, or valproate | [Status epilepticus](/topics/neuro-basics/status-epilepticus) |
| Sudden weakness | Last known well, glucose, and the stroke team | [Stroke alerts](/topics/neuro-basics/stroke-alerts) |
| Unequal pupil | Airway, head up, mannitol 0.25 to 1 g/kg for herniation, neurosurgery. No lumbar puncture | [Raised intracranial pressure](/topics/neuro-basics/raised-intracranial-pressure) |

## Coma

Check glucose before the localization. Adult hypoglycemia is 25 g of intravenous dextrose, then a recheck. Protect the airway if they cannot. The exam that changes the next call is a new pupil difference, posturing, or no response.

## Status epilepticus

A convulsion that is still going at 5 minutes is status. Give one full benzodiazepine dose then, not small repeats. Intramuscular midazolam is 10 mg if the patient is heavier than 40 kg and 5 mg if the weight is 13 to 40 kg. Intravenous lorazepam in that same trial was 4 mg above 40 kg and 2 mg from 13 to 40 kg. The Veterans Affairs trial used intravenous lorazepam 0.1 mg/kg. Lorazepam may be repeated once at the full dose. If the seizure is still going at 20 minutes, give levetiracetam 60 mg/kg (maximum 4500 mg), fosphenytoin 20 mg phenytoin equivalents/kg (maximum 1500 mg), or valproate 40 mg/kg (maximum 3000 mg), each over 10 minutes. None of the three won. At 40 minutes, an anesthetic infusion needs continuous EEG. The sequence is on [Status epilepticus](/topics/neuro-basics/status-epilepticus).

## Alcohol withdrawal

Tremor, autonomic surge, seizure, and withdrawal delirium are one illness. Benzodiazepines are the treatment, given to the symptoms. The milligrams are the order set, because protocols differ. Ask what else they take. Baclofen, gabapentin, and benzodiazepine withdrawal can look the same.

## After cardiac arrest

Hirsch and colleagues, the 2025 American Heart Association guideline, say keep mean arterial pressure at least 65 mm Hg (Class 1). Once oxygen saturation can be measured, titrate to 90 to 98 percent (Class 2a). Keep PaCO2 generally 35 to 45 mm Hg (Class 1). For an adult who does not follow commands, hold temperature between 32 °C and 37.5 °C (Class 1). It is reasonable to continue that control for at least 36 hours (Class 2a). Prognosis is multimodal, not one finding, and it is reasonable to put the pieces together at a minimum of 72 hours after normothermia and after sedatives are stopped (Class 2a). The steps are on [After cardiac arrest](/topics/neuro-basics/post-cardiac-arrest-care).

## Brain death

Death by neurologic criteria requires a cause that can destroy the brain, a temperature of at least 36 °C, and, in adults, a systolic pressure of at least 100 mm Hg and a mean pressure of at least 75 mm Hg. The exam must show coma, no brainstem reflexes, and apnea. The apnea test is consistent when there are no breaths, the pH is under 7.30, and the PaCO2 is at least 60 mm Hg and at least 20 mm Hg above the pre-test baseline. An ancillary test does not replace an exam that can still be done. The steps are on [Brain death](/topics/neuro-basics/brain-death).

## Related

- [Airway Management](/topics/airway-management) when the brain is an airway problem.
- [Cardiac Emergencies](/topics/cardiac-emergencies) for the arrest that caused the coma.
- [Endocrine Emergencies](/topics/endocrine-emergencies) when glucose or the thyroid is the cause.
- [Sepsis](/topics/sepsis-and-source-control) when meningitis is septic shock.
- [Stroke alerts](/topics/neuro-basics/stroke-alerts), [raised intracranial pressure](/topics/neuro-basics/raised-intracranial-pressure), and [devastating brain injury](/topics/neuro-basics/devastating-brain-injury).

---
`

export const neuroTopic = {
  slug: 'neuro-basics',
  title: 'Neuro Basics',
  description:
    'Coma, status epilepticus, alcohol withdrawal, and the first hours after cardiac arrest. Prognosis waits.',
  content: neuroHubMap,
}

const giHubMap = `## What this hub is for

Bleeding into the gut, a liver that is failing, and an abdomen that needs a surgeon. Separate blood loss, infection in ascites, a pressure problem, and dead bowel.

## When you are here

- Hematemesis, melena, or hypotension with blood from below.
- Known cirrhosis with confusion, fever, or a tense abdomen.
- Encephalopathy and a coagulopathy in a liver that was not cirrhotic.
- Epigastric pain after alcohol or a stone.
- Pain out of proportion to a soft exam.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Upper GI bleed](/topics/gi-and-liver/upper-gi-bleed) | Vomiting blood, or black stool with a stomach source |
| [Lower GI bleed](/topics/gi-and-liver/lower-gi-bleed) | Blood is coming from below |
| [Acute liver failure](/topics/gi-and-liver/acute-liver-failure) | New confusion and a liver coagulopathy, and the liver was not already cirrhotic |
| [Cirrhosis in the ICU](/topics/gi-and-liver/cirrhosis-in-the-icu) | Variceal bleeding, infected ascites, or encephalopathy |
| [Acute pancreatitis](/topics/gi-and-liver/acute-pancreatitis) | Epigastric pain after alcohol or a stone |
| [Bowel ischemia](/topics/gi-and-liver/bowel-ischemia) | Pain out of proportion to a soft abdomen |
| [Abdominal compartment](/topics/gi-and-liver/abdominal-compartment-syndrome) | The belly is tense and an organ is newly failing |
| [Feeding intolerance](/topics/gi-and-liver/feeding-intolerance-and-the-acute-abdomen) | A quiet belly after an operation, or pain that is not ileus |
| [Intra-abdominal infection](/topics/gi-and-liver/intra-abdominal-infection) | The duct, the abscess, or the peritoneum is still closed |

## The first moves

| Moment | What you do | Lesson |
| --- | --- | --- |
| Vomiting blood, unstable | Crystalloid for the pressure now. Do not wait for a hemoglobin of 7 g/dL. Endoscopy after resuscitation, within 24 hours. Intubate for active hematemesis, agitation, or encephalopathy with an unprotected airway. | [Upper GI bleed](/topics/gi-and-liver/upper-gi-bleed) |
| Stable upper bleed, no cardiovascular disease | Transfuse when hemoglobin is 7 g/dL or below. Aim at 7 to 9 g/dL after transfusion. | [Upper GI bleed](/topics/gi-and-liver/upper-gi-bleed) |
| Stable upper bleed, cardiovascular disease | Transfuse when hemoglobin is 8 g/dL or below. Aim at 10 g/dL or higher after transfusion. | [Upper GI bleed](/topics/gi-and-liver/upper-gi-bleed) |
| Ulcer treated at endoscopy, or an adherent clot left alone | High-dose proton-pump inhibitor. One schedule is 80 mg intravenously, then 8 mg/hour for 72 hours. Twice-daily intravenous or oral high-dose regimens are alternatives. The order set chooses the schedule. | [Upper GI bleed](/topics/gi-and-liver/upper-gi-bleed) |
| Variceal bleeding | Octreotide and ceftriaxone are on the cirrhosis lesson. Octreotide is not the nonvariceal drug. | [Cirrhosis](/topics/gi-and-liver/cirrhosis-in-the-icu) |
| Ascites neutrophils at least 250 | Cefotaxime 2 g IV every 8 hours | [Cirrhosis](/topics/gi-and-liver/cirrhosis-in-the-icu) |
| New encephalopathy, coagulopathy, no chronic liver disease | Call a transplant center. If acetaminophen is possible, start the three-bag intravenous acetylcysteine regimen. | [Acute liver failure](/topics/gi-and-liver/acute-liver-failure) |
| Pancreatitis | Lactated Ringer solution. Reassess within 6 hours. No prophylactic antibiotics. The hourly rate is the order set. Early ERCP if there is cholangitis. | [Acute pancreatitis](/topics/gi-and-liver/acute-pancreatitis) |
| Cholangitis in shock | Drain now. Metronidazole 500 mg IV every 8 hours if the beta-lactam is a cephalosporin | [Intra-abdominal infection](/topics/gi-and-liver/intra-abdominal-infection) |
| Pain out of proportion | CT angiography as soon as possible. Call surgery. A normal lactate does not clear the diagnosis. | [Bowel ischemia](/topics/gi-and-liver/bowel-ischemia) |
| Tense abdomen, new organ failure | Bladder pressure. Above 20 mm Hg with organ failure is compartment syndrome | [Abdominal compartment](/topics/gi-and-liver/abdominal-compartment-syndrome) |

## Upper gastrointestinal bleeding

Gralnek and colleagues, the 2021 ESGE guideline, start with the circulation. If the patient is unstable, replace volume with crystalloid first. In a stable patient with no cardiovascular disease, transfuse red cells when the hemoglobin is 7 g/dL or lower, and aim at 7 to 9 g/dL afterward. In a stable patient with acute or chronic cardiovascular disease, transfuse at 8 g/dL or lower and aim at 10 g/dL or higher. Do not use octreotide for nonvariceal bleeding. After endoscopic hemostasis, or for an adherent clot that is not treated, give a high-dose proton-pump inhibitor: an intravenous bolus then an infusion, for example 80 mg then 8 mg/hour for 72 hours, or a twice-daily intravenous or oral high-dose regimen. The order set chooses which of those schedules. Endoscopy follows resuscitation and should happen within 24 hours. Urgent endoscopy at or before 12 hours is not recommended as a routine. Intubate before endoscopy for ongoing hematemesis, agitation, or encephalopathy with an airway the patient cannot protect.

## Acute liver failure

The 2017 EASL guideline defines acute liver failure as an acute abnormality of liver blood tests in a person without underlying chronic liver disease, a coagulopathy of liver cause, and a clinically apparent change in consciousness from hepatic encephalopathy. Call a transplant center. If acetaminophen is possible, or the time of ingestion is unknown, start intravenous acetylcysteine. The Acetadote label is a total of 300 mg/kg over 21 hours: 150 mg/kg in 200 mL of 5 percent dextrose over 60 minutes, then 50 mg/kg in 500 mL over 4 hours, then 100 mg/kg in 1,000 mL over 16 hours. Patients under 40 kg and patients who cannot take that volume use the weight-adjusted table on the label. If a known ingestion was more than 8 hours ago, start acetylcysteine immediately. A level drawn less than 4 hours after ingestion can mislead. Do not delay the transplant call or the antidote to chase a laboratory number. Plasma, if the patient is bleeding, is the order set.

## Pancreatitis

Tenner and colleagues, the 2024 ACG guideline, suggest moderately aggressive isotonic fluid, with more fluid if the patient is hypovolemic, and lactated Ringer solution rather than normal saline. Reassess volume within 6 hours and over the next 24 to 48 hours, with a falling BUN as the goal. Use caution when the heart or the kidney cannot take the fluid. The hourly rate is the order set. Do not give prophylactic antibiotics for severe pancreatitis, and do not give antibiotics for sterile necrosis. Give antibiotics when necrosis is infected, together with drainage when that is required. Suggest medical therapy rather than ERCP in the first 72 hours of biliary pancreatitis without cholangitis. If cholangitis is present, early ERCP within 24 hours is the key concept in that guideline. Mild pancreatitis can start a low-fat solid diet within 24 to 48 hours if the patient tolerates it.

## Bowel ischemia

Bala and colleagues, the 2017 WSES guideline, say severe abdominal pain out of proportion to the exam is acute mesenteric ischemia until it is disproven. No laboratory test is accurate enough to prove or exclude ischemic or dead bowel. An elevated lactate may assist and is common, and a normal lactate does not clear the diagnosis. CT angiography should be performed as soon as possible. Peritonitis means infarction has likely already happened: operate without delay. Start broad-spectrum antibiotics early, and give intravenous unfractionated heparin unless it is contraindicated. The antibiotic choice and the heparin rate are the order set. Do not call this ileus.

## Related

- [Shock & Hemodynamics](/topics/shock-hemodynamics) when the missing volume is blood.
- [Airway Management](/topics/airway-management) before intubating a patient who is vomiting.
- [Bleeding and Clots](/topics/bleeding-clots-and-reversal) for transfusion thresholds and reversal.
- [Sepsis](/topics/sepsis-and-source-control) when the abdomen is the source of shock.

---
`

export const giTopic = {
  slug: 'gi-and-liver',
  title: 'GI and Liver',
  description:
    'Upper gastrointestinal bleeding, acute liver failure, cirrhosis, compartment syndrome, pancreatitis, and bowel ischemia.',
  content: giHubMap,
}
