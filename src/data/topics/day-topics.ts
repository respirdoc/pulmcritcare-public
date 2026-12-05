import { renderTeachingPage, type TeachingPageInput } from '../teaching-page'

const procedures: TeachingPageInput = {
  bedside: `For every procedure, say the indication, draw the anatomy, open the right kit, talk through the steps, and name the complication that kills. Intubation is on Airway Management.`,
  rounds: `“Right internal jugular triple lumen for norepinephrine, ultrasound, wire confirmed in the vein before dilation. Chest film after. Airway stays with the airway team if we need a tube.”`,
  mechanism: `Most lethal procedural harm is a needle or a dilator in the wrong structure: artery, lung, organ, or spinal canal with a pressure gradient. Ultrasound and a pause before dilation exist to catch that. Time pressure makes people skip the pause. The pause is the safety.`,
  algorithm: [
    `State why this procedure, and why not a less invasive option.`,
    `Draw the anatomy on the skin or the ultrasound screen before the sterile drape hides it.`,
    `Call for the kit you actually need, including ultrasound when the procedure has a vessel or a fluid collection.`,
    `Talk the steps aloud. Confirm the wire or the fluid before you dilate or drain.`,
    `Name the complication that kills and the check that prevents it, before you start.`,
    `Intubation is [Airway Management](/topics/airway-management). Do not move it here.`,
  ],
  table: {
    caption: 'The complication that kills',
    headers: ['Procedure', 'The one that kills', 'The check'],
    rows: [
      ['Central line', 'Dilating an artery, or a tension pneumothorax', 'Ultrasound the wire in the vein before dilation. Film or ultrasound after.'],
      ['Arterial line', 'Retroperitoneal bleed from a femoral stick', 'Prefer radial. If femoral, ultrasound and a stick you can compress.'],
      ['Thoracentesis', 'Lacerated intercostal vessel or organ, or pneumothorax', 'Ultrasound, needle over the rib, stop for symptoms.'],
      ['Chest tube', 'Delay in tension physiology, or the tube in an organ', 'If tension, decompress. Otherwise the triangle of safety.'],
      ['Paracentesis', 'Bleeding in a coagulopathic patient', 'Ultrasound, lateral to the rectus, correct severe coagulopathy when the tap can wait.'],
      ['Lumbar puncture', 'Herniation', 'No LP when the exam is focal, the patient is severely altered, or imaging shows a mass effect, until that is resolved.'],
    ],
  },
  sections: [
    {
      heading: 'Central line',
      body: `Indication: a vasopressor that should not run in a small peripheral vein, or access you cannot get otherwise. Anatomy: internal jugular lateral to the carotid, compressible, above the clavicle. Subclavian sits under the clavicle and closer to the pleura. Femoral is the vein medial to the artery in the groin. Kit: ultrasound, sterile bundle, catheter, wire, dilator. Steps: survey, sterile prep, access the vein, confirm the wire is in the vein on ultrasound, then dilate, place, aspirate every lumen, secure, and prove the tip and the absence of pneumothorax. The complication that kills is dilation of the carotid or subclavian artery, or a pneumothorax that becomes tension.`,
    },
    {
      heading: 'Arterial line',
      body: `Indication: continuous pressure or frequent blood gases. Anatomy: radial artery at the wrist, with the hand perfused. Femoral artery is the backup and the one that bleeds into the retroperitoneum. Kit: ultrasound, arterial catheter, guidewire, pressure tubing. Steps: ultrasound, sterile or clean stick per unit practice, wire, catheter, connect and zero. The complication that kills is a femoral retroperitoneal hematoma. Radial ischemia is the complication that costs a hand. Check the hand after.`,
    },
    {
      heading: 'Thoracentesis',
      body: `Indication: pleural fluid you need to diagnose or that is causing symptoms. A tube is a different procedure. Anatomy: fluid on ultrasound, needle above the rib to miss the bundle that runs under the rib. Kit: ultrasound, thoracentesis kit, collection system. Steps: mark under ultrasound, prep, anesthetize, enter, aspirate. Stop for chest pain, cough, or shortness of breath. The order set sets any volume limit. The complication that kills is an intercostal artery or organ injury, or a pneumothorax that tensions.`,
    },
    {
      heading: 'Chest tube',
      body: `Indication: pleural air or fluid a needle will not finish, or tension physiology. Anatomy: the triangle of safety, bounded by the lateral pectoralis, latissimus, and a line at the nipple level (about the fifth intercostal space), in the axilla. Kit: tube, instruments, collection system, suture. Steps: prep, anesthetize, incision, blunt dissection over the rib, finger sweep so you know you are in the pleura, tube, connect, secure, film. If the patient is dying of tension, decompress first and refine later. The complication that kills is delay, or a tube into the liver, spleen, or lung because there was no finger sweep.`,
    },
    {
      heading: 'Paracentesis',
      body: `Indication: new ascites to diagnose, or a tense abdomen to relieve. Anatomy: ultrasound, typically left lower quadrant, lateral to the rectus so you miss the inferior epigastric artery. Kit: paracentesis kit, ultrasound, collection bottles. Steps: mark, prep, Z-track or a straight pass per your teaching, aspirate. Send the diagnostic studies your unit uses for infection. When more than 5 L of ascites is removed, give 6 to 8 g of albumin per liter removed. AASLD 2021 practice guidance. About 40 g after 5 L. About 64 g after 8 L. The complication that kills is bleeding, especially when the INR and platelets are already bad. Correct severe coagulopathy when the tap is not the thing standing between the patient and shock.`,
    },
    {
      heading: 'Lumbar puncture',
      body: `Indication: CSF when meningitis, subarachnoid blood, or another neurologic question requires it. Anatomy: iliac crests mark about L4. Stay below the cord, in the midline or just off it. Kit: LP tray, manometer if you need a pressure. Steps: position, prep, local anesthetic, needle with the bevel oriented to split rather than cut the longitudinal fibers, advance until CSF, measure pressure if that was the question, collect. The transfusion service sets the platelet threshold for an elective tap. A crashing patient with suspected bacterial meningitis is a different timing decision, made with the team. Antibiotics do not wait on the scan. The complication that kills is herniation. Do not tap a focal exam, a severely altered patient, or known mass effect until imaging and a neurosurgical read say the pressure gradient is not there. Image first when those features are present.`,
    },
    {
      heading: 'Intubation',
      body: `Intubation is [Airway Management](/topics/airway-management). Assessment, drugs, and the difficult airway are there.`,
    },
    {
      heading: 'What to say',
      body: `I see the wire in the vein, then I dilate. If I am not sure, I do not dilate. Ultrasound is the check, not a formality.`,
    },
    {
      heading: 'When to escalate',
      body: `Stop and call if the wire is not where you think, you meet resistance, or the patient crashes. A bigger dilator is not the rescue.`,
    },
  ],
  caseStem: `You are about to dilate for an internal jugular line. Ultrasound shows the wire, and you are not sure whether it is in the vein or the carotid.`,
  caseMove: `Stop. Do not dilate. Re-identify the compressible vein and the pulsatile artery, and watch the wire enter the vein in long axis if you can. Dilation is the step that turns a carotid puncture into an operation or a stroke. Pneumothorax is the other lethal check, after the line is in, with a film or ultrasound.`,
  questions: [
    {
      prompt: 'The step that most often converts a carotid puncture into a catastrophe is:',
      choices: [
        'Passing the dilator',
        'Applying the ultrasound gel',
        'Flushing a confirmed venous catheter',
        'Writing the procedure note',
      ],
      answer: 'A',
      why: 'A needle in the artery can be held. A dilator in the artery cannot.',
    },
    {
      prompt: 'Suspected bacterial meningitis, exam nonfocal, patient awake. Imaging before LP is:',
      choices: [
        'Not required by the exam you just described',
        'Always required, even if it delays antibiotics in shock',
        'A substitute for antibiotics',
        'Only done after the CSF is back',
      ],
      answer: 'A',
      why: 'Image first when the exam is focal, consciousness is severely depressed, or there is known mass effect. Antibiotics in a crashing patient do not wait on the scan.',
    },
    {
      prompt: 'The wire may be in the carotid. What do you do before you dilate?',
      choices: [
        'Stop. Re-identify the compressible vein and the pulsatile artery.',
        'Dilate, because the wire is probably venous.',
        'Intubate, then dilate.',
        'Secure the line and check the wire afterward.',
      ],
      answer: 'A',
      why: 'Dilation is the step that turns a carotid puncture into an operation or a stroke. Confirm the wire in the vein first.',
    },
  ],
  pearls: [
    'Ultrasound the wire in the vein before you dilate.',
    'Finger sweep a chest tube so you know you are in the pleura.',
    'Triangle of safety keeps a chest tube off the liver and the heart.',
  ],
  pitfalls: [
    'Dilating because the wire “probably” is venous.',
    'A thoracentesis or chest tube without ultrasound when ultrasound is in the room.',
    'Lumbar puncture in a herniating patient because the CSF might be interesting.',
  ],
  related: [
    { href: '/topics/airway-management', label: 'Airway Management' },
    { href: '/topics/respiratory-failure', label: 'Respiratory Failure' },
    { href: '/topics/shock-hemodynamics', label: 'Shock & Hemodynamics' },
  ],
}

