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
]
