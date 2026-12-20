import { teachingLesson } from '../teaching-page'

export const bleedingLessons = [
  teachingLesson(
    'venous-thromboembolism-treatment',
    'Venous thromboembolism',
    'Anticoagulate a confirmed clot when it is safe. Unstable embolism is reperfusion.',
    1,
    {
      bedside:
        'A stable patient with a confirmed clot, and no bleed, procedure, or forbidding platelet count, is anticoagulated. When kidney function is adequate, enoxaparin 1 mg/kg subcutaneously every 12 hours is a treatment dose. If creatinine clearance is below 30 mL/min, the label changes that treatment dose to 1 mg/kg once daily, or the order set uses unfractionated heparin. A filter is not the default. It is a specialist decision when anticoagulation is contraindicated and there is acute proximal deep-vein thrombosis. Unstable pulmonary embolism is resuscitation and reperfusion, not a ward anticoagulation order. When systemic thrombolysis is chosen, alteplase 100 mg intravenously over 2 hours is the dose. Not every unstable embolism receives a lytic.',
      rounds:
        '“Confirmed proximal clot, stable, no bleed, clearance above 30. Enoxaparin 1 mg/kg every 12 hours. No filter. If this were hypotension from the embolism, the question would be reperfusion, and alteplase 100 mg over 2 hours only if a lytic is actually chosen.”',
      mechanism:
        'Anticoagulation limits extension of clot that is already there. It is the wrong drug when bleeding, an imminent procedure, or a platelet count that cannot tolerate it makes the bleed more dangerous than the clot. Low-molecular-weight heparin clears through the kidney, so a low clearance changes the dose or the drug. A filter traps emboli from a leg clot. It does not treat the clot, and it adds its own thrombosis. An unstable pulmonary embolism is a failure of right-ventricular output. A lytic can open the artery, and it can also cause intracranial hemorrhage, which is why contraindications still apply.',
      algorithm: [
        'Say confirmed or suspected, and stable or unstable.',
        'Start anticoagulation when a bleed, a procedure, and the platelet count do not forbid it.',
        'Enoxaparin 1 mg/kg subcutaneously every 12 hours when creatinine clearance is at least 30 mL/min. Below that, 1 mg/kg once daily, or unfractionated heparin from the order set.',
        'A filter is a specialist decision for acute proximal deep-vein thrombosis when anticoagulation is contraindicated. It is not the default.',
        'Unstable pulmonary embolism is reperfusion. When systemic thrombolysis is chosen, alteplase 100 mg intravenously over 2 hours. Do not give a lytic when a contraindication forbids it.',
      ],
      table: {
        caption: 'Clot decisions',
        headers: ['Situation', 'Action', 'Dose'],
        rows: [
          ['Stable confirmed clot, clearance at least 30', 'Anticoagulate', 'Enoxaparin 1 mg/kg subcutaneously every 12 hours'],
          ['Same clot, clearance below 30', 'Change the dose or the drug', '1 mg/kg once daily, or unfractionated heparin from the order set'],
          ['Anticoagulation contraindicated, acute proximal clot', 'Specialist, not a reflex', 'A filter is not the default'],
          ['Systemic thrombolysis actually chosen', 'Reperfusion', 'Alteplase 100 mg intravenously over 2 hours'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A swollen leg, or sudden dyspnea and chest pain, with a confirmed clot. The defining finding of the stable pathway is a confirmed clot without shock. The defining finding of the unstable pathway is hypotension or shock from the embolism.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Clot in a vein can extend or embolize. Anticoagulation prevents that extension. Clot in the pulmonary artery can obstruct right-ventricular output. A filter is a mechanical stop for emboli, used when the anticoagulant cannot be given.`,
        },
        {
          heading: 'First actions',
          body: `If the patient is stable and the clot is confirmed, anticoagulate unless a bleed, a procedure, or the platelet count forbids it. Give enoxaparin 1 mg/kg every 12 hours when clearance is at least 30 mL/min. If the patient is in shock from the embolism, resuscitate and decide on reperfusion. Alteplase 100 mg over 2 hours is the systemic dose when that drug is chosen.`,
        },
        {
          heading: 'The error',
          body: `A filter as the default for a patient who can be anticoagulated. A ward anticoagulation order for a patient in shock from the embolism. A lytic for every unstable embolism, including the patient with a contraindication. The treatment dose of enoxaparin every 12 hours when clearance is below 30 mL/min.`,
        },
        {
          heading: 'Who to call',
          body: `Call the procedural service if a filter is being considered, and call the team that reperfuses pulmonary embolism if the patient is unstable.`,
        },
      ],
      caseStem:
        'A stable patient has a confirmed proximal deep-vein thrombosis. Creatinine clearance is 70 mL/min. There is no bleed and no procedure. A filter is proposed as the default, and no anticoagulant has been ordered.',
      caseMove:
        'Start enoxaparin 1 mg/kg subcutaneously every 12 hours. Do not place a filter. A filter would need a contraindication to anticoagulation and a specialist decision.',
      questions: [
        {
          prompt:
            'Stable confirmed deep-vein thrombosis, no bleed, no procedure, creatinine clearance 70 mL/min. The anticoagulant dose is:',
          choices: [
            'Enoxaparin 1 mg/kg subcutaneously every 12 hours.',
            'Enoxaparin 1 mg/kg once daily, because every stable patient gets the renal dose.',
            'A filter, and no anticoagulant.',
            'Alteplase 100 mg over 2 hours.',
          ],
          answer: 'A',
          why: 'With clearance at least 30 mL/min, the treatment dose is 1 mg/kg every 12 hours. The once-daily treatment adjustment is for clearance below 30 mL/min. A filter is not the default. A lytic is for selected unstable embolism.',
        },
        {
          prompt: 'Hypotension is from a pulmonary embolism, and systemic thrombolysis is chosen. The dose is:',
          choices: [
            'Alteplase 100 mg intravenously over 2 hours, after contraindications are checked.',
            'Enoxaparin 1 mg/kg every 12 hours and no other decision.',
            'Alteplase for every unstable embolism, including a recent intracranial hemorrhage.',
            'A filter as the reperfusion method.',
          ],
          answer: 'A',
          why: 'Unstable embolism is reperfusion, not a ward anticoagulation order. When systemic thrombolysis is chosen, alteplase 100 mg over 2 hours is the dose. A contraindication still forbids the lytic.',
        },
        {
          prompt: 'When is an inferior vena cava filter the decision?',
          choices: [
            'A specialist decision when anticoagulation is contraindicated and there is acute proximal deep-vein thrombosis.',
            'The default for every confirmed leg clot.',
            'The first treatment of unstable pulmonary embolism.',
            'Required whenever enoxaparin is started.',
          ],
          answer: 'A',
          why: 'A filter is not the default. It is considered when anticoagulation cannot be given and the clot is an acute proximal deep-vein thrombosis.',
        },
      ],
      pearls: [
        'Say stable or unstable before choosing a drug.',
        'Creatinine clearance below 30 mL/min changes enoxaparin or switches the drug.',
        'Write why anticoagulation was withheld, if it was.',
      ],
      pitfalls: [
        'A filter as a habit.',
        'Treating shock from embolism as a routine subcutaneous dose.',
        'Ignoring a contraindication to thrombolysis.',
      ],
      related: [
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/respiratory-failure/pulmonary-embolism', label: 'Pulmonary embolism' },
        { href: '/topics/shock-hemodynamics/obstructive-shock', label: 'Obstructive shock' },
      ],
    },
  ),
  teachingLesson(
    'procedure-holds',
    'Procedure holds',
    'Neuraxial enoxaparin has a clock. A recent stent is a call, not a casual stop.',
    2,
    {
      bedside:
        'Therapeutic enoxaparin is held 24 hours before a neuraxial procedure. Prophylactic enoxaparin is held 12 hours before. Other drugs and other procedures follow the local hold table. A recent coronary stent means the P2Y12 inhibitor is not stopped for an elective procedure without the cardiologist. Restart is a timed order. An urgent procedure for bleeding is reversal, not a casual hold.',
      rounds:
        '“Epidural planned. Therapeutic enoxaparin last given this morning, so the needle waits 24 hours. The P2Y12 inhibitor stays until cardiology speaks, because the stent is recent. Restart time is written, not left as when able.”',
      mechanism:
        'An anticoagulant in the neuraxial space can produce a hematoma that compresses the cord. The hold interval is how long that drug effect is allowed to fall before a needle enters the space. A P2Y12 inhibitor keeps platelets from activating. Stopping it around a fresh stent can thrombose the stent. An elective procedure can wait for that conversation. A procedure done because the patient is bleeding cannot wait on a hold interval. That patient needs reversal and blood.',
      algorithm: [
        'Therapeutic enoxaparin: hold 24 hours before neuraxial puncture or catheter placement.',
        'Prophylactic enoxaparin: hold 12 hours before neuraxial puncture.',
        'For every other drug and procedure, use the local hold table.',
        'Do not stop a P2Y12 inhibitor for an elective procedure in a patient with a recent coronary stent unless the cardiologist agrees.',
        'Write the restart time. If the procedure is for active bleeding, reverse the drug. Do not call that a hold.',
      ],
      table: {
        caption: 'Holds that have a standard clock',
        headers: ['Drug and procedure', 'Hold', 'Not the same decision'],
        rows: [
          ['Therapeutic enoxaparin, neuraxial', '24 hours', 'A different procedure uses the local table'],
          ['Prophylactic enoxaparin, neuraxial', '12 hours', 'Therapeutic dosing is the longer hold'],
          ['P2Y12 inhibitor, recent stent, elective case', 'Do not stop it alone', 'Call the cardiologist'],
          ['Urgent procedure for bleeding', 'Reversal', 'A casual hold'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A procedure is planned and an anticoagulant or an antiplatelet drug is still active. The defining finding for the enoxaparin clock is a neuraxial needle or catheter. The defining finding for the stent problem is a recent coronary stent and a plan to stop the P2Y12 inhibitor.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Neuraxial bleeding into a closed space injures the cord. Stent thrombosis injures the myocardium. The hold has to match the drug, the dose, and the procedure. One interval does not cover all three.`,
        },
        {
          heading: 'First actions',
          body: `For neuraxial placement, hold therapeutic enoxaparin 24 hours and prophylactic enoxaparin 12 hours. Open the local hold table for other drugs. If a coronary stent is recent, call the cardiologist before an elective stop of the P2Y12 inhibitor. Write when the drug restarts. If the patient is bleeding now, reverse rather than hold.`,
        },
        {
          heading: 'The error',
          body: `A neuraxial needle inside the therapeutic enoxaparin window. Stopping a P2Y12 inhibitor for an elective case because a stent “seems old enough,” without the cardiologist. Writing “restart when able” instead of a time. Treating an emergency bleed as a 24-hour hold.`,
        },
        {
          heading: 'Who to call',
          body: `Call the cardiologist before an elective stop of a P2Y12 inhibitor in a patient with a recent stent, and call the procedural service if the hold and the urgency conflict.`,
        },
      ],
      caseStem:
        'An epidural is planned for tomorrow morning. The patient received therapeutic enoxaparin 1 mg/kg at 8 a.m. today. A drug-eluting stent was placed recently, and someone wants the P2Y12 inhibitor held for the same case without a phone call.',
      caseMove:
        'The neuraxial needle waits 24 hours from the therapeutic dose. Do not stop the P2Y12 inhibitor for this elective procedure until the cardiologist agrees. Write the restart time.',
      questions: [
        {
          prompt: 'Therapeutic enoxaparin was given at 8 a.m. When is a neuraxial needle acceptable?',
          choices: [
            '24 hours later.',
            '12 hours later, because every enoxaparin dose uses the prophylactic interval.',
            'Immediately, if the INR is normal.',
            'After the P2Y12 inhibitor is stopped, with no wait.',
          ],
          answer: 'A',
          why: 'Therapeutic enoxaparin is held 24 hours before a neuraxial procedure. The 12-hour interval is for prophylactic dosing.',
        },
        {
          prompt: 'Prophylactic enoxaparin and a planned epidural. The hold is:',
          choices: [
            '12 hours.',
            '24 hours, the same as the treatment dose.',
            'No hold.',
            'One week.',
          ],
          answer: 'A',
          why: 'Prophylactic enoxaparin is held 12 hours before neuraxial placement. Therapeutic dosing uses 24 hours.',
        },
        {
          prompt: 'A recent coronary stent, and an elective procedure. Someone stops the P2Y12 inhibitor alone. You should:',
          choices: [
            'Do not stop it for an elective procedure unless the cardiologist agrees.',
            'Stop it for a fixed number of months you choose at the bedside.',
            'Treat the elective case as an emergency reversal.',
            'Restart “when able,” with no time written.',
          ],
          answer: 'A',
          why: 'A recent stent makes an elective stop of the P2Y12 inhibitor a cardiology decision. Restart is a timed order. Emergency bleeding is reversal, not this hold.',
        },
      ],
      pearls: [
        'Name the dose, therapeutic or prophylactic, before you name the clock.',
        'The local hold table covers the drugs that do not have this neuraxial pair of intervals.',
        'Restart time is written on the order.',
      ],
      pitfalls: [
        'Using 12 hours for a therapeutic dose.',
        'Stopping a stent drug for convenience.',
        'Leaving restart untimed.',
      ],
      related: [
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/bleeding-clots-and-reversal/venous-thromboembolism-treatment', label: 'Venous thromboembolism' },
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
      ],
    },
  ),
  teachingLesson(
    'platelets-plasma-and-fibrinogen',
    'Platelets, plasma, and fibrinogen',
    'A number is not a transfusion. Bleeding with a low fibrinogen is.',
    3,
    {
      bedside:
        'A stable hospitalized patient who is not bleeding receives a prophylactic platelet transfusion at 10,000/µL. The hospital sets the procedural threshold. Do not treat 20,000 or 50,000 as a universal floor. Plasma is not given to correct a number in a patient who is not bleeding, including cirrhosis. If the patient is bleeding and fibrinogen is low, replace it. AHA/ASA 2018 Table 8 gives additional cryoprecipitate if fibrinogen is under 200 mg/dL (Class IIb, LOE C-EO). NCS/SCCM 2016 suggests additional cryoprecipitate if fibrinogen is less than 150 mg/dL (conditional recommendation, very low quality evidence). Those are two floors, not one blended target. Routine platelet transfusion does not reverse an antiplatelet drug. A fresh stent changes the risk of stopping that drug.',
      rounds:
        '“Stable, afebrile, no bleed, platelets 15,000. No prophylactic transfusion. The threshold is 10,000. The line placement uses the hospital procedural floor, not a number invented for every tap. The INR of 1.8 in cirrhosis, without bleeding, does not get plasma.”',
      mechanism:
        'Platelets plug an injured vessel. Below about 10,000/µL, spontaneous bleeding becomes more likely in a stable hospitalized patient, which is why prophylaxis starts there. Above that, a stable patient is not helped by a reflex unit. Plasma replaces clotting factors. In a patient who is not bleeding, the number on the INR does not by itself justify the volume, and in cirrhosis that number is a poor guide to clot strength. Fibrinogen is the substrate thrombin converts to fibrin. During serious bleeding a low fibrinogen cannot form a clot even if the other factors are present. Antiplatelet drugs poison the platelets already in circulation. A bag of platelets does not reliably undo that effect, and withholding the drug after a fresh stent can close the stent.',
      algorithm: [
        'Stable, not bleeding: prophylactic platelets at 10,000/µL.',
        'A procedure uses the hospital threshold for that procedure. Do not invent a universal 20,000 or 50,000 floor.',
        'Do not give plasma to correct an INR in a patient who is not bleeding.',
        'Bleeding with a low fibrinogen: replace fibrinogen. AHA gives more cryoprecipitate if fibrinogen is under 200 mg/dL. NCS/SCCM suggests more if it is less than 150 mg/dL.',
        'Do not transfuse platelets as a routine reversal of an antiplatelet drug. If a stent is fresh, stopping the drug is a cardiology decision.',
      ],
      table: {
        caption: 'What the count is for',
        headers: ['Situation', 'Action', 'Not the action'],
        rows: [
          ['Stable, no bleeding, platelets above 10,000', 'Watch', 'Prophylactic transfusion'],
          ['Stable, no bleeding, platelets at 10,000', 'Prophylactic platelets', 'Waiting for a procedure that is not planned'],
          ['Cirrhosis, high INR, no bleeding', 'No plasma for the number', 'A unit to “fix the INR”'],
          ['Bleeding, fibrinogen low', 'Replace fibrinogen', 'AHA: under 200 mg/dL. NCS/SCCM: less than 150 mg/dL'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A low platelet count, a prolonged INR, or a low fibrinogen on a morning panel. The defining finding for prophylaxis is a stable patient who is not bleeding. The defining finding for replacement is bleeding, or a count at the prophylactic threshold.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Spontaneous microvascular bleeding rises as the platelet count falls to about 10,000/µL. Factor levels and fibrinogen matter when a vessel is already open. Correcting a laboratory number in a closed, stable patient adds volume and risk without a clinical target.`,
        },
        {
          heading: 'First actions',
          body: `If the patient is stable and not bleeding, transfuse platelets prophylactically at 10,000/µL. Use the hospital floor before a procedure. Do not give plasma for an INR when there is no bleeding. If bleeding and fibrinogen is low, replace it. AHA/ASA 2018 gives additional cryoprecipitate below 200 mg/dL. NCS/SCCM 2016 suggests additional cryoprecipitate below 150 mg/dL. Leave antiplatelet reversal to a selected bleeding decision, and involve cardiology if a stent is fresh.`,
        },
        {
          heading: 'The error',
          body: `Prophylactic platelets at 15,000 in a stable patient. Plasma for an INR in cirrhosis without bleeding. Assuming every procedure requires 50,000 platelets. A platelet transfusion as automatic reversal of aspirin or a P2Y12 inhibitor.`,
        },
        {
          heading: 'Who to call',
          body: `Call the blood bank when bleeding requires a product now, and call the cardiologist if stopping an antiplatelet drug would expose a fresh stent.`,
        },
      ],
      caseStem:
        'A stable patient with leukemia has platelets of 14,000/µL, no bleeding, and no procedure today. Someone orders a platelet unit because the count is under 20,000. The same morning, a patient with cirrhosis and an INR of 2.0, also not bleeding, is ordered plasma.',
      caseMove:
        'Cancel both. Prophylactic platelets start at 10,000/µL in this stable patient. Plasma does not correct a number when nobody is bleeding.',
      questions: [
        {
          prompt:
            'Stable, hospitalized, not bleeding, platelets 14,000/µL, no procedure today. The prophylactic decision is:',
          choices: [
            'Do not transfuse. Prophylactic platelets start at 10,000/µL.',
            'Transfuse, because 20,000 is the universal floor.',
            'Transfuse to 50,000.',
            'Give plasma.',
          ],
          answer: 'A',
          why: 'The prophylactic threshold in a stable non-bleeding hospitalized patient is 10,000/µL. A count of 14,000 is above it. Procedural floors are the hospital threshold for that procedure.',
        },
        {
          prompt: 'Cirrhosis, INR 2.0, no bleeding. Plasma is ordered to correct the number. You should:',
          choices: [
            'Do not give plasma to correct a number in a patient who is not bleeding.',
            'Give plasma until the INR is 1.0.',
            'Transfuse platelets as well.',
            'Treat the INR as the indication.',
          ],
          answer: 'A',
          why: 'Plasma replaces factors when there is bleeding or a procedure that requires it. An INR in a non-bleeding patient, including cirrhosis, is not itself an order for plasma.',
        },
        {
          prompt: 'The patient is bleeding and fibrinogen is 80 mg/dL. You should:',
          choices: [
            'Replace fibrinogen. AHA/ASA 2018 gives additional cryoprecipitate if fibrinogen is under 200 mg/dL. NCS/SCCM 2016 suggests it if fibrinogen is less than 150 mg/dL.',
            'Give plasma only to correct an INR, and ignore fibrinogen.',
            'Transfuse platelets as routine reversal of aspirin.',
            'Wait, because prophylaxis uses 10,000 platelets and fibrinogen does not matter.',
          ],
          answer: 'A',
          why: 'Bleeding with a low fibrinogen is replacement, not the prophylactic platelet rule. AHA/ASA 2018 Table 8 is Class IIb, LOE C-EO, for additional cryoprecipitate under 200 mg/dL. NCS/SCCM 2016 is a conditional recommendation, very low quality evidence, under 150 mg/dL. Platelets are not a routine antiplatelet reversal.',
        },
      ],
      pearls: [
        'Say whether the patient is bleeding before you quote a threshold.',
        'The procedural platelet floor is the hospital threshold for that procedure.',
        'A fresh stent is part of any antiplatelet decision.',
      ],
      pitfalls: [
        'A universal 50,000 rule.',
        'Plasma for a cirrhosis INR.',
        'Platelets as a reflex reversal.',
      ],
      related: [
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/gi-and-liver/cirrhosis-in-the-icu', label: 'Cirrhosis in the ICU' },
        { href: '/topics/bleeding-clots-and-reversal/procedure-holds', label: 'Procedure holds' },
      ],
    },
  ),
  teachingLesson(
    'bleeding-after-a-thrombolytic',
    'Bleeding after a thrombolytic',
    'Stop the infusion. A new deficit is intracranial hemorrhage until the scan says otherwise.',
    4,
    {
      bedside:
        'Stop the thrombolytic infusion first. A headache or a new neurologic deficit during or soon after the infusion is intracranial hemorrhage until imaging says otherwise. Support the airway and the blood pressure. AHA/ASA 2018 Table 8: cryoprecipitate 10 units over 10 to 30 minutes, and tranexamic acid 1000 mg intravenously over 10 minutes or aminocaproic acid 4 to 5 g over 1 hour (Class IIb, LOE C-EO). NCS/SCCM 2016: cryoprecipitate 10 units as an initial dose (conditional recommendation, low quality evidence). If cryoprecipitate is contraindicated or not available in time, tranexamic acid 10 to 15 mg/kg intravenously over 20 minutes (conditional recommendation, very low quality evidence). Do not restart anticoagulation until the clinician caring for the bleed says so.',
      rounds:
        '“Alteplase is off. New right arm weakness and a headache. Treated as intracranial hemorrhage until the scan returns. Airway is watched. Cryoprecipitate 10 units is ordered because the suspicion is strong. Nothing anticoagulant restarts until the person caring for this bleed says so.”',
      mechanism:
        'A thrombolytic converts plasminogen to plasmin and lyses fibrin, including fibrin that is holding a cerebral vessel closed. The bleeding can expand in minutes. Stopping the infusion stops further drug from entering. Cryoprecipitate supplies fibrinogen for new clot. Fibrinogen concentrate is the alternative product. Blood pressure and the airway matter because the hemorrhage raises intracranial pressure. Restarting anticoagulation while the hematoma is unstable invites more bleeding.',
      algorithm: [
        'Stop the infusion.',
        'Treat headache or a new neurologic deficit as intracranial hemorrhage until imaging excludes it.',
        'Support the airway and the blood pressure.',
        'If intracranial hemorrhage is confirmed or strongly suspected, AHA/ASA 2018 gives cryoprecipitate 10 units over 10 to 30 minutes (Class IIb, LOE C-EO). NCS/SCCM gives 10 units as an initial dose (conditional recommendation, low quality evidence).',
        'AHA lists tranexamic acid 1000 mg intravenously over 10 minutes in that same table. NCS/SCCM suggests tranexamic acid 10 to 15 mg/kg over 20 minutes only if cryoprecipitate is contraindicated or not available in time (conditional recommendation, very low quality evidence). Do not restart anticoagulation until the clinician caring for the bleed says so.',
      ],
      table: {
        caption: 'After the infusion starts and bleeding appears',
        headers: ['Finding', 'Action', 'Product'],
        rows: [
          ['Any serious bleed', 'Stop the infusion first', 'Then the product'],
          ['Headache or a new deficit', 'Image. Treat as intracranial hemorrhage meanwhile', 'Cryoprecipitate if confirmed or strongly suspected'],
          ['Intracranial hemorrhage', 'Airway, blood pressure, product', 'Cryoprecipitate 10 units, or fibrinogen concentrate'],
          ['Restarting anticoagulation', 'Wait', 'Only when the clinician caring for the bleed says so'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Bleeding from a puncture site, or a headache, vomiting, or a new weakness while a thrombolytic is running or has just finished. The defining finding of intracranial hemorrhage, until proven otherwise, is that new neurologic symptom.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Plasmin does not distinguish a coronary thrombus from the fibrin in a cerebral microvessel. Once intracranial blood collects, it expands and raises intracranial pressure. Replacing fibrinogen gives the next clot a substrate.`,
        },
        {
          heading: 'First actions',
          body: `Stop the infusion. Protect the airway and control blood pressure. If intracranial hemorrhage is confirmed or strongly suspected, AHA/ASA 2018 gives cryoprecipitate 10 units over 10 to 30 minutes, and NCS/SCCM gives 10 units as an initial dose. Tranexamic acid 1000 mg over 10 minutes is the AHA table dose. The NCS dose is 10 to 15 mg/kg over 20 minutes, and only if cryoprecipitate is contraindicated or not available in time. Obtain the scan, and do not restart an anticoagulant on a timer.`,
        },
        {
          heading: 'The error',
          body: `Finishing the infusion because the bag is almost done. Calling a new deficit a migraine and waiting. Restarting heparin that evening because the original clot still exists.`,
        },
        {
          heading: 'Who to call',
          body: `Call neurosurgery and the clinician who gave the thrombolytic, because the bleed and the original clot are now one decision.`,
        },
      ],
      caseStem:
        'Alteplase for pulmonary embolism has 20 minutes left in the bag. The patient develops a sudden headache and left arm drift. Someone suggests finishing the infusion and checking a hemoglobin in the morning.',
      caseMove:
        'Stop the infusion now. Treat this as intracranial hemorrhage until imaging says otherwise. Support the airway and blood pressure. Give cryoprecipitate 10 units because the suspicion is strong. Do not restart anticoagulation on a schedule.',
      questions: [
        {
          prompt:
            'A thrombolytic is still infusing. The patient develops a headache and a new arm weakness. The first action is:',
          choices: [
            'Stop the infusion and treat it as intracranial hemorrhage until imaging excludes it.',
            'Finish the bag, then reassess.',
            'Give enoxaparin, because the original clot remains.',
            'Ignore the headache if the blood pressure is normal.',
          ],
          answer: 'A',
          why: 'The infusion stops first. A new neurologic deficit during thrombolysis is intracranial hemorrhage until the scan says otherwise. Airway and blood pressure are supported at the same time.',
        },
        {
          prompt: 'Intracranial hemorrhage is strongly suspected after a thrombolytic. The product is:',
          choices: [
            'AHA/ASA 2018: cryoprecipitate 10 units over 10 to 30 minutes (Class IIb, LOE C-EO). NCS/SCCM: 10 units initial dose (conditional, low quality).',
            'A routine platelet transfusion as the only action.',
            'Vitamin K, as if this were warfarin.',
            'No product until the next morning laboratory draw.',
          ],
          answer: 'A',
          why: 'AHA/ASA 2018 Table 8 lists cryoprecipitate 10 units over 10 to 30 minutes, Class IIb, LOE C-EO, and tranexamic acid 1000 mg over 10 minutes in the same table. NCS/SCCM lists 10 units as an initial dose, a conditional recommendation with low quality evidence, and a weight-based tranexamic acid dose only if cryoprecipitate cannot be given in time.',
        },
        {
          prompt: 'When does anticoagulation restart after this bleed?',
          choices: [
            'When the clinician caring for the bleed says so.',
            'Automatically at 24 hours.',
            'As soon as the infusion bag is empty.',
            'When the hemoglobin is stable, without involving that clinician.',
          ],
          answer: 'A',
          why: 'The original clot and the new hemorrhage have to be judged together. Restart is a decision by the clinician caring for the bleed, not a clock on the infusion.',
        },
      ],
      pearls: [
        'Stop the drug before you debate the product.',
        'A puncture-site ooze and a brain bleed are not the same urgency, but both start by stopping the infusion.',
        'Write who will decide about restarting anticoagulation.',
      ],
      pitfalls: [
        'Completing a nearly finished bag.',
        'A morning hemoglobin as the only response to a new deficit.',
        'Restarting heparin the same night.',
      ],
      related: [
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/bleeding-clots-and-reversal/venous-thromboembolism-treatment', label: 'Venous thromboembolism' },
        { href: '/topics/neuro-basics', label: 'Neuro Basics' },
      ],
    },
  ),
  teachingLesson(
    'thrombotic-thrombocytopenic-purpura',
    'Thrombotic thrombocytopenic purpura',
    'Fragmented red cells and a very low platelet count. Plasma exchange starts before the ADAMTS13 result when suspicion is high.',
    5,
    {
      bedside:
        'Immune TTP is a platelet count under 100 × 10⁹/L with microangiopathic hemolysis and a kidney that is relatively spared. Draw ADAMTS13 before plasma exchange or any blood product. If suspicion is high, start plasma exchange and corticosteroids without waiting. Caplacizumab and rituximab are added on the ISTH conditions. The order set owns the corticosteroid dose. Platelets are not the treatment of the count.',
      rounds:
        '“Platelets 12, schistocytes, LDH high, haptoglobin gone, creatinine only mildly up. I am drawing ADAMTS13 now, before any product. Suspicion is high, so plasma exchange and corticosteroids start without the result. Caplacizumab can start before the result in that setting and stops if activity comes back over 20. Hematology is on the way. I am not transfusing platelets to fix the number.”',
      mechanism:
        'ADAMTS13 cuts large von Willebrand multimers. When activity is severely deficient, platelets stick to those multimers and plug small vessels. More than 95% of cases are immune, from an autoantibody. Inherited deficiency is under 5% overall, and more of the cases in young children and pregnancy. The plug shears red cells, so the smear shows schistocytes, haptoglobin falls, and lactate dehydrogenase rises. The platelet count falls because platelets are consumed in those plugs. Giving platelets to chase the number does not replace the missing enzyme.',
      algorithm: [
        'Name the picture: platelets under 100 × 10⁹/L, microangiopathic hemolysis, and a kidney that is not the dominant failure. Incidence is about 2 to 6 per million.',
        'Estimate pretest probability. ISTH names the PLASMIC score or the French score and did not grade either one. High suspicion in their pathway is about a 90% pretest probability.',
        'Draw ADAMTS13 activity, and an inhibitor or antibody, before plasma exchange or any blood product.',
        'If suspicion is high, start therapeutic plasma exchange and corticosteroids without waiting. ISTH makes a strong recommendation for adding corticosteroids to plasma exchange and does not specify the steroid dose. The order set owns that dose. Consider caplacizumab before the result, and add rituximab once activity is under 10 IU/dL.',
        'If activity is over 20 IU/dL, stop caplacizumab and look for another diagnosis. Between 10 and 20, the hematologist decides. If suspicion is intermediate or low, do not start caplacizumab until activity is under 10 with an inhibitor or antibody.',
      ],
      table: {
        caption: 'What ISTH says to add, and how sure they were',
        headers: ['Treatment', 'Recommendation', 'Certainty'],
        rows: [
          ['Corticosteroids added to plasma exchange', 'Strong, for a first episode and for relapse', 'Very low certainty evidence'],
          ['Rituximab added to corticosteroids and plasma exchange', 'Conditional', 'Very low certainty evidence'],
          ['Caplacizumab for an acute episode', 'Conditional', 'Moderate certainty evidence'],
          ['Caplacizumab when suspicion is not high', 'Wait for ADAMTS13 under 10 IU/dL', 'Conditional, low certainty, in the diagnosis guideline'],
        ],
      },
      sections: [
        {
          heading: 'Who this is',
          body: 'The defining finding is thrombocytopenia with microangiopathic hemolysis: hemoglobin below the reference range, low haptoglobin, a high lactate dehydrogenase, and schistocytes, with renal function relatively preserved. Severe ADAMTS13 deficiency is activity under 10 IU/dL, or under 10% of normal. Activity over 20 IU/dL is a negative result in the ISTH pathway. Caplacizumab blocks the platelet–von Willebrand interaction. It does not replace ADAMTS13 and it does not remove the antibody. Stopping it after the platelet count recovers, while activity is still under 10 IU/dL, can bring the disease back. It is given with the guidance of a clinician who has used it.',
        },
        {
          heading: 'First actions',
          body: 'Draw the sample. Call hematology or the apheresis service. Start plasma exchange and corticosteroids when suspicion is high. Do not wait on the laboratory to begin those two. Add caplacizumab early only in that high-suspicion path, and only where ADAMTS13 testing will come back. Add rituximab when the result confirms severe deficiency. If there is no access to ADAMTS13 testing, ISTH suggests not using caplacizumab.',
        },
        {
          heading: 'The error',
          body: 'A platelet transfusion as the treatment of the count, before plasma exchange. Waiting for ADAMTS13 before starting plasma exchange when the picture is already TTP. Starting caplacizumab when suspicion is low and the activity is still unknown. Stopping caplacizumab because the platelet count normalized while ADAMTS13 is still under 10. A steroid dose invented at the bedside instead of the order set.',
        },
        {
          heading: 'Who to call',
          body: 'Call hematology or the apheresis clinician now, because plasma exchange and caplacizumab are their procedure and their drug.',
        },
        {
          heading: 'Source',
          body: 'Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for the diagnosis of thrombotic thrombocytopenic purpura. Journal of Thrombosis and Haemostasis. 2020;18:2486–2495. doi: [10.1111/jth.15006](https://doi.org/10.1111/jth.15006). Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for treatment of thrombotic thrombocytopenic purpura. Journal of Thrombosis and Haemostasis. 2020. doi: [10.1111/jth.15010](https://doi.org/10.1111/jth.15010).',
        },
      ],
      caseStem:
        'A woman has platelets of 15 × 10⁹/L, schistocytes, a lactate dehydrogenase of several times normal, and a creatinine of 1.3 mg/dL. She is confused. Someone orders a unit of platelets for the morning procedure and says to wait for ADAMTS13 before calling apheresis.',
      caseMove:
        'Draw ADAMTS13 before any blood product. Start plasma exchange and corticosteroids now. Do not transfuse platelets to fix the count. Caplacizumab can be considered before the result because suspicion is high, and it stops if activity is over 20. Call hematology.',
      questions: [
        {
          prompt: 'Suspicion of TTP is high. ADAMTS13 will not return for a day. What starts now?',
          choices: [
            'Plasma exchange and corticosteroids, after the ADAMTS13 sample is drawn.',
            'Nothing until the activity result is back.',
            'A platelet transfusion to raise the count above 50.',
            'Caplacizumab alone, with no plasma exchange.',
          ],
          answer: 'A',
          why: 'The ISTH diagnosis pathway says to draw ADAMTS13 before plasma exchange or any blood product, then start plasma exchange and corticosteroids without waiting when suspicion is high. Adding corticosteroids to plasma exchange is a strong recommendation, very low certainty evidence.',
        },
        {
          prompt: 'ADAMTS13 activity returns at 8 IU/dL. What does that result mean for caplacizumab in the ISTH pathway?',
          choices: [
            'It is a positive result, under 10 IU/dL. Caplacizumab continues if it was started, and rituximab is considered.',
            'It is negative. Stop everything.',
            'It is equivocal, between 10 and 20, so the result is ignored.',
            'Caplacizumab replaces plasma exchange once the number is known.',
          ],
          answer: 'A',
          why: 'Under 10 IU/dL, or under 10% of normal, is a positive result. Over 20 is negative and caplacizumab stops. Between 10 and 20 needs judgment. Caplacizumab does not correct ADAMTS13 deficiency.',
        },
        {
          prompt: 'Which statement matches the ISTH caplacizumab recommendation?',
          choices: [
            'Conditional, moderate certainty, for an acute episode, and only with a clinician who knows the drug.',
            'Strong, high certainty, for every thrombocytopenia.',
            'A bedside dose that replaces corticosteroids.',
            'Use it when ADAMTS13 testing will never be available.',
          ],
          answer: 'A',
          why: 'The treatment guideline suggests caplacizumab, a conditional recommendation with moderate certainty evidence, under an experienced clinician. If ADAMTS13 testing cannot be obtained, the diagnosis guideline suggests not using it.',
        },
      ],
      pearls: [
        'Draw ADAMTS13 before plasma exchange or any blood product.',
        'High suspicion: plasma exchange and corticosteroids now. The order set owns the steroid dose.',
        'Activity under 10 continues the TTP plan. Activity over 20 looks for another disease.',
      ],
      pitfalls: [
        'Platelets to fix the count while plasma exchange waits.',
        'Caplacizumab with low suspicion and no activity result.',
        'Stopping caplacizumab because the count recovered while activity is still under 10.',
      ],
      related: [
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/bleeding-clots-and-reversal/heparin-induced-thrombocytopenia', label: 'Heparin-induced thrombocytopenia' },
      ],
    },
  ),
  teachingLesson(
    'heparin-induced-thrombocytopenia',
    'Heparin-induced thrombocytopenia',
    'The platelet count falls on heparin. A low 4Ts score rules it out. Everyone else stops heparin.',
    6,
    {
      bedside:
        'HIT is a platelet-activating antibody against platelet factor 4 and heparin. The 4Ts score is 0 to 8. Zero to 3 is low, 4 to 5 is intermediate, and 6 to 8 is high. A low score does not get a HIT laboratory test or empiric treatment. Intermediate or high: stop every heparin, including flushes, and start a non-heparin anticoagulant if the score is high, or if there is another reason for therapeutic anticoagulation. The order set owns that rate. Do not start warfarin until the platelets recover.',
      rounds:
        '“Platelets fell by half on day 7 of heparin, new clot, no other cause. That is a high 4Ts score. All heparin is stopped, including the flush. Argatroban or bivalirudin from the order set, because he is critically ill. Immunoassay now, functional assay if it is positive. No warfarin until the platelets are at least 150. No routine platelet transfusion.”',
      mechanism:
        'Immunoglobulin G against platelet factor 4–heparin complexes activates platelets and generates thrombin. The count falls and new thrombosis appears. Unfractionated heparin and low-molecular-weight heparin both do this. The incidence among heparin-exposed inpatients ranges from under 0.1% to 7%, depending on the heparin, the duration, and whether the patient is surgical or medical. A low 4Ts score misses almost no true cases. An intermediate or high score still needs a laboratory test, because most of those patients do not have HIT.',
      algorithm: [
        'Score the 4Ts: thrombocytopenia, timing, thrombosis, and other causes. Zero to 3 is low, 4 to 5 is intermediate, and 6 to 8 is high. If data are missing, score toward the higher possibility and recalculate when the story changes.',
        'A low score: do not send HIT tests and do not start empiric HIT treatment. ASH makes that a strong recommendation.',
        'Intermediate or high: stop all heparin, including flushes. Send an immunoassay. If it is positive and a functional assay can be sent, send it.',
        'A high score starts a non-heparin anticoagulant at therapeutic intensity even before the laboratory returns. An intermediate score starts one when there is another reason for therapeutic anticoagulation. The choices ASH lists are argatroban, bivalirudin, danaparoid, fondaparinux, and a direct oral anticoagulant. In critical illness, argatroban or bivalirudin may be preferred because the effect is shorter. The order set owns the rate.',
        'Do not start warfarin until the platelet count has recovered, usually to at least 150 × 10⁹/L. If warfarin is already on, stop it and give intravenous vitamin K with the non-heparin anticoagulant. Do not transfuse platelets routinely.',
      ],
      table: {
        caption: 'What the 4Ts score changes',
        headers: ['Score', 'Class', 'What ASH says'],
        rows: [
          ['0 to 3', 'Low', 'Do not test and do not treat empirically. Strong recommendation, moderate certainty'],
          ['4 to 5', 'Intermediate', 'Stop heparin. Immunoassay. A non-heparin anticoagulant if therapeutic anticoagulation is otherwise needed'],
          ['6 to 8', 'High', 'Stop heparin and start a non-heparin anticoagulant at therapeutic intensity. Strong recommendation, moderate certainty'],
        ],
      },
      sections: [
        {
          heading: 'Who this is',
          body: 'The defining finding is a fall in the platelet count on heparin, scored with timing, thrombosis, and the absence of another cause. In the Cuker meta-analysis, a low score had a negative predictive value of 0.998 (95% confidence interval 0.970 to 1.000). The positive predictive value was 0.14 (0.09 to 0.22) for an intermediate score and 0.64 (0.40 to 0.82) for a high score. Lo and colleagues found that a low score rarely confirmed as HIT, and that an intermediate or high score meant different things in different hospitals.',
        },
        {
          heading: 'First actions',
          body: 'Stop heparin. That includes line flushes and heparin-coated circuits if they are the exposure. Start a non-heparin anticoagulant when the recommendation above says to. Send the immunoassay, then a functional assay such as a serotonin-release assay if the immunoassay is positive and the assay is available. A negative immunoassay at an intermediate score lets you stop the non-heparin drug and resume heparin if heparin is still indicated. That resumption is a strong recommendation, moderate certainty.',
        },
        {
          heading: 'The error',
          body: 'A HIT workup and a non-heparin drip for a low 4Ts score. Leaving a heparin flush running. Starting warfarin while the platelets are still low, which ASH recommends against. A routine platelet transfusion. An inferior vena cava filter, which ASH recommends against. A drug rate that is not on the order set.',
        },
        {
          heading: 'Who to call',
          body: 'Call hematology, because the anticoagulant choice and the functional assay are theirs.',
        },
        {
          heading: 'Source',
          body: 'Cuker A, Arepally GM, Chong BH, et al. American Society of Hematology 2018 guidelines for management of venous thromboembolism: heparin-induced thrombocytopenia. Blood Advances. 2018;2(22). doi: [10.1182/bloodadvances.2018024489](https://doi.org/10.1182/bloodadvances.2018024489). Cuker A, Gimotty PA, Crowther MA, Warkentin TE. Predictive value of the 4Ts scoring system for heparin-induced thrombocytopenia: a systematic review and meta-analysis. Blood. 2012;120:4160–4167. doi: [10.1182/blood-2012-07-443051](https://doi.org/10.1182/blood-2012-07-443051). Lo GK, Juhl D, Warkentin TE, Sigouin CS, Eichler P, Greinacher A. Evaluation of pretest clinical score (4 T’s) for the diagnosis of heparin-induced thrombocytopenia in two clinical settings. Journal of Thrombosis and Haemostasis. 2006;4:759–765. doi: [10.1111/j.1538-7836.2006.01787.x](https://doi.org/10.1111/j.1538-7836.2006.01787.x).',
        },
      ],
      caseStem:
        'On day 2 of a heparin infusion the platelets are 140 × 10⁹/L, down from 160. There is no clot. Another cause is obvious. The 4Ts score is 2. Someone stops heparin, sends a HIT panel, and starts argatroban.',
      caseMove:
        'This is a low score. Do not send the panel and do not start argatroban for HIT. Resume heparin if anticoagulation is still needed. Recalculate the score if the story changes.',
      questions: [
        {
          prompt: 'A 4Ts score is 2. What does ASH recommend?',
          choices: [
            'Do not send HIT tests and do not start empiric HIT treatment.',
            'Stop all heparin and start argatroban.',
            'Send a functional assay first.',
            'Start warfarin the same day.',
          ],
          answer: 'A',
          why: 'A score of 0 to 3 is low. ASH strongly recommends against laboratory testing and empiric treatment at a low probability, moderate certainty. A low score had a negative predictive value of 0.998 in the Cuker meta-analysis.',
        },
        {
          prompt: 'The 4Ts score is 7 and the immunoassay is not back. Which anticoagulant plan matches ASH?',
          choices: [
            'Stop all heparin, including flushes, and start a non-heparin anticoagulant at therapeutic intensity. The order set owns the rate.',
            'Continue heparin until the functional assay returns.',
            'Start warfarin tonight and stop heparin in the morning.',
            'Transfuse platelets to a normal count, then choose a drug.',
          ],
          answer: 'A',
          why: 'A high score prompts a strong recommendation, moderate certainty, to stop heparin and start a non-heparin anticoagulant. ASH suggests argatroban, bivalirudin, danaparoid, fondaparinux, or a direct oral anticoagulant, a conditional recommendation with very low certainty. Warfarin waits until the platelets recover, usually to at least 150 × 10⁹/L.',
        },
        {
          prompt: 'Acute HIT, no bleeding, average bleeding risk. What about platelets?',
          choices: [
            'ASH suggests against a routine platelet transfusion.',
            'Transfuse to a count above 50 as a standing order.',
            'Transfuse only after warfarin is started.',
            'Platelets replace the need for a non-heparin anticoagulant.',
          ],
          answer: 'A',
          why: 'That suggestion is conditional, with low certainty. Transfusion may still be an option if the patient is bleeding or at high risk of bleeding.',
        },
      ],
      pearls: [
        'Low score: stop the HIT workup. Intermediate or high: stop every heparin.',
        'Immunoassay first. Functional assay if the immunoassay is positive and the assay can be sent.',
        'Warfarin waits for a platelet count that has recovered, usually at least 150 × 10⁹/L.',
      ],
      pitfalls: [
        'A heparin flush left running.',
        'Warfarin while the platelets are still falling.',
        'A routine platelet transfusion, or a HIT drip for a score of 2.',
      ],
      related: [
        { href: '/topics/bleeding-clots-and-reversal/venous-thromboembolism-treatment', label: 'Venous thromboembolism' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/bleeding-clots-and-reversal/thrombotic-thrombocytopenic-purpura', label: 'Thrombotic thrombocytopenic purpura' },
      ],
    },
  ),
  teachingLesson(
    'massive-transfusion',
    'Massive transfusion',
    'Activate the protocol. The ratio, tranexamic acid, and calcium are the first moves. The protocol owns the packs.',
    7,
    {
      bedside:
        'Massive transfusion is bleeding that will outrun a type-and-screen. The ABC score uses four bedside items: a penetrating mechanism, a positive FAST, systolic pressure of 90 mm Hg or less, and a heart rate of at least 120. Two or more predicted massive transfusion. Give blood products in the hospital ratio, not a crystalloid bolus in place of plasma. Tranexamic acid is 1 g over 10 minutes, then 1 g over 8 hours, and it is for the first 3 hours after injury. Check ionized calcium. The protocol owns the pack contents, the temperature target, and any viscoelastic trigger.',
      rounds:
        '“Penetrating trauma, FAST positive, pressure 80, heart rate 130. ABC score 4. Protocol is open. First cooler is the hospital 1:1:1 pack, not saline as the volume plan. Tranexamic acid 1 g over 10 minutes, then 1 g over 8 hours, because we are inside 3 hours. Ionized calcium is being sent. I am not waiting for a hemoglobin of 7.”',
      mechanism:
        'Hemorrhage consumes red cells, clotting factors, and platelets together, and it cools the patient. Citrate in the products binds ionized calcium, so the heart loses contractility while the hemoglobin is still being replaced. A crystalloid bolus replaces volume without replacing clot. Tranexamic acid inhibits fibrinolysis. Given early, it reduces death from bleeding. Given after 3 hours, the same drug was associated with more death from bleeding. Viscoelastic tests can show which part of the clot is missing, and the hospital protocol sets the cutoff that changes the next pack.',
      algorithm: [
        'Score ABC if the patient is a trauma arrival: penetrating mechanism, positive FAST, systolic pressure 90 mm Hg or less, heart rate at least 120. Two or more is the published prediction threshold. Activate the hospital protocol. Do not wait for a hemoglobin of 7 g/dL.',
        'Transfuse plasma, platelets, and red cells together. PROPPR compared 1:1:1 with 1:1:2. Mortality was not significantly different. The protocol owns which ratio and which pack is on the cooler.',
        'Give tranexamic acid 1 g intravenously over 10 minutes, then 1 g over 8 hours, if the patient is a bleeding trauma patient and the injury was within 3 hours. Do not start it after 3 hours.',
        'Send an ionized calcium and replace it. The calcium lesson has the peripheral gluconate dose and the common floor. The protocol owns the product and the rate.',
        'Warm the patient. If the protocol uses a viscoelastic test, follow its trigger for more plasma, platelets, or fibrinogen. Do not invent that cutoff.',
      ],
      table: {
        caption: 'What the trials actually found',
        headers: ['Trial', 'Comparison', 'Result'],
        rows: [
          ['PROPPR', '1:1:1 versus 1:1:2', '24-hour death 12.7% versus 17.0%, P=.12. 30-day death 22.4% versus 26.1%, P=.26. Exsanguination by 24 hours 9.2% versus 14.6%, P=.03'],
          ['CRASH-2', 'Tranexamic acid versus placebo, assigned within 8 hours', 'All-cause death 14.5% versus 16.0%, relative risk 0.91. Death from bleeding 4.9% versus 5.7%'],
          ['CRASH-2 timing', 'Same dose, split by hours since injury', 'Death from bleeding fell at or before 1 hour and between 1 and 3 hours, and rose after 3 hours'],
        ],
      },
      sections: [
        {
          heading: 'Who this is',
          body: 'The defining finding is hemorrhage that will require a massive transfusion, not a stable anemia. In the ABC cohort, massive transfusion occurred in 12.4% of the analyzed level I arrivals, and the authors noted that it occurs in about 3% of civilian trauma patients. An ABC score of 2 or greater was 75% sensitive and 86% specific and correctly classified 85%. The area under the curve was 0.842, similar to two laboratory scores.',
        },
        {
          heading: 'First actions',
          body: 'Open the protocol. PROPPR randomized 680 patients, 338 to 1:1:1 and 342 to 1:1:2, on top of local care. More patients in the 1:1:1 group achieved hemostasis (86% versus 78%, P=.006). They received more plasma (median 7 versus 5 units) and more platelets (12 versus 6 units) and the same red cells (9 units) over 24 hours, without more of the prespecified complications. CRASH-2 randomized 20,211 adults. The dose is 1 g over 10 minutes, then 1 g over 8 hours. The timing analysis found death from bleeding in 5.3% versus 7.7% when treatment was at or before 1 hour (relative risk 0.68, 95% confidence interval 0.57 to 0.82), 4.8% versus 6.1% between 1 and 3 hours (relative risk 0.79, 0.64 to 0.97), and 4.4% versus 3.1% after 3 hours (relative risk 1.44, 1.12 to 1.84).',
        },
        {
          heading: 'The error',
          body: 'Waiting for a hemoglobin of 7 g/dL while the patient is exsanguinating. A crystalloid bolus used as the substitute for plasma. Tranexamic acid started after 3 hours. No ionized calcium during a fast transfusion. A ratio invented at the bedside instead of the protocol. A viscoelastic cutoff that the protocol does not use.',
        },
        {
          heading: 'Who to call',
          body: 'Call the clinician who runs the massive-transfusion protocol, because the pack contents, the ratio, and the viscoelastic triggers are theirs.',
        },
        {
          heading: 'Source',
          body: 'Nunez TC, et al. Early prediction of massive transfusion in trauma: simple as ABC (assessment of blood consumption)? Journal of Trauma. 2009. doi: [10.1097/TA.0b013e3181961c35](https://doi.org/10.1097/TA.0b013e3181961c35). Holcomb JB, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015. doi: [10.1001/jama.2015.12](https://doi.org/10.1001/jama.2015.12). CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010. doi: [10.1016/S0140-6736(10)60835-5](https://doi.org/10.1016/S0140-6736(10)60835-5). CRASH-2 collaborators. The importance of early treatment with tranexamic acid in bleeding trauma patients: an exploratory analysis of the CRASH-2 randomised controlled trial. Lancet. 2011. doi: [10.1016/S0140-6736(11)60278-X](https://doi.org/10.1016/S0140-6736(11)60278-X).',
        },
      ],
      caseStem:
        'A patient arrives 4 hours after a crash. Pressure is 85, heart rate is 130, FAST is positive, and the mechanism is blunt. Hemoglobin is 9 g/dL. Someone orders two liters of saline, tranexamic acid, and a platelet pack “because the ratio should be 1:1:1,” and does not send an ionized calcium.',
      caseMove:
        'Open the hospital protocol rather than inventing the cooler. Do not start tranexamic acid: the injury was more than 3 hours ago, and that window was associated with more death from bleeding. Saline is not the substitute for plasma. Send an ionized calcium. The protocol, not a bedside guess, chooses the packs.',
      questions: [
        {
          prompt: 'Which ABC findings predict massive transfusion, and what threshold was published?',
          choices: [
            'Penetrating mechanism, positive FAST, systolic pressure 90 mm Hg or less, and heart rate at least 120. A score of 2 or more.',
            'Hemoglobin under 7 g/dL alone.',
            'A blunt mechanism and a normal FAST.',
            'Heart rate over 100, with no other item.',
          ],
          answer: 'A',
          why: 'Those are the four unweighted ABC items. A score of 2 or greater was 75% sensitive and 86% specific in the Nunez cohort.',
        },
        {
          prompt: 'What did PROPPR show for 24-hour and 30-day mortality with 1:1:1 versus 1:1:2?',
          choices: [
            'No significant mortality difference at either time. Exsanguination by 24 hours was lower with 1:1:1, and more patients achieved hemostasis.',
            'A significant reduction in 30-day mortality with 1:1:1.',
            'More complications with 1:1:1, so 1:1:2 is required.',
            'The trial did not give platelets.',
          ],
          answer: 'A',
          why: '24-hour death 12.7% versus 17.0%, P=.12. 30-day death 22.4% versus 26.1%, P=.26. Exsanguination 9.2% versus 14.6%, P=.03. Hemostasis 86% versus 78%, P=.006. The hospital protocol still owns the pack.',
        },
        {
          prompt: 'A bleeding trauma patient is 4 hours from injury. What does the CRASH-2 timing analysis say about tranexamic acid?',
          choices: [
            'Do not start it. After 3 hours, death from bleeding was higher with tranexamic acid.',
            'Give 1 g over 10 minutes, then 1 g over 8 hours, because the benefit grows with time.',
            'Give it only if the hemoglobin is under 7.',
            'The primary trial forbade any dose inside 3 hours.',
          ],
          answer: 'A',
          why: 'After 3 hours, death from bleeding was 4.4% versus 3.1%, relative risk 1.44 (95% confidence interval 1.12 to 1.84). At or before 1 hour, and between 1 and 3 hours, that death fell. The dose in the trial was 1 g over 10 minutes, then 1 g over 8 hours.',
        },
      ],
      pearls: [
        'ABC of 2 or more is a reason to open the protocol, not a reason to wait for hemoglobin.',
        'Tranexamic acid 1 g, then 1 g, inside 3 hours. Not after.',
        'The protocol owns the ratio, the packs, and any viscoelastic cutoff. Check ionized calcium.',
      ],
      pitfalls: [
        'Crystalloid in place of plasma.',
        'Tranexamic acid after 3 hours.',
        'A bedside ratio that is not the hospital protocol.',
      ],
      related: [
        { href: '/topics/aki-and-electrolytes/calcium-magnesium-and-the-transfusion', label: 'Calcium during transfusion' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/shock-hemodynamics', label: 'Shock and Hemodynamics' },
      ],
    },
  ),
]
