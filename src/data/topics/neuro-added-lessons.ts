import { teachingLesson } from '../teaching-page'

export const neuroLessonsBeforeMeningitis = [
  teachingLesson(
    'stroke-alerts',
    'Stroke alerts',
    'Last known well, a glucose, and alteplase for the eligible patient. Do not finish the note first.',
    1,
    {
      bedside:
        'Sudden focal deficit is a stroke alert. Record last known well, check glucose, and do an exam you can repeat. Only glucose must be back before alteplase (Class I, LOE B-NR). Eligible patients within 3 hours receive alteplase 0.9 mg/kg, maximum 90 mg, over 60 minutes, with 10 percent as a bolus over 1 minute (Class I, LOE A). The same dose is recommended from 3 to 4.5 hours in selected patients. Blood pressure must be below 185/110 mm Hg before alteplase (Class I, LOE B-NR) and below 180/105 mm Hg for 24 hours after it.',
      rounds:
        '“Stroke alert. Last known well is 70 minutes ago. Glucose is 118. NIHSS is written so we can repeat it. Noncontrast scan shows no hemorrhage. Blood pressure is 170/90, so alteplase 0.9 mg/kg can start. Ten percent is the bolus. Aspirin waits 24 hours. Airway is protected.”',
      mechanism:
        'Ischemic brain dies in a time-dependent way. Alteplase and, for a large-vessel occlusion, thrombectomy restore flow. A low glucose mimics a stroke and is treated as glucose. Blood pressure that is too high raises the chance of hemorrhage after a lytic. Blood pressure that is driven far down in a patient who is not getting reperfusion can extend the infarct. Posterior circulation infarcts can be emergencies with a quiet first scan.',
      algorithm: [
        'Record last known well. Check glucose. Write an exam you can repeat, preferably the NIHSS. Activate the stroke team before the note is finished.',
        'Treat glucose below 60 mg/dL. Only the glucose result must precede alteplase (Class I, LOE B-NR). An electrocardiogram and a troponin should not delay the drug.',
        'If eligible, give alteplase 0.9 mg/kg, maximum 90 mg, over 60 minutes, 10 percent as a bolus over 1 minute. Within 3 hours this is Class I, LOE A. Selected patients from 3 to 4.5 hours receive the same dose. Lower blood pressure below 185/110 mm Hg before the bolus (Class I, LOE B-NR). Keep it below 180/105 mm Hg for 24 hours afterward.',
        'For a large-vessel occlusion, thrombectomy with a stent retriever is recommended when prestroke function was good, the occlusion is the internal carotid or the first segment of the middle cerebral artery, age is at least 18, the NIHSS is at least 6, ASPECTS is at least 6, and the puncture can happen within 6 hours (Class I, LOE A). From 6 to 16 hours, thrombectomy is recommended for selected patients who meet DAWN or DEFUSE 3 eligibility. From 16 to 24 hours, it is reasonable for selected patients who meet DAWN eligibility.',
        'Give aspirin within 24 to 48 hours (Class I, LOE A). After alteplase, delay aspirin about 24 hours. Keep saturation above 94 percent. Do not give oxygen if the patient is not hypoxic. A quiet first scan does not retire a worsening or posterior story.',
      ],
      table: {
        caption: 'Reperfusion clocks',
        headers: ['Situation', 'Drug or procedure', 'Blood pressure'],
        rows: [
          ['Eligible, within 3 hours', 'Alteplase 0.9 mg/kg, max 90 mg (Class I, LOE A)', 'Below 185/110 before, below 180/105 for 24 hours'],
          ['Eligible, 3 to 4.5 hours', 'Same alteplase dose, selected patients', 'Same ceilings'],
          ['Large-vessel occlusion, puncture within 6 hours', 'Thrombectomy when the Class I criteria are all met', 'At or below 185/110 if thrombectomy is planned and no lytic was given'],
          ['No lytic and no thrombectomy, no other emergency', 'Aspirin within 24 to 48 hours', 'Pressure at or below 220/120 is not lowered to prevent dependency'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A sudden speech change, face or arm weakness, vision loss, or ataxia. Last known well is a clock time, including the time the patient was last seen normal if the onset was unwitnessed. Glucose below 60 mg/dL can look the same and is treated first.`,
        },
        {
          heading: 'Pathophysiology',
          body: `An occluded artery starves a core and threatens a penumbra. Minutes change how much tissue a lytic or a retrieval can save. Hemorrhage on the noncontrast scan is the finding that forbids alteplase. A large-vessel occlusion is why the vessel imaging cannot wait behind a finished note.`,
        },
        {
          heading: 'First actions',
          body: `Last known well, glucose, and a repeatable exam. Noncontrast imaging to exclude hemorrhage. Alteplase 0.9 mg/kg, maximum 90 mg, if the patient is eligible, with blood pressure below 185/110 mm Hg first. Call for thrombectomy when the Class I anatomy and clock are met. Protect the airway if bulbar failure or coma is the deficit. Aspirin within 24 to 48 hours, delayed about 24 hours after alteplase.`,
        },
        {
          heading: 'The error',
          body: `Finishing the note before the alert. Waiting on a coagulation panel or a chest radiograph when nothing suggests those results will be abnormal. Lowering a pressure of 170 mm Hg in a patient who is not getting a lytic or a thrombectomy. Giving aspirin in the first day after alteplase. Retiring a posterior story because the first scan is quiet.`,
        },
        {
          heading: 'Who to call',
          body: `The stroke team, immediately. Interventional neurology or neurosurgery when a large-vessel occlusion is the target. Airway help if the patient cannot protect the airway. A falling exam with a new pupil is the herniation sequence, not another dose of alteplase.`,
        },
      ],
      caseStem:
        'A patient has sudden arm weakness and aphasia. Last known well was 80 minutes ago. Glucose has not been checked. Blood pressure is 196/112. The team is completing the admission note and has ordered a routine scan for the morning. No one has called a stroke alert.',
      caseMove:
        'Check glucose, write the NIHSS, and activate the alert now. If the scan shows no hemorrhage and the patient is otherwise eligible, lower the pressure below 185/110 mm Hg and give alteplase 0.9 mg/kg, maximum 90 mg, 10 percent as a bolus. Do not wait on a finished note. Aspirin waits until the next day if alteplase is given.',
      questions: [
        {
          prompt: 'An eligible patient, last known well 90 minutes ago, scan without hemorrhage. The alteplase order is:',
          choices: [
            '0.9 mg/kg, maximum 90 mg, over 60 minutes, with 10 percent as a bolus over 1 minute (Class I, LOE A).',
            'A fixed 50 mg over 3 hours.',
            'Aspirin 325 mg now, and alteplase tomorrow.',
            'No lytic until a coagulation panel returns, with no reason to expect it to be abnormal.',
          ],
          answer: 'A',
          why: 'That is the labeled reperfusion dose within 3 hours. Only glucose must precede it. Aspirin is delayed about 24 hours after alteplase.',
        },
        {
          prompt: 'Blood pressure is 196/112 and the patient is eligible for alteplase. What has to be true before the bolus?',
          choices: [
            'Pressure is lowered below 185/110 mm Hg and can be kept there (Class I, LOE B-NR). After the drug, keep it below 180/105 mm Hg for 24 hours.',
            'Pressure is ignored because ischemia always wants it higher.',
            'Pressure is lowered to 110 mm Hg systolic before any lytic.',
            'Alteplase is given at 196/112 and the pressure is checked the next morning.',
          ],
          answer: 'A',
          why: 'Do not give alteplase if the pressure cannot be held at or below 185/110. The next 24 hours use the lower ceiling.',
        },
        {
          prompt: 'No hemorrhage, a middle-cerebral occlusion, NIHSS 14, ASPECTS 8, prestroke independence, and puncture is possible at 4 hours. Thrombectomy is:',
          choices: [
            'Recommended. Those are the Class I, LOE A criteria for a stent retriever within 6 hours.',
            'Forbidden because alteplase was also possible.',
            'Delayed until 24 hours in every patient.',
            'Replaced by heparin.',
          ],
          answer: 'A',
          why: 'Prestroke mRS 0 to 1, internal-carotid or M1 occlusion, age at least 18, NIHSS at least 6, ASPECTS at least 6, and puncture within 6 hours. Selected later patients need the trial imaging, not a routine delay.',
        },
      ],
      pearls: [
        'Last known well is a time.',
        'Glucose below 60 mg/dL is treated. It is also the one lab that must return before alteplase.',
        'A patient not receiving alteplase or thrombectomy, with pressure at or below 220/120 and no separate reason to treat it, is not helped by acute pressure lowering aimed at preventing death or dependency. Dissection, heart failure, and preeclampsia are separate reasons.',
      ],
      pitfalls: [
        'A morning scan for a deficit that started an hour ago.',
        'Aspirin in the first day after alteplase.',
        'Calling a quiet first scan the end of a posterior or worsening deficit.',
      ],
      related: [
        { href: '/topics/neuro-basics', label: 'Neuro Basics' },
        { href: '/topics/airway-management', label: 'Airway Management' },
        { href: '/topics/neuro-basics/raised-intracranial-pressure', label: 'Raised intracranial pressure' },
      ],
    },
  ),
  teachingLesson(
    'raised-intracranial-pressure',
    'Raised intracranial pressure',
    'Herniation is an airway and a neurosurgical call. Mannitol is for that exam, not a routine drip.',
    2,
    {
      bedside:
        'A falling exam, a new pupil difference, or posturing is herniation until proven otherwise. Call neurosurgery. Protect the airway, raise the head, and treat seizure, fever, and hypotension while they come. In severe traumatic brain injury, treating intracranial pressure above 22 mm Hg is recommended because higher values are associated with higher mortality (Level IIB). The cerebral perfusion pressure target associated with survival is 60 to 70 mm Hg (Level IIB). Mannitol 0.25 to 1 g/kg is the prior-edition dose for raised pressure. The 4th edition lists it as a recommendation that did not meet the current evidence standard. Do not lumbar-puncture this exam.',
      rounds:
        '“Herniation. Neurosurgery is called. Airway is protected, head of the bed is up, and the neck is midline. Systolic pressure is above 90. Mannitol 1 g/kg is in for the pupil. We are not hyperventilating to a PaCO2 of 25. No lumbar puncture.”',
      mechanism:
        'The skull is a fixed box. Added blood, edema, or cerebrospinal fluid shifts the brain. A new pupil and a falling motor exam are that shift. Perfusion pressure is mean arterial pressure minus intracranial pressure, so hypotension injures the brain while you are treating the pressure inside it. Hyperosmolar therapy pulls water. Prolonged hyperventilation to a very low carbon dioxide constricts vessels and can worsen ischemia.',
      algorithm: [
        'Call neurosurgery for a falling exam, a new pupil difference, posturing, or a known mass with a declining exam. Protect the airway if they cannot.',
        'Raise the head of the bed to about 30 degrees with the neck midline. Treat a seizure, a fever, and hypotension. In severe traumatic brain injury, a systolic pressure below 90 mm Hg is the hypotension the mannitol statement says to avoid.',
        'For herniation or progressive deterioration before a monitor is in, mannitol 0.25 to 1 g/kg is the prior Brain Trauma Foundation dose. The 4th edition does not give that dose a current level. Hypertonic saline is the other hyperosmolar option. The concentration and the volume are the order set.',
        'Once severe traumatic brain injury is monitored, treat intracranial pressure above 22 mm Hg (Level IIB). Aim cerebral perfusion pressure at 60 to 70 mm Hg (Level IIB). Do not chase a perfusion pressure above 70 with floods of fluid and vasopressors.',
        'Brief hyperventilation is a temporizing move for active herniation. Prolonged prophylactic hyperventilation to a PaCO2 of 25 mm Hg or less is not recommended (Level IIB). Do not lumbar-puncture a herniation exam.',
      ],
      table: {
        caption: 'Pressure targets in severe traumatic brain injury',
        headers: ['Target', 'Number', 'How the 4th edition ranks it'],
        rows: [
          ['Intracranial pressure', 'Treat above 22 mm Hg', 'Level IIB'],
          ['Cerebral perfusion pressure', '60 to 70 mm Hg', 'Level IIB'],
          ['Mannitol for raised pressure', '0.25 to 1 g/kg', 'Prior edition. Not a current level'],
          ['Prolonged PaCO2 of 25 mm Hg or less', 'Do not use it as prophylaxis', 'Level IIB'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A worsening exam, a newly large pupil, or posturing. Vomiting and a sudden headache can be the start. Fever and a stiff neck can be meningitis, but a herniation exam is not a reason to tap.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Volume in a rigid skull raises pressure and shifts the temporal lobe or the cerebellar tonsils. The third nerve and the brainstem are what the pupil and the breathing pattern are reporting. Carbon dioxide, fever, a seizure, and a blocked jugular vein all raise the pressure you can still change.`,
        },
        {
          heading: 'First actions',
          body: `Neurosurgery and an airway. Head up, neck midline. Correct hypotension. Mannitol 0.25 to 1 g/kg for signs of herniation, knowing that dose is the prior recommendation. Hypertonic saline from the order set if that is the hyperosmolar choice. Treat a seizure with a benzodiazepine. Save deep hyperventilation for the minutes of active herniation.`,
        },
        {
          heading: 'The error',
          body: `A lumbar puncture. Waiting for the surgeon with no airway plan. Driving PaCO2 to 25 mm Hg and leaving it there. Letting the systolic pressure fall below 90 mm Hg while a hyperosmolar drug is running. Treating every headache as a monitor number of 22.`,
        },
        {
          heading: 'Who to call',
          body: `Neurosurgery or the transfer center that can operate. Airway help if the patient is not protecting the airway. Infectious diseases only after the herniation sequence is underway, if fever still needs a meningitis regimen without a needle.`,
        },
      ],
      caseStem:
        'A patient with a known mass is suddenly harder to wake, and one pupil is larger. The team is arranging a lumbar puncture because of a low-grade fever. Neurosurgery has not been called. Blood pressure is 82/50.',
      caseMove:
        'Stop the puncture. Call neurosurgery. Protect the airway, put the head up, and raise the blood pressure so the systolic value is not left below 90. Give mannitol 0.25 to 1 g/kg for the herniation exam. If meningitis is still likely, start the antibiotics without the needle. Do not hyperventilate to a PaCO2 of 25 and leave it there.',
      questions: [
        {
          prompt: 'Severe traumatic brain injury, an intracranial-pressure monitor in place. Which threshold does the 4th edition tell you to treat?',
          choices: [
            'Intracranial pressure above 22 mm Hg (Level IIB), with cerebral perfusion pressure aimed at 60 to 70 mm Hg (Level IIB).',
            'Any pressure above 5 mm Hg.',
            'A perfusion pressure of 90 mm Hg, pushed there with fluid.',
            'No number. Wait for the pupil to blow.',
          ],
          answer: 'A',
          why: 'Those are the Level IIB thresholds. They apply to monitored severe traumatic brain injury, not to every headache.',
        },
        {
          prompt: 'A new dilated pupil and a falling exam, before any monitor is in. Mannitol is:',
          choices: [
            '0.25 to 1 g/kg. That is the prior-edition dose for herniation or progressive deterioration. The 4th edition does not assign it a current level. Keep systolic pressure from falling below 90 mm Hg.',
            'A lumbar puncture to lower the pressure.',
            'Prolonged hyperventilation to a PaCO2 of 20 mm Hg as the only treatment.',
            'Held until the next morning.',
          ],
          answer: 'A',
          why: 'The prior recommendation restricted mannitol, before a monitor, to herniation or progressive deterioration not explained outside the head. The dose range did not meet the 4th-edition evidence standard, so it is not quoted as a current level.',
        },
        {
          prompt: 'The patient is actively herniating. Hyperventilation is:',
          choices: [
            'A brief temporizing measure. Prolonged prophylactic hyperventilation to a PaCO2 of 25 mm Hg or less is not recommended (Level IIB).',
            'The destination, with PaCO2 held at 20 mm Hg for a day.',
            'A substitute for calling neurosurgery.',
            'Required before any airway support.',
          ],
          answer: 'A',
          why: 'Deep, prolonged hyperventilation constricts cerebral vessels. Use a short course for the herniation in front of you, then stop.',
        },
      ],
      pearls: [
        'Hypotension is a second brain injury. Do not trade a lower intracranial pressure for a systolic pressure under 90 mm Hg.',
        'Hypertonic saline concentration is the order set. Do not invent a vial size.',
        'The 22 mm Hg threshold is for severe traumatic brain injury with a monitor.',
      ],
      pitfalls: [
        'A lumbar puncture in a herniation exam.',
        'Leaving PaCO2 at 25 mm Hg after the pupil has come back.',
        'Quoting mannitol 0.25 to 1 g/kg as a 4th-edition level.',
      ],
      related: [
        { href: '/topics/neuro-basics', label: 'Neuro Basics' },
        { href: '/topics/neuro-basics/meningitis-at-the-bedside', label: 'Meningitis at the bedside' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
]

export const neuroLessonsAfterMeningitis = [
  teachingLesson(
    'weakness-and-the-diaphragm',
    'Weakness and the diaphragm',
    'The pump fails before the saturation. Intubate for the trajectory. IVIG or plasma exchange for Guillain-Barré.',
    4,
    {
      bedside:
        'Guillain-Barré, myasthenia, and a high spinal cord injury fail the diaphragm while the saturation is still normal. Follow vital capacity and inspiratory force, and intubate for a falling trajectory. Classic bedside warnings are a vital capacity under about 20 mL/kg and an inspiratory force weaker than about −30 cm H2O. For Guillain-Barré, disease-modifying treatment is intravenous immunoglobulin, usually 0.4 g/kg a day for 5 days, or plasma exchange. Corticosteroids are not that treatment.',
      rounds:
        '“Ascending weakness, shorter sentences, saturation still 97 percent. Vital capacity is falling toward 20 mL/kg. Airway is coming for the trajectory, not for hypoxia. Intravenous immunoglobulin 0.4 g/kg a day for 5 days is the plan. No steroid as the disease-modifying drug. Secretions and the autonomic swings are in the intubation brief.”',
      mechanism:
        'The lung can still oxygenate the blood that reaches it after the bellows have weakened, so saturation falls late. A weak cough fails to clear secretions before the oxygen number moves. Guillain-Barré is an immune attack on peripheral myelin or axon. Immunoglobulin and plasma exchange shorten recovery. Steroids do not. Myasthenia fails at the neuromuscular junction, and several drugs deepen that block.',
      algorithm: [
        'Name the pump: ascending weakness after an infection is Guillain-Barré until proven otherwise. Fatigable weakness with ptosis is myasthenia. A sensory level is spinal cord.',
        'Follow vital capacity and inspiratory force. Intubate for a falling trajectory, bulbar failure, or a weak cough. A vital capacity under about 20 mL/kg and an inspiratory force weaker than about −30 cm H2O are the classic warnings. A single number is not the indication. Do not wait for hypoxia.',
        'Guillain-Barré: intravenous immunoglobulin 0.4 g/kg a day for 5 days, or plasma exchange. Do not use a corticosteroid as the disease-modifying treatment. The order set sets the infusion rate.',
        'Myasthenia crisis: an airway plan first. Immunoglobulin or plasma exchange is the crisis treatment. Stop drugs that deepen the block when you can: aminoglycosides, magnesium, fluoroquinolones, and additional neuromuscular blockers are the common ones. That list is not every drug.',
        'Put secretions and autonomic swings in the airway brief before induction.',
      ],
      table: {
        caption: 'Which weak diaphragm',
        headers: ['Picture', 'Disease-modifying treatment', 'Airway trigger'],
        rows: [
          ['Ascending weakness, areflexia', 'IVIG 0.4 g/kg daily for 5 days, or plasma exchange. Not a steroid', 'Falling vital capacity, weak cough, bulbar failure'],
          ['Fatigable weakness, ptosis', 'IVIG or plasma exchange for crisis. Stop drugs that deepen the block', 'Same trajectory. Saturation is late'],
          ['Sensory level, a spinal shock picture', 'Spine decompression when the lesion is compressive. Not immunoglobulin', 'Same pump failure, plus the spinal precautions'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Shorter sentences, a weak cough, and a saturation that is still normal. Ascending numbness and lost reflexes point to Guillain-Barré. Fatigable eyelids point to myasthenia. A sensory level points to the spinal cord.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Ventilation is a muscle. When the muscle fails, carbon dioxide rises and secretions pool while oxygen saturation is still preserved. Guillain-Barré is immune. Immunoglobulin or plasma exchange removes or blocks the antibody effect. Steroids do not change that course. Myasthenia is a receptor problem, so drugs that block the junction make the crisis worse.`,
        },
        {
          heading: 'First actions',
          body: `Measure vital capacity and inspiratory force, and repeat them. Call for intubation when the trajectory is down, the cough is weak, or the patient is aspirating. Start immunoglobulin 0.4 g/kg a day for 5 days or arrange plasma exchange for Guillain-Barré. Do not wait for the saturation to fall. In myasthenia, review aminoglycosides, magnesium, and fluoroquinolones.`,
        },
        {
          heading: 'The error',
          body: `Waiting for hypoxia. Giving corticosteroids as the treatment for Guillain-Barré. Starting a new aminoglycoside or a magnesium infusion in a myasthenic crisis. Treating a spinal sensory level with immunoglobulin.`,
        },
        {
          heading: 'Who to call',
          body: `Airway help when the sentences are getting shorter. Neurology for immunoglobulin or plasma exchange. Spine surgery the night a sensory level appears. Autonomic swings belong in the intubation brief so induction is not a surprise.`,
        },
      ],
      caseStem:
        'A patient has three days of ascending weakness. Saturation is 97 percent on room air. Sentences are shorter than this morning. Vital capacity has fallen to 15 mL/kg and inspiratory force is −20 cm H2O. A colleague wants to wait for desaturation and start prednisone.',
      caseMove:
        'Call for intubation on the trajectory. Do not wait for hypoxia. Start intravenous immunoglobulin 0.4 g/kg a day for 5 days, or plasma exchange. Prednisone is not the disease-modifying treatment. Tell the airway team about secretions.',
      questions: [
        {
          prompt: 'Vital capacity 15 mL/kg, inspiratory force −20 cm H2O, saturation 97 percent, shorter sentences. The airway decision is:',
          choices: [
            'Intubate for the falling trajectory. Hypoxia is late. About 20 mL/kg and an inspiratory force weaker than about −30 cm H2O are the classic warnings, not a single cutoff.',
            'Wait until saturation falls below 90 percent.',
            'Start oxygen and recheck tomorrow.',
            'A chest radiograph, and no airway call if the film is clear.',
          ],
          answer: 'A',
          why: 'The pump fails before oxygenation. The classic numbers are warnings. The indication is the trajectory, the cough, and bulbar failure.',
        },
        {
          prompt: 'Guillain-Barré, and the patient is getting weaker. Disease-modifying treatment is:',
          choices: [
            'Intravenous immunoglobulin 0.4 g/kg a day for 5 days, or plasma exchange. A corticosteroid is not that treatment.',
            'Prednisone 60 mg as the only disease-modifying drug.',
            'An aminoglycoside.',
            'Observation until the saturation falls.',
          ],
          answer: 'A',
          why: 'Immunoglobulin or plasma exchange is the treatment. Steroids do not replace them. The infusion rate is the order set.',
        },
        {
          prompt: 'Myasthenic crisis. Which drug problem belongs in the first review?',
          choices: [
            'Aminoglycosides, magnesium, and fluoroquinolones can deepen the block. That list is not every drug.',
            'No drug worsens myasthenia.',
            'Start magnesium for a normal level as a routine.',
            'Immunoglobulin is contraindicated, and a steroid is the only crisis treatment.',
          ],
          answer: 'A',
          why: 'Those drugs worsen transmission. Crisis treatment is still an airway plan plus immunoglobulin or plasma exchange.',
        },
      ],
      pearls: [
        'Shorter sentences are a vital-capacity exam you can hear.',
        'The 20 mL/kg and −30 cm H2O figures are classic warnings. Intubate for the trajectory.',
        'Autonomic swings go in the airway brief before induction.',
      ],
      pitfalls: [
        'Waiting for the saturation.',
        'Prednisone as the treatment of Guillain-Barré.',
        'A new aminoglycoside or magnesium infusion in myasthenic crisis.',
      ],
      related: [
        { href: '/topics/neuro-basics', label: 'Neuro Basics' },
        { href: '/topics/respiratory-failure/special-situations-respiratory-failure', label: 'Special populations' },
        { href: '/topics/airway-management/the-physiologically-difficult-airway', label: 'The physiologically difficult airway' },
      ],
    },
  ),
  teachingLesson(
    'devastating-brain-injury',
    'Devastating brain injury',
    'A poor exam after cardiac arrest is not a prognosis. Multimodal assessment waits until at least 72 hours after normothermia.',
    5,
    {
      bedside:
        'In a patient who remains comatose after cardiac arrest, neurologic prognosis is multimodal and is not based on any single finding (Class 1, LOE B-NR). Delay it until a drug effect or a transiently poor early exam is not the explanation (Class 1, LOE B-NR). Performing that multimodal assessment at a minimum of 72 hours after return to normothermia is reasonable (Class 2a, LOE B-NR). Brain death is a separate determination, done by a clinician privileged to do it, using the institutional protocol. Organ donation is a different conversation.',
      rounds:
        '“Six hours after arrest. No corneal reflex, still hypothermic, sedatives on board. We are not offering a prognosis. Fever is being prevented. Seizures will be treated. The multimodal exam is planned for at least 72 hours after return to normothermia. Donation is not part of this sentence.”',
      mechanism:
        'The early brainstem exam is confounded by hypothermia, sedatives, and a brain that has not declared its course. A single absent reflex can recover. Waiting, and using more than one modality, is how patients who can wake are not assigned a poor outcome. Brain death is the irreversible absence of whole-brain function, defined by protocol, after confounders are gone. It is not a gestalt at hour six.',
      algorithm: [
        'Treat the early exam as a baseline. Prevent fever. Treat seizures. Support the circulation. Do not tell the family an outcome from the first hours.',
        'Do not base prognosis on one finding (Class 1, LOE B-NR). Delay until drugs and a transiently poor early exam are not the reason the exam looks bad (Class 1, LOE B-NR).',
        'Multimodal prognostication at a minimum of 72 hours after return to normothermia is reasonable (Class 2a, LOE B-NR). Individual tests may be obtained earlier. They do not become the prognosis by themselves.',
        'If the exam might meet the institutional brain-death standard, remove confounders first: sedatives, paralytics, and hypothermia. The clinician privileged to perform the exam uses the institutional protocol. Do not invent the apnea-test cutoff.',
        'Use plain language for the meeting. Organ donation, if it is discussed, is a separate team and a separate conversation.',
      ],
      table: {
        caption: 'What the early exam is allowed to mean',
        headers: ['Moment', 'What you may say', 'Source'],
        rows: [
          ['First hours, drugs or hypothermia still present', 'This is not a prognosis', 'Class 1, LOE B-NR, delay for confounders'],
          ['One absent reflex', 'Not a prognosis by itself', 'Class 1, LOE B-NR, multimodal'],
          ['At least 72 hours after normothermia', 'A multimodal assessment is reasonable', 'Class 2a, LOE B-NR'],
          ['Protocol exam, confounders cleared', 'The privileged examiner can determine brain death', 'Institutional protocol'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A patient who does not wake after cardiac arrest, or a catastrophic scan with a family asking for a number tonight. Confounders are still in the room: a sedative infusion, a recent paralytic, or a temperature that is not yet normal.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Anoxic injury declares itself over days, not minutes. Drugs and cold suppress the same reflexes the prognosis would use. One test, read early, misclassifies patients who later wake. Several modalities, read after the confounders are gone, are how the error gets smaller.`,
        },
        {
          heading: 'First actions',
          body: `Prevent fever. Treat seizures. Write the exam as a baseline. Tell the family that a neurologic outcome is not a first-day statement. Plan a multimodal assessment no earlier than 72 hours after return to normothermia. If brain death is the question, clear sedatives and hypothermia and call the privileged examiner.`,
        },
        {
          heading: 'The error',
          body: `A prognosis from the first-hour exam. A single absent corneal reflex treated as certainty. Declaring brain death while hypothermic or sedated. Asking about organ donation in the same sentence as a declaration you are not privileged to make.`,
        },
        {
          heading: 'Who to call',
          body: `Neurology for the later multimodal assessment. The privileged examiner only when confounders are cleared and the protocol can be done. The goals-of-care meeting is a separate skill. The organ-donation team speaks for itself.`,
        },
      ],
      caseStem:
        'A few hours after cardiac arrest the patient has no corneal reflexes, is still hypothermic, and is on sedatives. A colleague wants to tell the family the patient is brain dead and, in the same sentence, ask about organ donation.',
      caseMove:
        'Stop. This exam is confounded, and a single finding is not a prognosis (Class 1, LOE B-NR). Prevent fever and treat seizures. Plan multimodal assessment at a minimum of 72 hours after return to normothermia (Class 2a, LOE B-NR). Donation is not part of this conversation.',
      questions: [
        {
          prompt: 'Six hours after arrest the patient is hypothermic, sedated, and has no corneal reflex. The statement to the family is:',
          choices: [
            'A neurologic prognosis now would be premature. Delay until drugs and a transiently poor early exam are not the explanation (Class 1, LOE B-NR).',
            'The patient is brain dead.',
            'One missing reflex is enough to withdraw support tonight.',
            'Fever can be ignored if the heart is stable.',
          ],
          answer: 'A',
          why: 'Hypothermia and sedatives confound the exam. Prognosis is not a first-hour statement, and it is not one finding.',
        },
        {
          prompt: 'When is a multimodal neurologic assessment reasonable?',
          choices: [
            'At a minimum of 72 hours after return to normothermia (Class 2a, LOE B-NR). It is not based on any single finding (Class 1, LOE B-NR).',
            'At 6 hours, using one reflex.',
            'Only after organ donation has been requested.',
            'Never, if the first scan is abnormal.',
          ],
          answer: 'A',
          why: 'Individual tests may be obtained earlier. They do not become the prognosis alone. The reasonable time for the multimodal assessment is at least 72 hours after normothermia.',
        },
        {
          prompt: 'Who determines brain death, and how does donation fit?',
          choices: [
            'A clinician privileged to do it, after confounders are cleared, using the institutional protocol. Donation is a separate conversation.',
            'Any clinician, from memory, during the donation ask.',
            'The family.',
            'The resident, using an apnea cutoff composed at the bedside.',
          ],
          answer: 'A',
          why: 'The determination is a protocol and a privilege. The donation request is a different team and a different sentence.',
        },
      ],
      pearls: [
        'Name the confounders out loud: sedatives, paralytics, and temperature.',
        'One absent reflex is a finding. It is not the prognosis.',
        'Prevent fever and treat seizures while you wait.',
      ],
      pitfalls: [
        'A first-hour prognosis after arrest.',
        'An invented apnea-test number.',
        'Donation asked in the same breath as a declaration.',
      ],
      related: [
        { href: '/topics/neuro-basics', label: 'Neuro Basics' },
        { href: '/topics/goals-of-care', label: 'Goals of Care' },
        { href: '/topics/cardiac-emergencies', label: 'Cardiac Emergencies' },
      ],
    },
  ),
]
