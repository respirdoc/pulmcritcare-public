import { teachingLesson, type TeachingLesson } from './teaching-page'

export const airwayBedsideLessons: TeachingLesson[] = [
  teachingLesson(
    'anatomy-and-physiology-of-the-airway',
    'Anatomy & Physiology of the Airway',
    'The path from the lips to the carina, and why apnea empties the oxygen store.',
    1,
    {
      bedside:
        'Name the inlet, the cords, and the membrane you would open. Then name why this patient will desaturate: a small oxygen store, a shunt, or both.',
      rounds:
        '“Tongue and soft palate are the obstruction we can lift. Cords are the target. Cricothyroid membrane is between the thyroid cartilage and the cricoid, and it is marked. The shunt will not clear with oxygen alone. Apnea starts the clock.”',
      mechanism:
        'Gas has to reach alveoli, blood has to reach alveoli, and the interface has to work. Low ventilation-perfusion regions improve with oxygen. Shunt, blood passing unventilated lung, does not. The oxygen available during apnea is what was stored in the lung before the patient stopped breathing. A small store, or consumption that is high, shortens that time.',
      algorithm: [
        'Find the tongue, the epiglottis, and the cords before you need them.',
        'Put a finger on the cricothyroid membrane, between the thyroid cartilage and the cricoid.',
        'Decide whether hypoxemia is low inspired oxygen, hypoventilation, mismatch, or shunt.',
        'If the store is small or consumption is high, oxygenate before apnea. The method is the preoxygenation plan.',
        'After the tube, a right mainstem intubation is the usual miss, because the right main bronchus is shorter and more vertical.',
      ],
      table: {
        caption: 'Why the saturation is low',
        headers: ['Mechanism', 'What it looks like', 'Oxygen'],
        rows: [
          ['Low inspired oxygen', 'Altitude, a disconnected circuit', 'Rises when the inspired oxygen rises'],
          ['Hypoventilation', 'Opioid, weakness, a high carbon dioxide', 'Rises if ventilation rises'],
          ['Low ventilation-perfusion', 'Atelectasis, pneumonia, edema', 'Usually rises'],
          ['Shunt', 'Flooded or collapsed lung that is still perfused', 'Does not fully correct'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A patient who obstructs when tone is lost, a view you cannot name, or a saturation that falls the moment they stop breathing. Blood or vomit in the pharynx uses the same inlet the tube has to pass.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Upper-airway obstruction in a patient who is not protecting the airway is usually the tongue and soft palate against the posterior pharynx. The epiglottis is the laryngoscopy landmark: a curved blade sits in the vallecula, and a straight blade lifts the epiglottis itself. Below the cords, the right main bronchus takes a misplaced tube and aspirated material more often than the left.`,
        },
        {
          heading: 'First actions',
          body: `Position the head so the mouth, the pharynx, and the larynx line up. Lift the jaw if the obstruction is the tongue. Mark the cricothyroid membrane. If the chest film or the story is shunt, do not promise that a higher oxygen flow will fix the saturation during apnea.`,
        },
        {
          heading: 'The error',
          body: `Treating shunt like hypoventilation, or hunting for a membrane only after the saturation is gone.`,
        },
        {
          heading: 'Who to call',
          body: `Call the airway team when the anatomy you can feel does not match a mask, a tube, and a neck you could open. Call the team that owns the lung when the problem is shunt, not the glottis.`,
        },
      ],
      caseStem:
        'A patient with dense pneumonia is on a high inspired oxygen and is still hypoxemic. The mouth opens easily. A colleague says the intubation will be simple because the anatomy is easy, and plans a short apnea with a nasal cannula only.',
      caseMove:
        'The anatomy being easy does not fill a lung that is shunting. Preoxygenate for the physiology, expect the saturation to fall, and have the rescue plan open. The right mainstem is still the tube-depth error after the view is perfect.',
      questions: [
        {
          prompt: 'Which hypoxemia fails to correct when the inspired oxygen is raised and ventilation is unchanged?',
          choices: [
            'Shunt through flooded or collapsed lung that is still perfused.',
            'Hypoventilation from an opioid, once minute ventilation is restored.',
            'A low inspired oxygen from a disconnected circuit.',
            'High ventilation-perfusion lung that is over-ventilated and under-perfused.',
          ],
          answer: 'A',
          why: 'Shunted blood never sees the alveolar oxygen. The other mechanisms improve when the inspired oxygen or the ventilation is restored.',
        },
        {
          prompt: 'Where does a curved laryngoscope blade sit, and where is the surgical landmark?',
          choices: [
            'The curved blade sits in the vallecula. The cricothyroid membrane is between the thyroid cartilage and the cricoid.',
            'The curved blade lifts the epiglottis directly. The membrane is the sternal notch.',
            'The curved blade sits in the esophagus. The membrane is the hyoid.',
            'Either blade always sits below the cords.',
          ],
          answer: 'A',
          why: 'Vallecula for the curved blade. The membrane you would open is the cricothyroid membrane, found before the crisis.',
        },
        {
          prompt: 'A tube is through the cords and the left chest is silent. What happened?',
          choices: [
            'The tube entered the right main bronchus, which is shorter and more vertical.',
            'The left lung is the usual destination of a mainstem tube.',
            'Waveform capnography is required to be flat in a right mainstem intubation.',
            'The finding proves esophageal intubation.',
          ],
          answer: 'A',
          why: 'Right mainstem intubation leaves carbon dioxide on the waveform and silences the left chest. A flat waveform is a different problem.',
        },
      ],
      pearls: [
        'Name the membrane before the drugs.',
        'Shunt sets the apnea clock. A good Mallampati class does not.',
        'Right mainstem is the depth error after a good view.',
      ],
      pitfalls: [
        'Promising oxygen will fix a shunt.',
        'Looking for the membrane only when the saturation is already gone.',
        'Calling a one-sided chest an esophageal intubation when the waveform is present.',
      ],
      related: [
        { href: '/topics/airway-management/preoxygenation-and-apneic-oxygenation', label: 'Preoxygenation' },
        { href: '/topics/airway-management/the-physiologically-difficult-airway', label: 'Physiologically difficult airway' },
        { href: '/topics/airway-management/the-minute-after-the-tube', label: 'The minute after the tube' },
      ],
    },
  ),
  teachingLesson(
    'airway-assessment',
    'Airway Assessment',
    'Predict the failed mask, the failed tube, and the neck you cannot find.',
    2,
    {
      bedside:
        'Before any drug, say which step will fail: the mask, the view, the tube, the rescue device, or the neck. A single reassuring exam does not clear the others.',
      rounds:
        '“Mouth opening is limited, the neck is fixed, and the membrane is hard to feel. Prior note says two attempts and a video laryngoscope. Plan is awake if we can, otherwise video first, a supraglottic device, and the neck kit open. We are not discovering the membrane after the saturation falls.”',
      mechanism:
        'A difficult airway is several different failures. Bag-mask ventilation fails when the face will not seal, the tongue falls back, or the upper airway is obstructed. Laryngoscopy fails when the mouth, the neck, or blood hides the cords. Front-of-neck access fails when the membrane was never found. Prior records and the body in front of you beat a score used alone.',
      algorithm: [
        'Ask about prior intubation, radiation, neck surgery, and a known difficult airway.',
        'Look at mouth opening, teeth, tongue, and neck movement. Sit the patient up if the face will not seal when they are flat.',
        'Identify the cricothyroid membrane with a finger while the patient is still stable.',
        'Say the plan out loud: first look, what changes if it fails, the supraglottic device, and who opens the neck.',
        'If apnea itself is unsafe, keep the patient breathing. That plan is awake intubation.',
      ],
      table: {
        caption: 'Which failure you are predicting',
        headers: ['Step', 'What makes it fail', 'What you change'],
        rows: [
          ['Mask', 'Beard, no teeth, a fixed neck, obesity, blood', 'Two hands, an adjunct, then a supraglottic device'],
          ['View', 'Small mouth, large tongue, radiation, a stiff neck', 'Position, video laryngoscope, a different operator'],
          ['Neck', 'A membrane you cannot feel, a hematoma, a collar', 'Find it now, or call the person who can open it'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Limited mouth opening, a large tongue, a beard, missing teeth, a neck that will not extend, obesity, facial trauma, angioedema, a burn, or a chart that already says the last intubation was hard.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Mask ventilation needs a seal and a patent path from the face to the glottis. Laryngoscopy needs a line from the mouth to the cords. A supraglottic device needs that glottis to be open. None of those steps creates a path through a trachea that is obstructed, and none of them replaces a membrane you can incise.`,
        },
        {
          heading: 'First actions',
          body: `Read the last airway note. Examine the mouth and the neck. Mark the membrane. Assign the first laryngoscopist, the person who hands the device, and the person who watches the saturation. If the story is a distorted neck or a physiology that will not survive apnea, stop and plan an awake technique.`,
        },
        {
          heading: 'The error',
          body: `A reassuring mouth exam treated as permission to induce, when the mask, the records, or the neck were never checked.`,
        },
        {
          heading: 'Who to call',
          body: `Call anesthesiology, or the clinician who does awake intubation and front-of-neck access, before the drugs if you cannot name a rescue you believe.`,
        },
      ],
      caseStem:
        'Mouth opening is three fingers and the oropharynx looks favorable. The neck is in a collar, the beard is thick, and the last admission says “video laryngoscope, two attempts.” Someone asks for a standard rapid sequence because the mouth looks fine.',
      caseMove:
        'The mouth is one step. The mask, the records, and the membrane are the others. Mark the neck, have video laryngoscopy and a supraglottic device out, and call help before induction if the collar and the old note mean you may not get a tube or a mask.',
      questions: [
        {
          prompt: 'A favorable look in the mouth means which of the following?',
          choices: [
            'Nothing yet about the mask, the old airway note, or whether the cricothyroid membrane can be felt.',
            'Bag-mask ventilation will be easy.',
            'Front-of-neck access will be easy.',
            'Rapid sequence is required.',
          ],
          answer: 'A',
          why: 'The mouth, the mask, the record, and the neck are different predictions. One of them being reassuring does not clear the others.',
        },
        {
          prompt: 'When is the cricothyroid membrane identified?',
          choices: [
            'While the patient is still stable, before any drug that stops breathing.',
            'After the third identical laryngoscopy, if the saturation allows.',
            'Only in the operating room.',
            'After the tube is already confirmed.',
          ],
          answer: 'A',
          why: 'The landmark is found before apnea. Searching for it during a failed airway wastes the time that is left.',
        },
        {
          prompt: 'Which finding changes the plan from a routine induction to help before drugs?',
          choices: [
            'A fixed neck, a membrane you cannot feel, or a record of a failed airway, when you cannot name a rescue.',
            'A patient who is anxious but protecting the airway, with a normal exam and a normal record.',
            'A full stomach alone, with an otherwise routine exam.',
            'A request for a smaller tube with no concerning exam.',
          ],
          answer: 'A',
          why: 'Those are the cases where apnea may leave you without a mask, a tube, or a neck. Anxiety or a full stomach still needs a plan, but it is not the same signal.',
        },
      ],
      pearls: [
        'Say the failed step out loud: mask, view, device, or neck.',
        'The old airway note is part of the exam.',
        'Mark the membrane in the light.',
      ],
      pitfalls: [
        'One favorable finding used as an all-clear.',
        'Induction before the rescue devices are out.',
        'Discovering a surgical airway is impossible only after apnea.',
      ],
      related: [
        { href: '/topics/airway-management/the-difficult-airway', label: 'The difficult airway' },
        { href: '/topics/airway-management/awake-intubation', label: 'Awake intubation' },
        { href: '/topics/airway-management/front-of-neck-access', label: 'Front-of-neck access' },
      ],
    },
  ),
  teachingLesson(
    'indications-for-intubation',
    'Indications for Intubation',
    'Oxygenation, ventilation, protection, or a course that will take them away.',
    3,
    {
      bedside:
        'Intubate for a job the patient is failing: oxygen, carbon dioxide, airway protection, or a trajectory that will remove those things before you can get there. A single number does not make the decision.',
      rounds:
        '“Saturation is falling on a high inspired oxygen, the work of breathing is unsustainable, and the next hour includes a scanner and a procedure. We are intubating for the trajectory, not for a score. Blood pressure is addressed before the induction drug.”',
      mechanism:
        'The tube is a route for oxygen, a route for ventilation, and a way to keep the airway open when the patient cannot. It does not treat the pneumonia, the overdose, or the shock. Imposing apnea on a patient who is failing those things is its own risk, which is why the physiology is resuscitated first when there is time.',
      algorithm: [
        'Name the failure: hypoxemia that oxygen is not fixing, ventilation that is failing, a patient who cannot protect the airway, or a course that will remove the ability to wait.',
        'If the failure is immediate, call the team and prepare the airway. Do not wait for a complete workup.',
        'If there is time, fix what you can fix first: blood pressure, preload, position, and a reversible cause such as naloxone for opioid apnea.',
        'Say what would make you wait: a patient who is protecting the airway, exchanging gas, and not heading into a procedure that requires them flat and still.',
        'Once you decide, the drug and the device plans are the next pages, not a reason to delay the decision.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Rising work of breathing, a falling saturation, a rising carbon dioxide with a tiring patient, blood or vomit that the patient is not handling, a reduced consciousness with obstruction, or a plan that requires deep sedation, transport, or a scanner.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Respiratory failure is a pump problem, a lung problem, or both. Airway protection fails when tone and swallow cannot keep the pharynx clear. Anticipated decline is the same physiology arriving later: the seizure, the overdose, the angioedema, the transfer. Waiting for a cutoff while the trajectory is already obvious is how the intubation happens in a worse physiology.`,
        },
        {
          heading: 'First actions',
          body: `Give oxygen and sit the patient up if the pressure allows. Treat a reversible apnea, such as opioid toxicity, when that is the disease. If the decision is to intubate, assign roles, preoxygenate, and resuscitate the blood pressure before the induction drug when there is time to do it. If the patient is already crashing, those steps collapse into one.`,
        },
        {
          heading: 'The error',
          body: `Intubating a stable patient for a number, or delaying a failing patient for a number. Both mistakes ignore the job the airway is being asked to do.`,
        },
        {
          heading: 'Who to call',
          body: `Call the airway team early when the decision is close and the anatomy or the physiology is hostile. Call the service that owns the underlying disease at the same time, because the tube is not the treatment.`,
        },
      ],
      caseStem:
        'A patient with pneumonia is speaking in short sentences, using accessory muscles, and tiring. The saturation is 93% on high-flow oxygen. A colleague wants to wait because the patient is still talking. Another wants to intubate immediately for “airway protection” without saying what is failing.',
      caseMove:
        'The failure is the work of breathing and the trajectory, not a slogan. If the next minutes will exhaust the patient, intubate now, after preoxygenation and a blood-pressure plan. If a reversible process is about to turn, say what you are watching and how soon you will look again.',
      questions: [
        {
          prompt: 'Which statement is an indication for intubation?',
          choices: [
            'The patient is failing oxygenation, ventilation, or airway protection, or the next hour will take those away.',
            'Any admitted patient with a low Glasgow coma score, regardless of protection and gas exchange.',
            'A normal exam, because intubation is preventive in every critically ill adult.',
            'A request to obtain a sample, with no failure of oxygen, ventilation, or protection.',
          ],
          answer: 'A',
          why: 'The indication is the job the patient is failing or is about to fail. A score by itself is not the indication, and a stable airway is not intubated for convenience.',
        },
        {
          prompt: 'A patient with opioid apnea is breathing again after naloxone and is protecting the airway. What is the airway plan?',
          choices: [
            'Watch the duration of the opioid against the duration of naloxone. Do not intubate a patient who is now exchanging gas and protecting the airway.',
            'Intubate immediately because naloxone was given.',
            'Give a neuromuscular blocker so the airway can be assessed.',
            'Discharge the airway plan because one dose of naloxone has ended the risk.',
          ],
          answer: 'A',
          why: 'Reversal can be shorter than the opioid. The decision is repeated assessment, not an automatic tube and not a single dose treated as a cure.',
        },
        {
          prompt: 'There is time before a tiring patient must be intubated. What is done before the induction drug?',
          choices: [
            'Preoxygenate, and start the blood-pressure plan the order set specifies if the pressure is already low.',
            'Nothing. Drugs come before oxygen and before the blood pressure.',
            'A long trial of supine positioning to see if the work of breathing improves.',
            'Paralysis without an induction drug, to test the view.',
          ],
          answer: 'A',
          why: 'When the crash has not already arrived, oxygen and blood pressure come before the drug that stops the drive.',
        },
      ],
      pearls: [
        'Name the failure in one sentence.',
        'A reversible cause can remove the indication.',
        'The tube does not treat the pneumonia or the shock.',
      ],
      pitfalls: [
        'Waiting for exhaustion so the numbers look worse.',
        'Intubating a protected, exchanging patient for a score.',
        'Induction in untreated shock because the anatomy looked easy.',
      ],
      related: [
        { href: '/topics/airway-management/the-physiologically-difficult-airway', label: 'Physiologically difficult airway' },
        { href: '/topics/airway-management/preoxygenation-and-apneic-oxygenation', label: 'Preoxygenation' },
        { href: '/topics/respiratory-failure', label: 'Respiratory failure' },
      ],
    },
  ),
  teachingLesson(
    'preoxygenation-and-apneic-oxygenation',
    'Preoxygenation & Apneic Oxygenation',
    'Fill the lung with oxygen before apnea. Noninvasive ventilation did this better than a mask in PREOXI.',
    4,
    {
      bedside:
        'The oxygen available during apnea is the oxygen you put in the lung before the patient stops breathing. In critically ill adults, hypoxemia occurred in 57 of 624 patients (9.1%) with noninvasive ventilation and in 118 of 637 patients (18.5%) with an oxygen mask.',
      rounds:
        '“PREOXI settings: inspired oxygen 100%, expiratory pressure at least 5 cm of water, inspiratory pressure at least 10 cm of water, rate at least 10, from now until the initiation of laryngoscopy. If we are on a mask instead, the flow is at least 15 liters per minute. This patient is vomiting, so that trial does not cover noninvasive ventilation here.”',
      mechanism:
        'Preoxygenation replaces nitrogen in the lung with oxygen. A tight mask and positive pressure keep alveoli open and deliver a high inspired oxygen. A loose mask entrains room air. Once the patient is apneic, uptake continues from the store that was built. Shunt and a small lung volume shrink that store.',
      algorithm: [
        'If the patient is a critically ill adult without vomiting, hematemesis, hemoptysis, or epistaxis, preoxygenate with noninvasive ventilation from the start of preoxygenation until the initiation of laryngoscopy.',
        'Set inspired oxygen at 100%, expiratory pressure at least 5 cm of water, inspiratory pressure at least 10 cm of water, and a respiratory rate of at least 10 breaths per minute, until the initiation of laryngoscopy. Those are the PREOXI instructions.',
        'If noninvasive ventilation is not used, use a nonrebreather mask or a bag-mask device without manual ventilation, from the start of preoxygenation until the initiation of laryngoscopy, at the highest flow rate of oxygen available, at least 15 liters per minute.',
        'Do not claim the PREOXI result for a patient who is vomiting, or who has hematemesis, hemoptysis, or epistaxis. Those patients were excluded.',
        'Sit the patient up when the blood pressure allows. A nasal cannula during apnea is an additional oxygen path. The order set sets that flow.',
      ],
      table: {
        caption: 'PREOXI, critically ill adults',
        headers: ['Preoxygenation', 'Hypoxemia', 'What hypoxemia meant'],
        rows: [
          ['Noninvasive ventilation', '57 of 624 patients (9.1%)', 'Oxygen saturation less than 85% during the interval between induction of anesthesia and 2 minutes after tracheal intubation'],
          ['Oxygen mask', '118 of 637 patients (18.5%)', 'Same definition'],
          ['Difference', '−9.4 percentage points (95% CI −13.2 to −5.6)', 'Trial result, not a guideline grade'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Any critically ill adult about to be induced. The store is smallest in obesity, pregnancy, shunt, and a patient who is already hypoxemic. Vomiting, hematemesis, hemoptysis, and epistaxis were reasons PREOXI did not enroll the patient.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Nitrogen washout fills the functional residual capacity with oxygen. Positive pressure recruits collapsed lung. A mask at a low flow, or a mask that leaks, delivers less than the nominal inspired oxygen. Apnea then spends whatever was stored. Oxygen consumption decides the slope.`,
        },
        {
          heading: 'First actions',
          body: `Start the chosen method as soon as the decision is made, and keep it on until the initiation of laryngoscopy. In PREOXI, preoxygenation lasted at least 3 minutes in 618 of 640 patients (96.6%) in the noninvasive-ventilation group and in 622 of 655 patients (95.0%) in the oxygen-mask group. Aspiration occurred in 6 patients (0.9%) in the noninvasive-ventilation group and in 9 patients (1.4%) in the oxygen-mask group.`,
        },
        {
          heading: 'The error',
          body: `A few breaths through a loose mask, called preoxygenation, or noninvasive ventilation applied to active vomiting because the trial was favorable in other patients.`,
        },
        {
          heading: 'Who to call',
          body: `Call for a ventilator that can deliver noninvasive ventilation if the only device in the room is a loose mask and the patient is hypoxemic. Call the airway team if the store is already empty and the anatomy is hostile.`,
        },
      ],
      caseStem:
        'A patient with pneumonia is about to be intubated. The saturation is 91% upright. A colleague holds a nonrebreather near the face for twenty seconds and says the patient is preoxygenated. There is no vomiting.',
      caseMove:
        'That is not the trial intervention. Put on noninvasive ventilation at an FiO2 of 100%, expiratory pressure at least 5 cm of water, inspiratory pressure at least 10 cm of water, and a respiratory rate of at least 10 breaths per minute, from the start of preoxygenation until the initiation of laryngoscopy. If a mask is all you have, use the highest flow rate of oxygen available, at least 15 liters per minute, and the seal has to be real.',
      questions: [
        {
          prompt: 'In PREOXI, what was the primary result?',
          choices: [
            'Hypoxemia in 57 of 624 (9.1%) with noninvasive ventilation versus 118 of 637 (18.5%) with an oxygen mask.',
            'Hypoxemia in about half of each group, with no difference.',
            'A guideline grade that noninvasive ventilation is mandatory in vomiting.',
            'Lower aspiration with a loose mask held for a few seconds.',
          ],
          answer: 'A',
          why: 'The difference was −9.4 percentage points, 95% CI −13.2 to −5.6. Hypoxemia was an oxygen saturation less than 85% during the interval between induction of anesthesia and 2 minutes after tracheal intubation.',
        },
        {
          prompt: 'Which noninvasive settings did PREOXI instruct?',
          choices: [
            'Inspired oxygen 100%, expiratory pressure at least 5 cm of water, inspiratory pressure at least 10 cm of water, respiratory rate at least 10, until the initiation of laryngoscopy.',
            'Inspired oxygen 50%, no positive pressure, for three breaths.',
            'Expiratory pressure of 0 and a rate under 6.',
            'Whatever flow is left in an empty tank.',
          ],
          answer: 'A',
          why: 'Those floors were the trial instructions. They are not a suggestion to use less.',
        },
        {
          prompt: 'Who was not informed by the PREOXI result?',
          choices: [
            'Patients with vomiting, hematemesis, hemoptysis, or epistaxis. They were excluded.',
            'Every critically ill adult, because the trial was only in the operating room.',
            'Patients with a high body-mass index. The trial excluded them.',
            'Patients preoxygenated for at least 3 minutes.',
          ],
          answer: 'A',
          why: 'Active soil of the airway was an exclusion. The trial does not show that noninvasive ventilation is safe or effective in that group. Most enrolled patients were preoxygenated for at least 3 minutes.',
        },
      ],
      pearls: [
        'Leave the device on until the blade is in.',
        'A leaking mask is room air.',
        'The trial result is a result. It is not a grade, and it is not a vomiting protocol.',
      ],
      pitfalls: [
        'Counting a few breaths as a full preoxygenation.',
        'Using the trial to justify positive pressure during active vomiting.',
        'Taking the mask off to “get ready” and then inducing.',
      ],
      related: [
        { href: '/topics/airway-management/the-physiologically-difficult-airway', label: 'Physiologically difficult airway' },
        { href: '/topics/airway-management/the-soiled-airway', label: 'The soiled airway' },
        { href: '/topics/airway-management/rapid-sequence-intubation-and-medications', label: 'Rapid sequence drugs' },
      ],
    },
  ),
  teachingLesson(
    'rapid-sequence-intubation-and-medications',
    'Rapid Sequence Intubation & Medications',
    'An induction drug, then a neuromuscular blocker, at the labeled dose for this patient.',
    5,
    {
      bedside:
        'Rapid sequence is an induction drug and a neuromuscular blocker, given so the patient is anesthetized before the muscles stop. The dose is the label for this body and this physiology. A shock patient does not get a healthy-adult propofol dose.',
      rounds:
        '“Etomidate 0.3 mg per kg over 30 to 60 seconds, then rocuronium 1.2 mg per kg, inside the rapid-sequence range of 0.6 to 1.2. No succinylcholine: major burn, past the acute phase, and the label says the hyperkalemia risk usually peaks at 7 to 10 days after the injury. Push-dose vasopressor is already running. The order set sets that rate. If blockade must be reversed soon, sugammadex is 16 mg per kg approximately 3 minutes after a single dose of rocuronium 1.2 mg per kg.”',
      mechanism:
        'The induction drug takes away awareness and, usually, the drive to breathe. The blocker takes away the cough and the tone so the tube can pass. Awareness with paralysis is the error of giving the blocker without an induction drug. Hypotension is the error of a full induction dose in a patient whose pressure was already low. Succinylcholine can raise potassium after certain injuries, and it can trigger malignant hyperthermia in a susceptible patient.',
      algorithm: [
        'Resuscitate the blood pressure you can before the induction drug. The vasopressor rate is the order set.',
        'Choose the induction drug from the label. Etomidate: usual dose 0.3 mg/kg of body weight intravenously over 30 to 60 seconds, within a range of 0.2 to 0.6 mg/kg. It has no analgesic activity. Geriatric patients may require reduced doses.',
        'Ketamine, if that is the induction drug: the initial intravenous dose may range from 1 mg/kg to 4.5 mg/kg. The average amount required to produce 5 to 10 minutes of surgical anesthesia within 30 seconds following injection is 2 mg/kg. Administer it slowly, over a period of 60 seconds. Rapid administration may result in respiratory depression and enhanced vasopressor response.',
        'Propofol: most adult patients under 65 years of age and classified as ASA-PS I or II require 2 to 2.5 mg/kg. Most elderly, debilitated, or ASA-PS III or IV patients require approximately 1 to 1.5 mg/kg. Most adult cardiac patients require 0.5 to 1.5 mg/kg. Titrate until there are clinical signs consistent with the onset of anesthesia. The order set sets any infusion after that.',
        'Then the blocker. Rocuronium for rapid sequence is 0.6 to 1.2 mg/kg. Succinylcholine for an adult short procedure averages 0.6 mg/kg, and the optimum intravenous dose may be from 0.3 to 1.1 mg/kg. Do not give succinylcholine when the label contraindicates it.',
      ],
      table: {
        caption: 'Labeled adult doses',
        headers: ['Drug', 'Dose on the label', 'Stop'],
        rows: [
          ['Etomidate', 'Usual 0.3 mg/kg of body weight over 30 to 60 seconds (range 0.2 to 0.6)', 'No analgesia. Geriatric patients may require reduced doses'],
          ['Ketamine', 'IV 1 mg/kg to 4.5 mg/kg. Average 2 mg/kg produces 5 to 10 minutes of surgical anesthesia within 30 seconds. Give over 60 seconds', 'Rapid administration may result in respiratory depression and enhanced vasopressor response'],
          ['Propofol', 'Most adults under 65 years classified ASA-PS I or II: 2 to 2.5 mg/kg. Most elderly, debilitated, or ASA-PS III or IV: approximately 1 to 1.5 mg/kg', 'Most adult cardiac patients require 0.5 to 1.5 mg/kg'],
          ['Rocuronium', 'Rapid sequence 0.6 to 1.2 mg/kg', 'You must be able to ventilate or reverse'],
          ['Succinylcholine', 'Average 0.6 mg/kg; optimum 0.3 to 1.1 mg/kg', 'See the contraindications'],
          ['Sugammadex', '16 mg/kg approximately 3 minutes after a single rocuronium dose of 1.2 mg/kg', 'That immediate-reversal dose is for rocuronium. It has not been studied for vecuronium'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A patient who needs a tube now and whose exam allows a brief apnea. Shock, a full stomach, a burn, a denervating injury, or a family history of malignant hyperthermia changes the drug, not the need to say the dose out loud.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Succinylcholine depolarizes the neuromuscular junction. Neuromuscular blockade develops in about 1 minute; maximum blockade may persist for about 2 minutes, after which recovery takes place within 4 to 6 minutes. The label contraindicates it after the acute phase of injury following major burns, multiple trauma, extensive denervation of skeletal muscle, or upper motor neuron injury, because of severe hyperkalemia. That risk increases over time and usually peaks at 7 to 10 days after the injury. The precise time of onset and the duration of the risk period are undetermined. It is also contraindicated in skeletal muscle myopathies and in known or suspected genetic susceptibility to malignant hyperthermia. In appropriately premedicated and adequately anesthetized patients, rocuronium 0.6 to 1.2 mg/kg provides excellent or good intubating conditions in most patients in less than 2 minutes.`,
        },
        {
          heading: 'First actions',
          body: `Say the milligrams, not just the drug names. The labeled doses are milligrams per kilogram of body weight. Draw the vasopressor before the induction drug if the pressure is soft. The order set sets that rate. If no vein will accept succinylcholine, the label allows up to 3 to 4 mg/kg intramuscularly, but not more than 150 mg total by that route. Onset is usually observed in about 2 to 3 minutes. Infants and other small pediatric patients are not dosed with the adult 0.6 mg/kg average: the emergency intravenous dose is 2 mg/kg for infants and other small pediatric patients, and 1 mg/kg for older pediatric patients and adolescents.`,
        },
        {
          heading: 'The error',
          body: `Succinylcholine after the acute phase of a major burn or denervating injury. Propofol 2 to 2.5 mg/kg in an elderly, debilitated, or ASA-PS III or IV patient. A blocker with no induction drug. Calling 1.5 mg/kg of succinylcholine the labeled adult optimum. The labeled adult optimum stops at 1.1 mg/kg.`,
        },
        {
          heading: 'Who to call',
          body: `Call for sugammadex and for someone who can ventilate before you give rocuronium if those are not already in the room. Call the malignant-hyperthermia response, and give intravenous dantrolene, if succinylcholine triggers that picture. The order set and the dantrolene protocol set that dosing.`,
        },
      ],
      caseStem:
        'A 74-year-old patient in septic shock has a systolic pressure of 82 after a fluid bolus. A colleague draws propofol 2.5 mg/kg and succinylcholine because “it wears off.” The patient has a high spinal cord injury from three weeks ago.',
      caseMove:
        'Stop both drugs. This patient is 74 years old, so propofol is not the dose for most adult patients under 65 years of age classified as ASA-PS I or II, which is 2 to 2.5 mg/kg. Most elderly, debilitated, or ASA-PS III or IV patients require approximately 1 to 1.5 mg/kg, titrated until there are clinical signs consistent with the onset of anesthesia. Shock is not a separate propofol line on the label. The vasopressor is already running, and the order set sets that rate. Succinylcholine is contraindicated after the acute phase of that upper motor neuron injury. Use rocuronium 0.6 to 1.2 mg/kg after an induction drug. Immediate reversal, if it is required soon, is sugammadex 16 mg/kg approximately 3 minutes after a single rocuronium dose of 1.2 mg/kg.',
      questions: [
        {
          prompt: 'Which succinylcholine statement matches the label?',
          choices: [
            'Adult average 0.6 mg/kg, optimum 0.3 to 1.1 mg/kg. Contraindicated after the acute phase of major burns, multiple trauma, extensive denervation, or upper motor neuron injury.',
            'The labeled adult optimum is 1.5 to 2 mg/kg, and burns are irrelevant after 24 hours.',
            'It is safe in known malignant hyperthermia susceptibility.',
            'Hyperkalemia risk is gone by day 3. The label sets the peak at 48 hours.',
          ],
          answer: 'A',
          why: 'The optimum adult intravenous dose may be from 0.3 to 1.1 mg/kg. The hyperkalemia risk usually peaks at 7 to 10 days after the injury. The precise time of onset and the duration of the risk period are undetermined. Known or suspected genetic susceptibility to malignant hyperthermia is a contraindication.',
        },
        {
          prompt: 'A shocked older adult needs propofol. Which dose is the labeled one?',
          choices: [
            'Most elderly, debilitated, or ASA-PS III or IV patients require approximately 1 to 1.5 mg/kg, until clinical signs consistent with the onset of anesthesia. Most adults under 65 years classified as ASA-PS I or II require 2 to 2.5 mg/kg.',
            'Every adult gets 2.5 mg/kg, including shock.',
            'Cardiac anesthesia is 3 mg/kg.',
            'Propofol is labeled only as an intramuscular injection of 10 mg/kg.',
          ],
          answer: 'A',
          why: 'Most adult patients under 65 years of age and classified as ASA-PS I or II require 2 to 2.5 mg/kg. Most elderly, debilitated, or ASA-PS III or IV patients require approximately 1 to 1.5 mg/kg. Most adult cardiac patients require 0.5 to 1.5 mg/kg. Shock is not its own line.',
        },
        {
          prompt: 'When is sugammadex 16 mg/kg the labeled immediate reversal?',
          choices: [
            'Approximately 3 minutes after a single rocuronium dose of 1.2 mg/kg, when blockade must be reversed soon. The 16 mg/kg dose has not been studied after vecuronium.',
            'As a routine flush after every succinylcholine dose.',
            '2 mg/kg given before the rocuronium.',
            '16 mg/kg for any twitch count, including vecuronium, in infants.',
          ],
          answer: 'A',
          why: '16 mg/kg is recommended if blockade must be reversed soon, approximately 3 minutes after a single dose of rocuronium 1.2 mg/kg. That dose has not been studied after vecuronium, and immediate reversal has not been studied in pediatric patients. 2 mg/kg is for reappearance of the second twitch. 4 mg/kg is for 1 to 2 post-tetanic counts and no train-of-four twitches.',
        },
      ],
      pearls: [
        'Induction drug first, then the blocker.',
        'Read the contraindication before succinylcholine, not after the potassium arrives.',
        'Immediate rocuronium reversal is sugammadex 16 mg/kg approximately 3 minutes after a single dose of rocuronium 1.2 mg/kg.',
      ],
      pitfalls: [
        'Healthy-adult propofol in shock.',
        'Succinylcholine at 1.5 mg/kg because a card said so.',
        'A second succinylcholine dose without remembering that bradycardia is more likely; the label says pretreatment with an anticholinergic such as atropine may reduce it. The order set sets that atropine dose.',
      ],
      related: [
        { href: '/topics/airway-management/the-physiologically-difficult-airway', label: 'Physiologically difficult airway' },
        { href: '/topics/airway-management/preoxygenation-and-apneic-oxygenation', label: 'Preoxygenation' },
        { href: '/topics/shock-hemodynamics', label: 'Shock and hemodynamics' },
      ],
    },
  ),
  teachingLesson(
    'equipment-selection-video-vs-direct-laryngoscopy',
    'Video vs Direct Laryngoscopy',
    'In DEVICE, a video laryngoscope raised first-pass success. It did not lower severe complications.',
    6,
    {
      bedside:
        'For a critically ill adult, use the video laryngoscope for the first look unless you have a reason not to. In DEVICE that raised first-attempt success. It did not reduce severe complications. Have the bougie and a direct blade in the room anyway.',
      rounds:
        '“First look is video. DEVICE: first-attempt success 600 of 705 (85.1%) with video versus 504 of 712 (70.8%) with direct. Severe complications were 151 of 705 (21.4%) and 149 of 712 (20.9%). Bougie is on the chest. If blood fills the lens, we are ready to change the plan, not to repeat an identical look.”',
      mechanism:
        'A video laryngoscope puts a camera at the blade tip, so the operator can see the glottis without a straight line from the mouth. The tube still has to cross the mouth and the cords, which is why a stylet or a bougie is in the hand before the blade goes in. Blood on the lens removes the advantage. A direct blade still needs a line of sight.',
      algorithm: [
        'Default the first look in a critically ill adult to a video laryngoscope.',
        'Load a stylet or a bougie before induction. An angulated blade will not deliver the tube by itself.',
        'Watch the mouth as the tube goes in, then the screen as it crosses the cords.',
        'If the first look fails, change something that matters: position, device, operator, or a suction plan. Do not repeat the identical attempt.',
        'If the lens is blinded by blood or vomit, move to the soiled-airway plan. Video is not suction.',
      ],
      table: {
        caption: 'DEVICE, emergency department and ICU',
        headers: ['First look', 'First-attempt success', 'Severe complication'],
        rows: [
          ['Video laryngoscope', '600 of 705 (85.1%)', '151 of 705 (21.4%)'],
          ['Direct laryngoscope', '504 of 712 (70.8%)', '149 of 712 (20.9%)'],
          ['Difference', '14.3 percentage points (95% CI 9.9 to 18.7)', '0.5 percentage points (95% CI −3.9 to 4.9)'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A critically ill adult in an emergency department or ICU whose intubation will be done with a laryngoscope. In DEVICE, 91.5% of the intubations were performed by an emergency medicine resident or a critical care fellow.`,
        },
        {
          heading: 'Pathophysiology',
          body: `First-pass success matters because each failed look adds trauma and time without ventilation. The trial improved that success and did not show a difference in severe complications, esophageal intubation, dental injury, or aspiration. A better view is not oxygenation.`,
        },
        {
          heading: 'First actions',
          body: `Open the video laryngoscope, check the light and the screen, and shape the tube. Assign someone to watch the saturation. Keep a direct blade available for a lens you cannot clear.`,
        },
        {
          heading: 'The error',
          body: `Repeating the same failed look, or treating the trial as proof that complications fell. They did not, on the numbers above.`,
        },
        {
          heading: 'Who to call',
          body: `Call a more experienced operator for a further look. The difficult-airway plan limits how many looks happen at all.`,
        },
      ],
      caseStem:
        'The first video look shows the cords, but the tube will not pass because it was not styleted. The fellow pulls out and immediately repeats the same blade, still without a stylet or a bougie. The saturation is 94% and falling.',
      caseMove:
        'Stop. The trial’s advantage was the device, not an unstructured second copy of a failed pass. Shape the tube with a stylet or pass a bougie, or hand the next look to a different operator. If the view is lost, oxygenate.',
      questions: [
        {
          prompt: 'What did DEVICE show about the first attempt?',
          choices: [
            'Success in 600 of 705 (85.1%) with video versus 504 of 712 (70.8%) with direct laryngoscopy. The absolute risk difference was 14.3 percentage points.',
            'Success was identical, and video reduced severe complications by half.',
            'Direct laryngoscopy was superior for first-pass success.',
            'The trial was restricted to attending anesthesiologists in the operating room.',
          ],
          answer: 'A',
          why: '600 of 705 versus 504 of 712. The absolute risk difference was 14.3 percentage points, 95% CI 9.9 to 18.7. 91.5% of the intubations were performed by an emergency medicine resident or a critical care fellow.',
        },
        {
          prompt: 'What happened to severe complications in DEVICE?',
          choices: [
            '151 of 705 (21.4%) with video and 149 of 712 (20.9%) with direct. The absolute risk difference was 0.5 percentage points, 95% CI −3.9 to 4.9.',
            'Complications fell to zero with video.',
            'Video doubled esophageal intubation.',
            'The trial did not record complications.',
          ],
          answer: 'A',
          why: 'First-pass success improved. Severe complications did not separate. Do not tell the room the trial made intubation safe.',
        },
        {
          prompt: 'The cords are on the screen and the unstyleted tube hits the soft palate. What is the next equipment move?',
          choices: [
            'Use a stylet or a bougie, and watch the tube in the mouth before you watch it on the screen.',
            'Remove the camera and declare a surgical airway.',
            'Repeat the identical pass more forcefully.',
            'Turn the oxygen off to see the screen better.',
          ],
          answer: 'A',
          why: 'An angulated video blade shows the glottis. It does not steer an unshaped tube. Trauma starts in the mouth you are not watching.',
        },
      ],
      pearls: [
        'Check the screen before you induce.',
        'Stylet or bougie is part of the video laryngoscope, not an accessory you fetch later.',
        'A soiled lens is a different problem from a hard angle.',
      ],
      pitfalls: [
        'Quoting DEVICE as a reduction in complications.',
        'A second identical attempt while the saturation falls.',
        'Watching only the screen as the tube lacerates the palate.',
      ],
      related: [
        { href: '/topics/airway-management/the-difficult-airway', label: 'The difficult airway' },
        { href: '/topics/airway-management/the-soiled-airway', label: 'The soiled airway' },
        { href: '/topics/airway-management/airway-assessment', label: 'Airway assessment' },
      ],
    },
  ),
  teachingLesson(
    'the-difficult-airway',
    'The Difficult Airway',
    'Three intubation attempts, then stop. A fourth attempt by a more experienced colleague is permissible.',
    7,
    {
      bedside:
        'Limit the damage. The Difficult Airway Society 2015 guidelines allow three intubation attempts, plus a fourth by a more experienced colleague. Then declare failure and oxygenate with a supraglottic device. Another identical look is how a difficult airway becomes a surgical airway done late.',
      rounds:
        '“Attempt two failed. One more is allowed, and it has to change something. A maximum of three attempts at intubation. A fourth attempt by a more experienced colleague is permissible. Then a second-generation supraglottic device, maximum three attempts. If we cannot oxygenate, scalpel, bougie, 6.0 cuffed tube. No further laryngoscopy.”',
      mechanism:
        'Each laryngoscopy can bruise the airway and make the next mask, the next tube, and the next supraglottic device less likely to work. Neuromuscular block makes mask ventilation and intubation easier when the decision is already to induce. Oxygenation continues between attempts. A supraglottic airway sits above the glottis, so it fails if the obstruction is below the cords.',
      algorithm: [
        'Optimize position and preoxygenation before any attempt. Neuromuscular block facilitates face-mask ventilation and tracheal intubation.',
        'A maximum of three attempts at intubation. A fourth attempt by a more experienced colleague is permissible. Then declare failed intubation.',
        'Cricoid pressure should be removed if intubation is difficult. A bougie is widely used when a grade 2 or 3a view of the larynx is seen during direct laryngoscopy. It can also be helpful during videolaryngoscopy. Blind bougie insertion is associated with trauma and is not recommended in a grade 3b or 4 view.',
        'Plan B: a second-generation supraglottic device is recommended. Change the device or the size. Maximum three attempts. Oxygenate and ventilate.',
        'If oxygenation fails, declare cannot intubate, cannot oxygenate, and open the neck. Do not go back to the mouth.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `A failed first look, a falling saturation, or an exam that already predicted failure. The unanticipated version is the one these 2015 guidelines address. If you already know apnea is unsafe, the plan is awake, before induction.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Trauma from repeated attempts narrows the rescue options. A second-generation supraglottic device vents the stomach while ventilating the lungs, if the glottis is open. Cricoid pressure should be removed if intubation is difficult. Waking the patient is the exit when oxygenation is possible and the surgery can wait. Critical care often cannot wait, which is why the neck plan is declared earlier when waking is not real.`,
        },
        {
          heading: 'First actions',
          body: `Count attempts out loud. Keep oxygen on the face between them. Hand the fourth look only to someone more experienced. If that person is not here, three is the stop. Seat the supraglottic device to oxygenate, not as a trophy.`,
        },
        {
          heading: 'The error',
          body: `A fifth look by the same operator. A blind bougie into a grade 4 view. Calling a supraglottic device a success when the chest is not rising and there is no carbon dioxide waveform.`,
        },
        {
          heading: 'Who to call',
          body: `Call the more experienced laryngoscopist for the fourth attempt, and call the person who can do a scalpel cricothyroidotomy as soon as the second look fails, so they are present if Plan B fails.`,
        },
      ],
      caseStem:
        'Two video attempts by the same fellow have failed. The view was grade 4. The saturation is 90% with a mask that is barely working. The fellow asks for a bougie “blindly” and a third look with the same blade.',
      caseMove:
        'A blind bougie in a grade 4 view is not the move. One further intubation attempt is allowed, and it has to change the operator, the device, or the position. If it fails, stop. Put in a second-generation supraglottic device and oxygenate. If that fails, the neck is next.',
      questions: [
        {
          prompt: 'How many intubation attempts do the 2015 Difficult Airway Society guidelines allow?',
          choices: [
            'A maximum of three, plus a fourth only by a more experienced colleague. Then declare failed intubation.',
            'As many as the saturation permits, by the same operator.',
            'One, then immediate tracheostomy in every adult.',
            'Five identical video looks, then a supraglottic device.',
          ],
          answer: 'A',
          why: 'A maximum of three attempts at intubation; a fourth attempt by a more experienced colleague is permissible. After that, Plan B is oxygenation with a supraglottic airway.',
        },
        {
          prompt: 'When is a blind bougie not recommended?',
          choices: [
            'In a grade 3b or grade 4 view, where the larynx is not seen in a way that guides the bougie.',
            'Whenever any part of the larynx is seen.',
            'Only in children. Adults may always be intubated blindly.',
            'After the tube is already through the cords.',
          ],
          answer: 'A',
          why: 'A bougie is widely used when a grade 2 or 3a view of the larynx is seen during direct laryngoscopy. Blind bougie insertion is associated with trauma and is not recommended in a grade 3b or 4 view.',
        },
        {
          prompt: 'Plan B has failed and there is no carbon dioxide and no chest rise. What is declared?',
          choices: [
            'Cannot intubate, cannot oxygenate. Go to the neck. Do not return to laryngoscopy.',
            'A sixth intubation attempt, because the device was second generation.',
            'Wake the patient and leave them apneic.',
            'Success, because the supraglottic device was easy to insert.',
          ],
          answer: 'A',
          why: 'Insertion is not oxygenation. Failed oxygenation after failed intubation is the indication for front-of-neck access.',
        },
      ],
      pearls: [
        'Count the attempts so the room can hear the limit.',
        'A second-generation supraglottic device is the oxygenation tool, three attempts maximum.',
        'Remove cricoid pressure if intubation is difficult.',
      ],
      pitfalls: [
        'Repeating an unchanged look.',
        'A blind bougie in a grade 4 view.',
        'Staying in the mouth after oxygenation has failed.',
      ],
      related: [
        { href: '/topics/airway-management/supraglottic-rescue', label: 'Supraglottic rescue' },
        { href: '/topics/airway-management/front-of-neck-access', label: 'Front-of-neck access' },
        { href: '/topics/airway-management/awake-intubation', label: 'Awake intubation' },
      ],
    },
  ),
  teachingLesson(
    'the-physiologically-difficult-airway',
    'The Physiologically Difficult Airway',
    'The cords are easy. The apnea or the induction dose can still stop the circulation.',
    8,
    {
      bedside:
        'An easy view does not make intubation safe. Hypoxemia, hypotension, and a profound acidosis are the peri-intubation killers. Fix the one you can fix before you take away the drive.',
      rounds:
        '“Anatomy is routine. Pressure is 78 systolic. The vasopressor from the order set is running before etomidate. Preoxygenation is noninvasive ventilation, because there is no vomiting. We are not using a healthy-adult propofol dose. Apnea will be short, and someone is calling out the saturation and the pressure.”',
      mechanism:
        'Induction removes sympathetic drive and venous return at the moment oxygen uptake depends on a store that may be small. Acidosis that was being compensated by hyperventilation worsens the moment minute ventilation stops. Hypoxemia during intubation is associated with cardiac arrest. A right-heart failure patient collapses when positive pressure and a full induction dose arrive together.',
      algorithm: [
        'Name the physiologic risk: shunt or a small oxygen store, shock, severe acidosis, right-heart failure, or a high intracranial pressure.',
        'Preoxygenate. In a critically ill adult without vomiting, hematemesis, hemoptysis, or epistaxis, that is noninvasive ventilation as in PREOXI.',
        'Start the vasopressor the order set specifies before the induction drug if the pressure is already low. The order set sets the rate.',
        'Choose the labeled induction dose for this physiology. Do not give 2 to 2.5 mg/kg to an elderly, debilitated, or ASA-PS III or IV patient.',
        'Keep the attempt short. If the saturation or the pressure is falling, stop and oxygenate. Do not buy a better view with a longer apnea.',
      ],
      table: {
        caption: 'What to fix before the drug',
        headers: ['Risk', 'Why apnea or induction kills', 'Before the drug'],
        rows: [
          ['Hypoxemia, obesity, shunt', 'The oxygen store is small or bypassed', 'Noninvasive ventilation when PREOXI applies'],
          ['Shock', 'Induction removes the remaining vascular tone', 'Vasopressor running. The order set sets the rate'],
          ['Severe acidosis', 'Hyperventilation was the compensation', 'A short apnea and immediate ventilation after the tube'],
          ['Right-heart failure', 'Positive pressure and vasodilation drop preload', 'The smallest effective induction. No fluid bolus as a reflex'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A patient who looks like an easy tube and is hypoxemic, hypotensive, profoundly acidemic, pregnant, obese, or in right-heart failure. Elevated intracranial pressure adds a separate demand: do not allow hypoxia or hypercarbia, and do not let the pressure fall.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Shock means the blood pressure is being held by catecholamines. Propofol and a switch to positive pressure remove both. Cardiac arrest occurred in 1 patient (0.2%) in the noninvasive-ventilation group and in 7 patients (1.1%) in the oxygen-mask group (difference, −0.9 percentage points; 95% CI, −1.8 to −0.1). That is a small number of events. It is not a promise that preoxygenation prevents arrest in shock. Acidosis during apnea is a ventilation problem the moment the tube should be solving.`,
        },
        {
          heading: 'First actions',
          body: `Sit the patient up if the pressure allows. Put the vasopressor on. If propofol is used, most elderly, debilitated, or ASA-PS III or IV patients require approximately 1 to 1.5 mg/kg, and most adult cardiac patients require 0.5 to 1.5 mg/kg. Etomidate, if that is the drug, is the usual 0.3 mg/kg of body weight over 30 to 60 seconds. Ketamine, if that is the drug, may range from 1 mg/kg to 4.5 mg/kg, given over 60 seconds. Assign one person to say the saturation and the pressure every few seconds. For intracranial pressure, head up when the spine allows, and ventilate to a normal carbon dioxide as soon as the tube is in. The analgesic that blunts laryngoscopy is the order set.`,
        },
        {
          heading: 'The error',
          body: `A full healthy-adult induction dose because the mouth opened well. A long apnea in a patient who is living on hyperventilation. A fluid bolus as the only treatment of hypotension in right-heart failure.`,
        },
        {
          heading: 'Who to call',
          body: `Call the airway team and the clinician running the shock at the same time. Call extra hands for obesity: two-person mask, a ramp so the ear meets the sternal notch, and the device plan open.`,
        },
      ],
      caseStem:
        'A patient with known pulmonary hypertension is hypoxemic and hypotensive. The airway exam is reassuring. A colleague orders propofol 2.5 mg/kg and a liter of crystalloid “for induction,” with a nonrebreather held near the face.',
      caseMove:
        'Stop. This is a physiologic failure, not an anatomy failure. Preoxygenate with noninvasive ventilation if there is no vomiting, hematemesis, hemoptysis, or epistaxis. Start the vasopressor the order set specifies. If propofol is used, most elderly, debilitated, or ASA-PS III or IV patients require approximately 1 to 1.5 mg/kg, titrated until there are clinical signs consistent with the onset of anesthesia, not 2 to 2.5. Most adult cardiac patients require 0.5 to 1.5 mg/kg. Shock is not its own propofol line. Do not volume-load right-heart failure as a reflex. Keep the apnea short.',
      questions: [
        {
          prompt: 'The airway exam is easy and the systolic pressure is 78. What happens before the induction drug?',
          choices: [
            'The vasopressor from the order set is running. The order set sets the rate. If propofol is used, most elderly, debilitated, or ASA-PS III or IV patients require approximately 1 to 1.5 mg/kg, not 2 to 2.5.',
            'Propofol 2.5 mg/kg, because the mouth opening was normal.',
            'A liter of fluid in right-heart failure, and then any induction dose.',
            'Nothing. Anatomy is the only risk that matters.',
          ],
          answer: 'A',
          why: 'Most elderly, debilitated, or ASA-PS III or IV patients require approximately 1 to 1.5 mg/kg. Most adult cardiac patients require 0.5 to 1.5 mg/kg. An easy glottis does not put the patient in the 2 to 2.5 mg/kg group. The vasopressor rate is the order set.',
        },
        {
          prompt: 'PREOXI reported cardiac arrest in which pattern?',
          choices: [
            '1 patient (0.2%) with noninvasive ventilation and 7 patients (1.1%) with an oxygen mask. The difference was −0.9 percentage points, 95% CI −1.8 to −0.1.',
            'Arrest in a quarter of each group.',
            'No cardiac arrests in either group.',
            'A Class I recommendation that every mask causes arrest.',
          ],
          answer: 'A',
          why: 'Those are the trial counts. The number of events is small. The result is not a grade and does not cover patients who were vomiting.',
        },
        {
          prompt: 'A patient with a pH of 7.05 is hyperventilating and tiring. What does apnea do?',
          choices: [
            'It removes the minute ventilation that was compensating. The tube has to restore ventilation immediately.',
            'It treats the acidosis by itself.',
            'It is safe for several minutes because the bicarbonate will rise.',
            'It is a reason to give bicarbonate as the only drug and skip the airway.',
          ],
          answer: 'A',
          why: 'Compensation is the breathing you are about to stop. The airway plan includes immediate ventilation after the tube, not a leisurely look.',
        },
      ],
      pearls: [
        'Say the physiologic risk in the same sentence as the anatomic plan.',
        'Vasopressor first when the pressure is already low. The order set sets the rate.',
        'Obesity gets a ramp and a real preoxygenation, not a pillow under the shoulders only.',
      ],
      pitfalls: [
        'Healthy-adult propofol because the view was easy.',
        'A long look in a patient who is compensating with hyperventilation.',
        'Quoting a handful of cardiac arrests as a guarantee.',
      ],
      related: [
        { href: '/topics/airway-management/preoxygenation-and-apneic-oxygenation', label: 'Preoxygenation' },
        { href: '/topics/airway-management/rapid-sequence-intubation-and-medications', label: 'Rapid sequence drugs' },
        { href: '/topics/shock-hemodynamics', label: 'Shock and hemodynamics' },
      ],
    },
  ),
  teachingLesson(
    'awake-intubation',
    'Awake intubation',
    'Keep spontaneous breathing when apnea would be a disaster.',
    9,
    {
      bedside:
        'If you cannot promise a mask, a tube, or a neck after the patient stops breathing, do not stop the breathing. An awake intubation is topical preparation in a patient who still follows commands. A sedative that removes that drive is an unplanned induction.',
      rounds:
        '“Neck hematoma, still talking. Awake look. Topical preparation only. The order set sets those milligrams. They are protecting the airway and following commands. We abort for vomiting, obstruction, or if they stop cooperating. Rescue kit is open. This is not rapid sequence.”',
      mechanism:
        'Rapid sequence trades a short apnea for a still patient and a clear view. That trade assumes you can oxygenate if the view fails. Distorted anatomy, a neck you cannot open, and a physiology that will not survive apnea break the assumption. Spontaneous breathing is the safety. Topical anesthesia lets the patient tolerate the laryngoscope or the scope. Sedation that stops commands has removed the safety.',
      algorithm: [
        'Say why apnea is unsafe: anatomy you may not rescue, a neck you cannot open, or a physiology that will arrest.',
        'Prepare the airway topically. The order set sets the local anesthetic milligrams.',
        'The patient must still protect the airway, oxygenate, and follow commands. If they cannot, this is no longer an awake plan.',
        'Abort for vomiting, total obstruction, or a patient who can no longer cooperate.',
        'Have the rescue devices and the neck plan in the room before the first look.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Angioedema, a neck hematoma, a burn, a tumor, a prior failed airway, or a fixed spine, in a patient who is still breathing and can cooperate. A patient who is already obstructing and not protecting the airway is not a candidate for a slow awake technique.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Muscle tone and spontaneous breathing hold a distorted airway open. An induction drug removes both. Topical anesthesia blocks sensation without that cost, if the dose stays in the order set and the patient is still awake. Over-sedation converts the procedure into apnea without a rescue you believed in.`,
        },
        {
          heading: 'First actions',
          body: `Sit the patient up. Explain the plan. Apply the topical regimen from the order set. Keep oxygen on. Watch for obstruction and vomiting. If the hematoma is expanding and speech is failing, this is a rescue now: call the surgical airway, do not hunt for a sedative dose.`,
        },
        {
          heading: 'The error',
          body: `“Just a little” induction drug so the patient will tolerate the blade. That is rapid sequence without the team, the position, or the rescue.`,
        },
        {
          heading: 'Who to call',
          body: `Call the clinician who performs awake intubation before you start if you do not do it. Call surgery or otolaryngology when the neck itself is the disease.`,
        },
      ],
      caseStem:
        'A patient with a neck hematoma is short of breath and still speaking in sentences. A colleague suggests a small dose of propofol “so they tolerate the laryngoscope,” then succinylcholine if the view is poor.',
      caseMove:
        'Stop. Propofol that removes breathing is induction. If the neck is the problem and the patient is still cooperating, keep them breathing, use the topical order set, and have the person who can open the neck in the room. If they stop talking, declare the rescue. Do not discover that during apnea.',
      questions: [
        {
          prompt: 'Which patient is the awake-intubation problem?',
          choices: [
            'Distorted anatomy, a neck you may not rescue, or a physiology that will not tolerate apnea, in a patient who can still cooperate.',
            'A routine airway after a full preoxygenation, in a patient who will tolerate a brief apnea.',
            'A patient who is already apneic and not protecting the airway.',
            'Any anxious patient with a normal exam.',
          ],
          answer: 'A',
          why: 'The indication is that apnea is more dangerous than a cooperative awake look. Anxiety alone is not the indication, and an already apneic patient cannot do this technique.',
        },
        {
          prompt: 'Enough sedative is given that the patient stops following commands. What has happened?',
          choices: [
            'The technique has become an apnea. That is the outcome the awake plan was avoiding.',
            'Topical preparation is now complete.',
            'The awake technique is succeeding.',
            'The rescue plan can be put away.',
          ],
          answer: 'A',
          why: 'Cooperation and spontaneous breathing were the safety. Sedation that removes them is induction.',
        },
        {
          prompt: 'When do you abort an awake look?',
          choices: [
            'Vomiting, total obstruction, or a patient who can no longer cooperate.',
            'The moment the first view is imperfect, while the patient is still breathing and cooperative.',
            'Only after three identical looks under apnea.',
            'When the topical drug has been drawn up.',
          ],
          answer: 'A',
          why: 'Those are the points where the awake plan has failed. An imperfect view in a breathing, cooperative patient is a reason to adjust, not a reason to induce.',
        },
      ],
      pearls: [
        'Say awake only if the patient is breathing and following commands.',
        'The order set sets the topical milligrams.',
        'The rescue kit is open before the scope goes in.',
      ],
      pitfalls: [
        'Calling a sedated apnea an awake intubation.',
        'Starting without a plan for vomiting or obstruction.',
        'Using a slow technique on a patient who is already obstructed.',
      ],
      related: [
        { href: '/topics/airway-management/the-difficult-airway', label: 'The difficult airway' },
        { href: '/topics/airway-management/airway-assessment', label: 'Airway assessment' },
        { href: '/topics/airway-management/rapid-sequence-intubation-and-medications', label: 'Rapid sequence drugs' },
      ],
    },
  ),
  teachingLesson(
    'supraglottic-rescue',
    'Supraglottic rescue',
    'Oxygenate above the cords when the tube has failed and the larynx is open.',
    10,
    {
      bedside:
        'After failed intubation, oxygenate. A second-generation supraglottic device is the Difficult Airway Society Plan B, with a maximum of three attempts. It cannot bypass an obstruction below the larynx.',
      rounds:
        '“Failed intubation is declared. Second-generation supraglottic device, attempt one of three. Chest rise and a carbon dioxide waveform are the confirmation. This is a bridge. The neck kit stays open.”',
      mechanism:
        'The device sits above the glottis and ventilates if the path into the trachea is open. A second-generation device adds a channel that vents the stomach. That does not make it a definitive airway. If the obstruction is in the trachea, nothing seated in the pharynx will move gas. Repeated intubation attempts before this step make the device less likely to seat.',
      algorithm: [
        'Declare failed intubation after the attempt limit. Do not spend the remaining apnea on an unchanged look.',
        'Place a second-generation supraglottic device. Change the device or the size if the first one fails. Maximum three attempts.',
        'Confirm ventilation with chest rise and a waveform. Ease of insertion is not ventilation.',
        'If it will not ventilate, say so and move to the neck.',
        'A working device is a bridge. The patient still needs a tube or a surgical airway, and someone stays.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Two or three failed laryngoscopies, a falling saturation, and a larynx you believe is open. Stridor from a subglottic tumor, a foreign body below the cords, or an obstructed trachea will not be solved here.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Gas goes from the device through the glottis. Gastric venting reduces insufflation. It does not protect against aspiration the way a cuffed tracheal tube does. A device that is ventilating has bought time. It has not finished the airway.`,
        },
        {
          heading: 'First actions',
          body: `Pick the size printed on the package you trained with. Seat it, inflate to the volume printed on that package, and look at the chest and the waveform.`,
        },
        {
          heading: 'The error',
          body: `A third identical laryngoscopy while a supraglottic device sits unopened. Or leaving the room because the device went in easily and nobody checked for carbon dioxide.`,
        },
        {
          heading: 'Who to call',
          body: `Call the surgical airway person when the device is the plan, not after it has already failed. Call anesthesiology if a definitive tube has to be placed through or around the device.`,
        },
      ],
      caseStem:
        'Two laryngoscopies have failed. The saturation is 88%. The neck landmarks were easy. A third look with the same blade is requested. The supraglottic device is still in the wrapper.',
      caseMove:
        'Stop the identical attempts if you are at the limit, or make the one remaining attempt a real change and then stop. Open the second-generation device and ventilate. If the chest does not rise, go to the neck you already marked.',
      questions: [
        {
          prompt: 'When will a perfectly seated supraglottic device fail to ventilate?',
          choices: [
            'When the obstruction is below the larynx.',
            'When the stomach is empty.',
            'Whenever a neuromuscular blocker has been given.',
            'Only if the patient is awake.',
          ],
          answer: 'A',
          why: 'The device ventilates through an open glottis. Tracheal obstruction is beyond it.',
        },
        {
          prompt: 'What is the Plan B attempt limit in the 2015 guidelines?',
          choices: [
            'A second-generation device is recommended. Change device or size. Maximum three attempts.',
            'One attempt, then immediate removal and a sixth laryngoscopy.',
            'Unlimited attempts until the abdomen distends.',
            'Three intubation attempts through the device before any oxygenation.',
          ],
          answer: 'A',
          why: 'Plan B is oxygenation. Three supraglottic attempts is the limit, then failed ventilation is declared.',
        },
        {
          prompt: 'The device is in and the chest rises with a waveform. What is true?',
          choices: [
            'You have a bridge. The patient still needs a definitive airway, and the neck kit stays available.',
            'The airway is finished and everyone may leave.',
            'The waveform means the device is below the cords.',
            'Neuromuscular blockade should be reversed and the patient left apneic.',
          ],
          answer: 'A',
          why: 'Oxygenation bought time. A supraglottic device is not the completed tracheal airway.',
        },
      ],
      pearls: [
        'Second generation, because the stomach has to go somewhere.',
        'Chest rise and a waveform, or it is not working.',
        'Three attempts, then the neck if there is still no oxygen.',
      ],
      pitfalls: [
        'Using it for a subglottic obstruction.',
        'Calling insertion a success.',
        'Another low-yield laryngoscopy while the saturation falls.',
      ],
      related: [
        { href: '/topics/airway-management/the-difficult-airway', label: 'The difficult airway' },
        { href: '/topics/airway-management/front-of-neck-access', label: 'Front-of-neck access' },
        { href: '/topics/airway-management/the-minute-after-the-tube', label: 'The minute after the tube' },
      ],
    },
  ),
  teachingLesson(
    'front-of-neck-access',
    'Front-of-neck access',
    'Cannot intubate, cannot oxygenate. Scalpel, bougie, and a 6.0 cuffed tube.',
    11,
    {
      bedside:
        'Say “cannot intubate, cannot oxygenate” so the room changes jobs. Then do the scalpel-bougie-tube sequence. Another look is not a treatment.',
      rounds:
        '“Cannot intubate, cannot oxygenate. Number 10 blade, a broad blade with the same width as the tracheal tube, coudé bougie, cuffed 6.0 tube. Transverse stab through the membrane, blade turned through 90 degrees with the sharp edge caudally, bougie along the blade, lubricated tube railroaded. If I cannot feel the membrane: 8 to 10 cm midline vertical skin incision, caudad to cephalad, then fingers of both hands, then the same stab.”',
      mechanism:
        'When the mouth will not take a tube and the lungs are not receiving oxygen, the remaining path is through the cricothyroid membrane. Delay is ongoing apnea. A single rehearsed sequence beats a debate. The 2015 guideline specifies the equipment so the tube that is passed is one that fits the opening you made.',
      algorithm: [
        'Declare cannot intubate, cannot oxygenate. Stop laryngoscopy.',
        'Equipment: a scalpel with a number 10 blade; a broad blade with the same width as the tracheal tube is essential; a bougie with a coudé (angled) tip; and a cuffed tracheal tube of 6.0 mm.',
        'If the membrane is palpable: transverse stab incision, turn the blade through 90 degrees with the sharp edge caudally, slide the coudé tip of the bougie along the blade into the trachea, railroad a lubricated 6.0 mm cuffed tube, ventilate, inflate the cuff, and confirm position with capnography.',
        'If the membrane is not palpable: an 8 to 10 cm midline vertical skin incision, caudad to cephalad, blunt dissection with the fingers of both hands, identify and stabilize the larynx, then the palpable-membrane sequence.',
        'Advance the bougie gently up to 10 to 15 cm. The hold-up sign may signal passage of the bougie as far as small bronchi, but it is associated with airway perforation and trauma, especially with single-use bougies. Forces as little as 0.8 N can cause airway trauma.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Failed intubation and failed oxygenation. The saturation is falling or gone. Mask and supraglottic attempts have already hit their limits, or the patient is arresting and the mouth is not an option.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Oxygen delivery is zero while the team stays at the mouth. The cricothyroid membrane is the thinnest anterior path into the airway. An impalpable membrane means the skin incision has to come first so the larynx can be found with fingers. A cannula technique that the team has not mastered is how this step fails. The guideline’s default is the scalpel.`,
        },
        {
          heading: 'First actions',
          body: `One person incises. One person hands the bougie and the 6.0 tube. One person watches the time. The laryngeal handshake identifies the membrane if it was not marked. After the tube is in, ventilate and confirm with waveform capnography before anyone celebrates.`,
        },
        {
          heading: 'The error',
          body: `A further laryngoscopy. An improvised tube size. A bougie pushed to a hold-up in a small bronchus. The hold-up sign may signal passage as far as small bronchi, and it is associated with airway perforation and trauma, especially with single-use bougies. Forces as little as 0.8 N can cause airway trauma.`,
        },
        {
          heading: 'Who to call',
          body: `Call the surgeon and the otolaryngologist as you start, not as a substitute for starting. The person already trained in this sequence does the procedure. Everyone else gets equipment and stops the mouth attempts.`,
        },
      ],
      caseStem:
        'Mask ventilation has failed. Three supraglottic attempts have failed. There is no waveform. A colleague asks for one more video look “now that the neck is prepped.” The membrane was marked and is palpable.',
      caseMove:
        'No further laryngoscopy. Transverse stab with a number 10 blade, turn it, advance the bougie gently up to 10 to 15 cm, cuffed 6.0 tube, cuff up, capnography. Call surgery while that happens.',
      questions: [
        {
          prompt: 'What equipment does the 2015 scalpel technique specify?',
          choices: [
            'A number 10 blade with the same width as the tracheal tube, a coudé bougie, and a cuffed 6.0 mm tracheal tube.',
            'A 14-gauge needle and a 7.5 tube only.',
            'Whatever tube is open, pushed through uncut skin.',
            'A bougie alone, with no incision.',
          ],
          answer: 'A',
          why: 'The guideline specifies a scalpel with a number 10 blade; a broad blade with the same width as the tracheal tube is essential; a bougie with a coudé tip; and a cuffed 6.0 mm tube.',
        },
        {
          prompt: 'The membrane cannot be felt. What incision comes first?',
          choices: [
            'An 8 to 10 cm midline vertical skin incision, caudad to cephalad, then blunt dissection, then the stab through the membrane.',
            'A 2 cm horizontal incision at the sternal notch, then a video look.',
            'No incision. Keep ventilating the mouth.',
            'A vertical incision of 2 cm, then stop if blood appears.',
          ],
          answer: 'A',
          why: 'An impalpable cricothyroid membrane gets an 8 to 10 cm midline vertical skin incision, caudad to cephalad. Then the palpable technique continues.',
        },
        {
          prompt: 'How far is the bougie advanced, and how is the tube confirmed?',
          choices: [
            'Gently, up to 10 to 15 cm. Confirm with waveform capnography after the cuff is up.',
            'Until a hard hold-up is felt, then assume success without carbon dioxide.',
            '1 cm, then a chest film before any ventilation.',
            'Confirmation is chest rise alone. Capnography is optional in this setting.',
          ],
          answer: 'A',
          why: 'Advance the bougie gently up to 10 to 15 cm. The hold-up sign is associated with airway perforation and trauma, especially with single-use bougies. Forces as little as 0.8 N can cause airway trauma. Confirm position with capnography.',
        },
      ],
      pearls: [
        'Say the words out loud so laryngoscopy stops.',
        '6.0 cuffed tube. Do not improvise a larger one in the incision.',
        'Waveform after the cuff, the same standard as an oral tube.',
      ],
      pitfalls: [
        'One more look while the neck is ready.',
        'A hard bougie hold-up.',
        'A cannula technique nobody has rehearsed, substituted for the scalpel at the last second.',
      ],
      related: [
        { href: '/topics/airway-management/the-difficult-airway', label: 'The difficult airway' },
        { href: '/topics/airway-management/airway-assessment', label: 'Airway assessment' },
        { href: '/topics/airway-management/the-minute-after-the-tube', label: 'The minute after the tube' },
      ],
    },
  ),
  teachingLesson(
    'the-soiled-airway',
    'The soiled airway',
    'Blood or vomit fills the view. Suction first. PREOXI did not study this patient.',
    12,
    {
      bedside:
        'You cannot intubate what you cannot see. Suction the hypopharynx before the blade settles in blood or vomit. Noninvasive ventilation for preoxygenation was not studied in vomiting, hematemesis, hemoptysis, or epistaxis.',
      rounds:
        '“Hematemesis. Two suction catheters, the big one in the mouth before the blade. Video only if the lens stays clear. Direct blade and a bougie are out. No noninvasive ventilation as a PREOXI copy. Head up if the pressure allows. If we cannot see and we cannot oxygenate, the neck is the plan.”',
      mechanism:
        'Fluid follows gravity into the larynx you are trying to see. A camera lens coats and goes dark. A continuous suction catheter in the esophagus or the hypopharynx keeps the next wave out of the view while a second catheter clears what is already there. Positive pressure from a mask can push gastric contents toward the larynx. That is why a trial that excluded these patients is not the preoxygenation plan.',
      algorithm: [
        'Two working suctions before drugs. The large-bore catheter goes where the fluid is.',
        'Preoxygenate without pretending PREOXI applies. Sit the patient up if the blood pressure allows. The order set sets any nasal-cannula flow used during apnea.',
        'Suction, then look. Do not park the lens in the pool.',
        'If the video lens soils, switch to a direct look or a different operator. Do not wipe and repeat the same failure while the saturation falls.',
        'If you cannot see and you cannot oxygenate, stop and open the neck. A supraglottic device will not seal in an ongoing flood.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Hematemesis, hemoptysis, epistaxis, or vomiting in a patient who is about to lose the airway. PREOXI excluded 389 screened patients (8.5%) for vomiting, hematemesis, hemoptysis, or epistaxis.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The pharynx is a basin. Induction removes the cough and the tone that were keeping fluid out of the trachea. A soiled lens removes the DEVICE advantage, because that advantage was a view. Aspiration is the disease you are trying not to worsen, which is why unnecessary positive-pressure breaths before the cuff is up are not the default.`,
        },
        {
          heading: 'First actions',
          body: `Turn the patient if they are vomiting and still breathing, so the mouth drains. Get both suctions. Induce only when the team and the suction are ready, unless the patient has already stopped protecting the airway. After the cuff is up, suction through the tube before you recruit the lung.`,
        },
        {
          heading: 'The error',
          body: `Copying the PREOXI noninvasive-ventilation instructions onto active hematemesis. Or a video laryngoscope used as a scoop in a pool of blood.`,
        },
        {
          heading: 'Who to call',
          body: `Call gastroenterology or the service that will stop the bleeding, and call the airway team, as soon as the blood is the reason for the tube. Call surgery early if the neck may be the only remaining view.`,
        },
      ],
      caseStem:
        'A patient is vomiting blood and is tiring. A colleague starts noninvasive ventilation at the PREOXI pressures because “the trial was positive,” then reaches for a video laryngoscope with one suction catheter still in the wrapper.',
      caseMove:
        'Stop the trial copy. Those patients were excluded. Sit the patient up if the pressure allows, open both suctions, and look only after the hypopharynx is being cleared. If the lens dies, change the plan. If oxygen fails, open the neck.',
      questions: [
        {
          prompt: 'Why is PREOXI not the preoxygenation plan for active hematemesis?',
          choices: [
            'Patients with vomiting, hematemesis, hemoptysis, or epistaxis were excluded. The result does not inform this patient.',
            'The trial required hematemesis for enrollment.',
            'Noninvasive ventilation is labeled only for bleeding.',
            'An oxygen mask is contraindicated whenever blood is present, so the trial pressures are mandatory.',
          ],
          answer: 'A',
          why: '389 screened patients (8.5%) were excluded for vomiting, hematemesis, hemoptysis, or epistaxis. The trial result does not inform them.',
        },
        {
          prompt: 'The video lens is coated with blood on the first look. What changes?',
          choices: [
            'Suction, then a direct blade or a different plan. Do not repeat the coated lens.',
            'Push the lens deeper into the blood so the camera self-clears.',
            'Turn off suction so the view is quieter.',
            'Declare success because the tube is somewhere in the mouth.',
          ],
          answer: 'A',
          why: 'A soiled lens is not a video intubation. Clear the fluid or change the device.',
        },
        {
          prompt: 'When does a supraglottic device fail as rescue in this setting?',
          choices: [
            'When blood or vomit is still flooding the larynx, so the device cannot seal and ventilate.',
            'Whenever any suction catheter is in the room.',
            'Only after the cuff of a tracheal tube is already up.',
            'It never fails if it is second generation.',
          ],
          answer: 'A',
          why: 'Plan B needs an open glottis and a seal. An ongoing flood removes both. The neck is the exit when oxygen is not moving.',
        },
      ],
      pearls: [
        'Two suctions, turned on, before the drug.',
        'Suction, then look.',
        'Cuff up, then suction the tube, before a big recruitment breath.',
      ],
      pitfalls: [
        'PREOXI pressures during active vomiting.',
        'A camera used as a scoop.',
        'A supraglottic device in a lake of blood, called a rescue.',
      ],
      related: [
        { href: '/topics/airway-management/preoxygenation-and-apneic-oxygenation', label: 'Preoxygenation' },
        { href: '/topics/airway-management/equipment-selection-video-vs-direct-laryngoscopy', label: 'Video vs direct' },
        { href: '/topics/airway-management/front-of-neck-access', label: 'Front-of-neck access' },
      ],
    },
  ),
  teachingLesson(
    'the-minute-after-the-tube',
    'The minute after the tube',
    'A waveform, or the tube is not in. Then depth, then the blood pressure.',
    13,
    {
      bedside:
        'Continuous waveform capnography, in addition to clinical assessment, confirms the tube. The 2010 American Heart Association ACLS recommendation is Class I, LOE A. A flat waveform means the lungs are not being ventilated. Fix that before you treat the ventilator or the blood pressure.',
      rounds:
        '“Waveform is present and persistent. Chest rise is symmetric. We are not calling it done on a fogged tube. Pressure dipped after induction. The vasopressor rate stays on the order set. Carbon dioxide is high because they were acidemic. We ventilate. We do not extubate for a number.”',
      mechanism:
        'Exhaled carbon dioxide comes from lung that is being ventilated and perfused. A persistent waveform means gas is going in and out of a perfused lung. A flat capnograph trace indicates lack of ventilation of the lungs: the tube is either not in the trachea or the airway is completely obstructed. In cardiac arrest, chest compressions still lead to an attenuated but visible expired carbon dioxide trace. A tube in the right main bronchus still makes carbon dioxide and leaves one chest silent.',
      algorithm: [
        'Look at the waveform as the first breaths go in. Continuous waveform capnography is recommended in addition to clinical assessment as the most reliable method of confirming and monitoring correct placement of an endotracheal tube (Class I, LOE A).',
        'A flat trace: the tube is not in the trachea or the airway is completely obstructed. Remove it or clear it. Do not wait for a chest film.',
        'A waveform with a silent left chest: pull the tube back. That is right mainstem until proven otherwise.',
        'Then the blood pressure. Induction and positive pressure drop it. The order set sets the vasopressor rate.',
        'Suction the tube if the airway was soiled. Set the ventilator for the disease. A high carbon dioxide in a patient who was compensating is a reason to ventilate, not a reason to pull the tube.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `The cuff just went up. The room is loud. Someone says the tube is in because they saw it pass. The monitor has not been looked at. Or the waveform is there and the pressure is not.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Seeing the tube pass the cords is not monitoring. Providers should observe a persistent capnographic waveform with ventilation to confirm and monitor endotracheal tube placement in the field, in the transport vehicle, on arrival at the hospital, and after any patient transfer. Even when the tube is seen to pass through the vocal cords and position is verified by chest expansion and auscultation, additional confirmation is required. AARC’s 2011 capnography guideline states the same confirmation recommendation at strength 1A. NAP4: a flat capnograph was missed in cardiac arrest, where CPR still leads to an attenuated but visible expired carbon dioxide trace.`,
        },
        {
          heading: 'First actions',
          body: `Call out “waveform” or “no waveform.” If there is none, take the tube out and oxygenate by mask or by the neck plan you were already in. If the waveform is present, listen to both chests and look at the pressure. Secure the tube. Order the film to check depth, not to decide whether a flat trace is esophageal.`,
        },
        {
          heading: 'The error',
          body: `Trusting mist in the tube, or a chest film that has not been done, while the waveform is flat. Or pulling a correctly placed tube because the carbon dioxide is high in a patient who was acidemic.`,
        },
        {
          heading: 'Who to call',
          body: `Call the airway team back if the waveform is flat and the next attempt is not obviously yours to take. Call for help with shock if the pressure stays down after the tube is confirmed. The ventilator plan lives with the respiratory failure team once the tube is in the trachea.`,
        },
      ],
      caseStem:
        'The tube was seen to pass the cords. The capnography line is flat. Chest compressions have just started for a pressure that disappeared. A colleague says arrest explains a flat line and wants a blood gas before anyone moves the tube.',
      caseMove:
        'A flat line is not explained by compressions. NAP4: CPR leads to an attenuated but visible expired carbon dioxide trace if the tube is ventilating the lungs. A flat trace means the tube is not in the trachea or the airway is completely obstructed. Take the tube out or prove it is obstructed, and oxygenate. Do not wait for a gas.',
      questions: [
        {
          prompt: 'What is the American Heart Association recommendation for confirming the tube?',
          choices: [
            'Continuous waveform capnography in addition to clinical assessment, as the most reliable method (Class I, LOE A).',
            'A chest film alone, Class III.',
            'Mist in the tube, Class I, LOE A.',
            'Capnography is optional if the operator saw the cords. No class was given because seeing the cords replaces it.',
          ],
          answer: 'A',
          why: 'The 2010 ACLS recommendation is Class I, LOE A: continuous waveform capnography in addition to clinical assessment as the most reliable method of confirming and monitoring correct placement. Even when the tube is seen to pass through the vocal cords and position is verified by chest expansion and auscultation, additional confirmation is required. Observe a persistent waveform in the field, in the transport vehicle, on arrival, and after any patient transfer.',
        },
        {
          prompt: 'The waveform is flat during chest compressions. What does that mean?',
          choices: [
            'The tube is not ventilating the lungs. CPR should still produce an attenuated but visible expired carbon dioxide trace if the tube is tracheal. Treat a flat trace as esophageal or completely obstructed.',
            'Arrest always flattens the capnograph, so leave the tube.',
            'The tube is in the right main bronchus.',
            'The finding is expected for the first 10 minutes and needs no action.',
          ],
          answer: 'A',
          why: 'NAP4: a flat capnograph indicates lack of ventilation of the lungs. The tube is not in the trachea or the airway is completely obstructed. CPR still leads to an attenuated but visible expired carbon dioxide trace.',
        },
        {
          prompt: 'There is a waveform and the left chest is silent. What is the move?',
          choices: [
            'Pull the tube back. Right mainstem intubation still produces carbon dioxide.',
            'Remove the tube and start front-of-neck access.',
            'Ignore it. Silence on one side with a waveform is esophageal.',
            'Add positive end-expiratory pressure until the left chest inflates, without moving the tube.',
          ],
          answer: 'A',
          why: 'A present waveform means the tube is ventilating perfused lung. Unilateral silence is depth, almost always the right main bronchus, until the tube is withdrawn and the exam changes.',
        },
      ],
      pearls: [
        'Waveform first. Film second. The film checks depth.',
        'Look again after every transfer.',
        'A high carbon dioxide after a correct tube is a ventilation problem.',
      ],
      pitfalls: [
        'Mist, chest rise, or memory of the cords as the only confirmation.',
        'Leaving a flat trace in place because the patient is arresting.',
        'Extubating a tracheal tube because the carbon dioxide number is ugly.',
      ],
      related: [
        { href: '/topics/airway-management/anatomy-and-physiology-of-the-airway', label: 'Anatomy and physiology' },
        { href: '/topics/airway-management/the-physiologically-difficult-airway', label: 'Physiologically difficult airway' },
        { href: '/topics/respiratory-failure', label: 'Respiratory failure' },
      ],
    },
  ),
  teachingLesson(
    'tracheostomy-and-laryngectomy',
    'Tracheostomy and laryngectomy',
    'A stoma is not one disease. A laryngectomy has no connection from the mouth to the lungs.',
    14,
    {
      bedside:
        'Ask what operation this was. A tracheostomy may still have a path from the mouth to the lungs. A laryngectomy does not. Oxygen and a tube go into the stoma only after a laryngectomy. Bagging the face does nothing.',
      rounds:
        '“Laryngectomy, not a tracheostomy. The mouth is a blind end. Mask on the face is off. Oxygen is on the stoma. The tube that was in the stoma is being cleared, not replaced with a guess. ENT is on the way. We are not intubating from the mouth.”',
      mechanism:
        'A tracheostomy is an opening into the trachea with the larynx still in continuity, unless something else has happened. Air can move through the stoma and, if the cuff is down or the tube is out, through the mouth. A laryngectomy removes that continuity. The mouth and the nose end in a blind pouch. All ventilation is through the neck. Forcing a mask onto the face of a laryngectomy patient ventilates the stomach and the pouch, not the lungs.',
      algorithm: [
        'Look at the wristband, the chart, and the neck. Say tracheostomy or laryngectomy out loud before any oxygen device goes on.',
        'Laryngectomy: oxygen on the stoma. Do not cover the stoma and do not ventilate the face. Intubation, if needed, is into the stoma.',
        'Tracheostomy, patient in distress: remove the inner cannula and pass a suction catheter. Apply oxygen to the face and the stoma while you work, because the upper airway may still connect.',
        'Use the tube that is already in, or the size written on the bedside card by the surgical team. Do not force a new size into a tract that was placed today.',
        'A recently placed tracheostomy that has come out is a surgical airway problem. Do not blind-force a tube into a tract that is hours old. Oxygenate from the mouth if the upper airway is patent, and call the team that placed it.',
      ],
      table: {
        caption: 'Where the oxygen goes',
        headers: ['Anatomy', 'Mouth to lungs', 'First oxygen'],
        rows: [
          ['Tracheostomy', 'Often still connected', 'Face and stoma, then clear the tube'],
          ['Laryngectomy', 'No connection', 'Stoma only'],
          ['Fresh tract, tube out', 'Do not assume the hole is mature', 'Upper airway if it is patent, and the surgeon'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A neck that has a stoma, a tube, or both, and a patient who is hypoxic, obstructed, or bleeding. The chart may say “trach” for both operations. That word is not the anatomy.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Obstruction of a tracheostomy tube is often the inner cannula or a plug, which is why it comes out first and why a suction catheter should pass. A mature tract can sometimes accept a replacement tube. An immature tract can end in the mediastinum if you push. A laryngectomy stoma is the only airway. Covering it with a dressing or a face mask is occlusion.`,
        },
        {
          heading: 'First actions',
          body: `Take off anything covering the stoma. Remove the inner cannula and pass a suction catheter. Give oxygen to the face and the stoma if this is a tracheostomy. Give oxygen only to the stoma if this is a laryngectomy. Call otolaryngology or the surgical service while that happens.`,
        },
        {
          heading: 'The error',
          body: `Ventilating the face of a laryngectomy. Orally intubating a laryngectomy. Pushing a large tube into a day-old tracheostomy tract because the saturation is falling and the surgeon is “on the way.”`,
        },
        {
          heading: 'Who to call',
          body: `Call otolaryngology or the service that operates on this stoma as soon as the anatomy is unclear or the tract is fresh. Stay and oxygenate. Do not hand the neck to a phone call.`,
        },
      ],
      caseStem:
        'A patient with a neck stoma is hypoxic. The board says “trach.” There is no tube in the neck. A colleague applies a face mask, occludes the stoma with a gauze to “get a seal,” and asks for a laryngoscope.',
      caseMove:
        'Take the gauze off. Find out whether the larynx is still there. If this is a laryngectomy, the face mask is ventilating the wrong end: oxygen and any tube go in the stoma, and the mouth is not an airway. If it is a tracheostomy and the tract is fresh, oxygenate from above if that path exists and get the surgeon. A guessed tube, forced into a day-old tract, can miss the trachea.',
      questions: [
        {
          prompt: 'A laryngectomy patient is hypoxic. Where does the oxygen go?',
          choices: [
            'Onto the stoma only. The mouth does not connect to the lungs.',
            'Onto the face, with the stoma occluded so the seal is better.',
            'Through an oral endotracheal tube, as in any other adult.',
            'Into the nose, because the larynx was rebuilt to the nasopharynx.',
          ],
          answer: 'A',
          why: 'Laryngectomy divides the airway from the mouth. Occluding the stoma occludes the only airway.',
        },
        {
          prompt: 'A mature tracheostomy tube is blocked and the patient is in distress. What comes out first?',
          choices: [
            'The inner cannula. Then pass a suction catheter. Oxygen can go to the face and the stoma while you do it.',
            'Nothing. Intubate from the mouth and leave the blocked tube in place.',
            'The entire tract, closed with a dressing.',
            'A larger tube, forced in before suction.',
          ],
          answer: 'A',
          why: 'The inner cannula and a mucus plug are the common obstruction. The upper airway may still connect, so oxygen belongs on both openings until the tube is clear.',
        },
        {
          prompt: 'A tracheostomy placed earlier today is on the blanket and the patient is desaturating. What is the plan?',
          choices: [
            'Do not blind-force a tube into a fresh tract. Oxygenate from the mouth if that airway is patent, and call the surgeon who placed it.',
            'Push the largest tube that might fit, because maturity does not matter on day one.',
            'Occlude the stoma and treat the patient as a laryngectomy without checking.',
            'Wait for the morning round before any oxygen.',
          ],
          answer: 'A',
          why: 'An immature tract does not reliably lead to the trachea. Forcing a tube can create a false passage. The team that placed it has to own the replacement.',
        },
      ],
      pearls: [
        'Say the operation before you choose the hole.',
        'Inner cannula out, suction catheter through, before a new tube.',
        'A gauze on a laryngectomy stoma is an occlusion.',
      ],
      pitfalls: [
        'Reading “trach” and assuming the mouth still connects.',
        'A face-mask seal that covers the only airway.',
        'An invented tube size in a fresh tract.',
      ],
      related: [
        { href: '/topics/airway-management/front-of-neck-access', label: 'Front-of-neck access' },
        { href: '/topics/airway-management/the-minute-after-the-tube', label: 'The minute after the tube' },
        { href: '/topics/airway-management/airway-assessment', label: 'Airway assessment' },
      ],
    },
  ),
]
