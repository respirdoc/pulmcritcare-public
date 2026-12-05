import { teachingLesson } from './teaching-page'

export const respiratoryAddedLessons = [
  teachingLesson(
    'pulmonary-embolism',
    'Pulmonary embolism',
    'Separate suspected from confirmed, and shock from a stable patient.',
    16,
    {
      bedside:
        'A suspected clot and a confirmed clot are not the same decision, and a patient in shock is not on the stable-patient clock. Support oxygen and blood pressure, and call for reperfusion when the patient is crashing.',
      rounds:
        '“Suspected pulmonary embolism, hypotensive. Oxygen is on. The order set sets the vasopressor rate. Reperfusion is a call now. Anticoagulation starts only if a bleed or a procedure does not forbid it. The order set sets that dose.”',
      mechanism:
        'Clot in the pulmonary arteries raises the pressure the right ventricle has to push against. Output falls, and so does the blood pressure. Ventilated lung that is not perfused worsens gas exchange. Anticoagulation limits new clot. It is the wrong drug if the patient is bleeding or about to have a procedure that forbids it. Reperfusion in shock is a team procedure. The order set sets the anticoagulant dose and any lytic dose.',
      algorithm: [
        'Say whether the clot is suspected or confirmed, and whether the patient is in shock or stable.',
        'If the patient is crashing, support oxygen and blood pressure and call the people who can reperfuse.',
        'Start anticoagulation when it is safe. The order set sets the drug and the dose. If a bleed forbids it, that decision is on Bleeding and Clots.',
        'Right-heart strain is the shock problem. Read acute right ventricular failure and use ultrasound if it is in the room.',
        'Intubation can drop the preload a failing right ventricle needed. Say that before you induce. The order set sets the induction drugs and the vasopressor rate.',
      ],
      table: {
        caption: 'Which clock you are on',
        headers: ['Patient', 'The job', 'Do not'],
        rows: [
          ['Stable, suspected', 'A workup that matches the stability', 'Treat every chest pain as confirmed clot'],
          ['Stable, confirmed', 'Anticoagulation if nothing forbids it', 'Use a dose that is not on the order set'],
          ['Shock, suspected or confirmed', 'Support, and a reperfusion team now', 'Wait out a long protocol'],
          ['Bleeding, or a procedure today', 'The bleed or the procedure decides the drug', 'Start anticoagulation because the story is classic'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Sudden collapse, hypotension, and hypoxemia. The only plan so far is a long diagnostic order set.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Acute afterload fails a thin-walled right ventricle. Positive-pressure ventilation can remove the preload that ventricle was using.`,
        },
        {
          heading: 'First actions',
          body: `Oxygen, blood-pressure support, and a reperfusion call. The order set sets the vasopressor rate. Look at the right heart if ultrasound is in the room.`,
        },
        {
          heading: 'The error',
          body: `A stable-patient pathway applied to a crashing patient. Anticoagulation while the patient is bleeding. Inducing apnea without saying what that does to the right ventricle.`,
        },
        {
          heading: 'Who to call',
          body: `Call the reperfusion team when the pressure is failing. Call airway help before induction. The order set sets the anticoagulant dose if it is safe to give.`,
        },
      ],
      caseStem:
        'A patient is hypotensive and hypoxemic after a sudden collapse. The chart says “rule out pulmonary embolism,” and a long diagnostic order set is the only plan.',
      caseMove:
        'This is the shock clock. Support the pressure, put oxygen on, and call for reperfusion while you look at the right heart. The order set sets the vasopressor rate. Anticoagulation starts only if it is safe, at the dose on the order set.',
      questions: [
        {
          prompt: 'A patient in shock might have a pulmonary embolism. What is the wrong plan?',
          choices: [
            'Hold all treatment until a long diagnostic protocol is finished.',
            'Support oxygen and pressure, and call the reperfusion team.',
            'Look at the right heart if ultrasound is available.',
            'Ask whether anticoagulation is forbidden by bleeding.',
          ],
          answer: 'A',
          why: 'Shock changes the clock. The pathway for a stable patient is the wrong speed. The order set sets the vasopressor rate and any reperfusion drug.',
        },
        {
          prompt: 'When is anticoagulation the wrong next drug?',
          choices: [
            'When a bleed or a procedure forbids it.',
            'Whenever the clot is only suspected.',
            'Whenever the patient is in the ICU.',
            'When oxygen is also being given.',
          ],
          answer: 'A',
          why: 'The drug is appropriate when it is safe. The order set sets the dose. Bleeding changes the choice.',
        },
        {
          prompt: 'Shock from a suspected pulmonary embolism, and you are about to intubate. What do you say about the right ventricle first?',
          choices: [
            'Positive pressure can drop the preload that ventricle was using. Support the pressure, and look at the right heart if ultrasound is in the room.',
            'Wait for tomorrow’s radiology report before any support.',
            'Pick a vasopressor rate that is not on the order set.',
            'Start full calories and defer the blood pressure.',
          ],
          answer: 'A',
          why: 'Acute afterload is a right-ventricular problem. Intubation can drop preload. The order set sets the vasopressor rate.',
        },
      ],
      pearls: [
        'Say “suspected” or “confirmed.” The words change how hard you lean on treatment.',
        'Intubation can drop the preload a failing right ventricle needed.',
        'The order set sets the anticoagulant dose and any lytic dose.',
      ],
      pitfalls: [
        'A stable-patient pathway applied to a crashing patient.',
        'Anticoagulation in a patient who is bleeding.',
        'A dose that is not on the order set.',
      ],
      related: [
        { href: '/topics/shock-hemodynamics/acute-rv-failure', label: 'Acute RV failure' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/pocus', label: 'POCUS' },
        {
          href: '/topics/respiratory-failure/hypoxemic-respiratory-failure-management',
          label: 'Hypoxemic failure',
        },
      ],
    },
  ),
  teachingLesson(
    'pneumothorax-and-pleural-effusion',
    'Pneumothorax and pleural effusion',
    'Tension is shock. A stable primary pneumothorax is not decided by size alone.',
    17,
    {
      bedside:
        'Tension pneumothorax is shock with a pneumothorax story. Decompress it. A stable primary spontaneous pneumothorax is a different decision, and size alone does not force a drain.',
      rounds:
        '“Hypotensive after the central line, absent breath sounds on that side. We are treating tension and not waiting on a film. The stable primary pneumothorax on the other patient can be managed conservatively if there is no significant pain, breathlessness, or physiological compromise, regardless of size.”',
      mechanism:
        'Air under pressure in the pleura collapses the lung and shifts the mediastinum until venous return fails. That is tension, and the treatment is getting the air out. The British Thoracic Society 2023 guideline: conservative management can be considered for minimally symptomatic or asymptomatic primary spontaneous pneumothorax in adults, regardless of size. Conditional – by consensus. Fluid in the pleura matters when it is infected, when the diagnosis depends on it, or when it is causing symptoms you can relieve.',
      algorithm: [
        'If the patient is in shock with a pneumothorax story, decompress. Do not wait on a film.',
        'For primary spontaneous pneumothorax that is minimally symptomatic or asymptomatic, with no physiological compromise, conservative management can be considered regardless of size. Conditional – by consensus.',
        'If conservative or ambulatory care is not suitable, needle aspiration or tube drainage should be considered. The procedure steps are on ICU Procedures.',
        'Sample an effusion when infection or the diagnosis depends on the fluid. Drain it when the goal is symptom relief.',
        'After a line or a block, new hypoxia or new shock is pneumothorax until you look at that side.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Ten minutes after an internal jugular line, the patient is more hypoxemic and the blood pressure is falling.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Pleural pressure that exceeds venous pressure stops cardiac output. A film that has not been taken is not a reason to wait.`,
        },
        {
          heading: 'First actions',
          body: `Look at the side you just instrumented and decompress if the physiology is tension. A stable primary pneumothorax without significant pain, breathlessness, or physiological compromise can be managed conservatively, regardless of size.`,
        },
        {
          heading: 'The error',
          body: `Waiting for a film in a hypotensive patient with a silent chest. Using a centimeter cutoff as the only reason to drain a minimally symptomatic primary pneumothorax. Tapping an effusion because the pocket exists.`,
        },
        {
          heading: 'Who to call',
          body: `Call for a chest procedure and stay if the patient is crashing. For a stable primary pneumothorax that is not suitable for conservative care, needle aspiration or tube drainage should be considered.`,
        },
      ],
      caseStem:
        'Ten minutes after an internal jugular line, the patient is more hypoxemic and the blood pressure is falling. The procedure note says the line was easy.',
      caseMove:
        'Look at the chest you just instrumented and treat tension if that is the picture. A film that has not been taken is not a reason to wait. A separate patient who is comfortable, with a primary spontaneous pneumothorax and no physiological compromise, can be managed conservatively regardless of size.',
      questions: [
        {
          prompt: 'What makes tension pneumothorax a bedside diagnosis?',
          choices: [
            'Shock and the pneumothorax story. The treatment is decompression, not a delayed film.',
            'A measured volume of air you calculate later.',
            'A stable patient with no symptoms.',
            'An effusion you would like to sample.',
          ],
          answer: 'A',
          why: 'Tension is physiology. Waiting for an image leaves venous return obstructed.',
        },
        {
          prompt: 'British Thoracic Society 2023 on minimally symptomatic primary spontaneous pneumothorax:',
          choices: [
            'Conservative management can be considered regardless of size. Conditional – by consensus.',
            'Every pneumothorax larger than a remembered centimeter must be drained tonight.',
            'Size is the only indication for a drain, including tension.',
            'Observation is forbidden once any air is seen.',
          ],
          answer: 'A',
          why: 'The 2023 recommendation is conditional, by consensus, for minimally symptomatic or asymptomatic primary spontaneous pneumothorax with no physiological compromise. Tension is a different decision.',
        },
        {
          prompt: 'Why sample an effusion?',
          choices: [
            'Because infection or the diagnosis depends on the fluid, or because the patient needs symptom relief.',
            'Because it is there.',
            'Because the white count moved.',
            'Because ultrasound is interesting.',
          ],
          answer: 'A',
          why: 'A sample has a reason. A pocket of fluid is not a reason by itself.',
        },
      ],
      pearls: [
        'Decompress tension. Discuss the stable primary pneumothorax.',
        'Size is not the indication for draining a minimally symptomatic primary spontaneous pneumothorax.',
        'Say whether a tap is diagnostic or therapeutic.',
      ],
      pitfalls: [
        'Waiting for a film in a hypotensive patient with a silent chest.',
        'A centimeter rule as the only plan for primary spontaneous pneumothorax.',
        'A therapeutic tap with no sample sent when you needed a culture.',
      ],
      related: [
        { href: '/topics/icu-procedures', label: 'ICU Procedures' },
        { href: '/topics/pocus', label: 'POCUS' },
        { href: '/topics/respiratory-failure/ventilator-troubleshooting', label: 'Ventilator troubleshooting' },
      ],
    },
  ),
  teachingLesson(
    'massive-hemoptysis',
    'Massive hemoptysis',
    'The lethal problem is the good lung filling with blood.',
    18,
    {
      bedside:
        'Massive hemoptysis kills by flooding the good lung. Protect the airway, put the bleeding side down if you know it, and call the people who can find the vessel or the bronchus.',
      rounds:
        '“Massive hemoptysis. Bleeding side down. The airway plan is a soiled airway. Bronchoscopy or embolization help is called. If the circulation is failing from blood loss, blood is the resuscitation fluid. The order set sets the product ratio.”',
      mechanism:
        'The airway is a small volume. Blood from one side spills into the other, and the patient asphyxiates while the hemoglobin can still look acceptable. Massive means the airway is threatened or the patient is unstable. Positioning the bleeding side down uses gravity to keep blood in the lung that is already bleeding. Isolating a bronchus or embolizing a vessel is a specialist procedure. The order set sets any product ratio, calcium replacement, and temperature target if the patient is bleeding out.',
      algorithm: [
        'Treat the airway as the emergency. Call for help early.',
        'If you know which side is bleeding, put that side down.',
        'Intubate as a soiled airway: two suctions, and a plan for a lens that will be blind.',
        'Call the people who can find the vessel or the bronchus. The order set does not include an improvised embolization method.',
        'If the circulation is failing from blood loss, resuscitate with blood. The order set sets the product ratio.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Large amounts of blood, and the patient is tiring. This morning’s hemoglobin was acceptable. Nobody is assigned to the airway.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Asphyxia happens in the airway volume. The blood count can still look harmless. Gravity keeps blood in the dependent lung.`,
        },
        {
          heading: 'First actions',
          body: `Bleeding side down. Two suctions. An airway plan. Call bronchoscopy or embolization help.`,
        },
        {
          heading: 'The error',
          body: `Managing the morning hemoglobin while the patient drowns. Bleeding side up. An improvised embolization plan.`,
        },
        {
          heading: 'Who to call',
          body: `Call immediately if the patient is tiring or the blood will not stop. If shock is from blood loss, the order set sets the product ratio, the calcium replacement, and the temperature target.`,
        },
      ],
      caseStem:
        'A patient is coughing up large amounts of blood and is tiring. The hemoglobin from this morning was acceptable. The team is discussing a transfusion threshold and has not assigned someone to the airway.',
      caseMove:
        'Leave the morning hemoglobin. The patient is asphyxiating. Position, suction, and an airway plan now, and call bronchoscopy or embolization help. If the circulation is failing from blood loss, blood is the resuscitation fluid. The order set sets the product ratio.',
      questions: [
        {
          prompt: 'What kills in massive hemoptysis?',
          choices: [
            'Blood filling the good lung.',
            'A hemoglobin number from this morning.',
            'A fever.',
            'A slow workup in a stable patient with blood-streaked sputum.',
          ],
          answer: 'A',
          why: 'The airway volume is the problem. The blood count can still look harmless.',
        },
        {
          prompt: 'You know the bleeding side. How do you position the patient?',
          choices: [
            'Bleeding side down.',
            'Bleeding side up, so blood drains into the good lung.',
            'Flat, always.',
            'Trendelenburg, face up, no suction.',
          ],
          answer: 'A',
          why: 'Gravity keeps the blood in the lung that is already bleeding.',
        },
        {
          prompt: 'Who isolates the bronchus or the vessel?',
          choices: [
            'The people who do that procedure. You protect the airway while they are coming.',
            'Whoever is holding the suction, with no call for help.',
            'A diet order.',
            'The morning hemoglobin alone.',
          ],
          answer: 'A',
          why: 'You protect the airway and get the specialist. The order set sets the transfusion products if the patient is bleeding out.',
        },
      ],
      pearls: [
        'A reassuring hemoglobin does not mean the airway is safe.',
        'Two suctions before you induce, because the lens will soil.',
        'Say which side is down, and why.',
      ],
      pitfalls: [
        'Managing the blood count while the patient drowns.',
        'Bleeding side up.',
        'An improvised embolization plan.',
      ],
      related: [
        { href: '/topics/airway-management/the-soiled-airway', label: 'The soiled airway' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/respiratory-failure/when-to-call-bronchoscopy', label: 'When to call bronchoscopy' },
      ],
    },
  ),
  teachingLesson(
    'when-to-call-bronchoscopy',
    'When to call bronchoscopy',
    'Call for an airway problem the scope can see and change.',
    19,
    {
      bedside:
        'Call bronchoscopy for a lobar collapse you cannot suction, massive hemoptysis, a tube you cannot see, or a suspected airway injury. Do not call it for bilateral edema, a mainstem tube you can withdraw, or a pneumothorax.',
      rounds:
        '“The left lung is down and we cannot clear it from the tube. Bronchoscopy is the next move. The ventilation plan for the procedure is agreed. We are not scoping the patient whose only finding is pulmonary edema.”',
      mechanism:
        'A bronchoscope sees the inside of the airway and can suction, sample, or help place a tube. It does not remove water from flooded alveoli, it does not put air back into a pleural space, and it is the wrong tool when the tube is simply too deep and you can withdraw it. The procedure interrupts ventilation, so the airway plan is part of the call. A sample is worth sending only if it would change a drug or a diagnosis you are acting on.',
      algorithm: [
        'Name the indication in one line: lobar collapse you cannot suction, massive hemoptysis, a tube you cannot see, or a suspected airway injury.',
        'Do not call for bilateral pulmonary edema, a mainstem intubation you can correct by pulling the tube back, or a pneumothorax.',
        'Agree the airway and the ventilation plan before the scope arrives.',
        'Send the sample that would change treatment.',
        'If the story might be a plug, run displacement, obstruction, pneumothorax, equipment, and stacked breaths first.',
      ],
      table: {
        caption: 'Call, or do something else',
        headers: ['Finding', 'Bronchoscopy', 'Do this instead'],
        rows: [
          ['Lobar collapse you cannot suction', 'Yes', 'Keep the patient oxygenated until they arrive'],
          ['Massive hemoptysis', 'Yes, with the airway team', 'Bleeding side down, soiled-airway plan'],
          ['Tube you cannot see or place', 'Yes', 'Oxygenate while you wait'],
          ['Suspected airway injury', 'Yes, with the team that manages the injury', 'Do not force a tube blindly'],
          ['Bilateral edema', 'No', 'Treat the lung water and the heart'],
          ['Mainstem intubation', 'No, if you can withdraw the tube', 'Pull back and re-image'],
          ['Pneumothorax', 'No', 'Decompress or drain the pleura'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `The left chest is silent after intubation. The film shows the tube in the left mainstem. Someone has already paged bronchoscopy. The patient is easy to bag.`,
        },
        {
          heading: 'Pathophysiology',
          body: `A tube that is too deep ventilates one lung. Withdrawing it restores the other. A scope is not required for a depth you can change.`,
        },
        {
          heading: 'First actions',
          body: `Pull the tube back to a tracheal depth and confirm both sides. If the lung stays collapsed after that and you cannot suction a plug, then call.`,
        },
        {
          heading: 'The error',
          body: `Bronchoscopy for flash edema. No ventilation plan during the procedure. “Mucus plug” as the only thought, with the sudden-crisis checks never done.`,
        },
        {
          heading: 'Who to call',
          body: `Call for bleeding, a foreign body, a lobar collapse you cannot clear, or a tube you cannot place safely. Agree how the patient will be ventilated while the scope is in.`,
        },
      ],
      caseStem:
        'The left chest is silent after intubation and the film shows the tube in the left mainstem. Someone has already paged bronchoscopy as the first action. The patient is easy to bag.',
      caseMove:
        'Pull the tube back to a tracheal depth and confirm. Bronchoscopy is not the treatment for a tube you can reposition. If the lung stays collapsed after the tube is in the trachea and you cannot suction the plug, then make the call, with a ventilation plan.',
      questions: [
        {
          prompt: 'Which patient needs bronchoscopy?',
          choices: [
            'A lobar collapse you cannot clear by suction through the tube.',
            'Bilateral pulmonary edema.',
            'A pneumothorax.',
            'A mainstem intubation you have not tried to withdraw.',
          ],
          answer: 'A',
          why: 'The scope is for an airway problem you cannot fix from the tube. Edema, pleural air, and a deep tube have different treatments.',
        },
        {
          prompt: 'What has to be true before the scope starts?',
          choices: [
            'An airway and ventilation plan for the procedure.',
            'A complete outpatient record.',
            'A normal chest film.',
            'The patient has already failed a week of watching.',
          ],
          answer: 'A',
          why: 'The procedure interrupts ventilation. That plan is part of the call.',
        },
        {
          prompt: 'A sample is worth sending when it will:',
          choices: [
            'Change the treatment or the diagnosis you are acting on.',
            'Fill a laboratory field.',
            'Replace the physical exam.',
            'Prove you called someone.',
          ],
          answer: 'A',
          why: 'A result that cannot change an action is not an indication.',
        },
      ],
      pearls: [
        'Say the indication in one line.',
        'Withdraw a deep tube before you page.',
        'Hemoptysis and a collapsed lobe are different calls. Name which one you have.',
      ],
      pitfalls: [
        'Bronchoscopy for flash edema.',
        'No ventilation plan during the procedure.',
        '“Mucus plug” as the only thought, with the sudden-crisis checks never done.',
      ],
      related: [
        { href: '/topics/respiratory-failure/ventilator-troubleshooting', label: 'Ventilator troubleshooting' },
        { href: '/topics/respiratory-failure/massive-hemoptysis', label: 'Massive hemoptysis' },
        { href: '/topics/airway-management/the-minute-after-the-tube', label: 'The minute after the tube' },
      ],
    },
  ),
]
