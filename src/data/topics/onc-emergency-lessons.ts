import { teachingLesson } from '../teaching-page'

export const hypercalcemiaOfMalignancy = teachingLesson(
  'hypercalcemia-of-malignancy',
  'Hypercalcemia of malignancy',
  'Confusion and polyuria. Correct the calcium for albumin, then saline before a bisphosphonate.',
  2,
  {
    bedside:
      'Confusion, constipation, polyuria, or weakness in a patient with cancer is hypercalcemia until the lab returns. Correct the calcium for a low albumin. Zoledronic acid is labeled when the albumin-corrected calcium is at least 12 mg/dL. Severe symptoms, or a corrected calcium of 14 mg/dL or higher, also get calcitonin while the bisphosphonate is taking effect.',
    rounds:
      '“Breast cancer, confused and polyuric. Albumin is 2.5, calcium is 12.5, so the corrected calcium is 13.7. Saline is running. Calcitonin 4 units/kg every 12 hours is started because she is severely symptomatic. Zoledronic acid 4 mg over at least 15 minutes goes in after the creatinine is back and she is rehydrated. No diuretic as the treatment.”',
    mechanism:
      'The tumor releases calcium from bone or sends a humoral signal that raises calcium. The kidney wastes water with the calcium, so the patient is dry. Saline restores volume and increases calcium excretion. A bisphosphonate stops the bone release, but it takes days. Calcitonin lowers calcium within hours and then stops working. A loop diuretic does not treat the disease. It is for fluid overload after the patient has been filled.',
    algorithm: [
      'Correct the calcium when albumin is low: corrected calcium = measured calcium + 0.8 × (4.0 − albumin), with calcium in mg/dL and albumin in g/dL.',
      'Treat when there are symptoms or the corrected calcium is at least 12 mg/dL. Add calcitonin when symptoms are severe or the corrected calcium is at least 14 mg/dL.',
      'Start isotonic saline. The hourly rate is the order set, because heart failure changes it. Do not start a loop diuretic as the calcium treatment.',
      'After volume is in and creatinine is known, give zoledronic acid 4 mg intravenously over no less than 15 minutes. If calcium is still high, retreatment is considered after at least 7 days.',
      'Calcitonin starts at 4 units/kg subcutaneously or intramuscularly every 12 hours and is stopped by 48 to 72 hours, because tachyphylaxis sets in.',
      'Denosumab 120 mg subcutaneously is for hypercalcemia that has not responded to a bisphosphonate. The repeat schedule is the order set.',
      'Call oncology and nephrology if the mental status is falling or the kidney is failing.',
    ],
    table: {
      caption: 'What lowers the calcium',
      headers: ['Drug', 'Dose', 'When'],
      rows: [
        ['Isotonic saline', 'Order-set rate', 'First, unless the patient is in overt overload'],
        ['Calcitonin', '4 units/kg every 12 hours', 'Severe symptoms or corrected calcium at least 14'],
        ['Zoledronic acid', '4 mg IV over at least 15 minutes', 'Corrected calcium at least 12, after volume'],
        ['Denosumab', '120 mg subcutaneous', 'Not controlled by a bisphosphonate'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Polyuria, thirst, constipation, weakness, confusion, or a short QT, in a patient with myeloma, breast cancer, lung cancer, or another solid tumor. The measured calcium understates the problem when albumin is low.`,
      },
      {
        heading: 'Pathophysiology',
        body: `Bone resorption or a humoral signal raises serum calcium. Volume is lost in the urine. The heart and the brain fail when the level is high enough, which is why a corrected calcium of 14 mg/dL or marked symptoms is treated as severe even while the bisphosphonate has not yet worked.`,
      },
      {
        heading: 'First actions',
        body: `Calculate the corrected calcium. Give saline. If the patient is severely symptomatic or the corrected calcium is at least 14 mg/dL, start calcitonin 4 units/kg every 12 hours and plan to stop it within 48 to 72 hours. Give zoledronic acid 4 mg over at least 15 minutes once the patient is rehydrated and the creatinine is known. Check the ECG if the potassium and the calcium are both abnormal, and open tumor lysis if phosphate is rising too.`,
      },
      {
        heading: 'The error',
        body: `A loop diuretic as the first and only drug, or zoledronic acid before the patient has been given volume. Diuretic first makes a dry patient drier. Bisphosphonate in a dry, failing kidney is how the creatinine gets worse.`,
      },
      {
        heading: 'Who to call',
        body: `Call oncology for the cancer treatment and nephrology if the kidney will not tolerate saline or the calcium will not fall.`,
      },
    ],
    caseStem:
      'A patient with metastatic breast cancer is confused. Measured calcium is 12.8 mg/dL and albumin is 2.0 g/dL. A colleague orders furosemide as the only treatment and quotes a calcium cutoff from memory without correcting for albumin.',
    caseMove:
      'Corrected calcium is 12.8 + 0.8 × (4.0 − 2.0) = 14.4 mg/dL. Stop the diuretic-only plan. Start saline, calcitonin 4 units/kg every 12 hours, and zoledronic acid 4 mg over at least 15 minutes after volume and a creatinine. Call oncology.',
    questions: [
      {
        prompt: 'Measured calcium is 12.8 mg/dL and albumin is 2.0 g/dL. The corrected calcium is:',
        choices: [
          '14.4 mg/dL. This is severe, so saline and calcitonin start while zoledronic acid is arranged.',
          '12.8 mg/dL. Albumin does not change the number.',
          '10.8 mg/dL. Subtract 0.8 for every gram of missing albumin.',
          'A reason to start furosemide and nothing else.',
        ],
        answer: 'A',
        why: 'Add 0.8 mg/dL for each 1 g/dL of albumin below 4.0. 12.8 + 1.6 = 14.4.',
      },
      {
        prompt: 'When is zoledronic acid the labeled drug, and how is it given?',
        choices: [
          'Corrected calcium at least 12 mg/dL: 4 mg intravenously over no less than 15 minutes, after rehydration.',
          'Any calcium above normal: 4 mg as a rapid push before fluids.',
          'Only after a week of furosemide.',
          '8 mg over 5 minutes in every patient.',
        ],
        answer: 'A',
        why: 'The label threshold is a corrected calcium of at least 12 mg/dL, the dose is 4 mg, and the infusion is at least 15 minutes after volume.',
      },
      {
        prompt: 'Why is calcitonin stopped within a few days?',
        choices: [
          'Tachyphylaxis. It is a bridge for 48 to 72 hours, not the drug that keeps calcium down.',
          'It replaces zoledronic acid permanently.',
          'It is contraindicated once saline has been given.',
          'The effect grows stronger after a week.',
        ],
        answer: 'A',
        why: 'Calcitonin works in hours and then fades. The bisphosphonate is the durable antiresorptive drug.',
      },
    ],
    pearls: [
      'Correct for albumin before you decide the calcium is moderate.',
      'Saline first. Diuretic only if the patient is overloaded after volume.',
      'Calcitonin buys time. Zoledronic acid holds the line.',
    ],
    pitfalls: [
      'Furosemide as the only plan in a dry patient.',
      'Ignoring a low albumin.',
      'Pushing zoledronic acid in over a few minutes.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
      { href: '/topics/oncologic-emergencies/tumor-lysis-syndrome', label: 'Tumor lysis' },
    ],
  },
)

export const malignantCentralAirwayObstruction = teachingLesson(
  'malignant-central-airway-obstruction',
  'Malignant central airway obstruction',
  'Stridor or a wheeze that does not clear. Keep them breathing and upright.',
  3,
  {
    bedside:
      'Stridor, dyspnea that changes with position, or a monophonic wheeze that does not clear, in a patient with a lung or mediastinal mass, is malignant central airway obstruction. The remaining lumen depends on position and on the patient still breathing. Sit them up. Do not sedate them to lie flat for a scan. Facial swelling at the same time is superior vena cava syndrome as well.',
    rounds:
      '“Central lung mass, stridor when supine, wheeze unchanged after a nebulizer. Sitting up on oxygen. No sedative for the CT. Anesthesia and interventional pulmonology are here before anyone takes away respiratory drive. Radiation oncology is called for the lumen. We are not starting a steroid before a tissue diagnosis unless the airway is closing now.”',
    mechanism:
      'Tumor narrows the trachea or a main bronchus. Muscle tone and an upright position hold the remaining lumen open. A drug that stops spontaneous breathing, or a flat scanner, can close it. The same mass can compress the superior vena cava. A steroid can shrink a lymphoma fast enough to ruin the biopsy, so it is reserved for an airway that is closing or for a tumor already known to need it.',
    algorithm: [
      'Sit the patient up and give oxygen. Do not lay them flat for imaging or a line.',
      'If there is stridor, tiring, or a plan that requires them flat, call anesthesiology and interventional pulmonology before any sedative.',
      'If apnea would close the airway, the intubation has to be awake, with a team that can rescue a lost lumen. Do not invent a sedative dose to get through the scanner.',
      'Heliox can be a bridge while that team arrives. It does not open the tumor.',
      'The lumen is opened by rigid bronchoscopy, a stent, debulking, radiation, or tumor-directed treatment. Call those services the night stridor is heard.',
      'Do not give an empiric steroid before tissue is obtained unless the airway is closing and you cannot wait. If the face and the chest-wall veins are swollen, treat superior vena cava syndrome at the same time.',
    ],
    table: {
      caption: 'Airway and vein',
      headers: ['Finding', 'Meaning', 'First move'],
      rows: [
        ['Stridor or a fixed wheeze', 'Central airway', 'Upright, no sedation, airway team'],
        ['Swollen face, chest-wall veins', 'Superior vena cava', 'Upright, stent or radiation team'],
        ['Both', 'One mass, two problems', 'Airway team first if there is stridor'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Stridor, inability to lie flat, or a focal wheeze that a nebulizer does not clear. A known central lung mass or mediastinal mass makes this urgent. Look at the face and the chest wall so vena cava compression is not missed.`,
      },
      {
        heading: 'Pathophysiology',
        body: `The tumor occupies the lumen. What is left can collapse when tone is lost or the patient is laid flat. Sedation removes the drive that was stenting the airway open from the inside.`,
      },
      {
        heading: 'First actions',
        body: `Upright, oxygen, and the airway team in the room before a sedative. Image only in a position the patient can tolerate. Call interventional pulmonology and radiation oncology to open the lumen. Use heliox if it is available and the patient is still tiring.`,
      },
      {
        heading: 'The error',
        body: `A small sedative so the CT table can be flat, or a steroid started before a diagnosis in a patient who can still breathe safely. The sedative can close the airway. The steroid can make a lymphoma undiagnosable.`,
      },
      {
        heading: 'Who to call',
        body: `Call anesthesiology and interventional pulmonology because the lumen may have to be opened with a rigid bronchoscope, and radiation oncology because many of these tumors are treated from the outside.`,
      },
    ],
    caseStem:
      'A patient with a central lung mass has stridor when lying down and a wheeze that did not clear with a nebulizer. The face is not swollen. A colleague suggests a small sedative so the CT can be done flat. No airway clinician is in the room.',
    caseMove:
      'Sit them up and cancel the sedative. Call anesthesiology and interventional pulmonology before any drug that reduces respiratory drive. Image upright or not at all until that team agrees. Do not start a steroid before tissue unless the airway is actively closing.',
    questions: [
      {
        prompt: 'Why is a sedative for a flat CT the wrong first drug in stridor?',
        choices: [
          'It can remove the breathing that is holding a marginal airway open.',
          'Sedatives shrink malignant airway tumors.',
          'The scanner requires apnea.',
          'A nebulizer has already treated the mass.',
        ],
        answer: 'A',
        why: 'Position and muscle tone are part of the airway. Take them away only with a rescue you believe.',
      },
      {
        prompt: 'A monophonic wheeze does not clear with a nebulizer, and there is a central mass. This is:',
        choices: [
          'Central airway obstruction until a bronchoscopy team says otherwise.',
          'Asthma, so repeat the nebulizer and discharge.',
          'A reason to lay the patient flat for comfort.',
          'Superior vena cava syndrome even if the face is normal.',
        ],
        answer: 'A',
        why: 'A fixed wheeze plus a mass is the airway. Vena cava syndrome is the swollen face and the chest-wall veins.',
      },
      {
        prompt: 'When is an empiric steroid reasonable before a tissue diagnosis?',
        choices: [
          'When the airway is closing and you cannot wait for the biopsy.',
          'For every mediastinal mass, on arrival.',
          'Instead of calling interventional pulmonology.',
          'As a sedative-sparing way to lay the patient flat.',
        ],
        answer: 'A',
        why: 'Steroids can obscure lymphoma histology. That cost is accepted only if the airway will not wait.',
      },
    ],
    pearls: [
      'Upright is a treatment.',
      'A wheeze that does not clear is not automatically asthma.',
      'Stridor means the airway team is already called.',
    ],
    pitfalls: [
      'A convenience sedative.',
      'Laying the patient flat because the scanner default says so.',
      'A steroid that erases the diagnosis in a patient who is still safe to biopsy.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/oncologic-emergencies/superior-vena-cava-syndrome', label: 'Superior vena cava syndrome' },
      { href: '/topics/airway-management', label: 'Airway Management' },
      { href: '/topics/airway-management/awake-intubation', label: 'Awake intubation' },
    ],
  },
)