const prophylaxis: TeachingPageInput = {
  bedside: `Every device and every prophylactic drug needs a reason that is still true today. The round is “what can come out,” not a list of things to add.`,
  rounds: `“Ventilated, on a vasopressor, platelets normal. Pharmacologic DVT prophylaxis is on. Stress-ulcer prophylaxis is on because of the ventilator and the shock. Foley is for accurate urine in shock and comes out when the shock does. Central line still required for the vasopressor.”`,
  mechanism: `DVT prophylaxis prevents clot in a still patient. It causes bleeding if you ignore a bleeding patient. Stress-ulcer prophylaxis protects a stomach that is under-perfused or unfed on a ventilator. It selects for resistant organisms if you leave it on after the risk ends. VAP, CLABSI, and CAUTI are device infections. The device has to be justified every day or the infection was optional.`,
  algorithm: [
    `DVT: pharmacologic prophylaxis unless the patient is bleeding or the procedure forbids it. Mechanical prophylaxis when the drug is unsafe. Stop neither forever. The drug and the dose are the hospital protocol.`,
    `Stress ulcer: prophylaxis for the high-risk patient. Mechanical ventilation and coagulopathy are the classic risks. Stop it when those risks stop.`,
    `VAP: elevate the head of the bed to 30 to 45 degrees. Quality of evidence: LOW. SHEA/IDSA/APIC 2022. Add oral care, a sedation target, and a breathing trial when the patient is ready. Sedation and weaning are on those hubs.`,
    `CLABSI: sterile insertion and a daily question of whether the line is still required. Placement is on the procedures page. Treatment of an infected line is on the sepsis page.`,
    `CAUTI: a Foley only for a current indication (shock with hourly urine, obstruction, an open sacral wound you are protecting, or a similar real reason). Maintenance does not rescue an unnecessary catheter.`,
    `Walk the bed: lines, tubes, drains, Foley, restraints, antibiotics, prophylaxis, and infusions. Say what comes out today.`,
  ],
  table: {
    caption: 'What can come out',
    headers: ['Thing', 'Stays if', 'Comes out when'],
    rows: [
      ['Central line', 'A drug or access still requires it', 'Peripheral access will do'],
      ['Foley', 'Hourly urine or obstruction still matters', 'The shock or the obstruction has ended'],
      ['DVT drug', 'The patient is still, and not bleeding', 'Bleeding starts, or the patient is walking and the risk is gone'],
      ['Stress-ulcer drug', 'Ventilator or coagulopathy is still present', 'Those risks have ended'],
      ['Antibiotic', 'A source and a day-count still justify it', 'Cultures and the exam say stop'],
    ],
  },
  sections: [
    {
      heading: 'What to say',
      body: `Off the pressure drug, extubated, eating, and walking. Stress-ulcer prophylaxis and the Foley need a reason that is still true. Today they come out. The drug that stays is the protocol.`,
    },
    {
      heading: 'When to escalate',
      body: `Call if they start bleeding on prophylaxis, or a device looks infected. The removal round is the escalation, not another automatic day.`,
    },
  ],
  caseStem: `Day 4 of pneumonia. The patient is off vasopressors, extubated this morning, eating, and walking to the chair. The Foley, the stress-ulcer drug, and the central line are still in.`,
  caseMove: `All three indications have ended. Pull the Foley, stop the ulcer prophylaxis, and remove the central line if peripheral access is adequate. DVT prophylaxis may still be appropriate until mobility is real. This is the bundle. It is a removal round.`,
  questions: [
    {
      prompt: 'The two classic reasons for stress-ulcer prophylaxis are:',
      choices: [
        'Mechanical ventilation and coagulopathy',
        'Any ICU admission, for the whole stay',
        'A normal diet and a walking patient',
        'A single dose of a steroid a month ago',
      ],
      answer: 'A',
      why: 'When those risks end, the drug ends. The agent is the hospital protocol.',
    },
    {
      prompt: 'Which Foley indication is still real?',
      choices: [
        'Shock, with a need for hourly urine output',
        'Convenience on a stable ward-ready patient',
        'Incontinence alone in a patient who can use a urinal',
        '“It was there on admission”',
      ],
      answer: 'A',
      why: 'CAUTI prevention is mostly not placing the catheter, and removing it the day the indication dies.',
    },
    {
      prompt: 'For a ventilated patient, what head-of-bed position does the 2022 VAP guidance name?',
      choices: [
        '30 to 45 degrees. Quality of evidence: LOW.',
        'Flat, to prevent aspiration.',
        'At least 30 degrees, with no upper bound.',
        'Trendelenburg at all times.',
      ],
      answer: 'A',
      why: 'SHEA/IDSA/APIC 2022: elevate the head of the bed to 30 to 45 degrees. Quality of evidence: LOW. Not “at least 30 degrees.”',
    },
  ],
  pearls: [
    'Say the indication for every device out loud. If you cannot, it comes out.',
    'Pharmacologic DVT prophylaxis and bleeding are a daily trade, not a permanent order.',
    'VAP prevention is mostly the sedation and weaning work you are already doing.',
  ],
  pitfalls: [
    'Leaving ulcer prophylaxis on until discharge because it was in the order set.',
    'A Foley for convenience.',
    'A central line that remains because no one looked at whether the vasopressor stopped.',
  ],
  related: [
    { href: '/topics/sedation-analgesia-and-delirium', label: 'Sedation and Delirium' },
    { href: '/topics/icu-procedures', label: 'ICU Procedures' },
    { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
    { href: '/topics/respiratory-failure', label: 'Respiratory Failure' },
  ],
}

const nutrition: TeachingPageInput = {
  bedside: `Feed the gut early in most ICU patients who are not in uncontrolled shock, use the dietitian’s calorie target, and watch phosphate when feeding starts.`,
  rounds: `“Enteral feeds at the dietitian’s rate, started yesterday once the vasopressor was stable. Holding this morning for the OR. Phosphate is on the daily lab because we are refeeding. Parenteral nutrition is not indicated.”`,
  mechanism: `The gut tolerates feeding better than we fear, and lack of enteral nutrition is its own injury to the mucosa. Parenteral nutrition bypasses the gut and is the fallback when the gut cannot be used for a sustained period. Refeeding drives phosphate, potassium, and magnesium into cells. The ventilator patient is where a low phosphate becomes a weaning failure. Shock that is still escalating does not need a full caloric load in the first hour. It needs perfusion.`,
  algorithm: [
    `If the gut works and shock is not escalating out of control, start enteral nutrition. Early means the first days, not the first hour of a crash.`,
    `Use a feeding tube when the patient cannot eat safely. The dietitian sets the calorie and protein target.`,
    `Parenteral nutrition is for the patient whose gut you cannot use, or cannot use enough, for a sustained period. It is not the default on day one.`,
    `Hold feeds for the airway operation or the procedure that requires an empty stomach. Restart after, unless a new contraindication appeared. Prone positioning alone is not an automatic stop if the unit’s practice is to continue.`,
    `On the day feeds start or calories rise, check phosphate, potassium, and magnesium. Severe hypophosphatemia on the ventilator is on the AKI page.`,
    `Put the feeding plan on the daily removal round: is the tube still needed, is the rate actually being delivered, and is a parenteral bag still hanging after the gut started working?`,
  ],
  table: {
    caption: 'Route',
    headers: ['Situation', 'Route', 'Watch'],
    rows: [
      ['Gut works, shock is stable enough', 'Enteral', 'Refeeding electrolytes'],
      ['Cannot eat, gut works', 'Tube feeds', 'Aspiration, actual delivered volume'],
      ['Gut cannot be used for long', 'Parenteral', 'Line infection, overfeeding'],
      ['Going to the OR or an airway procedure', 'Hold, then restart', 'The hold that nobody restarts'],
    ],
  },
  sections: [
    {
      heading: 'What to say',
      body: `The pressure drug stopped yesterday and the gut can be used. Start enteral feeds. The rate is the dietitian's. Phosphate, potassium, and magnesium are on the lab because this is refeeding.`,
    },
    {
      heading: 'When to escalate',
      body: `Call the dietitian and treat a falling phosphate. If shock is climbing again, full calories wait. Parenteral nutrition is not the habit on the first day back.`,
    },
  ],
  caseStem: `A patient has been nil by mouth for four days after an operation. The vasopressor stopped yesterday. The abdomen is soft and bowel sounds are present. Phosphate has not been checked since admission. A parenteral nutrition bag was ordered “just in case.”`,
  caseMove: `Start enteral feeding. Cancel the parenteral bag. Check phosphate, potassium, and magnesium as calories start. Ask the dietitian for the target instead of guessing a calorie number. If the abdomen were peritonitic or the gut were obstructed, the enteral plan would wait and the parenteral conversation would be real.`,
  questions: [
    {
      prompt: 'Most ICU patients who are past the crash and have a working gut should be fed by:',
      choices: [
        'The enteral route',
        'Parenteral nutrition as the default on day one',
        'Nothing until extubation',
        'A fixed calorie number you make up on rounds',
      ],
      answer: 'A',
      why: 'Enteral first. The dietitian sets the target. Parenteral nutrition is the fallback when the gut cannot be used.',
    },
    {
      prompt: 'The electrolyte that most often turns refeeding into a ventilator problem is:',
      choices: [
        'Phosphate',
        'Sodium only',
        'Iron',
        'A normal magnesium, which you can ignore',
      ],
      answer: 'A',
      why: 'Phosphate, potassium, and magnesium all shift inward. Phosphate is the one that weakens respiratory muscles. See AKI and Electrolytes.',
    },
    {
      prompt: 'Feeds were held for the operating room. Afterward the right default is:',
      choices: [
        'Restart, unless a new reason not to feed appeared',
        'Convert everyone to parenteral nutrition',
        'Keep the patient nil by mouth until discharge',
        'Leave the hold in place because the order is still active',
      ],
      answer: 'A',
      why: 'A hold for a procedure is a hold, not a new nutrition plan. Restart is a rounds item.',
    },
  ],
  pearls: [
    'Enteral before parenteral when the gut works.',
    'The dietitian sets the calorie target.',
    'Refeeding is a phosphate, potassium, and magnesium problem.',
  ],
  pitfalls: [
    'Nil by mouth for days because no one restarted feeds after a procedure.',
    'Parenteral nutrition as a habit on day one.',
    'Missing hypophosphatemia in a patient who will not wean.',
  ],
  related: [
    { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
    { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis and Bundles' },
    { href: '/topics/endocrine-emergencies', label: 'Endocrine Emergencies' },
  ],
}

const sedationHubMap = `## What this hub is for

Pain, sedation, delirium, and the rare time you paralyze. Treat pain before you add a sedative. Keep the patient light unless a specific problem needs them deep. A positive delirium screen gets a cause.

## When you are here

- The patient is fighting the ventilator and someone wants more sedative.
- You are writing the target for the day.
- A delirium screen is positive and a new benzodiazepine is the proposed plan.
- A paralytic is being discussed for agitation.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Delirium workup](/topics/sedation-analgesia-and-delirium/delirium-workup) | The screen is positive |
| [ICU weakness](/topics/sedation-analgesia-and-delirium/icu-weakness-and-mobility) | They have been in bed and can sit |
| [Sedative withdrawal](/topics/sedation-analgesia-and-delirium/sedative-withdrawal-and-infusion-harm) | The infusion keeps rising |

## The first moves

| Moment | What you do | Lesson |
| --- | --- | --- |
| Agitated, CPOT above 2 | Treat pain, then reassess, then the sedative | Analgosedation, below |
| Positive delirium screen | Find the cause. No routine haloperidol. No benzodiazepine unless it is withdrawal | [Delirium workup](/topics/sedation-analgesia-and-delirium/delirium-workup) |
| Long infusion, slow wake-up | Change strategy. Taper a long stop | [Sedative withdrawal](/topics/sedation-analgesia-and-delirium/sedative-withdrawal-and-infusion-harm) |
| Someone asks for paralysis | A stated indication, analgesia and sedation already adequate, train-of-four with twitches remaining | Neuromuscular blockade, below |

## Analgosedation and the target

PADIS 2018 suggests an assessment-driven, protocol-based, stepwise approach to pain and sedation (conditional recommendation, moderate quality of evidence). Analgesia-first means an opioid is used before a sedative to reach the sedation goal. The Critical-Care Pain Observation Tool runs from 0 to 8. In the original validation, a score above 2 during a painful procedure identified significant pain. That cutoff is not itself a graded treatment mandate.

The Richmond Agitation-Sedation Scale runs from +4 (combative) to −5 (unarousable). Zero is alert and calm. PADIS suggests light sedation rather than deep sedation in critically ill, mechanically ventilated adults (conditional recommendation, low quality of evidence). The studies that used this scale defined light sedation as −2 to +1. The guideline says there is no single accepted definition of light sedation. Write the target in the order.

Suggest propofol or dexmedetomidine over a benzodiazepine for sedation (conditional recommendation, low quality of evidence). Propofol can drop the blood pressure. A prolonged infusion can cause propofol infusion syndrome: worsening metabolic acidosis, arrhythmia, and organ failure. Stop the drug if that picture appears. Dexmedetomidine can slow the heart rate and does not reliably produce deep sedation. A benzodiazepine remains the drug for alcohol withdrawal and for status epilepticus.

## Delirium screen

CAM-ICU is positive when feature 1 (acute change or fluctuation) and feature 2 (inattention) are present, plus either disorganized thinking or an altered level of consciousness. PADIS suggests not routinely using haloperidol, an atypical antipsychotic, or a statin to treat delirium (conditional recommendation, low quality of evidence). It suggests dexmedetomidine for delirium in ventilated adults whose agitation is preventing weaning or extubation (conditional recommendation, low quality of evidence).

## The daily round

A, assess and treat pain. B, pair a spontaneous awakening trial with a spontaneous breathing trial. C, choose the analgesic and the sedative. D, delirium. E, early mobility, on [ICU weakness](/topics/sedation-analgesia-and-delirium/icu-weakness-and-mobility). F, family. The breathing-trial details are on [Respiratory Failure](/topics/respiratory-failure).

## Neuromuscular blockade

Use it for a stated indication, not for agitation. Analgesia and sedation are already adequate, because the patient can no longer show you pain. Follow the train-of-four and leave twitches. The respiratory hub holds the ARDS indication. Infusion rates are the order set.

## Related

- [Respiratory Failure](/topics/respiratory-failure) for the breathing trial and the ventilator.
- [Airway Management](/topics/airway-management) when agitation is an airway problem.
- [Neuro Basics](/topics/neuro-basics) when the agitation is a seizure or withdrawal delirium.

---
`

export const sedationTopic = {
  slug: 'sedation-analgesia-and-delirium',
  title: 'Sedation and Delirium',
  description:
    'Analgesia before sedation, light sedation as the default, CAM-ICU, and neuromuscular blockade only for a stated indication.',
  content: sedationHubMap,
}

const proceduresHubMap = `## What this hub is for

This is the procedure you are about to do, and the look you do before you leave. The decision is the right site, the wire you can see, and the complication you will not miss.

The kit and the hold times are the local protocol. Intubation is on Airway Management.

## When you are here

- You are about to dilate, stick a chest, or puncture the back.
- A line is in and nobody has looked at the pleura.
- A dialysis catheter or a pericardial drain is the procedure.
- Someone wants to intubate a tamponade patient so they will tolerate the drain.

## Map of the lessons

The overview below is the central line, arterial line, thoracentesis, chest tube, paracentesis, and lumbar puncture.

| Lesson | Open it when |
| --- | --- |
| Overview, below | You are choosing the procedure and the checks |
| [Dialysis catheter](/topics/icu-procedures/dialysis-catheter) | The kidney page has already made the indication | Bedside page |
| [Pericardiocentesis](/topics/icu-procedures/pericardiocentesis) | Tamponade needs a drain | Bedside page |
| [Bedside confirmation](/topics/icu-procedures/bedside-confirmation) | The procedure is done and you have not looked again | Bedside page |

## The first moves

| Moment | What you do | Page |
| --- | --- | --- |
| About to dilate | See the wire in the vein | Overview below |
| Line just placed | Look at lung sliding before you leave | [Bedside confirmation](/topics/icu-procedures/bedside-confirmation) |
| Tamponade | Drain. Do not take away breathing first | [Pericardiocentesis](/topics/icu-procedures/pericardiocentesis) |
| Infected groin | Choose another site | [Dialysis catheter](/topics/icu-procedures/dialysis-catheter) |

## Related hubs

- [Airway Management](/topics/airway-management) for intubation.
- [AKI and Electrolytes](/topics/aki-and-electrolytes) for why the dialysis catheter exists.
- [Cardiac Emergencies](/topics/cardiac-emergencies) for tamponade.
- [Shock & Hemodynamics](/topics/shock-hemodynamics) if the patient crashes during the procedure.

The protocol sets the kit and the holds.

---
`

export const proceduresTopic = {
  slug: 'icu-procedures',
  title: 'ICU Procedures',
  description:
    'Central line, arterial line, thoracentesis, chest tube, paracentesis, and lumbar puncture. Intubation stays with airway.',
  content: `${proceduresHubMap}\n${renderTeachingPage(procedures)}`,
}

const prophylaxisHubMap = `## What this hub is for

This is the daily question of what can come out. The decision is whether the drug, the line, and the catheter still have a reason that is true today.

The drug and the dose are the order set.

## When you are here

- Prophylaxis was started in shock and the shock is over.
- A Foley, a central line, or a restraint has no stop time.
- You are preventing clot, ulcer, or a device infection.
- The skin has not been looked at because the patient is unstable.

## Map of the lessons

The overview below is clot prophylaxis, stress-ulcer prophylaxis, and the device infections.

| Lesson | Open it when |
| --- | --- |
| Overview, below | You are deciding what stays and what comes out |
| [Pressure injury](/topics/prophylaxis-and-bundles/pressure-injury-and-the-turn) | The sacrum, the heels, or a tube site needs a look | Bedside page |
| [Early mobility](/topics/prophylaxis-and-bundles/early-mobility) | They could sit up today | Bedside page |
| [Restraints, eyes, and bowels](/topics/prophylaxis-and-bundles/restraints-eyes-and-bowels) | A restraint has no stop time | Bedside page |

## The first moves

| Moment | What you do | Page |
| --- | --- | --- |
| Shock is over | Ask which prophylaxis and which devices still have a reason | Overview below |
| Skin not seen | Look, including under the tube | [Pressure injury](/topics/prophylaxis-and-bundles/pressure-injury-and-the-turn) |
| Awake and stable | Sit them up | [Early mobility](/topics/prophylaxis-and-bundles/early-mobility) |
| Restraint with no stop | Name the reason and the time it comes off | [Restraints, eyes, and bowels](/topics/prophylaxis-and-bundles/restraints-eyes-and-bowels) |

## Related hubs

- [Sedation and Delirium](/topics/sedation-analgesia-and-delirium) for the target that lets them move.
- [ICU Procedures](/topics/icu-procedures) for the line you are about to remove or place.
- [Sepsis](/topics/sepsis-and-source-control) when a device is the source.
- [Respiratory Failure](/topics/respiratory-failure) for the ventilator bundle and the breathing trial.

The order set sets the doses.

---
`

export const prophylaxisTopic = {
  slug: 'prophylaxis-and-bundles',
  title: 'Prophylaxis',
  description:
    'DVT prophylaxis, stress-ulcer prophylaxis, VAP, CLABSI, CAUTI, and the daily removal round.',
  content: `${prophylaxisHubMap}\n${renderTeachingPage(prophylaxis)}`,
}

const goalsHubMap = `## What this hub is for

The meeting, the code-status decision, and the time-limited trial. Say what you know, ask what the patient valued, and recommend a plan.

## When you are here

- A family asks if you are going to do everything.
- Code status is being decided in a hallway.
- You need a trial with a sign of improvement and a time to look again.
- Two people disagree, or comfort is the goal and the symptoms are not treated.

## Map of the lessons

| Lesson | Open it when |
| --- | --- |
| [Capacity and the surrogate](/topics/goals-of-care/capacity-and-the-surrogate) | The patient cannot decide, or two people disagree |
| [Comfort-focused care](/topics/goals-of-care/comfort-focused-care) | The goal is comfort and you must name what continues |
| [Conflict and a second opinion](/topics/goals-of-care/conflict-and-a-second-opinion) | You are stuck, and a second clinician is not an outvote |

## The first moves

| Moment | What you do | Lesson |
| --- | --- | --- |
| “Do everything” | Say what the machines can do, ask what they valued, recommend | The meeting, below |
| Cannot decide | Name the decision and the right surrogate | [Capacity and the surrogate](/topics/goals-of-care/capacity-and-the-surrogate) |
| Comfort chosen | Stop what does not serve comfort. Treat pain and air hunger | [Comfort-focused care](/topics/goals-of-care/comfort-focused-care) |
| Stuck | Restate both goals. Offer the four-line trial | [Conflict and a second opinion](/topics/goals-of-care/conflict-and-a-second-opinion) |

## The meeting

Say what you know about the illness and what the treatments can and cannot do. Ask what the patient valued. Then recommend a plan. A recommendation is part of the meeting. A menu with no recommendation leaves the family to practice medicine.

## Code status is one decision

An order not to attempt resuscitation forbids chest compressions and the shocks and drugs that go with them. It does not stop antibiotics, dialysis, or symptom treatment. Comfort-focused care is a different order. Write it only when comfort is the goal.

## Time-limited trial

Four lines: the support that continues, the sign that would show it is working, the time you will look again, and what you recommend if that sign is absent. “We will see” is not a trial.

## Related

- [ICU Fundamentals](/topics/icu-fundamentals) for the doorway and the handoff.
- [Devastating brain injury](/topics/neuro-basics/devastating-brain-injury) when prognosis after arrest is being asked too early.
- [Sedation and Delirium](/topics/sedation-analgesia-and-delirium) when comfort still needs a symptom plan.
- [Sepsis](/topics/sepsis-and-source-control) when the trial is about infection and organ failure.

---
`

export const goalsTopic = {
  slug: 'goals-of-care',
  title: 'Goals of Care',
  description:
    'The family meeting, code status as its own decision, and a time-limited trial with a sign and a clock.',
  content: goalsHubMap,
}

const nutritionHubMap = `## What this hub is for

This is when to feed, which route, and what to watch when calories start. The decision is enteral when the gut works, and not a full load in the first hour of escalating shock.

The dietitian sets the calorie and protein targets.

## When you are here

- The patient has had nothing by mouth for days and shock has settled.
- Someone ordered parenteral nutrition “just in case.”
- Feeds were stopped for one loose stool.
- A vasopressor is still rising and a full feeding goal was ordered.

## Map of the lessons

The overview below is the route, the holds, and the refeeding electrolytes.

| Lesson | Open it when |
| --- | --- |
| Overview, below | You are starting or holding nutrition |
| [Feeds in shock](/topics/nutrition/feeds-during-unstable-shock) | The pressure drug is still climbing | Bedside page |
| [Diarrhea and residuals](/topics/nutrition/diarrhea-residuals-and-aspiration) | One loose stool stopped the feeds | Bedside page |

## The first moves

| Moment | What you do | Page |
| --- | --- | --- |
| Shock settled, gut works | Start enteral feeds at the dietitian’s rate | Overview below |
| Vasopressor still rising | Full calories wait | [Feeds in shock](/topics/nutrition/feeds-during-unstable-shock) |
| One loose stool | Do not stop feeds for that alone | [Diarrhea and residuals](/topics/nutrition/diarrhea-residuals-and-aspiration) |
| Calories just started | Check phosphate, potassium, and magnesium | Overview below |

## Related hubs

- [AKI and Electrolytes](/topics/aki-and-electrolytes) when phosphate is low on the ventilator.
- [Shock & Hemodynamics](/topics/shock-hemodynamics) when perfusion is why you are waiting.
- [GI and Liver](/topics/gi-and-liver) when the belly may be ischemic or postoperative.
- [Prophylaxis](/topics/prophylaxis-and-bundles) for the daily round that includes the feeding tube.

The dietitian and the order set set the targets.

---
`

export const nutritionTopic = {
  slug: 'nutrition',
  title: 'Nutrition',
  description:
    'When to feed, enteral before parenteral, what to hold feeds for, and refeeding electrolytes.',
  content: `${nutritionHubMap}\n${renderTeachingPage(nutrition)}`,
}
