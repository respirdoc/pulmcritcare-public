import { teachingLesson } from '../teaching-page'

export const cardiacLessons = [
  teachingLesson(
    'acute-coronary-syndrome',
    'Acute coronary syndrome',
    'A diagnostic tracing activates reperfusion. Aspirin is given now.',
    1,
    {
      bedside:
        'Ongoing ischemic pain with a diagnostic electrocardiogram is an acute coronary syndrome that cannot wait on a troponin trend. Give aspirin, 162 to 325 mg chewed, unless it was just given or the patient cannot take it. Activate reperfusion. For ST-elevation myocardial infarction, the goal from first medical contact to device is 90 minutes or less when percutaneous coronary intervention is available. If fibrinolysis is the route because that intervention is not available, the goal from hospital arrival to the drug is 30 minutes. Give oxygen if the saturation is under 90 percent. Nitroglycerin 0.4 mg sublingually is reasonable if the blood pressure allows it and the infarct is not right ventricular. The hospital reperfusion protocol chooses the P2Y12 inhibitor and the anticoagulant.',
      rounds:
        '“Anterior ST elevation and ongoing pain. Aspirin 324 mg is chewed. Reperfusion is activated. We are not waiting on the troponin. Oxygen is on because the saturation is 88 percent. No nitrate yet, until we know this is not a right ventricular infarct. The protocol will name the P2Y12 and the anticoagulant.”',
      mechanism:
        'A closed coronary artery kills muscle while a laboratory trend is pending. Aspirin blocks platelet aggregation within minutes of a chewed dose. Reperfusion, by catheter or by a fibrinolytic, is what opens the artery. Time limits exist because muscle loss is a function of minutes. A right ventricular infarct depends on preload. A nitrate dilates veins and can drop the pressure. A large volume load given without watching the result can flood a left ventricle that is also ischemic. Once the patient is cold, congested, and hypotensive, the problem is cardiogenic shock: the artery still needs to be opened, and a nitrate is the wrong drug. A recent stent that bleeds is a reversal decision. Stopping the antiplatelet drug risks thrombosis in the stent.',
      algorithm: [
        'If the story and the tracing already activate, call the reperfusion team. Do not wait on a troponin trend.',
        'Give aspirin 162 to 325 mg chewed, if it has not just been given.',
        'ST-elevation myocardial infarction: first medical contact to device in 90 minutes or less when percutaneous coronary intervention is available. Door to fibrinolytic in 30 minutes when that is the route.',
        'Oxygen if the saturation is under 90 percent. Nitroglycerin 0.4 mg sublingually if the blood pressure allows and the infarct is not right ventricular.',
        'Let the hospital reperfusion protocol choose the P2Y12 inhibitor and the anticoagulant. Do not pick a single agent from memory when the protocol already names one.',
        'Right ventricular infarct: be careful with preload. Do not give a reflexive nitrate. Do not give a large volume load without watching the result.',
        'Cold skin, pulmonary edema, and hypotension: this is shock from ischemia. Reperfuse and support the pressure. Do not give a nitrate.',
        'A recent stent that is bleeding: state how recently the stent was placed, and call cardiology before a reversal drug.',
      ],
      table: {
        caption: 'What happens before the troponin',
        headers: ['Situation', 'Action', 'Number'],
        rows: [
          ['Diagnostic tracing, ongoing pain', 'Activate reperfusion', 'Do not wait on a trend'],
          ['No aspirin yet', 'Chewed aspirin', '162 to 325 mg'],
          ['ST elevation, PCI available', 'First medical contact to device', '90 minutes or less'],
          ['Fibrinolysis is the route', 'Door to drug', '30 minutes'],
          ['Saturation under 90 percent', 'Oxygen', 'Not routine if the saturation is higher'],
          ['Blood pressure allows, not a right ventricular infarct', 'Nitroglycerin', '0.4 mg sublingual'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Crushing or pressure-like pain, dyspnea, or an equivalent, with ST elevation, a new left bundle branch block in the right story, or a tracing that the protocol treats as occlusion. The defining finding is the tracing and the pain, not a troponin that has not had time to rise.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Platelets and thrombus close the artery. Muscle dies downstream. Aspirin and the reperfusion plan interrupt that. The right ventricle, when it is the infarct, fills the left heart. Taking away preload drops cardiac output.`,
        },
        {
          heading: 'First actions',
          body: `Activate reperfusion. Give aspirin 162 to 325 mg chewed. Keep the first-medical-contact-to-device time at 90 minutes or less, or the door-to-drug time at 30 minutes if fibrinolysis is the route. Give oxygen only if the saturation is under 90 percent. Give nitroglycerin 0.4 mg sublingually only if the blood pressure allows and the infarct is not right ventricular. Let the hospital protocol choose the P2Y12 inhibitor and the anticoagulant.`,
        },
        {
          heading: 'The error',
          body: `Waiting on a troponin for a tracing that already activates. A reflexive nitrate or a thoughtless volume load in a right ventricular infarct. A nitrate in cardiogenic shock. Reversing a recent stent without saying how recently it was placed.`,
        },
        {
          heading: 'Who to call',
          body: `Call the reperfusion team immediately, because the artery is closing while the note is being written.`,
        },
      ],
      caseStem:
        'A patient has ongoing crushing pain and anterior ST elevation. Blood pressure is 128/70, the lungs are clear, and the saturation is 98 percent. The plan is to wait for the troponin before calling. Aspirin has not been given.',
      caseMove:
        'Give aspirin 162 to 325 mg chewed and activate reperfusion now. Do not give oxygen for a saturation of 98 percent. Do not wait on the troponin. The hospital protocol names the P2Y12 inhibitor and the anticoagulant.',
      questions: [
        {
          prompt:
            'Ongoing pain and ST elevation. The troponin is pending. Aspirin has not been given. The saturation is 98 percent. You should:',
          choices: [
            'Give aspirin 162 to 325 mg chewed and activate reperfusion. Do not wait on the troponin. Do not give oxygen.',
            'Wait for the troponin trend before any call.',
            'Give oxygen by face mask as the first drug.',
            'Choose a P2Y12 inhibitor and a dose from memory, and skip aspirin.',
          ],
          answer: 'A',
          why: 'The tracing already activates. Aspirin is 162 to 325 mg chewed. Oxygen is for a saturation under 90 percent. The hospital protocol chooses the P2Y12 inhibitor and the anticoagulant.',
        },
        {
          prompt:
            'Inferior ST elevation, hypotension, and clear lungs. A right-sided tracing shows right ventricular infarction. Which drug do you avoid as a reflex?',
          choices: [
            'Nitroglycerin. Preload is careful, and a large volume load is not given without watching the result.',
            'Aspirin, because the infarct is inferior.',
            'The reperfusion call, until a right-heart catheter is placed.',
            'Oxygen, even though the saturation is 82 percent.',
          ],
          answer: 'A',
          why: 'A right ventricular infarct depends on preload. A nitrate can drop the pressure. Volume is given only while watching the result. Reperfusion is still activated. Oxygen is indicated when the saturation is under 90 percent.',
        },
        {
          prompt:
            'ST-elevation myocardial infarction at a hospital that can perform percutaneous coronary intervention. The time goal is:',
          choices: [
            'First medical contact to device in 90 minutes or less.',
            'A troponin peak, then a call the next morning.',
            'Door to fibrinolytic in 90 minutes, even though the catheter laboratory is open.',
            'No time goal. The note comes first.',
          ],
          answer: 'A',
          why: 'When percutaneous coronary intervention is available, the goal is 90 minutes or less from first medical contact to device. Fibrinolysis, when that is the route, has a 30-minute door-to-drug goal.',
        },
      ],
      pearls: [
        'Say “activating” so the room stops waiting on the laboratory.',
        'Aspirin is chewed. The range is 162 to 325 mg.',
        'A recent stent that bleeds needs the stent date in the same sentence as the bleed.',
      ],
      pitfalls: [
        'Waiting on a troponin for a tracing that already activates.',
        'A nitrate in a right ventricular infarct or in shock.',
        'Oxygen for a normal saturation.',
      ],
      related: [
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
        { href: '/topics/shock-hemodynamics/cardiogenic-shock-before-mechanical-support', label: 'Cardiogenic shock before mechanical support' },
        { href: '/topics/shock-hemodynamics/acute-rv-failure', label: 'Acute RV failure' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
      ],
    },
  ),
  teachingLesson(
    'flash-edema',
    'Flash edema',
    'Wet and hypertensive. Sit up, noninvasive ventilation, nitroglycerin.',
    2,
    {
      bedside:
        'Flash pulmonary edema is sudden flooding of the lungs in a patient who is usually wet and hypertensive, and still awake. Sit the patient up. If the patient is awake and protecting the airway, start noninvasive ventilation. Nitroglycerin is the vasodilator. A sublingual tablet of 0.4 mg is reasonable while an infusion is mixed, if the blood pressure still tolerates it. The infusion rate is the local order set, because hypertensive edema and a right ventricular infarct are not the same rate. Do not give a fluid bolus. Do not start an inotrope for a warm hypertensive patient.',
      rounds:
        '“Flash edema. Awake, upright, blood pressure 210/120, frothy sputum. Noninvasive ventilation is on. Nitroglycerin 0.4 mg sublingual is in, and the infusion rate is the order set. No fluid. No inotrope. The trigger looks like missed dialysis. If the patient tires on the mask, we intubate.”',
      mechanism:
        'A sudden rise in filling pressure pushes fluid into the alveoli. When the blood pressure is high and the skin is warm, the problem is redistribution and afterload, not an empty tank and not a dead pump. Sitting up and positive pressure from the mask reduce venous return and the work of breathing. Nitroglycerin venodilates and, at higher rates, reduces afterload. Those rates are not interchangeable with the rate used when the right ventricle is the infarct, or when the patient has become hypotensive. A fluid bolus raises the filling pressure that caused the edema. An inotrope is for a cold, low-output circulation, not for a warm patient with a very high pressure. Ischemia, a rhythm, missed dialysis, a salt load, or a valve will bring the edema back if only the lungs are treated.',
      algorithm: [
        'Say wet and hypertensive, and still awake. That is not the same patient as cold, clammy, and hypotensive.',
        'Sit the patient up.',
        'Start noninvasive ventilation if the patient is awake and protecting the airway. If the patient tires, vomits, or stops protecting the airway, intubate.',
        'Give nitroglycerin. A 0.4 mg sublingual tablet is reasonable while the infusion is mixed, if the blood pressure tolerates it. The infusion rate is the local order set.',
        'Do not give a fluid bolus. Do not start an inotrope.',
        'Name the trigger: ischemia, a rhythm, missed dialysis, a salt load, or a valve.',
        'If the patient becomes cold and hypotensive, stop the nitrate and treat the shock. Reperfusion, if the trigger is a coronary occlusion, still happens.',
      ],
      table: {
        caption: 'Wet and hypertensive',
        headers: ['Move', 'Detail', 'Avoid'],
        rows: [
          ['Position', 'Sit up', 'Flat for a casual radiograph'],
          ['Breathing', 'Noninvasive ventilation if awake', 'A fluid bolus as respiratory therapy'],
          ['Pressure', 'Nitroglycerin 0.4 mg sublingual, then an infusion', 'An inotrope for a warm patient'],
          ['Infusion rate', 'The local order set', 'One rate borrowed from a right ventricular infarct'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Sudden dyspnea, upright posture, hypertension, and edema that may be frothy. The patient is usually warm and still talking. The defining finding is pulmonary edema with a high blood pressure, not hypotension.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Filling pressure rises faster than the alveoli can stay dry. Afterload keeps the left ventricle from ejecting. Positive pressure and nitroglycerin lower the pressure the failing heart is pushing against. Volume loading does the opposite.`,
        },
        {
          heading: 'First actions',
          body: `Sit the patient up. Start noninvasive ventilation if the patient is awake and protecting the airway. Give nitroglycerin 0.4 mg sublingually if the blood pressure tolerates it, and start an infusion at the rate in the local order set. Find the trigger. Intubate if the mask fails.`,
        },
        {
          heading: 'The error',
          body: `A fluid bolus. An inotrope for a warm hypertensive patient. A single high infusion rate copied from a different emergency. Lying the patient flat to obtain a radiograph before the mask is on.`,
        },
        {
          heading: 'Who to call',
          body: `Call the airway team if the patient tires on the mask, and call cardiology if ischemia is the trigger.`,
        },
      ],
      caseStem:
        'A patient is upright, blood pressure 200/110, soaking wet, and still talking in full sentences. Someone orders a fluid bolus and an inotrope because the words “heart failure” were used. The mask is not on.',
      caseMove:
        'Sit the patient up and start noninvasive ventilation. Give nitroglycerin 0.4 mg sublingually if the pressure still tolerates it, and use the local order set for the infusion. Cancel the bolus and the inotrope. Ask about missed dialysis, ischemia, and a rhythm.',
      questions: [
        {
          prompt:
            'Awake, upright, blood pressure 200/110, and drowning in edema. The first orders are:',
          choices: [
            'Sit up, start noninvasive ventilation, and give nitroglycerin. No fluid bolus. No inotrope.',
            'A liter of crystalloid and an inotrope, because the label was heart failure.',
            'Immediate intubation as the only option, before a trial of the mask.',
            'A beta blocker by mouth, and a radiograph with the patient flat.',
          ],
          answer: 'A',
          why: 'This is wet and hypertensive. The mask and nitroglycerin treat the filling pressure. A bolus and an inotrope do not.',
        },
        {
          prompt: 'Nitroglycerin is started for flash edema. Which statement matches the dosing?',
          choices: [
            'A 0.4 mg sublingual tablet is reasonable if the blood pressure tolerates it. The infusion rate is the local order set.',
            'One infusion rate fits hypertensive edema and a right ventricular infarct.',
            'The infusion is required even after the blood pressure has fallen into shock.',
            'Nitroglycerin is given as a fluid bolus.',
          ],
          answer: 'A',
          why: 'The tablet dose is 0.4 mg. The infusion rate changes with the blood pressure and with right ventricular infarction, so the local order set sets it.',
        },
        {
          prompt: 'The patient on the mask becomes tired, stops talking, and starts vomiting. You should:',
          choices: [
            'Take the mask off that plan and intubate. Call the airway team.',
            'Give a fluid bolus to improve the fatigue.',
            'Increase the nitrate after the blood pressure has already crashed.',
            'Leave the vomiting patient on the mask unattended.',
          ],
          answer: 'A',
          why: 'Noninvasive ventilation is for a patient who is awake and protecting the airway. Fatigue and vomiting are failure of the mask.',
        },
      ],
      pearls: [
        'Say the picture before the drug: wet and hypertensive.',
        'Missed dialysis is a trigger you can see.',
        'The 0.4 mg tablet is not the infusion rate.',
      ],
      pitfalls: [
        'Fluid for hypertensive edema.',
        'An inotrope for a warm patient.',
        'A copied infusion rate from a different emergency.',
      ],
      related: [
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
        { href: '/topics/respiratory-failure/noninvasive-ventilation-icu', label: 'Noninvasive ventilation' },
        { href: '/topics/shock-hemodynamics', label: 'Shock & Hemodynamics' },
      ],
    },
  ),
  teachingLesson(
    'wide-complex-tachycardia',
    'Wide-complex tachycardia',
    'Pulse or no pulse first. A regular wide rhythm is ventricular until proved otherwise.',
    3,
    {
      bedside:
        'Ask whether there is a pulse. No pulse is compressions and defibrillation. Epinephrine is 1 mg intravenously every 3 to 5 minutes. Amiodarone in the arrest is 300 mg intravenously, then 150 mg. A pulse with shock, ischemia, or pulmonary edema is synchronized cardioversion. The energy is the adult setting on the defibrillator. A stable, regular, monomorphic wide rhythm is ventricular tachycardia until proved otherwise. Amiodarone 150 mg intravenously over 10 minutes is the usual drug. Procainamide is an alternative the cart may list. Adenosine 6 mg intravenously is only for a regular monomorphic wide rhythm when the diagnosis is uncertain. Do not give a nodal blocker to a wide rhythm you do not understand.',
      rounds:
        '“Wide and regular, with a pulse, and the pressure is acceptable. We are treating it as ventricular tachycardia. Amiodarone 150 mg over 10 minutes. No nodal blocker. Potassium, ischemia, and the QT are being checked. If the pressure falls, we cardiovert. If the pulse disappears, we defibrillate.”',
      mechanism:
        'A wide QRS is either a ventricle beating on its own or a supraventricular rhythm conducting with a bundle branch block or an accessory pathway. A regular wide rhythm is ventricular tachycardia until a specialist shows otherwise. A nodal blocker given to ventricular tachycardia can drop the pressure. Pulseless ventricular tachycardia is a cardiac arrest: the shock is unsynchronized because there is no pulse to synchronize to. Unstable ventricular tachycardia with a pulse is synchronized so the shock does not fall on the T wave. Adenosine can be diagnostic when the rhythm is regular and monomorphic and the diagnosis is uncertain. It is not a treatment for an irregular wide rhythm, and it is not a reason to skip electricity in an unstable patient. Potassium, ischemia, and a long QT change both the cause and the drug that is safe.',
      algorithm: [
        'Pulse or no pulse. No pulse: compressions and defibrillation. Epinephrine 1 mg intravenously every 3 to 5 minutes. Amiodarone 300 mg intravenously, then 150 mg.',
        'Pulse, and the rhythm is causing shock, ischemia, or pulmonary edema: synchronized cardioversion. Do not delay it for a perfect diagnosis. Use the adult energy setting on the defibrillator.',
        'Stable, regular, and monomorphic: treat as ventricular tachycardia. Amiodarone 150 mg intravenously over 10 minutes. Procainamide is an alternative the cart may list.',
        'Adenosine 6 mg intravenously only if the rhythm is regular and monomorphic and the diagnosis is uncertain.',
        'Do not give a nodal blocker to a wide rhythm you do not understand. Do not give adenosine for an irregular wide rhythm.',
        'While the patient is stable, check potassium, look for ischemia, and measure the QT.',
      ],
      table: {
        caption: 'Wide complex, by pulse and pressure',
        headers: ['State', 'Action', 'Drug'],
        rows: [
          ['No pulse', 'Compressions and defibrillation', 'Epinephrine 1 mg IV every 3 to 5 min. Amiodarone 300 mg, then 150 mg'],
          ['Pulse, unstable', 'Synchronized cardioversion', 'Do not delay for a drug'],
          ['Pulse, stable, regular, monomorphic', 'Treat as ventricular tachycardia', 'Amiodarone 150 mg IV over 10 min'],
          ['Regular, monomorphic, diagnosis uncertain', 'Adenosine may be diagnostic', '6 mg IV, only in that setting'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A wide QRS and a fast rate. The defining finding is whether there is a pulse, and if there is, whether the blood pressure, the coronaries, or the lungs are failing because of the rhythm.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Ventricular tachycardia does not use the normal conduction system, so the QRS is wide. A supraventricular rhythm can look the same when conduction is abnormal. Treating the second rhythm with a nodal blocker is safe only after the first has been excluded. Electricity resets the ventricle. A drug takes longer and can drop the pressure.`,
        },
        {
          heading: 'First actions',
          body: `If there is no pulse, start compressions, defibrillate, give epinephrine 1 mg intravenously every 3 to 5 minutes, and give amiodarone 300 mg, then 150 mg. If there is a pulse and the patient is unstable, perform synchronized cardioversion at the adult setting on the defibrillator. If the patient is stable and the rhythm is regular and monomorphic, give amiodarone 150 mg intravenously over 10 minutes. Use adenosine 6 mg only when that rhythm’s diagnosis is uncertain. Check potassium, ischemia, and the QT.`,
        },
        {
          heading: 'The error',
          body: `A nodal blocker for a wide rhythm you do not understand. Waiting to cardiovert an unstable patient. Adenosine for an irregular wide complex. A delay for a 12-lead when there is no pulse.`,
        },
        {
          heading: 'Who to call',
          body: `Call the resuscitation team if there is no pulse, and call cardiology for a stable wide rhythm, because the tracing still has to be proved.`,
        },
      ],
      caseStem:
        'A regular wide-complex tachycardia has a pulse and a tolerable pressure. Someone prepares a nodal blocker because it might be supraventricular. Potassium has not been checked. The patient then becomes diaphoretic and the systolic pressure falls to 70 mm Hg.',
      caseMove:
        'Do not give the blocker. The patient is now unstable. Perform synchronized cardioversion. Check potassium when the moment allows. If the pulse disappears, defibrillate and start compressions.',
      questions: [
        {
          prompt: 'Wide-complex tachycardia and no pulse. The immediate treatment is:',
          choices: [
            'Compressions and defibrillation. Epinephrine 1 mg intravenously every 3 to 5 minutes. Amiodarone 300 mg, then 150 mg.',
            'A nodal blocker, because the rhythm might be supraventricular.',
            'Adenosine 6 mg, then a 12-lead, before any shock.',
            'Amiodarone 150 mg over 10 minutes as the only action.',
          ],
          answer: 'A',
          why: 'Pulseless wide-complex tachycardia is an arrest. Defibrillation, epinephrine 1 mg every 3 to 5 minutes, and amiodarone 300 mg then 150 mg are the drugs and the shock. The 150 mg infusion over 10 minutes is for a stable rhythm with a pulse.',
        },
        {
          prompt:
            'Regular wide-complex tachycardia, a pulse, and systolic pressure that has fallen to 70 mm Hg with ischemia. You should:',
          choices: [
            'Synchronized cardioversion now. Do not wait for a nodal blocker or a perfect name.',
            'Adenosine, then reassessment in an hour.',
            'Oral rate control.',
            'A potassium infusion as the only action, before electricity.',
          ],
          answer: 'A',
          why: 'A pulse with shock or ischemia is synchronized cardioversion. The energy is the adult setting on the defibrillator. A nodal blocker is the wrong drug for a wide rhythm you do not understand.',
        },
        {
          prompt:
            'Stable, regular, monomorphic wide-complex tachycardia. Pressure is normal. Which drug, and when would adenosine be used?',
          choices: [
            'Amiodarone 150 mg intravenously over 10 minutes. Adenosine 6 mg only if the rhythm is regular and monomorphic and the diagnosis is uncertain.',
            'Adenosine for an irregular wide rhythm.',
            'A nodal blocker as the default.',
            'Defibrillation without checking for a pulse.',
          ],
          answer: 'A',
          why: 'Stable monomorphic ventricular tachycardia is treated with amiodarone 150 mg over 10 minutes. Adenosine 6 mg is a diagnostic dose only for a regular monomorphic wide rhythm when the diagnosis is uncertain. Procainamide is an alternative the cart may list.',
        },
      ],
      pearls: [
        'Unstable means electricity, even if the rhythm name is incomplete.',
        'Potassium, ischemia, and the QT are the three looks while the patient is stable.',
        'Adenosine is 6 mg, and only for a regular monomorphic rhythm when the diagnosis is uncertain.',
      ],
      pitfalls: [
        'A nodal blocker for a wide rhythm you do not understand.',
        'Waiting to cardiovert an unstable patient.',
        'Adenosine for an irregular wide complex.',
      ],
      related: [
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/cardiac-emergencies/acute-coronary-syndrome', label: 'Acute coronary syndrome' },
      ],
    },
  ),
  teachingLesson(
    'hypertensive-emergency',
    'Hypertensive emergency',
    'Emergency means acute organ injury. Do not drop the pressure more than 25 percent in the first hour.',
    4,
    {
      bedside:
        'A high number without acute organ injury is not a hypertensive emergency. Name the organ: brain, heart, aorta, kidney, or pregnancy. For most emergencies, do not lower systolic pressure by more than 25 percent in the first hour. Aortic dissection is an exception: call vascular surgery and control the heart rate. In a compelling condition, including aortic dissection, severe preeclampsia or eclampsia, or pheochromocytoma crisis, reduce systolic pressure to less than 140 mm Hg during the first hour, and to less than 120 mm Hg in aortic dissection. Pregnancy and eclampsia are an exception: call obstetrics. Suspected pheochromocytoma is an exception: a beta blocker alone can worsen the pressure. The local order set sets the infusion rate for nicardipine, clevidipine, or labetalol. A focal neurologic deficit is a stroke alert, and the pressure target for thrombolysis is that protocol.',
      rounds:
        '“The number is 230/120 and the patient is asymptomatic, with a normal exam and normal laboratories. This is not an emergency. No infusion. If the story were encephalopathy, we would lower systolic pressure by no more than 25 percent in the first hour. Tearing chest pain would be vascular surgery, not this plan.”',
      mechanism:
        'Chronic hypertension resets autoregulation. A rapid fall in pressure can underfill a brain, a heart, or a kidney that needed the higher number. Emergency is defined by acute injury: encephalopathy, pulmonary edema, ischemia, aortic dissection, acute kidney injury with hemolysis or hematuria, or eclampsia. The injured organ chooses how far to lower the pressure. Dissection needs the shear force down quickly, which is why its target is lower and why a surgeon is part of the first hour. In pheochromocytoma, catecholamines constrict the arterial bed. Blocking the heart before the arteries are opened can raise the pressure further.',
      algorithm: [
        'Decide whether there is acute organ injury. A number alone is not the emergency.',
        'Name the organ: brain, heart, aorta, kidney, or pregnancy.',
        'If there is injury and it is not an exception, do not lower systolic pressure by more than 25 percent in the first hour.',
        'The infusion is nicardipine, clevidipine, or labetalol. The local order set sets the rate.',
        'Aortic dissection: call vascular surgery and control the heart rate. Reduce systolic pressure to less than 140 mm Hg during the first hour, and to less than 120 mm Hg for the dissection.',
        'Pregnancy or eclampsia: call obstetrics. Do not use an ordinary infusion as the whole plan.',
        'Suspected pheochromocytoma: do not give a beta blocker alone. The local order set sets the alpha blockade.',
        'A focal deficit is a stroke alert. The pressure target for thrombolysis is that protocol.',
        'Pulmonary edema from the pressure is flash edema: sit the patient up, use noninvasive ventilation, and give nitroglycerin.',
      ],
      table: {
        caption: 'The number is not the diagnosis',
        headers: ['Situation', 'Target in the first hour', 'Who else'],
        rows: [
          ['No organ injury', 'No infusion to normalize the number', 'Recheck, do not crash the pressure'],
          ['Most emergencies', 'No more than a 25 percent fall in systolic pressure', 'The team for the injured organ'],
          ['Aortic dissection', 'Under 140 mm Hg in the first hour, and under 120 mm Hg for the dissection, with heart-rate control', 'Vascular surgery'],
          ['Pregnancy or eclampsia', 'The obstetric protocol', 'Obstetrics'],
          ['Focal deficit', 'The stroke protocol', 'The stroke team'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A very high blood pressure plus acute injury: confusion from encephalopathy, pulmonary edema, chest pain from ischemia, tearing pain from the aorta, an acute kidney injury, or pregnancy with a seizure or headache. The defining finding is the injury. The number without injury is severe hypertension, not an emergency.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Autoregulation was set higher by chronic hypertension. A crash reduction underfills organs. Dissection is different because the force on the tear is the emergency. Pheochromocytoma is different because the vascular bed is clamped down by alpha stimulation.`,
        },
        {
          heading: 'First actions',
          body: `Confirm an injured organ. If there is none, do not start an infusion. If there is injury and it is not an exception, lower systolic pressure by no more than 25 percent in the first hour, using the infusion rate in the local order set. For dissection, call vascular surgery, control the heart rate, and reduce systolic pressure to less than 140 mm Hg during the first hour and to less than 120 mm Hg. For pregnancy, call obstetrics.`,
        },
        {
          heading: 'The error',
          body: `Normalizing an asymptomatic number in minutes. Dropping systolic pressure by more than 25 percent in the first hour of an ordinary emergency. Treating aortic dissection with a slow ordinary plan and no surgeon. A beta blocker alone in suspected pheochromocytoma.`,
        },
        {
          heading: 'Who to call',
          body: `Call the team that matches the organ: vascular surgery for the aorta, obstetrics for pregnancy, the stroke team for a focal deficit, and cardiology for ischemia or edema.`,
        },
      ],
      caseStem:
        'Blood pressure is 220/120. The patient has no symptoms, a normal exam, and no laboratory injury. Someone starts a rapid infusion to normalize the number within minutes.',
      caseMove:
        'Stop the infusion. This is not an emergency until an organ is injured. If encephalopathy, edema, or ischemia appears, lower systolic pressure by no more than 25 percent in the first hour. Tearing pain or pregnancy would be a different team.',
      questions: [
        {
          prompt:
            'Blood pressure is 220/120. The patient is asymptomatic, the exam is normal, and the laboratories show no injury. You should:',
          choices: [
            'Do not start an infusion to normalize the number. This is not an emergency.',
            'Drop the systolic pressure by half in the next 10 minutes.',
            'Call vascular surgery, because every high number is a dissection.',
            'Give a beta blocker alone, in case this is a pheochromocytoma, without any other finding.',
          ],
          answer: 'A',
          why: 'Emergency means acute organ injury. A number alone is severe hypertension. Crashing it causes ischemia.',
        },
        {
          prompt:
            'Hypertensive encephalopathy is present. There is no dissection, no pregnancy, and no focal deficit. The first-hour goal is:',
          choices: [
            'Lower systolic pressure by no more than 25 percent. The local order set sets the infusion rate.',
            'Normalize the pressure within 10 minutes.',
            'Systolic pressure under 120 mm Hg, because that is the dissection target.',
            'No treatment, because encephalopathy is not organ injury.',
          ],
          answer: 'A',
          why: 'For most emergencies the limit is a 25 percent fall in systolic pressure in the first hour. Less than 120 mm Hg is the aortic-dissection target in the 2017 guideline, not the target for encephalopathy. Encephalopathy is organ injury, so treatment starts.',
        },
        {
          prompt: 'Tearing chest pain and unequal pulses, with a very high blood pressure. You should:',
          choices: [
            'Call vascular surgery, control the heart rate, and reduce systolic pressure to less than 140 mm Hg during the first hour and to less than 120 mm Hg.',
            'Lower the pressure by no more than 25 percent and involve no surgeon.',
            'Give a beta blocker with no plan for the aorta.',
            'Treat it as an asymptomatic number.',
          ],
          answer: 'A',
          why: 'This is aortic dissection. The 2017 guideline says that in a compelling condition, systolic pressure should be reduced to less than 140 mm Hg during the first hour and to less than 120 mm Hg in aortic dissection. Vascular surgery is part of that hour.',
        },
      ],
      pearls: [
        'Name the organ in the first sentence.',
        'No symptoms and no injury is not an infusion.',
        'Dissection, pregnancy, and pheochromocytoma are not the 25 percent plan.',
      ],
      pitfalls: [
        'Treating a number.',
        'A crash reduction in ordinary encephalopathy.',
        'Aortic dissection on a routine drip with no surgical team.',
      ],
      related: [
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
        { href: '/topics/neuro-basics/stroke-alerts', label: 'Stroke alerts' },
        { href: '/topics/cardiac-emergencies/flash-edema', label: 'Flash edema' },
      ],
    },
  ),
]