export const superiorVenaCavaSyndrome = teachingLesson(
  'superior-vena-cava-syndrome',
  'Superior vena cava syndrome',
  'Facial swelling worse when flat. Stent or treat the tumor. Do not diurese the vein open.',
  4,
  {
    bedside:
      'Facial and neck swelling, dilated chest-wall veins, and dyspnea worse when lying flat are superior vena cava syndrome. It becomes an immediate airway emergency if there is stridor or laryngeal edema. Sit the patient up. A diuretic does not open the vein. A stent, radiation, or tumor treatment does.',
    rounds:
      '“Mediastinal mass, swollen face, chest-wall veins, worse flat, no stridor. Head of the bed is up. No diuretic as the treatment, and no sedative for the scanner. Interventional radiology and radiation oncology are called for a stent or radiotherapy. We will not start a steroid before tissue unless the airway closes. If a clot is the cause and they are not bleeding, anticoagulation is the order set.”',
    mechanism:
      'The superior vena cava is thin-walled. A mass or a clot blocks return from the head and arms, so the face and chest wall swell and lying flat is intolerable. Cerebral edema and laryngeal edema are why some patients suddenly become emergencies. The same mass can narrow the trachea. Steroids before a biopsy can shrink lymphoma and destroy the diagnosis.',
    algorithm: [
      'Sit the patient up. Give oxygen. Do not lay them flat for a scan.',
      'Listen for stridor and look in the airway. Stridor or laryngeal edema is central airway obstruction as well: call the airway team before any sedative.',
      'Call interventional radiology and radiation oncology for a stent or radiotherapy when swelling and dyspnea are severe.',
      'Do not treat this with a diuretic. The vein is blocked.',
      'Get tissue before an empiric steroid unless the airway is closing. A steroid can make lymphoma undiagnosable.',
      'If thrombus is the cause and the patient is not bleeding, anticoagulate. The drug and the dose are the order set.',
    ],
    table: {
      caption: 'How urgent the vein is',
      headers: ['Finding', 'Urgency', 'Move'],
      rows: [
        ['Swollen face, stable airway', 'Urgent, not always immediate', 'Upright, stent or tumor treatment'],
        ['Stridor or laryngeal edema', 'Immediate', 'Airway team, then the vein'],
        ['Headache and confusion', 'Cerebral edema', 'Upright, the stent team now'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Swelling of the face, neck, and arms, dilated veins on the chest, headache, and dyspnea that worsens lying down. Stridor means the airway is involved. A clot can cause the same swelling without a large mass.`,
      },
      {
        heading: 'Pathophysiology',
        body: `Obstruction of a thin-walled vein raises venous pressure above the block. Collaterals take time to form, which is why a rapidly growing lymphoma is more dramatic than a slow tumor. Diuresis does not move a mechanical blockage.`,
      },
      {
        heading: 'First actions',
        body: `Head up. Protect the airway if there is stridor. Call the service that can stent the vein or radiate the mass. Obtain a tissue diagnosis before steroids when the patient can wait. Anticoagulate documented thrombus if bleeding risk allows, using the order set.`,
      },
      {
        heading: 'The error',
        body: `A diuretic as the treatment, a sedative so the patient will lie flat, or a steroid that erases the diagnosis in a stable patient. Facial swelling alone is not a reason to intubate.`,
      },
      {
        heading: 'Who to call',
        body: `Call interventional radiology and radiation oncology because a stent or radiotherapy is what opens the vein, and the airway team if stridor appears.`,
      },
    ],
    caseStem:
      'A patient with a new mediastinal mass has a swollen face and visible chest-wall veins. Breathing is worse when lying flat. There is no stridor. A colleague orders furosemide and a sedative so the CT table can be flat.',
    caseMove:
      'Sit them up. Cancel the sedative and do not treat furosemide as the procedure that opens the vein. Call interventional radiology and radiation oncology. Get tissue before a steroid. If stridor starts, call the airway team and treat central airway obstruction as well.',
    questions: [
      {
        prompt: 'Facial swelling, chest-wall veins, and dyspnea worse when flat, with no stridor. The right first plan is:',
        choices: [
          'Sit them up and call the team that can stent or radiate. Do not diurese the vein open.',
          'Furosemide alone.',
          'A sedative and a flat CT.',
          'Immediate intubation because the face is swollen.',
        ],
        answer: 'A',
        why: 'The vein is blocked. Upright positioning and a mechanical or tumor treatment address that. A diuretic does not.',
      },
      {
        prompt: 'Which added finding makes this an immediate airway emergency?',
        choices: [
          'Stridor or laryngeal edema.',
          'Dilated chest-wall veins alone.',
          'A normal voice and a stable oxygen saturation.',
          'Mild facial puffiness that has been present for a month.',
        ],
        answer: 'A',
        why: 'Vena cava swelling is urgent. Stridor means the lumen is closing.',
      },
      {
        prompt: 'A stable patient has an undiagnosed mediastinal mass and no airway compromise. A steroid now is:',
        choices: [
          'A mistake if it is given before tissue, because it can make lymphoma undiagnosable.',
          'Required for every swollen face.',
          'A substitute for a stent.',
          'The treatment of vena cava thrombus.',
        ],
        answer: 'A',
        why: 'Steroids are for an airway that will not wait, or for a tumor already known to need them.',
      },
    ],
    pearls: [
      'Upright helps the vein as well as the airway.',
      'Name stridor out loud so the airway team is called.',
      'Biopsy can be planned without delaying the stent call when symptoms are severe.',
    ],
    pitfalls: [
      'A diuretic as the only plan.',
      'A convenience sedative for the scanner.',
      'A steroid before tissue in a patient who can still be biopsied.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/oncologic-emergencies/malignant-central-airway-obstruction', label: 'Malignant central airway obstruction' },
      { href: '/topics/airway-management', label: 'Airway Management' },
    ],
  },
)

export const hyperviscositySyndrome = teachingLesson(
  'hyperviscosity-syndrome',
  'Hyperviscosity syndrome',
  'A paraprotein with bleeding, visual change, or confusion. Plasmapheresis, not a routine transfusion.',
  7,
  {
    bedside:
      'Mucosal bleeding, a change in vision, headache, or confusion in a patient with Waldenström macroglobulinemia or myeloma is hyperviscosity syndrome. IgM is the usual protein. Symptoms are uncommon until serum viscosity is about 4 centipoise or higher, but the indication for plasmapheresis is the symptoms. Do not transfuse red cells to a usual hemoglobin before the protein is removed.',
    rounds:
      '“Waldenström, gum bleeding, and blurred vision. Fundi show sausage-shaped veins. This is hyperviscosity. No routine red-cell transfusion. Hematology is arranging plasmapheresis now. If the smear had shown blasts and hypoxia, this would be leukostasis instead.”',
    mechanism:
      'A large amount of abnormal protein, most often IgM, raises serum viscosity and slows flow in the brain, the eye, and mucosal vessels. Red cells add to whole-blood viscosity, so a transfusion before plasmapheresis can worsen the syndrome. Removing the protein with plasmapheresis drops viscosity quickly. The cancer treatment stops the protein from coming back.',
    algorithm: [
      'Separate this from leukostasis. Blasts with lung or brain symptoms are leukostasis. A paraprotein with bleeding, visual change, or neurologic change stays here.',
      'Look at the fundi. Dilated, segmented retinal veins support the diagnosis.',
      'Call hematology for plasmapheresis when those symptoms are present. Do not wait on a viscosity number if the patient is already bleeding or losing vision.',
      'Hold a routine red-cell transfusion until after plasmapheresis. Bleeding shock is still transfused.',
      'The disease-directed treatment is hematology’s. Plasmapheresis is the bridge.',
    ],
    table: {
      caption: 'Hyperviscosity versus leukostasis',
      headers: ['Picture', 'Disease', 'Procedure'],
      rows: [
        ['Bleeding, vision, confusion, paraprotein', 'Hyperviscosity', 'Plasmapheresis'],
        ['Blasts with lung or brain symptoms', 'Leukostasis', 'Cytoreduction, sometimes leukapheresis'],
        ['Hemorrhagic shock', 'Either, plus bleeding', 'Transfuse for the bleed'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Nose or gum bleeding, headache, confusion, dyspnea, or blurred vision in Waldenström macroglobulinemia or, less often, myeloma. Sausage-like retinal veins are the bedside clue. Circulating blasts point away from this diagnosis.`,
      },
      {
        heading: 'Pathophysiology',
        body: `IgM is large and stays in the blood, so viscosity rises at a lower protein level than with IgG. Flow fails in small vessels. Symptoms usually appear around a serum viscosity of 4 centipoise. The number supports the story. The symptoms decide the procedure.`,
      },
      {
        heading: 'First actions',
        body: `Call hematology and the apheresis service for plasmapheresis. Hold routine red cells. If the patient is in hemorrhagic shock, transfuse for the shock and say both problems. Start the disease treatment so the protein does not rebound after the exchange.`,
      },
      {
        heading: 'The error',
        body: `A red-cell transfusion to a familiar hemoglobin before the protein is removed, or sending a blast crisis to plasmapheresis as if it were Waldenström.`,
      },
      {
        heading: 'Who to call',
        body: `Call hematology and apheresis because plasmapheresis is what drops the viscosity tonight.`,
      },
    ],
    caseStem:
      'A patient with Waldenström macroglobulinemia has new gum bleeding and blurred vision. There are no circulating blasts. A crossmatch is ordered because the hemoglobin is below the unit’s usual threshold. Hematology has not been called.',
    caseMove:
      'Call hematology for plasmapheresis before the transfusion. This is hyperviscosity. Transfuse only if bleeding is causing shock. Do not treat it as leukostasis.',
    questions: [
      {
        prompt: 'Waldenström, gum bleeding, and new visual change. The procedure tonight is:',
        choices: [
          'Plasmapheresis. Hold a routine red-cell transfusion.',
          'A red-cell transfusion to a usual hemoglobin, then reassessment tomorrow.',
          'Leukapheresis.',
          'Furosemide.',
        ],
        answer: 'A',
        why: 'Symptoms from a paraprotein are treated by removing the protein. Red cells first can thicken the blood further.',
      },
      {
        prompt: 'A serum viscosity of 3 centipoise and no bleeding, visual change, or confusion means:',
        choices: [
          'Not an indication for emergency plasmapheresis. Symptoms, not the number alone, decide.',
          'Immediate plasmapheresis in every case.',
          'Leukostasis.',
          'A mandatory red-cell transfusion.',
        ],
        answer: 'A',
        why: 'Symptoms are uncommon below about 4 centipoise, and the procedure is for the clinical syndrome.',
      },
      {
        prompt: 'Hypoxemia and circulating blasts, with no paraprotein, belong to:',
        choices: [
          'Leukostasis, not hyperviscosity.',
          'Hyperviscosity, because both thicken the blood.',
          'Neither, if the hemoglobin is low.',
          'Plasmapheresis as the first procedure.',
        ],
        answer: 'A',
        why: 'Blasts plug capillaries. Paraprotein raises serum viscosity. The procedures differ.',
      },
    ],
    pearls: [
      'IgM and the eye exam are the classic pair.',
      'Say “no routine transfusion” so the crossmatch does not become the plan.',
      'Shock from bleeding is still transfused.',
    ],
    pitfalls: [
      'Red cells before plasmapheresis.',
      'Calling blasts a paraprotein.',
      'Waiting on a viscosity result while vision is failing.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/oncologic-emergencies/leukostasis', label: 'Leukostasis' },
      { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
    ],
  },
)

export const malignantPericardialEffusion = teachingLesson(
  'malignant-pericardial-effusion',
  'Malignant pericardial effusion',
  'Tamponade physiology. Drain. Do not intubate to lie flat.',
  8,
  {
    bedside:
      'Dyspnea, hypotension, and distended neck veins in a patient with cancer or a known pericardial effusion is tamponade until an echocardiogram says otherwise. Pulsus paradoxus supports it. The next procedure is drainage. Do not intubate the patient so they will lie flat for a scan. Positive pressure cuts venous return and can collapse the circulation.',
    rounds:
      '“Known lung cancer, falling pressure, distended neck veins, large effusion on the last echo. We are treating this as tamponade. No sedation to lie flat, and no intubation as the first move. Cardiology is coming to drain. Oncology is called for the cancer, after the drain is arranged.”',
    mechanism:
      'Fluid under pressure stops the heart from filling. Spontaneous inspiration augments venous return; positive-pressure ventilation does the opposite. That is why induction and a flat CT before drainage can precipitate arrest. Malignancy explains why the fluid is there. It does not change the physiology.',
    algorithm: [
      'Name tamponade: low blood pressure, distended neck veins, and a known or suspected effusion. Look for pulsus paradoxus.',
      'Get an urgent echocardiogram if the patient can tolerate it upright. Right atrial systolic collapse, right ventricular diastolic collapse, and a plethoric IVC support the diagnosis.',
      'Keep the patient breathing. Do not sedate them flat and do not intubate as the first move.',
      'Drain the pericardium. Volume can be a brief bridge if the patient is also dry. It is not the treatment.',
      'Call the physician who performs pericardiocentesis, and call oncology so the cancer treatment of the effusion is planned after the physiology is safe.',
    ],
    table: {
      caption: 'Tamponade bedside and echo',
      headers: ['Finding', 'What it means', 'What it is not'],
      rows: [
        ['Hypotension and distended neck veins', 'Filling is blocked', 'Not automatic sepsis'],
        ['Pulsus paradoxus', 'Supports tamponade', 'Not required to call for a drain'],
        ['Chamber collapse, plethoric IVC', 'Echo support', 'Not a reason to intubate first'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `A patient with cancer becomes short of breath and hypotensive, with neck veins up. The effusion may already be known. Muffled sounds and pulsus paradoxus help, but their absence does not exclude tamponade.`,
      },
      {
        heading: 'Pathophysiology',
        body: `Pericardial pressure exceeds filling pressure. Stroke volume becomes fixed and then falls. Positive pressure ventilation reduces the venous return those patients are depending on.`,
      },
      {
        heading: 'First actions',
        body: `Keep them upright enough to breathe. Call for an urgent echo and for pericardial drainage. Give a cautious fluid bolus only if they are clearly volume depleted, while the drain is being set up. Do not send them for a flat CT under sedation.`,
      },
      {
        heading: 'The error',
        body: `Intubation so the patient will tolerate imaging. Arrest on induction is the injury. A cancer drug is not a substitute for a drain in a falling patient.`,
      },
      {
        heading: 'Who to call',
        body: `Call the physician who drains the pericardium because drainage is the treatment of tamponade, and call oncology for what happens after the pressure is relieved.`,
      },
    ],
    caseStem:
      'A patient with metastatic cancer has a known pericardial effusion. Tonight the blood pressure is falling and the neck veins are distended. A colleague wants to intubate so the patient will lie flat for a CT before anyone calls for a drain.',
    caseMove:
      'Do not intubate as the first move. Call for pericardial drainage and an urgent echocardiogram the patient can tolerate. Keep spontaneous breathing. Tell oncology after the drain is the plan, not instead of it.',
    questions: [
      {
        prompt: 'Falling blood pressure, distended neck veins, and a known malignant effusion. The first procedure is:',
        choices: [
          'Pericardial drainage. Do not intubate to obtain a flat CT.',
          'Intubation, then imaging, then a decision about a drain.',
          'A diuretic.',
          'A clinic biopsy next week.',
        ],
        answer: 'A',
        why: 'Tamponade is treated by removing the pressure. Positive pressure before that can collapse venous return.',
      },
      {
        prompt: 'Why is induction for intubation dangerous before the drain?',
        choices: [
          'Positive pressure reduces venous return while filling is already blocked.',
          'Intubation drains the pericardium.',
          'Sedatives raise pericardial pressure on purpose.',
          'Neck veins mean hypovolemia only.',
        ],
        answer: 'A',
        why: 'These patients are depending on negative-pressure inspiration to fill the heart.',
      },
      {
        prompt: 'Pulsus paradoxus is absent. That means:',
        choices: [
          'Tamponade is less supported, but a falling patient with an effusion still needs the drain team.',
          'Tamponade is excluded.',
          'Intubation is now safe as the first move.',
          'The effusion is not malignant.',
        ],
        answer: 'A',
        why: 'Pulsus supports the diagnosis. Its absence does not clear a hypotensive patient with a known effusion.',
      },
    ],
    pearls: [
      'Neck veins up and blood pressure down, in a patient with an effusion, is tamponade until proven otherwise.',
      'Spontaneous breathing is a treatment until the drain happens.',
      'Volume is a bridge, not a plan.',
    ],
    pitfalls: [
      'Intubating so they will tolerate imaging.',
      'A diuretic in tamponade.',
      'Waiting on a cancer-clinic appointment while the pressure is falling.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/icu-procedures/pericardiocentesis', label: 'Pericardiocentesis' },
      { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
    ],
  },
)

export const neutropenicFeverOncologic = teachingLesson(
  'neutropenic-fever',
  'Neutropenic fever',
  'One fever at 38.3°C and an ANC under 500. Antipseudomonal antibiotic within the hour.',
  9,
  {
    bedside:
      'Fever in neutropenia is infection until proven otherwise. IDSA defines fever as one oral temperature of at least 38.3°C, or at least 38.0°C sustained for an hour. Neutropenia is an absolute neutrophil count under 500 cells/mm³, or a count expected to fall under 500 within 48 hours. Give an antipseudomonal beta-lactam now. ASCO and IDSA want that first dose within 1 hour of triage.',
    rounds:
      '“Chemotherapy last week. Temperature 38.4°C once. ANC 180. Cefepime is going in now, after cultures that did not delay the dose. Mouth, perineum, lines, and lungs are examined. No vancomycin, because there is no shock, no line infection, no soft-tissue source, and no pneumonia. Oncology is aware. We did not wait for a second fever.”',
    mechanism:
      'Neutrophils make pus and wall off infection. Without them, redness and fluctuance may be missing and a serious infection looks quiet. Gram-negative bacteria, including Pseudomonas, kill quickly, which is why monotherapy has to cover them from the first dose. Vancomycin does not, and it is not part of every regimen.',
    algorithm: [
      'Call it febrile neutropenia at one oral temperature of at least 38.3°C, or at least 38.0°C lasting an hour, when the ANC is under 500 cells/mm³ or expected to be under 500 within 48 hours.',
      'Draw cultures and examine the mouth, perineum, skin, every line, and the lungs. Do not let the cultures delay the antibiotic past the hour.',
      'Start monotherapy with an antipseudomonal beta-lactam: cefepime, piperacillin-tazobactam, or a carbapenem (meropenem or imipenem-cilastatin). The milligram dose and the infusion rate are the order set, because kidney function changes them.',
      'Do not use an aminoglycoside as the only drug.',
      'Add vancomycin for shock, suspected catheter infection, skin or soft-tissue infection, or pneumonia. Do not add it to every patient.',
      'High-risk patients stay in the hospital: shock, a likely long and deep neutropenia, or another unstable organ. Call oncology, and call surgery if there is an abscess or a surgical abdomen.',
    ],
    table: {
      caption: 'IDSA definitions',
      headers: ['Term', 'Threshold', 'What you do'],
      rows: [
        ['Fever', '38.3°C once, or 38.0°C for 1 hour', 'Do not wait for a second spike'],
        ['Neutropenia', 'ANC under 500, or falling there within 48 hours', 'Treat before the nadir arrives'],
        ['First antibiotic', 'Antipseudomonal beta-lactam within 1 hour', 'Not an aminoglycoside alone'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `A single fever during chemotherapy, after a transplant, or in known neutropenia. The belly may be soft, the line site may look bland, and the patient may still be in shock. Look at the mouth, the perineum, the skin, and every catheter.`,
      },
      {
        heading: 'Pathophysiology',
        body: `Bacterial translocation and line infections meet a missing neutrophil response. Pseudomonas and other gram-negatives are the reason the first drug is an antipseudomonal beta-lactam rather than vancomycin.`,
      },
      {
        heading: 'First actions',
        body: `One temperature of 38.3°C is enough. Start cefepime, piperacillin-tazobactam, or a carbapenem within the hour. The order set sets the milligrams. Examine the hidden sites. Add vancomycin only for shock, a line, soft tissue, or pneumonia. Resuscitate shock the way any septic shock is resuscitated.`,
      },
      {
        heading: 'The error',
        body: `Waiting for a second fever or for the ANC to come back, starting vancomycin in everyone, or using an aminoglycoside alone. Each one leaves Pseudomonas uncovered or delays the drug that covers it.`,
      },
      {
        heading: 'Who to call',
        body: `Call oncology because the cancer drugs and the expected duration of neutropenia change the risk, and call surgery if a source has to be drained.`,
      },
    ],
    caseStem:
      'A patient seven days after chemotherapy has one oral temperature of 38.5°C. The last ANC was 800 and is falling. A colleague wants to wait for the next temperature and for a new count, and drafts vancomycin as the only antibiotic.',
    caseMove:
      'This meets the fever definition, and the ANC is expected to fall under 500. Draw cultures and start an antipseudomonal beta-lactam within the hour. Do not use vancomycin as the only drug. Examine the mouth, perineum, lines, and lungs.',
    questions: [
      {
        prompt: 'One oral temperature of 38.4°C and an ANC of 200. What is required now?',
        choices: [
          'An antipseudomonal beta-lactam within 1 hour. This is already febrile neutropenia.',
          'A second fever before any antibiotic.',
          'Vancomycin as the only drug.',
          'Observation until the ANC is zero.',
        ],
        answer: 'A',
        why: 'IDSA fever is one reading of at least 38.3°C. The ANC is already under 500. Pseudomonas coverage cannot wait.',
      },
      {
        prompt: 'Who needs vancomycin added to the beta-lactam?',
        choices: [
          'Shock, a suspected line infection, skin or soft-tissue infection, or pneumonia.',
          'Every febrile neutropenic patient.',
          'Only patients with a normal blood pressure.',
          'Nobody, because vancomycin covers Pseudomonas.',
        ],
        answer: 'A',
        why: 'Vancomycin is for specific gram-positive risks. It is not the antipseudomonal drug and it is not universal.',
      },
      {
        prompt: 'An aminoglycoside as the only empiric antibiotic is:',
        choices: [
          'Wrong. Monotherapy has to be an antipseudomonal beta-lactam.',
          'The preferred IDSA regimen.',
          'Required before cefepime.',
          'A substitute for examining the perineum.',
        ],
        answer: 'A',
        why: 'Aminoglycoside monotherapy fails as empiric coverage in neutropenia. The beta-lactam is the backbone.',
      },
    ],
    pearls: [
      'One fever of 38.3°C counts.',
      'The clock for the antibiotic is an hour, not the next rounding time.',
      'A quiet exam does not mean a small infection.',
    ],
    pitfalls: [
      'Waiting for a second spike.',
      'Vancomycin for everyone, or vancomycin alone.',
      'Skipping the mouth, perineum, and line sites.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
      { href: '/topics/sepsis-and-source-control/neutropenic-fever', label: 'Sepsis lesson on neutropenic fever' },
    ],
  },
)

export const brainMetastases = teachingLesson(
  'brain-metastases',
  'Brain metastases',
  'A new deficit or a falling exam. Dexamethasone for edema. Neurosurgery for herniation.',
  10,
  {
    bedside:
      'New headache, vomiting, a focal deficit, or a seizure in a patient with cancer is a brain metastasis until imaging says otherwise. An unequal pupil and a falling exam are herniation. Symptomatic vasogenic edema is treated with dexamethasone, commonly 4 to 16 mg a day, using 16 mg a day when symptoms are severe. Do not start a seizure drug in a patient who has not seized. Do not lumbar-puncture.',
    rounds:
      '“Lung cancer, new arm weakness, worse headache. No seizure. Dexamethasone 4 mg every 6 hours, 16 mg a day, is started for the edema. No prophylactic anticonvulsant. Radiation oncology and neurosurgery know. If the pupil blows, that is herniation: airway, head up, hyperosmolar therapy from the order set, and neurosurgery immediately.”',
    mechanism:
      'Metastasis and the edema around it take space. A pressure difference shifts the brain. Dexamethasone reduces vasogenic edema. It does not replace resection or radiation when the mass is threatening herniation or when the deficit is progressing. Routine seizure prophylaxis does not prevent a first seizure and it adds toxicity.',
    algorithm: [
      'Examine pupils, the focal deficit, and whether the exam is falling. Write it down.',
      'For symptomatic edema, start dexamethasone. The usual range is 4 to 16 mg a day. Use 16 mg a day, often 4 mg every 6 hours, for severe symptoms. The taper is the order set.',
      'Do not give a prophylactic anticonvulsant if the patient has not had a seizure. If they have seized, the drug and the dose are the order set.',
      'Unequal pupil, posturing, or a rapidly falling exam is herniation. Open the airway, raise the head of the bed, give hyperosmolar therapy from the order set, and call neurosurgery. Do not wait for the steroid to work.',
      'Do not lumbar-puncture a mass with a possible pressure gradient.',
      'Call radiation oncology the day the metastasis is the working diagnosis, and the same night if the exam is changing. A sensory level and back pain are cord compression, not a brain mass.',
    ],
    table: {
      caption: 'Edema versus herniation',
      headers: ['Picture', 'Steroid', 'Immediate call'],
      rows: [
        ['Headache and a stable deficit', 'Dexamethasone 4 to 16 mg/day', 'Radiation oncology'],
        ['Severe symptoms', '16 mg/day', 'Radiation oncology and neurosurgery'],
        ['Unequal pupil, falling exam', 'Does not replace hyperosmolar therapy', 'Neurosurgery now'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Headache, vomiting, a new focal deficit, or a first seizure in a patient with cancer. A blowing pupil, posturing, or a patient who is harder to wake each hour is herniation. Back pain with a spinal level is cord compression.`,
      },
      {
        heading: 'Pathophysiology',
        body: `The tumor leaks fluid into white matter. That vasogenic edema responds to dexamethasone. Herniation is a pressure gradient, and a steroid does not move it in the minutes that matter.`,
      },
      {
        heading: 'First actions',
        body: `Image. Start dexamethasone in the 4 to 16 mg/day range if there is symptomatic edema, at 16 mg/day when symptoms are severe. Hold seizure prophylaxis if there has been no seizure. If the exam is herniating, treat the airway and give hyperosmolar therapy from the order set while neurosurgery is coming.`,
      },
      {
        heading: 'The error',
        body: `A lumbar puncture, a prophylactic anticonvulsant in a patient who has not seized, or an afternoon MRI for a falling exam. Waiting on dexamethasone during herniation is the same error.`,
      },
      {
        heading: 'Who to call',
        body: `Call neurosurgery for a falling exam or a mass that may need removal, and radiation oncology because radiotherapy is the usual treatment of the metastasis.`,
      },
    ],
    caseStem:
      'A patient with metastatic lung cancer has a worsening headache and a new arm drift. Tonight one pupil is larger and they are harder to wake. A colleague plans an MRI tomorrow, a lumbar puncture, and phenytoin even though there has been no seizure. No steroid has been given.',
    caseMove:
      'Treat the pupil and the falling exam as herniation. Airway, head up, hyperosmolar therapy from the order set, neurosurgery now. Start dexamethasone at 16 mg a day for the edema, but do not wait for it. Cancel the lumbar puncture and the prophylactic phenytoin. Call radiation oncology.',
    questions: [
      {
        prompt: 'An unequal pupil and a falling exam from a known brain metastasis. The immediate treatment is:',
        choices: [
          'Airway, head elevation, hyperosmolar therapy from the order set, and neurosurgery. Do not wait for dexamethasone.',
          'Dexamethasone alone, with MRI in the morning.',
          'A lumbar puncture to lower the pressure.',
          'A prophylactic anticonvulsant and observation.',
        ],
        answer: 'A',
        why: 'Herniation is a minutes problem. Steroid treats edema. It does not replace the herniation maneuvers or the surgeon.',
      },
      {
        prompt: 'Severe symptomatic edema, no herniation, no seizure. A standard dexamethasone plan is:',
        choices: [
          '16 mg a day, often 4 mg every 6 hours. No seizure drug, because they have not seized.',
          'No steroid until after a lumbar puncture.',
          'A lifelong prophylactic anticonvulsant and no steroid.',
          '100 mg of dexamethasone, as in high-dose cord trials.',
        ],
        answer: 'A',
        why: 'Sixteen milligrams a day is the severe-symptom dose. Prophylaxis is not given to patients who have not seized.',
      },
      {
        prompt: 'Why skip routine seizure prophylaxis?',
        choices: [
          'It does not prevent a first seizure and it adds toxicity.',
          'Every brain metastasis seizes within a day.',
          'Phenytoin treats vasogenic edema.',
          'Steroids are contraindicated if an anticonvulsant is omitted.',
        ],
        answer: 'A',
        why: 'Prophylaxis is for patients who have already seized, not for a metastasis alone.',
      },
    ],
    pearls: [
      'Write the pupils. The next exam is a comparison.',
      'Steroid for edema. Hyperosmolar therapy and surgery for herniation.',
      'A spinal level is a different emergency.',
    ],
    pitfalls: [
      'An afternoon MRI during a falling exam.',
      'A lumbar puncture.',
      'A seizure drug in a patient who has not seized.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/neuro-basics/raised-intracranial-pressure', label: 'Raised intracranial pressure' },
      { href: '/topics/oncologic-emergencies/malignant-cord-compression', label: 'Cord compression' },
    ],
  },
)

export const malignancyHyponatremia = teachingLesson(
  'malignancy-hyponatremia',
  'Malignancy-related hyponatremia',
  'Small-cell lung cancer is the classic SIADH. A seizure gets 3 percent saline. The rise stops at 8.',
  11,
  {
    bedside:
      'Small-cell lung cancer is the classic tumor that causes SIADH, and other cancers and cancer drugs do it too. A seizure or coma gets a bolus of 3 percent saline. In US practice that bolus is 100 mL over 10 minutes, repeated up to two more times if severe symptoms continue. Then stop. Do not let the sodium rise more than 8 mEq/L in 24 hours when the hyponatremia is chronic or the patient is at high risk of osmotic demyelination.',
    rounds:
      '“Small-cell lung cancer, sodium 118, seizing. First bolus is 100 mL of 3 percent over 10 minutes. We will repeat only if the seizure continues, and we will not chase a normal sodium. The 24-hour cap is 8 mEq/L. If they had only been nauseated, this would be fluid restriction, not a bolus.”',
    mechanism:
      'Inappropriate antidiuretic hormone makes the urine concentrated while the blood is dilute, so water is retained and sodium falls. Isotonic saline is a poor treatment for that physiology and can lower the sodium further if the urine is salt-poor. Three percent saline raises the sodium in a seizure. Too fast a rise, especially after chronic hyponatremia, malnutrition, alcohol use, liver disease, or hypokalemia, can cause osmotic demyelination.',
    algorithm: [
      'If the patient is seizing or deeply unconscious, give 3 percent saline. Use 100 mL over 10 minutes and repeat up to two more times if severe symptoms persist. Some order sets use 150 mL over 20 minutes instead. Follow the order set’s volume, then stop when the seizure stops.',
      'Limit the rise to 8 mEq/L in 24 hours in chronic hyponatremia and in patients at high risk of osmotic demyelination. Check a sodium after each bolus so the cap is real.',
      'If the patient is awake with mild nausea, do not bolus. Restrict free water. Do not use isotonic saline as the treatment of euvolemic SIADH.',
      'Confirm hypotonic hyponatremia and a euvolemic exam before you call it SIADH. Heart failure, cirrhosis, hypovolemia, adrenal failure, and hypothyroidism still happen in cancer.',
      'Ask oncology whether a cancer drug should be held. Cyclophosphamide and vinca alkaloids are among the drugs that cause this. The hold is not a saline rate.',
    ],
    table: {
      caption: 'Symptom chooses the saline',
      headers: ['Picture', 'Fluid', 'Cap'],
      rows: [
        ['Seizure or coma', '3 percent bolus, 100 mL over 10 minutes', 'Stop the boluses when the symptom stops'],
        ['Chronic or high demyelination risk', 'Whatever you already gave', 'No more than 8 mEq/L in 24 hours'],
        ['Mild symptoms, euvolemic', 'Fluid restriction', 'Not a 3 percent bolus'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Nausea, confusion, or a seizure with a low sodium, classically in small-cell lung cancer. Mild symptoms are not the seizure protocol. A seizure is. Drugs and volume loss remain on the list.`,
      },
      {
        heading: 'Pathophysiology',
        body: `ADH keeps the urine concentrated. Drinking free water then drops the sodium. The brain swells when the fall is fast. It loses osmoles when the fall is slow, which is why a rapid correction later injures myelin.`,
      },
      {
        heading: 'First actions',
        body: `Seizure: 100 mL of 3 percent saline over 10 minutes, repeat only while severe symptoms continue, and do not exceed an 8 mEq/L rise in 24 hours if the hyponatremia is chronic or demyelination risk is high. No seizure and only mild symptoms: fluid restriction, a volume exam, and a check for adrenal failure and hypothyroidism. Call oncology about a drug hold.`,
      },
      {
        heading: 'The error',
        body: `Fluid restriction during a seizure, a 3 percent infusion continued until the sodium looks normal, or isotonic saline poured into euvolemic SIADH. Overcorrection is treated by stopping the rise, not by celebrating the number.`,
      },
      {
        heading: 'Who to call',
        body: `Call oncology if a cancer drug may be the cause, and nephrology if the sodium is still seizing or the rise is already near 8 mEq/L.`,
      },
    ],
    caseStem:
      'A patient with small-cell lung cancer and a sodium of 116 mEq/L starts to seize. A colleague orders fluid restriction and a liter of isotonic saline, and plans to recheck the sodium in the morning.',
    caseMove:
      'Give 100 mL of 3 percent saline over 10 minutes now. Repeat only if the seizure continues. Check the sodium after the bolus. Cap the 24-hour rise at 8 mEq/L. Fluid restriction is the plan for mild symptoms, not for a seizure.',
    questions: [
      {
        prompt: 'A patient with cancer is seizing and the sodium is 116 mEq/L. The first sodium treatment is:',
        choices: [
          'A 100 mL bolus of 3 percent saline over 10 minutes, repeated only if severe symptoms continue.',
          'Fluid restriction alone.',
          'Isotonic saline at a maintenance rate.',
          'No treatment until morning labs.',
        ],
        answer: 'A',
        why: 'Severe symptoms get hypertonic saline immediately. Fluid restriction is for the patient who is not seizing.',
      },
      {
        prompt: 'After the seizure stops, the sodium has risen 6 mEq/L and the hyponatremia was chronic. You should:',
        choices: [
          'Stop pushing. The 24-hour limit is 8 mEq/L in this patient.',
          'Continue 3 percent saline until the sodium is normal.',
          'Add a liter of isotonic saline to speed the rise.',
          'Ignore the rise because cancer cancels demyelination risk.',
        ],
        answer: 'A',
        why: 'Two more mEq/L is all that remains under the 8 mEq/L cap. Overcorrection risks osmotic demyelination.',
      },
      {
        prompt: 'Mild nausea, euvolemic exam, concentrated urine, no seizure. The plan is:',
        choices: [
          'Fluid restriction, after adrenal failure and hypothyroidism are considered. Not a 3 percent bolus.',
          'The same 3 percent boluses used for a seizure.',
          'Isotonic saline as the specific treatment of SIADH.',
          'No exam of volume, because every cancer hyponatremia is SIADH.',
        ],
        answer: 'A',
        why: 'Symptoms choose the speed. SIADH is a diagnosis after the volume exam, not a label for every low sodium.',
      },
    ],
    pearls: [
      'Small-cell lung cancer is the classic tumor. It is not the only cause.',
      'Check a sodium after every bolus.',
      'A drug hold and a saline rate are different orders.',
    ],
    pitfalls: [
      'Fluid restriction during a seizure.',
      'Correction past 8 mEq/L in 24 hours when demyelination risk is high.',
      'Isotonic saline as the treatment of euvolemic SIADH.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
      { href: '/topics/aki-and-electrolytes/sodium-not-seizing', label: 'Sodium, not seizing' },
    ],
  },
)

export const checkpointInhibitorToxicity = teachingLesson(
  'checkpoint-inhibitor-toxicity',
  'Checkpoint inhibitor toxicity',
  'A new organ failure after a PD-1, PD-L1, or CTLA-4 drug. Severe toxicity is steroid at 1 to 2 mg/kg.',
  12,
  {
    bedside:
      'A new organ failure after a checkpoint inhibitor can be immune toxicity, infection, or the cancer growing. Lung, colon, liver, heart, kidney, skin, pituitary, thyroid, and nerve are all on the list. It happens during treatment and after the drug has stopped. Grade 3 or 4 organ toxicity is treated by holding the drug and giving corticosteroid at 1 to 2 mg/kg/day of prednisone equivalent. Isolated hypothyroidism is hormone replacement, not a high-dose steroid.',
    rounds:
      '“Pembrolizumab, new hypoxia and fever. Cultures are sent and antibiotics are started because infection is not excluded. If this is grade 3 pneumonitis, the drug stays held and prednisone is 1 to 2 mg/kg/day. We are not inventing a CTCAE grade from memory if the chart has a real one, and we are not cancelling cultures because of the drug name.”',
    mechanism:
      'CTLA-4, PD-1, and PD-L1 inhibitors release a brake on T cells. The same release inflames healthy organs. Endocrine failure is different: the gland is often permanently destroyed, so the treatment is hormone replacement. Myocarditis and severe pneumonitis kill quickly, so the steroid starts as soon as those diagnoses are likely, while infection is still being treated.',
    algorithm: [
      'Ask about a checkpoint inhibitor even if the last infusion was weeks ago.',
      'Name the organ and look for infection at the same time. Unstable patients get cultures and antibacterials. Do not cancel that workup because of the drug.',
      'For grade 3 or 4 inflammatory toxicity, hold the checkpoint inhibitor and start corticosteroid at 1 to 2 mg/kg/day prednisone equivalent. The order set chooses intravenous methylprednisolone versus oral prednisone.',
      'Myocarditis is treated as severe from the first suspicion: high-dose steroid, telemetry, and cardiology the same hour.',
      'Isolated hypothyroidism gets thyroid hormone. Adrenal crisis gets stress-dose steroid and replacement. Do not treat simple hormone failure as if it were colitis.',
      'Do not give the next dose while significant organ toxicity is unexplained. Call oncology before any restart.',
    ],
    table: {
      caption: 'Inflammation versus missing hormone',
      headers: ['Picture', 'Treatment', 'Next infusion'],
      rows: [
        ['Grade 3–4 pneumonitis, colitis, hepatitis', 'Prednisone equivalent 1–2 mg/kg/day', 'Held'],
        ['Suspected myocarditis', 'High-dose steroid now', 'Held'],
        ['Isolated hypothyroidism', 'Thyroid hormone', 'Oncology decides, not a colitis-dose steroid'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Cough and hypoxia, diarrhea, a hepatitis, chest pain with a rising troponin, a rash, weakness, or a new hormone failure, in a patient who has received a checkpoint inhibitor. Fever does not decide between infection and toxicity.`,
      },
      {
        heading: 'Pathophysiology',
        body: `Unchecked T cells injure the organ that presents the symptom. More than one organ can be involved. Endocrine glands often do not recover, which is why replacement, not a prolonged high-dose steroid, is the treatment of isolated hypothyroidism.`,
      },
      {
        heading: 'First actions',
        body: `Hold the drug if the organ failure is significant. Culture and image the sick organ. Start 1 to 2 mg/kg/day prednisone equivalent for grade 3 or 4 inflammatory toxicity. Call cardiology immediately for possible myocarditis. Replace missing thyroid hormone rather than blasting it with a colitis-dose steroid.`,
      },
      {
        heading: 'The error',
        body: `Cancelling cultures because “it is the immunotherapy,” or starting a remembered steroid and sending the patient home with myocarditis. The other error is high-dose steroids for isolated hypothyroidism.`,
      },
      {
        heading: 'Who to call',
        body: `Call oncology before the drug is restarted, and call the organ service (pulmonology, gastroenterology, hepatology, cardiology, endocrinology, or neurology) because the steroid is only half of the plan.`,
      },
    ],
    caseStem:
      'A patient who finished pembrolizumab a month ago is newly hypoxemic and febrile. A colleague starts a steroid from memory, cancels cultures, and writes a toxicity grade that was never looked up. Cardiology has not been considered, and the troponin is not sent.',
    caseMove:
      'Send cultures, a chest image, and a troponin. Start antibacterials if the patient is unstable. Hold further checkpoint inhibitor. If pneumonitis is grade 3, give corticosteroid at 1 to 2 mg/kg/day and call pulmonology and oncology. If the troponin is up or there is chest pain or a new arrhythmia, treat myocarditis as severe and call cardiology now.',
    questions: [
      {
        prompt: 'Grade 3 pneumonitis from a checkpoint inhibitor. The anti-inflammatory dose is:',
        choices: [
          'Corticosteroid at 1 to 2 mg/kg/day prednisone equivalent, and the drug stays held.',
          'The next infusion on schedule, with no steroid.',
          'Thyroid hormone.',
          'A steroid, and cultures cancelled.',
        ],
        answer: 'A',
        why: 'Severe inflammatory toxicity is held and treated with 1 to 2 mg/kg/day. Infection is still looked for.',
      },
      {
        prompt: 'Isolated hypothyroidism after a checkpoint inhibitor is treated with:',
        choices: [
          'Thyroid hormone. Not a colitis-dose steroid.',
          'Prednisone 2 mg/kg/day as the only treatment.',
          'Immediate permanent drug cessation and no hormone.',
          'Antibiotics alone.',
        ],
        answer: 'A',
        why: 'The gland has failed. Replace the hormone. High-dose steroids are for inflammatory organ injury.',
      },
      {
        prompt: 'Fever and hypoxia after pembrolizumab. Cultures are:',
        choices: [
          'Still required. Toxicity and infection look the same.',
          'Cancelled because the drug explains every fever.',
          'Delayed until a grade is guessed.',
          'Replaced by thyroid hormone.',
        ],
        answer: 'A',
        why: 'The drug name does not close the infection question.',
      },
    ],
    pearls: [
      'Ask about a checkpoint inhibitor even if the last dose was not today.',
      'Myocarditis is a same-hour cardiology call.',
      'More than one organ can fail.',
    ],
    pitfalls: [
      'Cultures cancelled because of the drug name.',
      'High-dose steroids for isolated hypothyroidism.',
      'The next infusion given during unexplained organ failure.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
      { href: '/topics/respiratory-failure', label: 'Respiratory Failure' },
      { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
    ],
  },
)

export const carTToxicity = teachingLesson(
  'car-t-toxicity',
  'CAR-T toxicity',
  'Fever after CAR-T is cytokine release until proven otherwise. Tocilizumab is 8 mg/kg, max 800 mg.',
  13,
  {
    bedside:
      'Fever of 38°C or higher after CAR-T cells is cytokine release syndrome until the cell-therapy team says otherwise. ASTCT grade 2 is that fever plus hypotension not on vasopressors, or hypoxia on low-flow oxygen. Give tocilizumab 8 mg/kg intravenously, maximum 800 mg. Confusion, aphasia, or a seizure is ICANS. Steroids treat ICANS. Tocilizumab does not treat isolated ICANS.',
    rounds:
      '“Day 4 after CAR-T. Temperature 38.6°C, on 2 liters, blood pressure low but not on a vasopressor. This is grade 2 CRS. Cultures are sent and an antipseudomonal antibiotic is started. Tocilizumab 8 mg/kg, capped at 800 mg, is going in over an hour. Speech is tested so ICANS is not missed. The cell-therapy team is on the phone.”',
    mechanism:
      'The infused T cells release a cytokine surge. Fever is required at the onset of CRS in the ASTCT definition. Hypotension and hypoxia grade it. ICANS is the brain injury: language, attention, seizure, and depressed consciousness. Tocilizumab blocks interleukin-6 in the blood. It does not reliably treat the brain syndrome, and giving it alone for ICANS can make the neurologic picture worse.',
    algorithm: [
      'Any fever of at least 38°C after CAR-T is CRS until the cell-therapy team excludes it. Draw cultures and start antibiotics. CRS and sepsis coexist.',
      'Grade 2 is fever plus hypotension not requiring a vasopressor, or hypoxia needing only low-flow oxygen. Give tocilizumab 8 mg/kg intravenously over 1 hour, maximum 800 mg.',
      'Grade 3 is one vasopressor or high-flow oxygen. Grade 4 is more than one vasopressor or positive-pressure ventilation. Steroids are added for higher-grade or refractory CRS. The product order set sets the steroid schedule and the tocilizumab repeat interval.',
      'Examine speech and attention on every fever. Aphasia, a seizure, or a falling consciousness is ICANS. Treat ICANS with corticosteroids. Do not give tocilizumab for isolated ICANS.',
      'If CRS and ICANS are both present, tocilizumab treats the CRS and steroids treat the ICANS.',
      'Call the cell-therapy team at the first fever or the first speech change.',
    ],
    table: {
      caption: 'ASTCT cytokine release, operational grades',
      headers: ['Grade', 'Beside the fever', 'Drug'],
      rows: [
        ['1', 'No hypotension, no hypoxia', 'Support. Tocilizumab if the team says the fever is prolonged'],
        ['2', 'Hypotension without a vasopressor, or low-flow oxygen', 'Tocilizumab 8 mg/kg, max 800 mg'],
        ['3', 'One vasopressor, or high-flow oxygen', 'Tocilizumab plus steroid per the product order set'],
        ['4', 'Multiple vasopressors, or positive pressure', 'ICU, tocilizumab, and steroid'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Fever, falling blood pressure, or a new oxygen need in the days after CAR-T infusion is cytokine release syndrome. A new aphasia, confusion, or seizure is ICANS and can arrive with the fever, after it, or without much hypotension.`,
      },
      {
        heading: 'Pathophysiology',
        body: `Activated CAR-T cells drive interleukin-6 and a capillary-leak picture in the circulation and the lung. The brain injury is separate enough that a drug which stays in the blood does not fix it.`,
      },
      {
        heading: 'First actions',
        body: `Support the pressure and the oxygen, culture, and give antibiotics. For grade 2 or higher CRS, give tocilizumab 8 mg/kg over 1 hour with an 800 mg cap, and call the cell-therapy team before a second dose so the repeat follows the product order set. Test speech. Start steroids for ICANS rather than another dose of tocilizumab alone.`,
      },
      {
        heading: 'The error',
        body: `Skipping tocilizumab in hypoxic, hypotensive CRS, or giving tocilizumab alone for aphasia and calling it treatment of ICANS. Cancelling cultures is the third error.`,
      },
      {
        heading: 'Who to call',
        body: `Call the cell-therapy team at the first fever or speech change, because the product changes when the steroid is added and when tocilizumab is repeated.`,
      },
    ],
    caseStem:
      'Four days after CAR-T, a patient is febrile at 38.7°C, on 3 liters of oxygen, with a soft blood pressure and no vasopressor. Speech is newly halting. A colleague starts antibiotics, draws up tocilizumab at 8 mg/kg with no maximum, and does not mention the speech to the cell-therapy team.',
    caseMove:
      'This is grade 2 CRS plus ICANS. Cap tocilizumab at 800 mg and infuse it over an hour for the CRS. Tell the cell-therapy team about the aphasia and start corticosteroids for ICANS. Do not treat the speech change with tocilizumab alone. Keep the cultures and the antibiotic.',
    questions: [
      {
        prompt: 'Fever of 38.6°C, low-flow oxygen, hypotension not on a vasopressor, after CAR-T. The cytokine drug is:',
        choices: [
          'Tocilizumab 8 mg/kg intravenously, maximum 800 mg, plus cultures and antibiotics.',
          'Tocilizumab with no maximum dose.',
          'Antibiotics only, with no cell-therapy call.',
          'A seizure drug as the treatment of CRS.',
        ],
        answer: 'A',
        why: 'That picture is ASTCT grade 2. The dose is 8 mg/kg with an 800 mg cap. Infection is still treated.',
      },
      {
        prompt: 'New aphasia after CAR-T, with no fever and no hypotension. Treatment is:',
        choices: [
          'Corticosteroids for ICANS. Not tocilizumab alone.',
          'Tocilizumab, because it treats every CAR-T complication.',
          'Observation until a fever appears.',
          'A lumbar puncture as the first move.',
        ],
        answer: 'A',
        why: 'Isolated ICANS is a steroid problem. Tocilizumab does not treat it and can worsen it.',
      },
      {
        prompt: 'Which picture is grade 4 cytokine release syndrome?',
        choices: [
          'Fever plus more than one vasopressor, or fever plus positive-pressure ventilation.',
          'Fever alone.',
          'Aphasia with a normal blood pressure and no fever.',
          'Hypotension that responds to one fluid bolus and room air.',
        ],
        answer: 'A',
        why: 'Grade 4 is life-threatening shock or respiratory failure. Aphasia without CRS is ICANS, which is graded separately.',
      },
    ],
    pearls: [
      'Fever of 38°C is the start of the CRS definition.',
      'Say the speech exam on the same call as the blood pressure.',
      'The 800 mg cap is part of the dose.',
    ],
    pitfalls: [
      'Tocilizumab dosed with no maximum.',
      'Tocilizumab alone for isolated ICANS.',
      'Cultures cancelled because the fever “is just CRS.”',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
      { href: '/topics/neuro-basics/raised-intracranial-pressure', label: 'Raised intracranial pressure' },
      { href: '/topics/oncologic-emergencies/checkpoint-inhibitor-toxicity', label: 'Checkpoint inhibitor toxicity' },
    ],
  },
)

export const dicInMalignancy = teachingLesson(
  'dic-in-malignancy',
  'DIC in malignancy',
  'Bleeding and clotting together. Suspected APL gets ATRA before the genetic result.',
  14,
  {
    bedside:
      'Oozing and a new clot in a patient with cancer is disseminated intravascular coagulation. Acute promyelocytic leukemia is the disease that does this at presentation. An ISTH score of 5 or more supports overt DIC. If APL is the working diagnosis, start all-trans retinoic acid immediately. Do not wait for PML-RARA confirmation, and do not leukapherese.',
    rounds:
      '“New acute leukemia, oozing from the lines, fibrinogen 80 mg/dL, platelets 18,000. We are treating this as APL until the pathologist says otherwise. ATRA is started now. Cryoprecipitate and platelets are going in, aiming at fibrinogen above 100 to 150 mg/dL and platelets above 30 to 50 × 10⁹/L while they are bleeding. No leukapheresis. No heparin as the first drug.”',
    mechanism:
      'The tumor, especially the promyelocyte, turns coagulation on and then consumes platelets, fibrinogen, and factors, so the patient bleeds and clots at once. All-trans retinoic acid starts to reverse that driver. Blood products replace what was consumed. They do not treat the leukemia. Heparin in an oozing patient adds hemorrhage without fixing the cause.',
    algorithm: [
      'Score overt DIC with the ISTH points. Platelets at least 100 × 10⁹/L score 0, 50 to 100 score 1, and under 50 score 2. A strong D-dimer rise scores 3 and a moderate rise scores 2. Prolongation of the PT by less than 3 seconds scores 0, 3 to 6 seconds scores 1, and more than 6 seconds scores 2. Fibrinogen under 100 mg/dL scores 1. A total of 5 or more supports overt DIC.',
      'If the smear could be APL, start all-trans retinoic acid immediately. Do not wait for cytogenetics.',
      'While bleeding, replace fibrinogen to above 100 to 150 mg/dL and platelets to above 30 to 50 × 10⁹/L. The order set picks the exact floor inside those ranges and the product dose.',
      'Do not leukapherese APL. Do not start heparin as the default in a patient who is oozing.',
      'Watch for tumor lysis on the same labs, and watch for differentiation syndrome once ATRA or arsenic has started.',
      'Call hematology the hour APL is possible.',
    ],
    table: {
      caption: 'ISTH overt DIC points',
      headers: ['Item', '0 points', 'Higher points'],
      rows: [
        ['Platelets', 'At least 100 × 10⁹/L', 'Under 50 is 2 points'],
        ['D-dimer rise', 'None', 'Moderate 2, strong 3'],
        ['PT prolongation', 'Under 3 seconds', 'Over 6 seconds is 2 points'],
        ['Fibrinogen', 'At least 100 mg/dL', 'Under 100 is 1 point'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `Bleeding from lines and venipuncture sites, mucosal bleeding, a new deep-vein clot, or both, in a new acute leukemia or a patient with known cancer. APL is the diagnosis to assume until it is excluded when the smear and the clotting picture fit.`,
      },
      {
        heading: 'Pathophysiology',
        body: `Widespread thrombin generation consumes the factors and platelets needed for a clot at the wound, while fibrin lays down in vessels. The leukemia is the driver. Products buy time. ATRA, for APL, treats the driver.`,
      },
      {
        heading: 'First actions',
        body: `Draw platelets, PT, fibrinogen, and D-dimer and add the ISTH score. Start ATRA if APL is plausible. Transfuse cryoprecipitate or fibrinogen concentrate and platelets to the bleeding targets: fibrinogen above 100 to 150 mg/dL and platelets above 30 to 50 × 10⁹/L. Call hematology. Do not send the patient for leukapheresis.`,
      },
      {
        heading: 'The error',
        body: `Waiting on a genetic result to start ATRA, leukapheresis for APL, or heparin as the opening move in an oozing patient. A fibrinogen cutoff invented at the bedside, instead of the 100 to 150 mg/dL range, is the smaller version of the same mistake.`,
      },
      {
        heading: 'Who to call',
        body: `Call hematology immediately because ATRA has to start when APL is plausible, and the blood bank because the fibrinogen and platelet targets are product orders, not a single lab draw.`,
      },
    ],
    caseStem:
      'A patient with a new acute leukemia is oozing from intravenous sites. Fibrinogen is 70 mg/dL, platelets are 15 × 10⁹/L, and the PT is 8 seconds prolonged. A colleague wants to wait for PML-RARA before any ATRA, and asks for leukapheresis because the white count is high.',
    caseMove:
      'The ISTH pieces already support overt DIC, and the picture is APL until proven otherwise. Start ATRA now. Give fibrinogen and platelets toward fibrinogen above 100 to 150 mg/dL and platelets above 30 to 50 × 10⁹/L. Do not leukapherese. Call hematology.',
    questions: [
      {
        prompt: 'Suspected APL with oozing and fibrinogen of 70 mg/dL. What starts immediately?',
        choices: [
          'All-trans retinoic acid, plus fibrinogen replacement. Do not wait for PML-RARA, and do not leukapherese.',
          'Leukapheresis, and ATRA only after the genetic test.',
          'Heparin as the only drug.',
          'Platelets alone, with no ATRA and no fibrinogen.',
        ],
        answer: 'A',
        why: 'ATRA treats the driver and should not wait on genetics. Leukapheresis in APL can be fatal. Fibrinogen is already under the replacement range.',
      },
      {
        prompt: 'Which ISTH total supports overt DIC?',
        choices: [
          '5 or more.',
          'Any single abnormal platelet count.',
          'A fibrinogen of 180 mg/dL by itself.',
          'A normal PT.',
        ],
        answer: 'A',
        why: 'The overt-DIC threshold is a score of 5 or higher, added from platelets, D-dimer, PT, and fibrinogen.',
      },
      {
        prompt: 'A bleeding patient with APL-associated DIC. Product targets to know are:',
        choices: [
          'Fibrinogen above 100 to 150 mg/dL and platelets above 30 to 50 × 10⁹/L.',
          'No products until the genetic test returns.',
          'Heparin first, products never.',
          'Red cells to a normal hemoglobin before fibrinogen.',
        ],
        answer: 'A',
        why: 'Those are the usual ELN replacement floors while the patient is bleeding. The order set picks the exact floor inside the range.',
      },
    ],
    pearls: [
      'Oozing plus a new clot is one disease.',
      'ATRA for plausible APL does not wait on the send-out test.',
      'Check potassium and phosphate. Lysis can be happening too.',
    ],
    pitfalls: [
      'Leukapheresis for APL.',
      'Heparin as the opening move while the patient is oozing.',
      'Delaying ATRA for a genetic confirmation.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/oncologic-emergencies/differentiation-syndrome', label: 'Differentiation syndrome' },
      { href: '/topics/oncologic-emergencies/tumor-lysis-syndrome', label: 'Tumor lysis' },
      { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
      { href: '/topics/bleeding-clots-and-reversal/platelets-plasma-and-fibrinogen', label: 'Platelets and plasma' },
    ],
  },
)

export const differentiationSyndrome = teachingLesson(
  'differentiation-syndrome',
  'Differentiation syndrome',
  'Fever, weight gain, and infiltrates on ATRA or arsenic. Dexamethasone 10 mg every 12 hours.',
  15,
  {
    bedside:
      'Differentiation syndrome is the inflammatory illness of acute promyelocytic leukemia treated with all-trans retinoic acid or arsenic trioxide. Unexplained fever, weight gain over 5 kg, edema, dyspnea, pulmonary infiltrates, pleural or pericardial effusion, hypotension, or acute kidney injury are the features. At the first suspicion, give dexamethasone 10 mg intravenously every 12 hours. Hold the differentiating agents only if the syndrome is severe.',
    rounds:
      '“APL, day 7 of ATRA and arsenic. Fever, 6 kg up, new infiltrates, and a creatinine that doubled. Dexamethasone 10 mg IV every 12 hours is started now. This is severe, so ATRA and arsenic are held and will restart after it turns around. We are not calling this simple fluid overload and only diuresing. Cultures are sent because infection is still possible.”',
    mechanism:
      'ATRA and arsenic make the promyelocytes mature. Those maturing cells flood the lung, the serosal surfaces, and the kidney with an inflammatory capillary leak. Dexamethasone is the treatment that turns that off. Stopping ATRA in every mild case lets the leukemia return. Stopping it in respiratory failure, renal failure, or ICU-level illness is how the patient survives the syndrome. Diuretic alone does not treat the inflammation.',
    algorithm: [
      'Suspect it during APL induction when two or more of these appear without another cause: unexplained fever, weight gain over 5 kg, edema, dyspnea, pulmonary infiltrates, pleural or pericardial effusion, hypotension, or acute kidney injury.',
      'Give dexamethasone 10 mg intravenously every 12 hours at the first suspicion. Continue until it resolves, then taper. The order set sets the taper. If there is no improvement, hematology may shorten the interval. Do not invent that step-up.',
      'Hold ATRA and arsenic only for severe syndrome: respiratory failure, renal failure, or the need for intensive care. Restart them when the syndrome has resolved.',
      'Do not stop ATRA for an isolated fever with no other feature, and do not treat the whole picture with a diuretic alone.',
      'Send cultures. Infection and differentiation syndrome coexist. Watch the original DIC, because APL can still bleed.',
      'Call the leukemia service the hour you suspect it.',
    ],
    table: {
      caption: 'What to do with the ATRA',
      headers: ['Severity', 'Dexamethasone', 'ATRA and arsenic'],
      rows: [
        ['First suspicion', '10 mg IV every 12 hours', 'Usually continued'],
        ['Respiratory failure, renal failure, or ICU', '10 mg IV every 12 hours', 'Hold, then restart after recovery'],
        ['Isolated fever, no other feature', 'Not automatic', 'Do not stop the leukemia drugs'],
      ],
    },
    sections: [
      {
        heading: 'Presentation',
        body: `A patient already on ATRA or arsenic for APL develops fever, rapid weight gain, edema, dyspnea, infiltrates, an effusion, hypotension, or a rising creatinine. It is an induction problem. One feature is a prompt to look. Two features, without a better explanation, are the syndrome until the leukemia team says otherwise.`,
      },
      {
        heading: 'Pathophysiology',
        body: `Maturing myeloid cells and a cytokine leak flood the lung interstitium and the serosal spaces. The radiograph looks like pulmonary edema or pneumonia. The driver is differentiation, which is why a diuretic without dexamethasone misses the treatment.`,
      },
      {
        heading: 'First actions',
        body: `Dexamethasone 10 mg IV every 12 hours now. Culture and treat infection in parallel. Hold ATRA and arsenic if they are in respiratory failure, renal failure, or the ICU. Keep treating the DIC if they are still oozing. Call the leukemia service.`,
      },
      {
        heading: 'The error',
        body: `Diuretic as the only drug, or stopping ATRA for a single fever and never restarting it. The opposite error is continuing ATRA through intubation for this syndrome without dexamethasone and without a hold.`,
      },
      {
        heading: 'Who to call',
        body: `Call the leukemia service because they decide the hold and the restart of ATRA and arsenic, and the ICU has to give the dexamethasone in the same hour.`,
      },
    ],
    caseStem:
      'A patient with APL on day 6 of ATRA has fever, a 6 kg weight gain, new bilateral infiltrates, and a rising creatinine. A colleague orders furosemide and stops ATRA permanently for “sepsis,” without dexamethasone and without cultures.',
    caseMove:
      'Start dexamethasone 10 mg IV every 12 hours and send cultures. This is severe differentiation syndrome, so hold ATRA temporarily rather than cancelling it forever, and plan to restart when the syndrome resolves. Do not treat it with a diuretic alone. Call the leukemia service.',
    questions: [
      {
        prompt: 'APL on ATRA, with fever, a 6 kg gain, and new infiltrates. The steroid is:',
        choices: [
          'Dexamethasone 10 mg intravenously every 12 hours, started at the first suspicion.',
          'No steroid until infection is fully excluded.',
          'Dexamethasone 16 mg once, as for cord compression, and then stop.',
          'A diuretic only.',
        ],
        answer: 'A',
        why: 'Ten milligrams every 12 hours is the differentiation-syndrome dose. It starts when the syndrome is suspected, not after every alternative is exhausted.',
      },
      {
        prompt: 'When are ATRA and arsenic held?',
        choices: [
          'Severe syndrome: respiratory failure, renal failure, or intensive-care illness. Restart after recovery.',
          'Any fever, permanently.',
          'Never, even during intubation for this syndrome.',
          'Only after the genetic test is repeated.',
        ],
        answer: 'A',
        why: 'A permanent stop for mild illness lets the leukemia return. A failure to hold during respiratory failure is the other injury.',
      },
      {
        prompt: 'Weight gain over 5 kg, dyspnea, and infiltrates on ATRA are:',
        choices: [
          'Enough to treat as differentiation syndrome while cultures are sent.',
          'Always pneumonia, so steroids are contraindicated.',
          'A reason for leukapheresis.',
          'Expected, so no exam and no steroid.',
        ],
        answer: 'A',
        why: 'Those are syndrome features. Infection is treated at the same time. It does not cancel the dexamethasone.',
      },
    ],
    pearls: [
      'Start dexamethasone when you suspect it. Certainty is not required.',
      'A temporary hold is not a permanent stop.',
      'APL can still be bleeding from DIC while this happens.',
    ],
    pitfalls: [
      'Furosemide as the only treatment.',
      'Stopping ATRA forever for an isolated fever.',
      'Continuing ATRA through respiratory failure without dexamethasone.',
    ],
    related: [
      { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
      { href: '/topics/oncologic-emergencies/dic-in-malignancy', label: 'DIC in malignancy' },
      { href: '/topics/oncologic-emergencies/leukostasis', label: 'Leukostasis' },
    ],
  },
)
