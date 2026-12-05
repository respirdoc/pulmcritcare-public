import { teachingLesson } from '../teaching-page'
import {
  brainMetastases,
  carTToxicity,
  checkpointInhibitorToxicity,
  dicInMalignancy,
  differentiationSyndrome,
  hypercalcemiaOfMalignancy,
  hyperviscositySyndrome,
  malignancyHyponatremia,
  malignantCentralAirwayObstruction,
  malignantPericardialEffusion,
  neutropenicFeverOncologic,
  superiorVenaCavaSyndrome,
} from './onc-emergency-lessons'

export const oncLessons = [
  teachingLesson(
    'tumor-lysis-syndrome',
    'Tumor lysis',
    'High-burden cancer dumps potassium, phosphate, and uric acid. The ECG comes before a binder.',
    1,
    {
      bedside:
        'Burkitt lymphoma, bulky high-grade lymphoma, and ALL or AML with a high white-cell count can lyse before any chemotherapy. The emergency is a widening QRS, or two Cairo-Bishop lab shifts plus kidney failure, an arrhythmia, or a seizure. Read the ECG before you order a potassium binder.',
      rounds:
        '“Burkitt, spontaneous lysis. Potassium is 6.4 and the QRS is wider than this morning. Calcium is for the wide complex, not to chase the low calcium, because phosphate is high. Volume is running. G6PD is pending before rasburicase 0.2 mg/kg over 30 minutes. Nephrology is called because the urine has stopped.”',
      mechanism:
        'Dying cells release potassium, phosphate, and nucleic acids. The nucleic acids become uric acid, which precipitates in the kidney. Calcium falls because it binds the phosphate. That is why a low calcium with a high phosphate and a normal ECG is not treated with calcium: the calcium-phosphate product can precipitate. A wide QRS is a different problem. It is the membrane effect of potassium, and calcium is then the treatment for the rhythm.',
      algorithm: [
        'Get an ECG as soon as potassium is rising or the burden is high. Treat a widening QRS before a binder.',
        'Laboratory tumor lysis, by Cairo-Bishop, is two or more of these from 3 days before through 7 days after cytotoxic therapy: uric acid at least 8 mg/dL, potassium at least 6 mEq/L, phosphorus at least 4.5 mg/dL in adults (at least 6.5 mg/dL in children), or calcium at most 7 mg/dL. A 25 percent change from baseline counts the same way.',
        'Clinical tumor lysis is laboratory tumor lysis plus creatinine at least 1.5 times the upper limit of normal, a cardiac arrhythmia or sudden death, or a seizure.',
        'Give calcium for a wide QRS, another arrhythmia, or symptomatic hypocalcemia (tetany, seizures). Do not give calcium for a low number when phosphate is high and the ECG is stable.',
        'Give isotonic volume. The hourly rate is the local order set, because it changes with heart function.',
        'Rasburicase breaks down uric acid that is already there: 0.2 mg/kg intravenously over 30 minutes, once daily, for up to 5 days. Do not bolus it. It is contraindicated in G6PD deficiency. Draw G6PD first in patients at higher risk, and put the uric-acid tube on ice so the drug does not keep working in the sample. Allopurinol only slows formation of new uric acid. The order set sets the allopurinol milligrams.',
        'Call nephrology for renal replacement when potassium, volume, or the kidney will not turn around with medical treatment.',
      ],
      table: {
        caption: 'Cairo-Bishop laboratory tumor lysis',
        headers: ['Lab', 'Threshold', 'Or this change'],
        rows: [
          ['Uric acid', 'At least 8 mg/dL', '25 percent rise'],
          ['Potassium', 'At least 6 mEq/L', '25 percent rise'],
          ['Phosphorus, adults', 'At least 4.5 mg/dL', '25 percent rise'],
          ['Phosphorus, children', 'At least 6.5 mg/dL', '25 percent rise'],
          ['Calcium', 'At most 7 mg/dL', '25 percent fall'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `The patients are those with a large, treatment-sensitive burden: Burkitt lymphoma, bulky high-grade lymphoma, and ALL or AML with a high circulating count. Lysis can start before the first dose. Watch for a rising potassium, a rising phosphate, a falling calcium, a rising uric acid, oliguria, tetany, a seizure, or a changing ECG.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Cell breakdown floods the blood with potassium, phosphate, and purines. Purines become uric acid. Calcium binds phosphate and the measured calcium falls. Uric acid and calcium-phosphate crystals injure the kidney. The heart fails from potassium, not from the cancer mass itself.`,
        },
        {
          heading: 'First actions',
          body: `ECG first. A widening QRS is treated with calcium for membrane stabilization, then the rest of the hyperkalemia plan, before anyone relies on a binder. If the ECG is stable, do not give calcium to correct a low number while phosphate is high. Start isotonic volume at the order-set rate. If uric acid is high or tumor lysis is already present, give rasburicase 0.2 mg/kg over 30 minutes after G6PD is safe, and ice the uric-acid tube. Use allopurinol when the job is to prevent new uric acid, not to clear a load that is already there.`,
        },
        {
          heading: 'The error',
          body: `Two errors injure people. One is a binder as the only plan for a wide QRS. The other is calcium given to normalize a number when phosphate is high and the patient has no tetany and no arrhythmia. Calcium plus a high phosphate can precipitate.`,
        },
        {
          heading: 'Who to call',
          body: `Call oncology for the cancer treatment and the uric-acid drug, and nephrology when the kidney will not clear a refractory potassium, volume, or acid load.`,
        },
      ],
      caseStem:
        'A patient with new Burkitt lymphoma has not received chemotherapy. Overnight the potassium is 6.6 mEq/L, phosphate is 8 mg/dL, calcium is 6.4 mg/dL, and urine output has fallen. The QRS is wider than the admission tracing. A colleague asks for calcium “to fix the calcium” and a binder as the only potassium plan.',
      caseMove:
        'The wide QRS is the indication for calcium, given for the membrane, not as a campaign to normalize the calcium while phosphate is this high. Do not stop at a binder. Start volume, check G6PD, and give rasburicase 0.2 mg/kg over 30 minutes if G6PD is safe, with the uric-acid sample on ice. Call nephrology because the kidney is already failing.',
      questions: [
        {
          prompt: 'The QRS is widening, calcium is 6.4 mg/dL, and phosphate is 8 mg/dL. What do you do with calcium?',
          choices: [
            'Give calcium for the wide QRS. Do not give more calcium to normalize the number while phosphate is high.',
            'Give no calcium at all, because phosphate is high.',
            'Give calcium until the calcium number is normal, and skip the ECG.',
            'Hold all treatment until a binder has worked.',
          ],
          answer: 'A',
          why: 'An arrhythmia is an indication for calcium. A low number with a high phosphate and a stable ECG is not.',
        },
        {
          prompt: 'Which pair is laboratory tumor lysis by Cairo-Bishop?',
          choices: [
            'Uric acid 9 mg/dL and potassium 6.2 mEq/L within a day of starting chemotherapy.',
            'A single potassium of 5.2 mEq/L.',
            'Calcium 8.5 mg/dL and a normal uric acid.',
            'Fever of 38.3°C with a normal metabolic panel.',
          ],
          answer: 'A',
          why: 'Two threshold labs in the window qualify. One mild potassium, or a fever, does not.',
        },
        {
          prompt: 'How do rasburicase and allopurinol differ here?',
          choices: [
            'Rasburicase breaks down uric acid already present, at 0.2 mg/kg over 30 minutes, and is contraindicated in G6PD deficiency. Allopurinol only slows new uric acid formation.',
            'They are interchangeable, including in G6PD deficiency.',
            'Allopurinol clears uric acid that is already in the blood.',
            'Rasburicase is given as a fast intravenous bolus.',
          ],
          answer: 'A',
          why: 'The labeled rasburicase dose is an infusion, not a bolus, and G6PD deficiency is a contraindication. Allopurinol does not degrade existing uric acid.',
        },
      ],
      pearls: [
        'Spontaneous lysis is real in Burkitt, bulky high-grade lymphoma, and high-count ALL or AML.',
        'Ice the uric-acid tube after rasburicase.',
        'Clinical tumor lysis adds kidney failure, arrhythmia, or seizure to the lab pattern.',
      ],
      pitfalls: [
        'A binder as the only treatment for a widening QRS.',
        'Calcium for a number when phosphate is high and the ECG is stable.',
        'Rasburicase in G6PD deficiency, or a uric-acid level drawn in a warm tube.',
      ],
      related: [
        { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/aki-and-electrolytes/when-to-start-renal-replacement', label: 'Renal replacement' },
        { href: '/topics/oncologic-emergencies/dic-in-malignancy', label: 'DIC in malignancy' },
      ],
    },
  ),
  hypercalcemiaOfMalignancy,
  malignantCentralAirwayObstruction,
  superiorVenaCavaSyndrome,
  teachingLesson(
    'malignant-cord-compression',
    'Cord compression',
    'Back pain and a new deficit. Dexamethasone 16 mg now, and spine the same night.',
    5,
    {
      bedside:
        'New weakness, a sensory level, or a sphincter change in a patient with cancer is malignant spinal cord compression until imaging says otherwise. Give dexamethasone 16 mg as soon as neurologic signs are present, then 16 mg a day while surgery or radiotherapy is arranged. Call spine and radiation oncology the night the exam changes.',
      rounds:
        '“Metastatic cancer, cannot stand, sensory level at the umbilicus. Dexamethasone 16 mg is in now, and 16 mg a day continues until radiation or the operation. MRI of the whole spine is ordered as an emergency. Spine and radiation oncology are on the phone. No lumbar puncture. We are not using a 100 mg load.”',
      mechanism:
        'Tumor or a collapsed vertebra compresses the cord or the cauda equina. Edema adds to the pressure. Function below the level fails: strength, sensation, and sphincter control. Dexamethasone reduces that edema while definitive treatment is arranged. A 100 mg loading dose does not walk people better than a conventional dose and causes more serious harm.',
      algorithm: [
        'Examine for a level, saddle sensation, and sphincter change. Write the strength so the next exam is a comparison.',
        'If neurologic signs are present, give dexamethasone 16 mg by mouth or the intravenous equivalent now. Continue 16 mg daily until surgery or radiotherapy starts, then taper. The order set sets the taper.',
        'Do not use a 100 mg loading dose. It does not improve ambulation over conventional dosing and it causes more serious adverse effects.',
        'Image the whole spine on the emergency pathway. Do not book it for the next afternoon if the patient can no longer walk.',
        'Call spine surgery and radiation oncology the night the deficit is found. Hematology joins the call when the cancer is lymphoma or myeloma.',
        'Do not lumbar-puncture a cord compression workup.',
      ],
      table: {
        caption: 'Steroid for neurologic cord compression',
        headers: ['Choice', 'Dose', 'Why'],
        rows: [
          ['Start', 'Dexamethasone 16 mg now', 'Neurologic signs are already present'],
          ['Until definitive treatment', '16 mg daily', 'Bridge to surgery or radiotherapy'],
          ['100 mg load', 'Do not use', 'No better walking, more serious harm'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Back pain plus a new motor deficit, a sensory level, or a change in bowel or bladder function. Pain alone still needs imaging, but the level, the weak legs, or the sphincter change is the same-night emergency. An unequal pupil and a falling consciousness are a brain emergency, not a cord level.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Compression and edema stop conduction below the block. Deficits that are still incomplete are the ones surgery and radiation can still change. Steroid reduces edema. It does not remove the mass.`,
        },
        {
          heading: 'First actions',
          body: `Write the exam. Give dexamethasone 16 mg now if there are neurologic signs, and plan 16 mg a day until surgery or radiotherapy. Order an emergency MRI of the whole spine. Call spine surgery and radiation oncology before morning. If dexamethasone was started and imaging then rules compression out, stop the steroid.`,
        },
        {
          heading: 'The error',
          body: `Waiting for office hours while the patient can no longer walk, doing a lumbar puncture, or giving a 100 mg dexamethasone load. The high load does not improve the neurologic result and it perforates, infects, and agitates more often.`,
        },
        {
          heading: 'Who to call',
          body: `Call spine surgery and radiation oncology because one of them has to decompress the cord, and call hematology as well when the cancer may be lymphoma or myeloma.`,
        },
      ],
      caseStem:
        'A patient with metastatic breast cancer has had back pain for a week. Tonight they cannot stand, and sensation changes at the waist. A colleague plans an MRI tomorrow afternoon, a 100 mg steroid “to be sure,” and a lumbar puncture for completeness.',
      caseMove:
        'Give dexamethasone 16 mg now and continue 16 mg daily. Cancel the 100 mg load and the lumbar puncture. Move the MRI to the emergency list and call spine and radiation oncology tonight.',
      questions: [
        {
          prompt: 'Neurologic signs of cord compression are present. The steroid start is:',
          choices: [
            'Dexamethasone 16 mg now, then 16 mg daily until surgery or radiotherapy.',
            'Dexamethasone 100 mg, because a bigger load walks better.',
            'No steroid until the clinic opens.',
            'A lumbar puncture, then a decision.',
          ],
          answer: 'A',
          why: 'Sixteen milligrams is the conventional start and the daily dose. A 100 mg load is not better and is more harmful.',
        },
        {
          prompt: 'Why avoid a 100 mg dexamethasone load?',
          choices: [
            'It does not improve walking compared with conventional dosing, and serious adverse effects are more common.',
            'Steroids have no role in cord compression.',
            'The 100 mg dose is required before radiotherapy.',
            'It replaces the call to spine surgery.',
          ],
          answer: 'A',
          why: 'Trials of high versus conventional dexamethasone did not show a neurologic gain for the high load.',
        },
        {
          prompt: 'The patient can no longer stand. When is the spine call?',
          choices: [
            'The night the exam changes, with emergency imaging of the whole spine.',
            'The next afternoon, after a routine MRI slot.',
            'After a lumbar puncture result.',
            'Only if pain has lasted more than a month.',
          ],
          answer: 'A',
          why: 'A new deficit is a same-night surgical and radiation decision.',
        },
      ],
      pearls: [
        'Write the level. The next exam is useless without it.',
        'Sphincter change is part of the emergency, not an afterthought.',
        'Stop dexamethasone if imaging rules compression out.',
      ],
      pitfalls: [
        'An afternoon MRI for a patient who can no longer stand.',
        'A 100 mg loading dose.',
        'A lumbar puncture as part of the cord workup.',
      ],
      related: [
        { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
        { href: '/topics/oncologic-emergencies/brain-metastases', label: 'Brain metastases' },
        { href: '/topics/neuro-basics/weakness-and-the-diaphragm', label: 'Weakness and the diaphragm' },
      ],
    },
  ),
  teachingLesson(
    'leukostasis',
    'Leukostasis',
    'Blasts plus lung or brain symptoms. A routine red-cell transfusion makes the blood thicker.',
    6,
    {
      bedside:
        'Respiratory distress or a new brain deficit in a patient with circulating blasts is leukostasis. In AML this is most often a concern once the white-cell count is above 50 × 10⁹/L, but the diagnosis is the symptoms, not the count. Do not transfuse red cells to a usual hemoglobin number. That raises viscosity. Do not leukapherese acute promyelocytic leukemia.',
      rounds:
        '“New AML, white count 90, hypoxic with infiltrates, and confused. This is leukostasis. No routine red-cell transfusion. Oncology is starting cytoreduction. Apheresis is being asked because the lungs and the brain are involved. If this were APL, we would not leukapherese.”',
      mechanism:
        'A large burden of poorly deformable blasts plugs microvascular flow, especially in the lung and the brain. Whole-blood viscosity rises further when red cells are added. Lymphoid leukemias usually need a higher count before this happens, and chronic lymphocytic leukemia almost never causes true leukostasis. Acute promyelocytic leukemia bleeds; leukapheresis can make that hemorrhage fatal.',
      algorithm: [
        'Name leukostasis when blasts plus new lung findings or a new neurologic deficit are both present. A high count without those symptoms is hyperleukocytosis, not yet leukostasis.',
        'In AML, take symptoms seriously once the white-cell count is above 50 × 10⁹/L. Do not wait for a magic higher number if the lungs or the brain are already involved.',
        'Hold a routine red-cell transfusion. Transfuse red cells for bleeding or for ischemia that will not wait, and say why.',
        'Cytoreduce. Hydroxyurea milligrams are the order set. Leukapheresis is for symptomatic leukostasis. Do not leukapherese APL.',
        'Support oxygen. If the cells are also lysing, treat tumor lysis at the same time.',
        'Call hematology now, and call the apheresis team if gas exchange or the neurologic exam is failing.',
      ],
      table: {
        caption: 'Count versus syndrome',
        headers: ['Picture', 'What it is', 'Transfusion'],
        rows: [
          ['Blasts, dyspnea or confusion', 'Leukostasis', 'No routine red cells'],
          ['High count, no lung or brain findings', 'Hyperleukocytosis', 'Still ask before a routine transfusion'],
          ['APL with a high count', 'Bleeding risk', 'No leukapheresis'],
          ['Bleeding shock', 'Hemorrhage', 'Transfuse for the bleed'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Hypoxemia, new infiltrates, headache, confusion, or a focal deficit in a patient with circulating blasts. AML is the classic setting once the count is above 50 × 10⁹/L. A paraprotein with bleeding or visual change, and no blasts, is hyperviscosity instead.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Blasts are rigid and plug capillaries. The lung and the brain declare it first. Adding red cells increases viscosity. Removing blasts, or stopping their production, restores flow. In APL the same procedure can worsen fatal bleeding.`,
        },
        {
          heading: 'First actions',
          body: `Oxygen. Hold the routine crossmatch. Call hematology for hydroxyurea, and for leukapheresis if the patient is symptomatic and this is not APL. Check potassium, phosphate, uric acid, and the ECG, because lysis often travels with this picture.`,
        },
        {
          heading: 'The error',
          body: `Transfusing red cells to a familiar hemoglobin threshold, or sending an APL patient for leukapheresis. A ban on all transfusion is also wrong if the patient is exsanguinating.`,
        },
        {
          heading: 'Who to call',
          body: `Call hematology and the apheresis service because cytoreduction has to start before the next unit of blood is hung for a number.`,
        },
      ],
      caseStem:
        'A patient with new AML has a white-cell count of 110 × 10⁹/L, new infiltrates, and an oxygen saturation of 88 percent on room air. A crossmatch is ordered because the hemoglobin is 7.1 g/dL. There is no bleeding. Oncology has not been called.',
      caseMove:
        'Call hematology before the transfusion. This is leukostasis. Support oxygen and start cytoreduction. Recheck the plan if the smear is actually APL, and do not leukapherese that disease. Transfuse only if a separate bleeding indication appears.',
      questions: [
        {
          prompt: 'AML, white count 110 × 10⁹/L, hypoxic, hemoglobin 7.1 g/dL, no bleeding. The red-cell order should be:',
          choices: [
            'Held. A routine transfusion raises viscosity. Cytoreduce first.',
            'Given immediately to a usual hemoglobin target.',
            'Given, and leukapheresis cancelled.',
            'Replaced by platelets in every case.',
          ],
          answer: 'A',
          why: 'Symptoms plus blasts are leukostasis. Red cells make the blood thicker. Bleeding would be a different indication.',
        },
        {
          prompt: 'A white count of 80 × 10⁹/L in AML, with clear lungs and a normal neurologic exam, is:',
          choices: [
            'Hyperleukocytosis. It is not yet leukostasis, but it is not ignored.',
            'Automatic leukapheresis.',
            'Proof of chronic lymphocytic leukemia.',
            'A reason for an immediate red-cell transfusion.',
          ],
          answer: 'A',
          why: 'Leukostasis is the lung or brain picture. The count is the risk, not the whole diagnosis.',
        },
        {
          prompt: 'Why is leukapheresis avoided in acute promyelocytic leukemia?',
          choices: [
            'It can precipitate fatal hemorrhage.',
            'APL never has a high white count.',
            'APL blasts do not affect the lungs.',
            'Red-cell transfusion is mandatory first.',
          ],
          answer: 'A',
          why: 'APL is a bleeding disease. Cytoreduction is not leukapheresis.',
        },
      ],
      pearls: [
        'Symptoms make it leukostasis. The count tells you how worried to be.',
        'Say “no routine transfusion” out loud so the crossmatch does not become the plan.',
        'Lysis and leukostasis can be the same night.',
      ],
      pitfalls: [
        'Red cells for a number while blasts are plugging flow.',
        'Leukapheresis for APL.',
        'Treating a paraprotein as if it were blasts.',
      ],
      related: [
        { href: '/topics/oncologic-emergencies', label: 'Oncologic Emergencies' },
        { href: '/topics/oncologic-emergencies/tumor-lysis-syndrome', label: 'Tumor lysis' },
        { href: '/topics/oncologic-emergencies/hyperviscosity-syndrome', label: 'Hyperviscosity syndrome' },
        { href: '/topics/oncologic-emergencies/differentiation-syndrome', label: 'Differentiation syndrome' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
      ],
    },
  ),
  hyperviscositySyndrome,
  malignantPericardialEffusion,
  neutropenicFeverOncologic,
  brainMetastases,
  malignancyHyponatremia,
  checkpointInhibitorToxicity,
  carTToxicity,
  dicInMalignancy,
  differentiationSyndrome,
]
