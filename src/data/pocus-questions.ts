import { q, type MksapQuestion } from './reading-list-questions'

/** 10 MKSAP-style questions per POCUS lecture (keyed by subtopic slug). Adult vignettes only. */
export const pocusQuestions: Record<string, MksapQuestion[]> = {
  'introduction-to-pocus': [
    q(
      'introduction-to-pocus-1',
      "Adult POCUS is best defined as:",
      [
        "Complete delayed radiology US only",
        "Clinician-performed bedside US answering a focused management question",
        "Any CT from bedside",
        "Echo lab only",
        "Research-only imaging"
      ],
      'B',
      "POCUS is clinician-performed, focused, and decision-linked.",
    ),
    q(
      'introduction-to-pocus-2',
      "Primary problem with scanning without a clinical question?",
      [
        "Too much gel",
        "Unfocused acquisition and weak decisions/documentation",
        "POCUS never useful",
        "Presets always perfect",
        "Only radiologists may scan"
      ],
      'B',
      "Question-first scanning is foundational.",
    ),
    q(
      'introduction-to-pocus-3',
      "Major ICU benefit of POCUS?",
      [
        "Eliminates all other imaging forever",
        "Quantitative valves equal to comprehensive echo always",
        "Rapid repeatable bedside answers without transport",
        "No operator dependence",
        "Replaces exam completely"
      ],
      'C',
      "Speed and bedside access are core benefits.",
    ),
    q(
      'introduction-to-pocus-4',
      "Best limitation acknowledgment?",
      [
        "Negative eFAST clears all injury always",
        "Document inadequate windows and escalate appropriately",
        "Ignore large effusion if BP normal once",
        "Call no DVT from one poor segment",
        "Delete contradictory images"
      ],
      'B',
      "Nondiagnostic honesty is required.",
    ),
    q(
      'introduction-to-pocus-5',
      "Before acting on a critical finding, ensure:",
      [
        "Social media consensus",
        "Training/privileging, image adequacy, clinical fit, next step",
        "Single unlabeled still always enough",
        "Avoid documentation",
        "Wait 24h always"
      ],
      'B',
      "Safe practice checklist.",
    ),
    q(
      'introduction-to-pocus-6',
      "Historical driver of clinician US culture?",
      [
        "Cosmetic contouring only",
        "Trauma FAST/eFAST free-fluid detection",
        "Elective research only",
        "Pediatric-only programs in this adult course",
        "Untrained fetal echo"
      ],
      'B',
      "FAST was pivotal.",
    ),
    q(
      'introduction-to-pocus-7',
      "Diffuse B-lines in dyspnea\u2014best framing?",
      [
        "Viral pneumonia only, discharge",
        "Integrate with history/exam/cardiac clues along pathways",
        "Ignore lungs",
        "Unsupervised pericardiocentesis from B-lines",
        "Stop oxygen always"
      ],
      'B',
      "Patterns need integration.",
    ),
    q(
      'introduction-to-pocus-8',
      "Essential documentation includes:",
      [
        "Only serial number",
        "Indication, views/quality, findings, interpretation, limitations, plan",
        "100% sensitivity guarantee",
        "Hide poor windows",
        "Full operative note always"
      ],
      'B',
      "Standard elements.",
    ),
    q(
      'introduction-to-pocus-9',
      "When not to replace comprehensive imaging?",
      [
        "Clear binary question with good images",
        "Need detailed valvular quantification/staging",
        "Needle tip during access",
        "Post-line sliding check",
        "Unstable trauma free fluid screen"
      ],
      'B',
      "Quantification needs complete studies.",
    ),
    q(
      'introduction-to-pocus-10',
      "Why emphasize POCUS in respiratory failure?",
      [
        "Always diagnoses PE alone",
        "Rapid pattern differentiation redirects therapy",
        "Replaces ABG",
        "Removes O2 need",
        "Abdomen only"
      ],
      'B',
      "Lung/cardiac US phenotype failure quickly.",
    ),
  ],
  'ultrasound-physics-for-clinicians': [
    q(
      'ultrasound-physics-for-clinicians-1',
      "12 MHz vs 3 MHz generally means:",
      [
        "Deeper coarser",
        "Shallower finer near-field detail",
        "No change",
        "Color only",
        "Mandatory for deep apex in large adults"
      ],
      'B',
      "High f: resolution up, penetration down.",
    ),
    q(
      'ultrasound-physics-for-clinicians-2',
      "Clean shadow deep to bright GB focus suggests:",
      [
        "Hepatic vein flow",
        "Strong reflector/attenuator e.g. stone",
        "Only low gain",
        "Cancer always",
        "No mismatch"
      ],
      'B',
      "Stones shadow.",
    ),
    q(
      'ultrasound-physics-for-clinicians-3',
      "Enhancement deep to cyst because:",
      [
        "Cyst absorbs more",
        "Fluid attenuates less \u2192 deeper brighter",
        "Gray invert always",
        "Infection proof",
        "Dirty gas identical"
      ],
      'B',
      "Low attenuation path.",
    ),
    q(
      'ultrasound-physics-for-clinicians-4',
      "Spectral Doppler angle rule:",
      [
        "Irrelevant",
        "Max at 90\u00b0",
        "Keep \u226460\u00b0; falls near 90\u00b0",
        "0 dB always",
        "CW for all PIV"
      ],
      'C',
      "cos \u03b8 dependence.",
    ),
    q(
      'ultrasound-physics-for-clinicians-5',
      "ALARA means:",
      [
        "Max output always",
        "As low as reasonably achievable exposure",
        "Never label",
        "Only radiologists set MI",
        "Scan \u226530 min"
      ],
      'B',
      "Minimize exposure.",
    ),
    q(
      'ultrasound-physics-for-clinicians-6',
      "A-lines are:",
      [
        "Cardiac mirror only",
        "Reverberation from pleural line",
        "Edge shadow only",
        "Color alias",
        "ICU electrical only"
      ],
      'B',
      "Horizontal reverberations.",
    ),
    q(
      'ultrasound-physics-for-clinicians-7',
      "Ribs challenge imaging because:",
      [
        "Fluid-filled enhance",
        "Bone reflects/attenuates; use intercostal windows",
        "Raise frequency auto",
        "Kill all artifacts",
        "Linear useless for pleura"
      ],
      'B',
      "Bone barrier.",
    ),
    q(
      'ultrasound-physics-for-clinicians-8',
      "Deep aorta strategy:",
      [
        "Only 15 MHz linear",
        "Lower frequency + depth/focus at aorta",
        "Ocular preset",
        "Gain off",
        "M-mode only"
      ],
      'B',
      "Penetration first.",
    ),
    q(
      'ultrasound-physics-for-clinicians-9',
      "Side-lobe echoes in bladder cause:",
      [
        "True stones always",
        "Spurious debris-like echoes",
        "Cancer proof",
        "No enhancement ever",
        "Mandatory surgery"
      ],
      'B',
      "False intra-luminal echoes.",
    ),
    q(
      'ultrasound-physics-for-clinicians-10',
      "Ocular safety emphasizes:",
      [
        "Max Doppler long",
        "Reduced output/duration + ocular presets",
        "Full abdominal power",
        "Ignore MI",
        "No gel ever"
      ],
      'B',
      "Protect the eye.",
    ),
  ],
  'knobology-mastery': [
    q(
      'knobology-mastery-1',
      "Kidney tiny at top with empty depth below\u2014first fix usually:",
      [
        "Color gain up",
        "Decrease depth appropriately",
        "CW Doppler",
        "Invert L-R",
        "Max output 10 min"
      ],
      'B',
      "Depth positions target.",
    ),
    q(
      'knobology-mastery-2',
      "Bladder filled with gray that vanishes when gain drops:",
      [
        "OR sludge",
        "Over-gain noise",
        "Mandatory hydro",
        "A-lines",
        "Fat pad"
      ],
      'B',
      "Over-gain artifact.",
    ),
    q(
      'knobology-mastery-3',
      "FOCUS preset family:",
      [
        "Ocular",
        "Cardiac",
        "MSK only",
        "Breast",
        "Fetal CW"
      ],
      'B',
      "Cardiac presets.",
    ),
    q(
      'knobology-mastery-4',
      "Huge color box during IJ access:",
      [
        "Faster frames",
        "Slower frames/temporal resolution",
        "No gel needed",
        "Prevents arterial puncture",
        "No compression needed"
      ],
      'B',
      "Large box \u2192 slow FR.",
    ),
    q(
      'knobology-mastery-5',
      "TGC purpose:",
      [
        "Change frequency only",
        "Balance brightness by depth",
        "Auto EF",
        "Sterilize",
        "Bernoulli"
      ],
      'B',
      "Depth gain compensation.",
    ),
    q(
      'knobology-mastery-6',
      "Best QA for LV function:",
      [
        "One still",
        "Labeled cine of view",
        "No images",
        "Hallway verbal only",
        "Home menu shot"
      ],
      'B',
      "Motion needs cine.",
    ),
    q(
      'knobology-mastery-7',
      "Slow vein flow not seen\u2014try:",
      [
        "Max scale, zero gain",
        "Lower scale + careful gain",
        "Abdomen preset + press hard",
        "Ocular MI",
        "Disable B-mode"
      ],
      'B',
      "Slow flow settings.",
    ),
    q(
      'knobology-mastery-8',
      "Focus should be:",
      [
        "Always max depth",
        "At/near ROI",
        "Only skin for deep aorta",
        "Irrelevant",
        "Fixed skin for heart"
      ],
      'B',
      "Near focal zone.",
    ),
    q(
      'knobology-mastery-9',
      "Noncompressible 'vein' with heavy pressure in dry patient\u2014next:",
      [
        "IVC filter now",
        "Lighten pressure, re-identify, graded compression; correlate",
        "Chronic DVT from no color alone",
        "Ignore side",
        "M-mode artery only"
      ],
      'B',
      "Technique artifact.",
    ),
    q(
      'knobology-mastery-10',
      "Presets:",
      [
        "One for eye/heart/abdomen always best",
        "Load processing assumptions; still optimize",
        "Remove depth need",
        "Guarantee accuracy without training",
        "Replace probe choice"
      ],
      'B',
      "Helpful, not magic.",
    ),
  ],
  'probe-selection-handling-ergonomics': [
    q(
      'probe-selection-handling-ergonomics-1',
      "IJ central line guidance probe:",
      [
        "Curvilinear 2 MHz only",
        "High-frequency linear",
        "TEE",
        "Phased 12 MHz abdomen",
        "None if landmarks 'fine'"
      ],
      'B',
      "Superficial linear.",
    ),
    q(
      'probe-selection-handling-ergonomics-2',
      "Adult FAST probe:",
      [
        "Linear only all depths",
        "Curvilinear",
        "Ocular",
        "EBUS",
        "Color pencil only"
      ],
      'B',
      "Curvilinear standard.",
    ),
    q(
      'probe-selection-handling-ergonomics-3',
      "Phased array for heart mainly because:",
      [
        "Highest frequency",
        "Small footprint + penetration between ribs",
        "Cannot image heart",
        "Self-sterilizing",
        "No rib shadow ever"
      ],
      'B',
      "Footprint/penetration.",
    ),
    q(
      'probe-selection-handling-ergonomics-4',
      "L-R orientation error worst when:",
      [
        "Bladder volume only",
        "Unilateral procedure/hydro/DVT reporting",
        "Gel brand",
        "Cine speed",
        "Wiping"
      ],
      'B',
      "Wrong-side harm.",
    ),
    q(
      'probe-selection-handling-ergonomics-5',
      "Anchoring hand improves:",
      [
        "Electrical only",
        "Stability/fine control",
        "Billing",
        "Auto EF",
        "Harmonics mandate"
      ],
      'B',
      "Stability.",
    ),
    q(
      'probe-selection-handling-ergonomics-6',
      "Long aorta indicator typically:",
      [
        "Feet always worldwide",
        "Patient head",
        "Ceiling only",
        "Random",
        "Bedrail"
      ],
      'B',
      "Cephalad longitudinal.",
    ),
    q(
      'probe-selection-handling-ergonomics-7',
      "Heavy pressure on forearm vein:",
      [
        "Larger vein",
        "Collapse/miss target",
        "Forces arterial line",
        "Kills artifact forever",
        "Auto sterile"
      ],
      'B',
      "Collapses vein.",
    ),
    q(
      'probe-selection-handling-ergonomics-8',
      "After open abscess scan, probe:",
      [
        "Pocket dirty",
        "Approved disinfection; cover when indicated",
        "Coffee rinse",
        "Wipe only if muddy",
        "Share unchecked"
      ],
      'B',
      "Infection control.",
    ),
    q(
      'probe-selection-handling-ergonomics-9',
      "Heel-toe helps:",
      [
        "Change MHz",
        "Align beam for Doppler angle",
        "Sterilize",
        "Invert color only",
        "Raise ocular MI"
      ],
      'B',
      "Angle alignment.",
    ),
    q(
      'probe-selection-handling-ergonomics-10',
      "Bed height adjustment reduces:",
      [
        "Gel need",
        "MSK strain; improves control",
        "Boot time",
        "HR auto",
        "Privileges need"
      ],
      'B',
      "Ergonomics.",
    ),
  ],
  'image-acquisition-artifacts': [
    q(
      'image-acquisition-artifacts-1',
      "Suspected stone without shadow\u2014first:",
      [
        "Cholecystectomy",
        "Change window/position; re-optimize; true stones usually shadow/move if not impacted",
        "Ignore GB forever",
        "MRI every pain",
        "Sludge from one overgained still"
      ],
      'B',
      "Challenge findings.",
    ),
    q(
      'image-acquisition-artifacts-2',
      "Dirty upper abdominal shadow often:",
      [
        "Simple cyst",
        "Bowel gas",
        "Effusion",
        "Ocular FB",
        "Normal A-line only"
      ],
      'B',
      "Gas dirty shadow.",
    ),
    q(
      'image-acquisition-artifacts-3',
      "Vertical laser lines from pleura with sliding:",
      [
        "A-lines",
        "B-lines",
        "Barcode stone",
        "Color alias",
        "Skin fold always"
      ],
      'B',
      "B-lines.",
    ),
    q(
      'image-acquisition-artifacts-4',
      "Diaphragm mirror can cause:",
      [
        "PTX always",
        "Apparent structures on wrong side of diaphragm",
        "AAA rupture auto",
        "No rib shadows",
        "Mandatory TEE"
      ],
      'B',
      "Mirror display.",
    ),
    q(
      'image-acquisition-artifacts-5',
      "Edge shadow at GB neck risk:",
      [
        "Portal flow",
        "Mistaken for neck/duct stone",
        "Sliding",
        "Tamponade",
        "DVT"
      ],
      'B',
      "Refraction mimic.",
    ),
    q(
      'image-acquisition-artifacts-6',
      "Why sweep Morison fully?",
      [
        "Shorten machine life",
        "Fluid hides in recesses",
        "Never save sweeps",
        "Replace context",
        "Eliminate FN always"
      ],
      'B',
      "Spatial disease.",
    ),
    q(
      'image-acquisition-artifacts-7',
      "Speed error when:",
      [
        "Assumed speed \u2260 actual path",
        "Patient NPO",
        "Warm gel",
        "Linear probe",
        "Blue color"
      ],
      'A',
      "1540 m/s assumption.",
    ),
    q(
      'image-acquisition-artifacts-8',
      "Bladder 'mass' gone with gain/angle change:",
      [
        "T3 cancer",
        "Likely artifact/noise",
        "Cystectomy",
        "Clot proof",
        "Normal IUP"
      ],
      'B',
      "Artifact first.",
    ),
    q(
      'image-acquisition-artifacts-9',
      "A-lines mean:",
      [
        "Edema proof",
        "Horizontal reverberation of aerated surface (with sliding in normal patterns)",
        "Same as B-lines",
        "Exclude PE always",
        "Need CW"
      ],
      'B',
      "Aerated interface physics.",
    ),
    q(
      'image-acquisition-artifacts-10',
      "Poor windows despite optimization:",
      [
        "Invent normal",
        "Document limited + alternative eval",
        "Delete exam",
        "Same window forever",
        "Assume no disease"
      ],
      'B',
      "Escalate honestly.",
    ),
  ],
  'efast-exam': [
    q(
      'efast-exam-1',
      "Unstable trauma + Morison fluid:",
      [
        "Cyst only",
        "Hemoperitoneum until proven otherwise",
        "Ignore",
        "PTX",
        "Cholecystitis only"
      ],
      'B',
      "Blood until proven otherwise.",
    ),
    q(
      'efast-exam-2',
      "Most specific PTX finding:",
      [
        "A-lines",
        "B-lines",
        "Lung point",
        "Sliding present",
        "Enhancement"
      ],
      'C',
      "Lung point.",
    ),
    q(
      'efast-exam-3',
      "LUQ missed because:",
      [
        "No spleen",
        "More posterior/cephalad",
        "Not in eFAST",
        "Only TEE",
        "Ocular"
      ],
      'B',
      "Window.",
    ),
    q(
      'efast-exam-4',
      "Absent sliding NOT typically from:",
      [
        "Mainstem tube",
        "Adhesions",
        "Apnea",
        "PE always",
        "PTX"
      ],
      'D',
      "PE not classic.",
    ),
    q(
      'efast-exam-5',
      "Abdominal FAST probe:",
      [
        "Linear only",
        "Curvilinear",
        "TEE only",
        "12 MHz phased abdomen",
        "No gel"
      ],
      'B',
      "Curvilinear.",
    ),
    q(
      'efast-exam-6',
      "Stable negative eFAST:",
      [
        "No injury possible",
        "May still need CT/obs",
        "Home no advice",
        "Mandatory OR",
        "Auto MTP"
      ],
      'B',
      "Limits.",
    ),
    q(
      'efast-exam-7',
      "Subxiphoid seeks:",
      [
        "AAA only",
        "Pericardial fluid/blood",
        "Stones",
        "DVT",
        "Gallstones"
      ],
      'B',
      "Heart.",
    ),
    q(
      'efast-exam-8',
      "Pelvic fluid best with:",
      [
        "Empty bladder always",
        "Bladder window + deep look",
        "Ocular",
        "Standing only",
        "Color alone"
      ],
      'B',
      "Window.",
    ),
    q(
      'efast-exam-9',
      "Extremis absent BS:",
      [
        "20 min US first",
        "Do not delay decompression; US adjunct",
        "Asthma only",
        "OPC",
        "Normal"
      ],
      'B',
      "Treat.",
    ),
    q(
      'efast-exam-10',
      "Angular anechoic liver-kidney:",
      [
        "Parenchyma",
        "Free fluid",
        "Rib only",
        "A-line",
        "Fat"
      ],
      'B',
      "Fluid.",
    ),
  ],
  'basic-focus-cardiac': [
    q(
      'basic-focus-cardiac-1',
      "PLAX fluid anterior to desc. aorta:",
      [
        "Pleural always",
        "Pericardial pattern",
        "Stomach",
        "Bladder",
        "DVT"
      ],
      'B',
      "Landmark.",
    ),
    q(
      'basic-focus-cardiac-2',
      "Core FOCUS question:",
      [
        "Exact PISA always",
        "Effusion + gross LV function",
        "Full strain always",
        "3D all valves",
        "Aorta only"
      ],
      'B',
      "Focused.",
    ),
    q(
      'basic-focus-cardiac-3',
      "Foreshortened A4C:",
      [
        "Always underestimates EF",
        "May make function look better",
        "Diagnoses PE",
        "No PLAX needed",
        "IVC accurate"
      ],
      'B',
      "Bias.",
    ),
    q(
      'basic-focus-cardiac-4',
      "Epicardial fat:",
      [
        "Dependent anechoic always",
        "Anterior granular moving with heart",
        "Stone shadows",
        "B-lines",
        "Compressible"
      ],
      'B',
      "Fat.",
    ),
    q(
      'basic-focus-cardiac-5',
      "Hyperdynamic small LV septic shock:",
      [
        "Severe low EF primary",
        "Hypovolemia/vasodilation pattern",
        "Tamponade only",
        "Massive PE only",
        "Ignore"
      ],
      'B',
      "Distributive.",
    ),
    q(
      'basic-focus-cardiac-6',
      "Simplified Bernoulli:",
      [
        "2v",
        "4v\u00b2",
        "v/4",
        "10 VTI only",
        "Always mean"
      ],
      'B',
      "Board pearl.",
    ),
    q(
      'basic-focus-cardiac-7',
      "Calcified AV + low LVOT VTI:",
      [
        "AS excluded",
        "Low flow may mask AS; escalate",
        "Done",
        "Lung only",
        "Ocular AVA"
      ],
      'B',
      "Flow.",
    ),
    q(
      'basic-focus-cardiac-8',
      "Systolic D-sign:",
      [
        "Hypovolemia only",
        "RV pressure overload",
        "Normal always",
        "Gallstones",
        "BOO"
      ],
      'B',
      "RV pressure.",
    ),
    q(
      'basic-focus-cardiac-9',
      "Code window often:",
      [
        "Perfect A4C only",
        "Subxiphoid",
        "Suprasternal only",
        "Linear eyelid",
        "No US"
      ],
      'B',
      "Subxiphoid.",
    ),
    q(
      'basic-focus-cardiac-10',
      "Need comprehensive echo when:",
      [
        "Qual EF while supporting",
        "Valve quant for intervention",
        "Line sliding",
        "eFAST fluid",
        "Abscess"
      ],
      'B',
      "Quant.",
    ),
  ],
  'lung-pleural-ultrasound': [
    q(
      'lung-pleural-ultrasound-1',
      "Bilateral many B-lines:",
      [
        "Dry normal always",
        "Interstitial syndrome",
        "Bacterial PNA only always",
        "PTX there",
        "AAA"
      ],
      'B',
      "Interstitial.",
    ),
    q(
      'lung-pleural-ultrasound-2',
      "B-lines imply:",
      [
        "PTX there",
        "No PTX at that site",
        "Auto tube",
        "No surface",
        "PE only"
      ],
      'B',
      "Apposition.",
    ),
    q(
      'lung-pleural-ultrasound-3',
      "Most specific PTX:",
      [
        "A-lines",
        "Lung point",
        "Absent sliding alone",
        "B-lines",
        "Effusion"
      ],
      'B',
      "Point.",
    ),
    q(
      'lung-pleural-ultrasound-4',
      "Tissue-like + bronchograms:",
      [
        "Simple PTX",
        "Consolidation pattern",
        "A only",
        "Jet",
        "Stone"
      ],
      'B',
      "Consolidation.",
    ),
    q(
      'lung-pleural-ultrasound-5',
      "PLAPS purpose:",
      [
        "Cosmetic",
        "Effusion/posterior consolidation",
        "Replace ECG",
        "IOP",
        "RD"
      ],
      'B',
      "Dependent.",
    ),
    q(
      'lung-pleural-ultrasound-6',
      "Post-line absent sliding + distress:",
      [
        "Ignore",
        "PTX pathway; US adjunct",
        "Asthma only",
        "OPC",
        "Normal"
      ],
      'B',
      "PTX risk.",
    ),
    q(
      'lung-pleural-ultrasound-7',
      "Septated fluid:",
      [
        "Always simple",
        "Complicated possible; plan carefully",
        "Normal",
        "Always ca",
        "Pneumoperitoneum"
      ],
      'B',
      "Complex.",
    ),
    q(
      'lung-pleural-ultrasound-8',
      "A-lines + dyspnea:",
      [
        "No PE possible",
        "PE/COPD/other possible\u2014continue workup",
        "Edema proof",
        "PTX proof",
        "PNA proof"
      ],
      'B',
      "Not exclusive.",
    ),
    q(
      'lung-pleural-ultrasound-9',
      "Barcode M-mode:",
      [
        "Seashore normal",
        "Absent sliding pattern",
        "B quant",
        "DVT",
        "Diaphragm normal only"
      ],
      'B',
      "Barcode.",
    ),
    q(
      'lung-pleural-ultrasound-10',
      "Cardiogenic support:",
      [
        "Unilateral C only",
        "Diffuse B-lines + LV dysfunction",
        "Hyperdynamic dry only",
        "Collapsed IVC asym",
        "A only"
      ],
      'B',
      "Heart+lung.",
    ),
  ],
  'aaa-screening-aortic-pathology': [
    q(
      'aaa-screening-aortic-pathology-1',
      "AAA definition commonly:",
      [
        "\u22651.5",
        "\u22653.0 cm",
        "\u22658 only",
        "Any aorta",
        "Only symptomatic"
      ],
      'B',
      "3 cm.",
    ),
    q(
      'aaa-screening-aortic-pathology-2',
      "Measure:",
      [
        "Inner only",
        "Outer-to-outer perpendicular",
        "Random",
        "Length only",
        "Color width"
      ],
      'B',
      "Outer-outer.",
    ),
    q(
      'aaa-screening-aortic-pathology-3',
      "Compressible rightward:",
      [
        "Aorta",
        "IVC",
        "Spine",
        "GB always",
        "Bladder"
      ],
      'B',
      "IVC.",
    ),
    q(
      'aaa-screening-aortic-pathology-4',
      "Unstable 7 cm AAA:",
      [
        "Home f/u",
        "Emergent vascular pathway",
        "Home meds only",
        "US excludes rupture",
        "MRI later"
      ],
      'B',
      "Emergency.",
    ),
    q(
      'aaa-screening-aortic-pathology-5',
      "Limitation:",
      [
        "Never measure",
        "May miss retroperitoneal rupture",
        "Full dissection always",
        "Replaces ECG",
        "Diagnoses PE"
      ],
      'B',
      "Occult rupture.",
    ),
    q(
      'aaa-screening-aortic-pathology-6',
      "Probe:",
      [
        "15 MHz only",
        "Curvilinear",
        "Ocular",
        "TEE always",
        "None"
      ],
      'B',
      "Curvilinear.",
    ),
    q(
      'aaa-screening-aortic-pathology-7',
      "Spine shadow:",
      [
        "Useless",
        "Orients aorta",
        "Stones",
        "EF",
        "PTX"
      ],
      'B',
      "Landmark.",
    ),
    q(
      'aaa-screening-aortic-pathology-8',
      "Iliacs:",
      [
        "Never diseased",
        "Inspect bifurcation if feasible",
        "Peds only",
        "Ocular",
        "Lung"
      ],
      'B',
      "Extend.",
    ),
    q(
      'aaa-screening-aortic-pathology-9',
      "Poor windows:",
      [
        "Report normal",
        "Limited + alt imaging",
        "Invent 2 cm",
        "Blind M-mode",
        "Cancel"
      ],
      'B',
      "Honesty.",
    ),
    q(
      'aaa-screening-aortic-pathology-10',
      "Insufficient alone for:",
      [
        "Seeing 6 cm AAA",
        "Excluding thoracic dissection fully",
        "Bladder vol",
        "One-space sliding",
        "Abscess"
      ],
      'B',
      "Thoracic.",
    ),
  ],
  'hepatobiliary-gallbladder': [
    q(
      'hepatobiliary-gallbladder-1',
      "Stone appearance:",
      [
        "Anechoic no shadow",
        "Echogenic + clean shadow",
        "B-lines in GB",
        "Vein-like",
        "Blue only"
      ],
      'B',
      "Shadowing stone.",
    ),
    q(
      'hepatobiliary-gallbladder-2',
      "Sonographic Murphy:",
      [
        "Any tenderness",
        "Pain when pressing on GB",
        "Shoulder only",
        "Normal",
        "Cough"
      ],
      'B',
      "GB-specific.",
    ),
    q(
      'hepatobiliary-gallbladder-3',
      "Wall thick alone:",
      [
        "Proves cholecystitis",
        "Nonspecific\u2014integrate",
        "Excludes stones",
        "PE",
        "AAA"
      ],
      'B',
      "Nonspecific.",
    ),
    q(
      'hepatobiliary-gallbladder-4',
      "Edge shadow:",
      [
        "Confirms stone",
        "May mimic neck stone",
        "Cancer proof",
        "Auto CBD",
        "Sliding"
      ],
      'B',
      "Mimic.",
    ),
    q(
      'hepatobiliary-gallbladder-5',
      "Probe:",
      [
        "Linear 15 always",
        "Curvilinear",
        "Ocular",
        "TEE",
        "None"
      ],
      'B',
      "Curvilinear.",
    ),
    q(
      'hepatobiliary-gallbladder-6',
      "Impacted neck stone + sepsis:",
      [
        "Home only",
        "Escalate imaging/surgical pathways",
        "Normal",
        "Ignore labs",
        "Ocular"
      ],
      'B',
      "Sick biliary.",
    ),
    q(
      'hepatobiliary-gallbladder-7',
      "Contracted post-meal GB:",
      [
        "Always ca",
        "Limits exam\u2014document",
        "Cancer proof",
        "PTX",
        "DVT"
      ],
      'B',
      "Limit.",
    ),
    q(
      'hepatobiliary-gallbladder-8',
      "Pericholecystic fluid:",
      [
        "Always normal",
        "Supportive in context",
        "Excludes disease",
        "Trauma only",
        "A-line"
      ],
      'B',
      "Supportive.",
    ),
    q(
      'hepatobiliary-gallbladder-9',
      "CBD needs:",
      [
        "Number alone",
        "Clinics/LFTs/anatomy context",
        "Age only",
        "Sex only",
        "BMI only"
      ],
      'B',
      "Context.",
    ),
    q(
      'hepatobiliary-gallbladder-10',
      "Gas obscures GB:",
      [
        "Report normal",
        "Other windows/position; else limited",
        "Invent stones",
        "CXR only",
        "No analgesia"
      ],
      'B',
      "Windows.",
    ),
  ],
  'renal-bladder-gu': [
    q(
      'renal-bladder-gu-1',
      "Hydro appears as:",
      [
        "Bright sinus only",
        "Anechoic collecting system dilation",
        "A-lines",
        "Noncompressible vein",
        "GB wall"
      ],
      'B',
      "Dilation.",
    ),
    q(
      'renal-bladder-gu-2',
      "Mild bilateral hydro + huge bladder:",
      [
        "Bilateral stones proven",
        "Back-pressure from retention possible",
        "Ignore",
        "PTX",
        "AAA"
      ],
      'B',
      "Retention.",
    ),
    q(
      'renal-bladder-gu-3',
      "Fever shock unilateral severe hydro:",
      [
        "Home fluids",
        "Infected obstruction emergency pathway",
        "Normal",
        "Ignore",
        "F/u 3 mo"
      ],
      'B',
      "Urosepsis.",
    ),
    q(
      'renal-bladder-gu-4',
      "No hydro + flank pain:",
      [
        "No stone possible",
        "Does not exclude stone",
        "Pyelo always",
        "AAA",
        "DVT"
      ],
      'B',
      "FN.",
    ),
    q(
      'renal-bladder-gu-5',
      "Bladder volume:",
      [
        "One diameter",
        "Multi-D \u00d7 factor",
        "Color only",
        "CW only",
        "MI only"
      ],
      'B',
      "Estimate.",
    ),
    q(
      'renal-bladder-gu-6',
      "Laterality risk:",
      [
        "Gel",
        "Which kidney reported abnormal",
        "Cine speed",
        "Brand",
        "Room"
      ],
      'B',
      "Wrong side.",
    ),
    q(
      'renal-bladder-gu-7',
      "Kidney probe:",
      [
        "Ocular",
        "Curvilinear/phased",
        "Only 15 MHz deep obese always best",
        "TEE",
        "None"
      ],
      'B',
      "Abdominal.",
    ),
    q(
      'renal-bladder-gu-8',
      "High PVR:",
      [
        "Always normal",
        "Retention/incomplete emptying",
        "PTX",
        "B-lines",
        "Tamponade"
      ],
      'B',
      "Retention.",
    ),
    q(
      'renal-bladder-gu-9',
      "Parapelvic cysts mimic:",
      [
        "PTX",
        "Hydronephrosis",
        "DVT",
        "AAA rupture",
        "RD"
      ],
      'B',
      "Mimic.",
    ),
    q(
      'renal-bladder-gu-10',
      "AKI POCUS role:",
      [
        "Replaces Cr",
        "Screen obstruction/retention fast",
        "Replaces all imaging",
        "Cosmetic",
        "Contraindicated"
      ],
      'B',
      "Screen.",
    ),
  ],
  'dvt-vascular-ivc': [
    q(
      'dvt-vascular-ivc-1',
      "Primary DVT maneuver:",
      [
        "Color only",
        "Graded full compression",
        "CW aortic",
        "M-mode lung",
        "Depth 30 linear"
      ],
      'B',
      "Compression.",
    ),
    q(
      'dvt-vascular-ivc-2',
      "Fully compressible CFV means:",
      [
        "Massive clot",
        "No occlusive thrombus at site",
        "PE excluded",
        "Normal ABG",
        "No context needed"
      ],
      'B',
      "Site-specific.",
    ),
    q(
      'dvt-vascular-ivc-3',
      "Vein vs artery:",
      [
        "Vein never compresses",
        "Vein compresses; artery pulsatile noncompressible",
        "Identical",
        "Color only enough",
        "Artery collapses first"
      ],
      'B',
      "Mechanics.",
    ),
    q(
      'dvt-vascular-ivc-4',
      "IVC \u22642.1 cm >50% collapse spontaneous:",
      [
        "High RAP always",
        "Lower RAP association",
        "Tamponade proof",
        "Severe AS",
        "PTX"
      ],
      'B',
      "Lower RAP.",
    ),
    q(
      'dvt-vascular-ivc-5',
      "Dilated minimal collapse may be:",
      [
        "Only dehydration",
        "High RAP many causes",
        "Athlete only",
        "Low RAP only",
        "Ocular"
      ],
      'B',
      "Many causes.",
    ),
    q(
      'dvt-vascular-ivc-6',
      "Improper DVT technique can:",
      [
        "Always perfect",
        "Cause false conclusions\u2014use light identify then graded compression",
        "Diagnose stones",
        "Measure EF",
        "Make B-lines"
      ],
      'B',
      "Technique.",
    ),
    q(
      'dvt-vascular-ivc-7',
      "Ventilated IVC:",
      [
        "Same as spontaneous always",
        "Different ruleset (distensibility vs congestion)",
        "Ocular only",
        "Ignore PEEP",
        "Fluids if large always"
      ],
      'B',
      "Don't mix.",
    ),
    q(
      'dvt-vascular-ivc-8',
      "Positive limited segment:",
      [
        "Ignore",
        "Act per protocol; complete study as needed",
        "Home",
        "Herbs only",
        "No PE possible"
      ],
      'B',
      "Act.",
    ),
    q(
      'dvt-vascular-ivc-9',
      "IVC vs aorta error when:",
      [
        "Impossible",
        "Off-axis without landmarks",
        "Color used",
        "Peds only",
        "If labeled"
      ],
      'B',
      "Landmarks.",
    ),
    q(
      'dvt-vascular-ivc-10',
      "PE concern pairing:",
      [
        "Gallstone only",
        "DVT + RV strain + clinic",
        "Small bladder",
        "Hyperdynamic wet lungs only CHF classic",
        "Asx AAA 3.1"
      ],
      'B',
      "Venous+RV.",
    ),
  ],
  'soft-tissue-msk': [
    q(
      'soft-tissue-msk-1',
      "Cobblestone no pocket:",
      [
        "Abscess always",
        "Cellulitis/edema pattern",
        "PTX",
        "Stone",
        "DVT only"
      ],
      'B',
      "Cellulitis.",
    ),
    q(
      'soft-tissue-msk-2',
      "Abscess look:",
      [
        "A-lines only",
        "Hypoechoic pocket \u00b1 enhancement",
        "Artery",
        "Sliding",
        "IVC plethora"
      ],
      'B',
      "Collection.",
    ),
    q(
      'soft-tissue-msk-3',
      "Before I&D US helps:",
      [
        "Skip consent",
        "Map depth/loculations/vessels",
        "Skip anesthesia",
        "Sterilize alone",
        "Diagnose PE"
      ],
      'B',
      "Planning.",
    ),
    q(
      'soft-tissue-msk-4',
      "Dark tendon only when oblique:",
      [
        "Complete tear always",
        "Anisotropy",
        "AAA",
        "Hydro",
        "B-lines"
      ],
      'B',
      "Artifact.",
    ),
    q(
      'soft-tissue-msk-5',
      "Subcut gas:",
      [
        "Normal gel",
        "Gas-forming infection concern\u2014urgent eval",
        "Always normal",
        "Asthma",
        "CHF"
      ],
      'B',
      "Danger.",
    ),
    q(
      'soft-tissue-msk-6',
      "Probe:",
      [
        "Curvilinear deep only",
        "High-frequency linear",
        "TEE",
        "Ocular thigh always",
        "None"
      ],
      'B',
      "Linear.",
    ),
    q(
      'soft-tissue-msk-7',
      "Cortical step-off:",
      [
        "Normal tendon",
        "Fracture clue",
        "Gallstone",
        "Sliding",
        "EF"
      ],
      'B',
      "Fracture.",
    ),
    q(
      'soft-tissue-msk-8',
      "Swirl sign:",
      [
        "Always sterile",
        "Supports mobile purulence in context",
        "Excludes infection",
        "DVT",
        "AAA"
      ],
      'B',
      "Contents.",
    ),
    q(
      'soft-tissue-msk-9',
      "Mark site:",
      [
        "Hours earlier different position",
        "Procedure position if possible",
        "No consent",
        "After incision",
        "Opposite limb only"
      ],
      'B',
      "Position.",
    ),
    q(
      'soft-tissue-msk-10',
      "Value cellulitis vs abscess:",
      [
        "None",
        "Avoids needless incision; finds occult pus",
        "Stops antibiotics always",
        "Rules out osteo always",
        "Rules out all FB"
      ],
      'B',
      "Decision support.",
    ),
  ],
  'ocular-ultrasound': [
    q(
      'ocular-ultrasound-1',
      "First ocular rule:",
      [
        "Max Doppler 10 min",
        "Ocular preset/low output; no pressure if rupture possible",
        "Abdominal full power",
        "Ignore pain",
        "Open wound no cover"
      ],
      'B',
      "Safety.",
    ),
    q(
      'ocular-ultrasound-2',
      "RD membrane:",
      [
        "Never disc-related",
        "Tethered at optic disc",
        "Lid multiples only",
        "B-lines only",
        "Vein-like"
      ],
      'B',
      "Disc tether.",
    ),
    q(
      'ocular-ultrasound-3',
      "VH appears:",
      [
        "Always anechoic",
        "Mobile vitreous echoes",
        "AAA",
        "Hydro",
        "Lung point"
      ],
      'B',
      "Echoes.",
    ),
    q(
      'ocular-ultrasound-4',
      "ONSD measured:",
      [
        "Cornea only",
        "~3 mm behind globe",
        "Lens only",
        "10 cm abdomen",
        "Skin only"
      ],
      'B',
      "Standard.",
    ),
    q(
      'ocular-ultrasound-5',
      "Open globe suspect:",
      [
        "Press hard",
        "Do not compress; shield + emergent ophtho",
        "Force lids",
        "Endocavitary",
        "Ignore"
      ],
      'B',
      "No press.",
    ),
    q(
      'ocular-ultrasound-6',
      "Probe:",
      [
        "Phased only",
        "High-frequency linear",
        "TEE",
        "Curvilinear only",
        "None"
      ],
      'B',
      "Linear.",
    ),
    q(
      'ocular-ultrasound-7',
      "Flashes + disc membrane:",
      [
        "6 mo f/u",
        "Urgent ophtho",
        "Normal aging",
        "Conjunctivitis only",
        "AAA path"
      ],
      'B',
      "RD path.",
    ),
    q(
      'ocular-ultrasound-8',
      "PVD vs RD:",
      [
        "Identical",
        "Attachment/pattern distinction critical",
        "Both lung",
        "Both chest tube",
        "Never refer"
      ],
      'B',
      "Distinguish.",
    ),
    q(
      'ocular-ultrasound-9',
      "High ONSD:",
      [
        "Possible high ICP\u2014correlate, not standalone",
        "Always normal",
        "Dehydration only",
        "AAA only",
        "Cellulitis only"
      ],
      'A',
      "Adjunct.",
    ),
    q(
      'ocular-ultrasound-10',
      "Gel:",
      [
        "Dry probe",
        "Generous gel mound; avoid excess pressure",
        "No gel",
        "Alcohol in eye",
        "Hot water"
      ],
      'B',
      "Standoff.",
    ),
  ],
  'first-trimester-obstetric-pocus': [
    q(
      'first-trimester-obstetric-pocus-1',
      "hCG+, empty uterus, free fluid, shock:",
      [
        "Normal IUP guaranteed",
        "Ectopic rupture pathway",
        "Home bedrest",
        "Ignore hCG",
        "UTI only"
      ],
      'B',
      "Rupture concern.",
    ),
    q(
      'first-trimester-obstetric-pocus-2',
      "Helpful definitive IUP sign:",
      [
        "Any thin fluid",
        "Yolk sac in intrauterine sac",
        "Fibroid only",
        "Bladder jet",
        "A-line"
      ],
      'B',
      "Yolk sac.",
    ),
    q(
      'first-trimester-obstetric-pocus-3',
      "Pseudogestational sac:",
      [
        "Proves IUP",
        "Can mislead",
        "Excludes ectopic",
        "Twins always",
        "Lung"
      ],
      'B',
      "Trap.",
    ),
    q(
      'first-trimester-obstetric-pocus-4',
      "CRL for:",
      [
        "Third tri weight only",
        "Early dating",
        "AAA",
        "ONSD",
        "EF"
      ],
      'B',
      "Dating.",
    ),
    q(
      'first-trimester-obstetric-pocus-5',
      "Cardiac activity:",
      [
        "Never matters",
        "Viability when embryo seen",
        "Proves ectopic location always",
        "Replaces hCG",
        "Diagnoses PE"
      ],
      'B',
      "Viability.",
    ),
    q(
      'first-trimester-obstetric-pocus-6',
      "Discriminatory zone:",
      [
        "Absolute all labs",
        "hCG where IUP usually seen\u2014use cautiously",
        "Irrelevant",
        "Men only",
        "AAA only"
      ],
      'B',
      "Cautious.",
    ),
    q(
      'first-trimester-obstetric-pocus-7',
      "Rh-neg bleeding:",
      [
        "Ignore type",
        "Follow Rh Ig policies",
        "Ocular only",
        "Auto transfusion",
        "No note"
      ],
      'B',
      "Policy.",
    ),
    q(
      'first-trimester-obstetric-pocus-8',
      "TA probe:",
      [
        "Linear 15 deep only",
        "Curvilinear (TV if privileged)",
        "TEE",
        "EBUS",
        "None"
      ],
      'B',
      "Curvilinear.",
    ),
    q(
      'first-trimester-obstetric-pocus-9',
      "Adnexal mass empty uterus hCG+:",
      [
        "Normal",
        "High ectopic concern",
        "Vitamins only",
        "Normal GB",
        "DVT only"
      ],
      'B',
      "Ectopic.",
    ),
    q(
      'first-trimester-obstetric-pocus-10',
      "Privacy care:",
      [
        "Hallway no consent",
        "Consent, chaperone, drape, communicate",
        "Forced scan",
        "Public images",
        "No indication"
      ],
      'B',
      "Respect.",
    ),
  ],
  'us-guided-procedures-vascular-taps': [
    q(
      'us-guided-procedures-vascular-taps-1',
      "Key safety principle:",
      [
        "Advance without tip view",
        "Continuous needle-tip visualization",
        "Ignore artery",
        "No sterile field",
        "Max depth always"
      ],
      'B',
      "See tip.",
    ),
    q(
      'us-guided-procedures-vascular-taps-2',
      "Vein ID relies on:",
      [
        "Never compress",
        "Compressibility + anatomy +/- Doppler",
        "Color alone always",
        "M-mode lung only",
        "ONSD"
      ],
      'B',
      "Compress.",
    ),
    q(
      'us-guided-procedures-vascular-taps-3',
      "Out-of-plane risk:",
      [
        "Entire shaft always seen",
        "Mistaking shaft for tip",
        "Impossible arterial puncture",
        "No gel",
        "Auto sterile"
      ],
      'B',
      "Tip tracking.",
    ),
    q(
      'us-guided-procedures-vascular-taps-4',
      "After IJ/subclavian attempt:",
      [
        "Ignore lungs",
        "Assess lung sliding for PTX",
        "Ocular only",
        "AAA only",
        "DVT only"
      ],
      'B',
      "PTX screen.",
    ),
    q(
      'us-guided-procedures-vascular-taps-5',
      "Thoracentesis planning:",
      [
        "Random space",
        "Map fluid depth/safe window",
        "Always same space",
        "No consent",
        "Standing only always"
      ],
      'B',
      "Map.",
    ),
    q(
      'us-guided-procedures-vascular-taps-6',
      "Wire confirmation:",
      [
        "Assume if dark blood",
        "Visualize wire in vein multi-view when possible",
        "Never use US",
        "Ignore carotid",
        "Blind pull-push always"
      ],
      'B',
      "See wire.",
    ),
    q(
      'us-guided-procedures-vascular-taps-7',
      "Ascites tap US benefit:",
      [
        "Eliminates labs",
        "Locates fluid, avoids bowel/organs",
        "No sterile needed",
        "Diagnoses PE",
        "Measures EF"
      ],
      'B',
      "Safety map.",
    ),
    q(
      'us-guided-procedures-vascular-taps-8',
      "In-plane advantage:",
      [
        "Hides shaft",
        "Shows trajectory in plane",
        "No training",
        "No gel",
        "Ocular only"
      ],
      'B',
      "Full needle.",
    ),
    q(
      'us-guided-procedures-vascular-taps-9',
      "Failed US PIV often from:",
      [
        "Too much patience",
        "Lost tip, steep angles, collapsed vein",
        "Perfect technique fails always",
        "Only arteries",
        "Tourniquet never useful"
      ],
      'B',
      "Mechanics.",
    ),
    q(
      'us-guided-procedures-vascular-taps-10',
      "Sterile technique:",
      [
        "Optional",
        "Still required with cover/gel per protocol",
        "Replaced by US",
        "Femoral only",
        "Only if infected"
      ],
      'B',
      "Asepsis.",
    ),
  ],
  'us-guided-procedures-blocks-lp-arthro': [
    q(
      'us-guided-procedures-blocks-lp-arthro-1',
      "LAST preparedness includes:",
      [
        "Ignore symptoms",
        "Lipid emulsion pathway and monitoring",
        "Oral fluids only",
        "CXR only",
        "Ocular only"
      ],
      'B',
      "LAST.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-2',
      "US-LP helps most when:",
      [
        "Perfect landmarks",
        "Obesity/difficult landmarks",
        "Never",
        "Impossible always",
        "Peds only"
      ],
      'B',
      "Hard backs.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-3',
      "Joint effusion:",
      [
        "Air only",
        "Hypoechoic collection for aspiration planning",
        "Bone only",
        "A-lines only",
        "Artery only"
      ],
      'B',
      "Effusion.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-4',
      "In-plane block goal:",
      [
        "Hide tip",
        "Visualize trajectory to target",
        "Inject blind",
        "Max pressure always",
        "Never aspirate"
      ],
      'B',
      "See path.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-5',
      "Before block essential:",
      [
        "No consent",
        "Consent, timeout, baseline neurovascular, monitoring",
        "Ignore allergies",
        "Skip sterile",
        "No dose limits"
      ],
      'B',
      "Process.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-6',
      "Unclear anatomy mid-needle:",
      [
        "Force deeper",
        "Stop, re-identify, or abort/escalate",
        "Large bolus anyway",
        "Remove monitors",
        "Aim artery"
      ],
      'B',
      "Stop.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-7',
      "Arthrocentesis US benefit:",
      [
        "Guarantees sterile fluid",
        "Improves localization, avoids structures",
        "No labs needed",
        "Diagnoses PE",
        "ONSD"
      ],
      'B',
      "Localize.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-8',
      "Fascial plane blocks need:",
      [
        "No training",
        "Plane target understanding",
        "Color diagnoses nerves always",
        "Abdominal ocular power",
        "No LA knowledge"
      ],
      'B',
      "Skill.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-9',
      "Post-block note includes:",
      [
        "Nothing",
        "Type, side, meds/dose, complications, neurovascular status",
        "Room only",
        "Gel brand",
        "Serial only"
      ],
      'B',
      "Document.",
    ),
    q(
      'us-guided-procedures-blocks-lp-arthro-10',
      "Elective block contraindications include:",
      [
        "Always proceed if asked",
        "Infection at site, allergy, refusal, and standard contraindications",
        "None ever",
        "Age>30 only",
        "Only if no US"
      ],
      'B',
      "Contraindications.",
    ),
  ],
  'rush-protocol': [
    q(
      'rush-protocol-1',
      "HI-MAP H evaluates:",
      [
        "Gallstones",
        "Pump: function/effusion/RV",
        "Bladder only",
        "Soft tissue only",
        "ONSD only"
      ],
      'B',
      "Heart.",
    ),
    q(
      'rush-protocol-2',
      "Hyperdynamic LV + small IVC + dry lungs sepsis:",
      [
        "Cardiogenic primary",
        "Hypovolemic/distributive pattern",
        "Tamponade definite",
        "Massive PE definite",
        "Ignore"
      ],
      'B',
      "Empty/vasodilated.",
    ),
    q(
      'rush-protocol-3',
      "RV dilated D-sign small LV shock:",
      [
        "Simple hypovolemia classic",
        "Obstructive/RV pathway (e.g., PE)",
        "Dehydration only",
        "Cholecystitis",
        "Cellulitis"
      ],
      'B',
      "RV obstructive.",
    ),
    q(
      'rush-protocol-4',
      "Effusion + chamber collapse + shock:",
      [
        "Ignore if HR normal",
        "Tamponade pathway",
        "Athlete normal",
        "PNA only",
        "AAA only"
      ],
      'B',
      "Tamponade.",
    ),
    q(
      'rush-protocol-5',
      "Unstable + 7 cm AAA:",
      [
        "Outpatient",
        "Hemorrhagic pathway activation",
        "Home",
        "Asthma",
        "Ocular"
      ],
      'B',
      "Bleed.",
    ),
    q(
      'rush-protocol-6',
      "Lungs in shock US:",
      [
        "Cosmetic",
        "PTX and congestion alter therapy",
        "Never useful",
        "Fever only",
        "Pregnancy only"
      ],
      'B',
      "PTX/edema.",
    ),
    q(
      'rush-protocol-7',
      "After 1 L fluids:",
      [
        "Never re-scan",
        "Reassess LV/IVC/lungs",
        "Delete images",
        "Pupils only",
        "Skin only"
      ],
      'B',
      "Serial.",
    ),
    q(
      'rush-protocol-8',
      "Board pearl in shock:",
      [
        "Low flow can mask severe AS",
        "AS excluded if low velocity always",
        "Bernoulli never useful",
        "Valves never matter",
        "DI always 1.0"
      ],
      'A',
      "Low-flow AS.",
    ),
    q(
      'rush-protocol-9',
      "Trauma free fluid + shock:",
      [
        "Elective CT only always",
        "Hemorrhagic pathway while resuscitating",
        "Home",
        "Viral",
        "Normal"
      ],
      'B',
      "Bleed.",
    ),
    q(
      'rush-protocol-10',
      "RUSH limitation:",
      [
        "Never helps",
        "Operator/window dependent; not full echo/CT",
        "100% sensitive always",
        "Replaces lactate",
        "Full valve diagnosis always"
      ],
      'B',
      "Limits.",
    ),
  ],
  'advanced-lung-blue-protocol': [
    q(
      'advanced-lung-blue-protocol-1',
      "Bilateral B profile ARF:",
      [
        "Normal",
        "Edema pathway",
        "Simple PTX only",
        "AAA",
        "Retention only"
      ],
      'B',
      "Edema.",
    ),
    q(
      'advanced-lung-blue-protocol-2',
      "A profile + DVT dyspnea:",
      [
        "PE impossible",
        "Raises PE concern",
        "Asthma proof",
        "CHF proof",
        "Always normal"
      ],
      'B',
      "PE think.",
    ),
    q(
      'advanced-lung-blue-protocol-3',
      "A' + lung point:",
      [
        "Normal sliding",
        "PTX pattern",
        "Edema only",
        "Hydro only",
        "IUP"
      ],
      'B',
      "PTX.",
    ),
    q(
      'advanced-lung-blue-protocol-4',
      "PLAPS detects:",
      [
        "Anterior PTX only",
        "Posterolateral alveolar/pleural disease",
        "AAA only",
        "DVT only",
        "RD only"
      ],
      'B',
      "PLAPS.",
    ),
    q(
      'advanced-lung-blue-protocol-5',
      "Focal C + fever:",
      [
        "Always PE",
        "Pneumonia pattern concern",
        "A only normal",
        "Tamponade",
        "Ectopic"
      ],
      'B',
      "PNA.",
    ),
    q(
      'advanced-lung-blue-protocol-6',
      "Absent sliding no lung point:",
      [
        "100% PTX",
        "PTX among differentials",
        "Always normal",
        "B-lines only",
        "Stones only"
      ],
      'B',
      "Nonspecific.",
    ),
    q(
      'advanced-lung-blue-protocol-7',
      "BLUE + shock:",
      [
        "Never combine",
        "Add cardiac/RUSH thinking",
        "Abdomen only",
        "Ocular only",
        "ST only"
      ],
      'B',
      "Combine.",
    ),
    q(
      'advanced-lung-blue-protocol-8',
      "After successful diuresis B-lines often:",
      [
        "Increase always",
        "Decrease",
        "Auto PTX",
        "Auto DVT",
        "AAA grows"
      ],
      'B',
      "Improve.",
    ),
    q(
      'advanced-lung-blue-protocol-9',
      "A/B asymmetric:",
      [
        "Symmetric edema always",
        "Asymmetric process e.g. PNA",
        "Normal only",
        "Pregnancy only",
        "Cellulitis only"
      ],
      'B',
      "Asymmetry.",
    ),
    q(
      'advanced-lung-blue-protocol-10',
      "Biggest BLUE mistake:",
      [
        "Using clinic",
        "Treating profiles as absolute without context",
        "Re-scanning",
        "PLAPS",
        "Checking veins"
      ],
      'B',
      "Overcertainty.",
    ),
  ],
  'advanced-cardiac-pocus': [
    q(
      'advanced-cardiac-pocus-1',
      "More specific collapse sign for tamponade:",
      [
        "LA big only",
        "RV diastolic collapse in context",
        "A-lines only",
        "B-lines only",
        "Bladder jet"
      ],
      'B',
      "RV diastolic.",
    ),
    q(
      'advanced-cardiac-pocus-2',
      "Systolic D-sign:",
      [
        "LV pressure only",
        "RV pressure overload",
        "Always normal",
        "GB stone",
        "Cellulitis"
      ],
      'B',
      "RV pressure.",
    ),
    q(
      'advanced-cardiac-pocus-3',
      "Large effusion without collapse/instability:",
      [
        "Always emergent OR",
        "May be tolerated; physiology matters",
        "Impossible",
        "Always PE",
        "Always AAA"
      ],
      'B',
      "Size != phys.",
    ),
    q(
      'advanced-cardiac-pocus-4',
      "LVOT VTI best as:",
      [
        "Magic absolute for all",
        "Consistent trend tool",
        "ONSD substitute",
        "Stone measure",
        "CRL"
      ],
      'B',
      "Trends.",
    ),
    q(
      'advanced-cardiac-pocus-5',
      "EchoSAP-style PVR uses:",
      [
        "BP only",
        "TRV and RVOT VTI relationship",
        "Temp only",
        "BMI only",
        "Age only"
      ],
      'B',
      "TRV/VTI.",
    ),
    q(
      'advanced-cardiac-pocus-6',
      "Severe TR hepatic vein clue:",
      [
        "Normal S>D always",
        "Systolic reversal pattern",
        "A-lines",
        "Lung point",
        "Yolk sac"
      ],
      'B',
      "Reversal.",
    ),
    q(
      'advanced-cardiac-pocus-7',
      "Low-flow AS trap:",
      [
        "Gradients always high if severe",
        "Severe AS may have lower velocity when flow low",
        "DI always 1",
        "Never escalate",
        "Ocular AVA"
      ],
      'B',
      "Low flow.",
    ),
    q(
      'advanced-cardiac-pocus-8',
      "Fat pad mimic:",
      [
        "Posterior dependent always",
        "Anterior granular moving with heart",
        "Stone shadow",
        "B-profile",
        "Noncompressible vein"
      ],
      'B',
      "Fat.",
    ),
    q(
      'advanced-cardiac-pocus-9',
      "Off-axis A4C risk:",
      [
        "Perfect RV sizing",
        "False RV dilation",
        "Auto perfect EF",
        "Auto tamponade",
        "Auto DI"
      ],
      'B',
      "Geometry.",
    ),
    q(
      'advanced-cardiac-pocus-10',
      "Need urgent comprehensive echo when:",
      [
        "Clear improving septic hyperdynamic",
        "Unclear shock, complex valves/prosthetics/endocarditis concern, high-stakes nondiagnostic FOCUS",
        "Simple abscess",
        "Cellulitis",
        "Simple PIV"
      ],
      'B',
      "Escalate.",
    ),
  ],
  'critical-care-advanced-gi-volume': [
    q(
      'critical-care-advanced-gi-volume-1',
      "SBO supportive US:",
      [
        "A-lines only",
        "Dilated fluid-filled loops +/- to-and-fro",
        "Normal loops exclude always",
        "AAA only",
        "RD only"
      ],
      'B',
      "Dilated loops.",
    ),
    q(
      'critical-care-advanced-gi-volume-2',
      "Adult appendix US:",
      [
        "Always replaces CT",
        "May help but often limited",
        "No role ever",
        "Ocular only",
        "Cardiac only"
      ],
      'B',
      "Limits.",
    ),
    q(
      'critical-care-advanced-gi-volume-3',
      "Hernia US shows:",
      [
        "Stones only",
        "Fascial defect +/- content",
        "Lung point only",
        "Yolk sac only",
        "IVC only"
      ],
      'B',
      "Defect.",
    ),
    q(
      'critical-care-advanced-gi-volume-4',
      "Volume beyond IVC:",
      [
        "Nothing",
        "Lung water, cardiac limits, venous congestion concepts",
        "Weight only once",
        "I/O only",
        "Sodium only"
      ],
      'B',
      "Multiorgan.",
    ),
    q(
      'critical-care-advanced-gi-volume-5',
      "Fluid intolerance cluster:",
      [
        "Small IVC dry hyperdynamic only",
        "IVC plethora + B-lines + RV/congestion signs",
        "Always more fluid",
        "Always diurese blindly",
        "Ignore US"
      ],
      'B',
      "Intolerant.",
    ),
    q(
      'critical-care-advanced-gi-volume-6',
      "Free fluid with SBO:",
      [
        "Always benign",
        "May signal severity\u2014urgent correlation",
        "Normal A-line",
        "Sliding only",
        "Normal DI"
      ],
      'B',
      "Concerning.",
    ),
    q(
      'critical-care-advanced-gi-volume-7',
      "VExUS often gates on:",
      [
        "ONSD",
        "IVC size before organ Doppler scoring",
        "CRL",
        "Stone only",
        "Lung point only"
      ],
      'B',
      "IVC gate.",
    ),
    q(
      'critical-care-advanced-gi-volume-8',
      "CT early when:",
      [
        "Simple cellulitis",
        "Peritonitis/complex abd catastrophe unclear on US",
        "Successful PIV",
        "Routine sliding",
        "Simple ocular FB"
      ],
      'B',
      "Complex.",
    ),
    q(
      'critical-care-advanced-gi-volume-9',
      "Dynamic hernia benefit:",
      [
        "None",
        "Valsalva/standing may reveal intermittent content",
        "Only forced supine",
        "TEE only",
        "CW only"
      ],
      'B',
      "Dynamic.",
    ),
    q(
      'critical-care-advanced-gi-volume-10',
      "Volume mantra:",
      [
        "One IVC forever",
        "Phenotype heart/lungs/veins/clinic then re-scan",
        "Never reassess",
        "Fluids always",
        "Diuretics always"
      ],
      'B',
      "Phenotype.",
    ),
  ],
  'pocus-pitfalls-qa-medicolegal': [
    q(
      'pocus-pitfalls-qa-medicolegal-1',
      "Poor windows documentation:",
      [
        "Normal complete",
        "Limited/nondiagnostic; alternative plan",
        "100% excluded",
        "No note",
        "Delete images"
      ],
      'B',
      "Honest.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-2',
      "High-risk PTX error:",
      [
        "Seek lung point",
        "Call PTX from absent sliding alone",
        "Correlate clinic",
        "Serial exams",
        "Post-line check"
      ],
      'B',
      "Nonspecific.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-3',
      "QA ideally needs:",
      [
        "No images",
        "Saved clips/stills + review culture",
        "Secret scanning",
        "No feedback",
        "Logo stills only"
      ],
      'B',
      "Archive.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-4',
      "Incidental 4.8 cm AAA:",
      [
        "Ignore",
        "Document + follow-up pathway",
        "Google only advice",
        "No note",
        "Assume rupture without clinic"
      ],
      'B',
      "Plan.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-5',
      "Falsely reassuring DVT line:",
      [
        "Act on positive limited segment",
        "Whole-leg excluded after one segment only",
        "Document symptoms",
        "Risk score noted",
        "Complete protocol documented"
      ],
      'B',
      "Overclaim.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-6',
      "Fat pad called effusion from:",
      [
        "Orthogonal assessment",
        "Single anterior still overcall",
        "Clinical integration",
        "True tamponade consult",
        "Serial exams"
      ],
      'B',
      "Mimic.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-7',
      "Medicolegal mitigator:",
      [
        "Overconfident absolutes",
        "Training, privileges, images, honest limits, plan",
        "No notes",
        "Delete poor images",
        "Ignore policy"
      ],
      'B',
      "Process.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-8',
      "CT discrepancy should trigger:",
      [
        "Only shame",
        "QA learning review",
        "Silent ignore",
        "Blame machine only",
        "Ban US"
      ],
      'B',
      "Learn.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-9',
      "Who performs which exams?",
      [
        "Anyone",
        "Credentialed scope",
        "Viral video only",
        "Night only",
        "Novices unsupervised always"
      ],
      'B',
      "Privileges.",
    ),
    q(
      'pocus-pitfalls-qa-medicolegal-10',
      "Best culture:",
      [
        "Hide misses",
        "Report uncertainty; confirm when stakes high",
        "Punish limited exams",
        "Ban QA",
        "Never re-scan"
      ],
      'B',
      "Safety.",
    ),
  ],
  'integrating-pocus-clinical-decisions': [
    q(
      'integrating-pocus-clinical-decisions-1',
      "First step before probe:",
      [
        "Random full scan",
        "State clinical question/decision branch",
        "Max depth always",
        "Skip consent elective awake",
        "Delete old only"
      ],
      'B',
      "Question.",
    ),
    q(
      'integrating-pocus-clinical-decisions-2',
      "MAP 50 unknown shock:",
      [
        "Outpatient echo only",
        "RUSH-style while resuscitating",
        "Thyroid only",
        "Cosmetic ST only",
        "ONSD 20 min"
      ],
      'B',
      "RUSH.",
    ),
    q(
      'integrating-pocus-clinical-decisions-3',
      "Closed-loop example:",
      [
        "Mumbled maybe",
        "Clear phenotype + plan with read-back",
        "No speaking",
        "Chart later only",
        "Emoji only"
      ],
      'B',
      "CRM.",
    ),
    q(
      'integrating-pocus-clinical-decisions-4',
      "eFAST+ unstable:",
      [
        "Long course first",
        "Resuscitate/OR pathway without delay",
        "Home",
        "Oral contrast only",
        "Ignore"
      ],
      'B',
      "Act.",
    ),
    q(
      'integrating-pocus-clinical-decisions-5',
      "After diuresis for B-lines:",
      [
        "Never recheck",
        "Re-scan lungs/IVC/symptoms",
        "Assume cured",
        "CBC only",
        "Culture only"
      ],
      'B',
      "Serial.",
    ),
    q(
      'integrating-pocus-clinical-decisions-6',
      "Combining data:",
      [
        "US ignores lactate/HR",
        "Integrate US with vitals/labs/exam",
        "Labs only never US",
        "Ignore hypotension if foreshortened EF ok",
        "AI only"
      ],
      'B',
      "Integrate.",
    ),
    q(
      'integrating-pocus-clinical-decisions-7',
      "Time rule:",
      [
        "Endless stills while crashing",
        "High-yield windows first",
        "Full 25-topic exam always",
        "No images ever",
        "One rib only always"
      ],
      'B',
      "Prioritize.",
    ),
    q(
      'integrating-pocus-clinical-decisions-8',
      "Oliguria cluster often:",
      [
        "Ocular only",
        "Bladder/kidneys + volume phenotype",
        "Appendix only",
        "Calf DVT only always",
        "GB only"
      ],
      'B',
      "GU+volume.",
    ),
    q(
      'integrating-pocus-clinical-decisions-9',
      "Communication pitfall:",
      [
        "Stating uncertainty",
        "Overcalling certainty freezing wrong therapy",
        "Asking help",
        "Re-scanning",
        "Labeling"
      ],
      'B',
      "Overcall.",
    ),
    q(
      'integrating-pocus-clinical-decisions-10',
      "Pathway building:",
      [
        "Never standardize",
        "Mental checklists for common syndromes",
        "One still forever",
        "Avoid protocols",
        "Skip practice"
      ],
      'B',
      "Checklists.",
    ),
  ],
  'training-competency-credentialing-teaching': [
    q(
      'training-competency-credentialing-teaching-1',
      "Competency includes:",
      [
        "Acquisition only",
        "Acquisition, interpretation, integration, limits, documentation",
        "Billing only",
        "Shopping only",
        "Social only"
      ],
      'B',
      "Domains.",
    ),
    q(
      'training-competency-credentialing-teaching-2',
      "Credentialing is:",
      [
        "Global identical always",
        "Institutional privileging",
        "Never needed",
        "Radiologists only",
        "AI only"
      ],
      'B',
      "Local.",
    ),
    q(
      'training-competency-credentialing-teaching-3',
      "Teaching structure:",
      [
        "Humiliate",
        "Goal, hands-on, feedback, summary",
        "Silent only",
        "Take over always silent",
        "Skip safety"
      ],
      'B',
      "Pedagogy.",
    ),
    q(
      'training-competency-credentialing-teaching-4',
      "Portfolio includes:",
      [
        "Only perfect",
        "Representative including limited with reflection",
        "No images",
        "Selfies only",
        "Normals only"
      ],
      'B',
      "Real.",
    ),
    q(
      'training-competency-credentialing-teaching-5',
      "Maintenance:",
      [
        "One course forever",
        "Ongoing use, CME, QA",
        "Never rescan",
        "Avoid feedback",
        "Blogs only"
      ],
      'B',
      "Maintain.",
    ),
    q(
      'training-competency-credentialing-teaching-6',
      "Novice ethics:",
      [
        "No supervision",
        "Supervision/consent/scope",
        "Hidden practice",
        "No notes",
        "Ignore pain"
      ],
      'B',
      "Ethics.",
    ),
    q(
      'training-competency-credentialing-teaching-7',
      "Logs quality vs quantity:",
      [
        "Numbers only",
        "Reviewed quality matters beyond raw counts",
        "Never log",
        "Failures only",
        "Brand only"
      ],
      'B',
      "Quality.",
    ),
    q(
      'training-competency-credentialing-teaching-8',
      "Unsafe learner:",
      [
        "Ignore",
        "Stop, take over, private constructive debrief",
        "Public shame",
        "Allow harm",
        "Ban curiosity forever"
      ],
      'B',
      "Safety.",
    ),
    q(
      'training-competency-credentialing-teaching-9',
      "Interprofessional teaching:",
      [
        "Worthless",
        "Shared mental models improve care",
        "MDs only",
        "Avoid teams",
        "Solo only"
      ],
      'B',
      "Team.",
    ),
    q(
      'training-competency-credentialing-teaching-10',
      "After privileges still need:",
      [
        "Nothing",
        "Scope practice, document, QA, escalate appropriately",
        "Stop learning",
        "Delete policies",
        "Ignore evidence"
      ],
      'B',
      "Duties.",
    ),
  ],
  'emerging-frontiers-pocus': [
    q(
      'emerging-frontiers-pocus-1',
      "AI auto-EF poor window:",
      [
        "Always trust",
        "Reject automation on nondiagnostic images",
        "Ignore patient",
        "Delete judgment",
        "Sole arrest decision"
      ],
      'B',
      "Quality.",
    ),
    q(
      'emerging-frontiers-pocus-2',
      "Automation bias:",
      [
        "Healthy skepticism",
        "Over-trust algorithm despite contradictions",
        "Never use AI",
        "Only use AI",
        "AI legal immunity"
      ],
      'B',
      "Over-trust.",
    ),
    q(
      'emerging-frontiers-pocus-3',
      "Tele-US value:",
      [
        "Replace all local staff",
        "Remote guidance expanding access",
        "Kill privacy rules",
        "Skip notes",
        "Entertainment"
      ],
      'B',
      "Access.",
    ),
    q(
      'emerging-frontiers-pocus-4',
      "CEUS in general EM now:",
      [
        "Required for all PIV",
        "Specialized, not universal basic skill",
        "Same as gel",
        "Contraindicated worldwide forever",
        "Ocular trauma only"
      ],
      'B',
      "Specialized.",
    ),
    q(
      'emerging-frontiers-pocus-5',
      "Good research question:",
      [
        "None",
        "Does RUSH-guided care change MICU fluid/outcomes vs usual?",
        "Animals only",
        "Marketing only",
        "Unboxing only"
      ],
      'B',
      "Outcomes.",
    ),
    q(
      'emerging-frontiers-pocus-6',
      "Ethical tele-US needs:",
      [
        "No consent",
        "Privacy, consent, security, responsibility",
        "Public livestream no consent",
        "Shared passwords",
        "No credentials"
      ],
      'B',
      "Governance.",
    ),
    q(
      'emerging-frontiers-pocus-7',
      "Enduring human skill:",
      [
        "None",
        "Clinical integration, ethics, limits, leadership",
        "Button pushing only",
        "Billing only",
        "Gel warming only"
      ],
      'B',
      "Integration.",
    ),
    q(
      'emerging-frontiers-pocus-8',
      "Before clinical AI deploy:",
      [
        "Blind vendor trust",
        "Local validate, train, define failures",
        "Ignore bias",
        "Skip QA",
        "Hide from patients always"
      ],
      'B',
      "Validate.",
    ),
    q(
      'emerging-frontiers-pocus-9',
      "Equity concern:",
      [
        "Irrelevant",
        "Access gaps if only elite centers benefit",
        "Urban myth",
        "Fully solved",
        "Gel color only"
      ],
      'B',
      "Equity.",
    ),
    q(
      'emerging-frontiers-pocus-10',
      "Future-proof strategy:",
      [
        "One menu forever",
        "Fundamentals + adaptable protocols + critical appraisal",
        "Skip fundamentals",
        "Gadgets without base",
        "Never reassess"
      ],
      'B',
      "Fundamentals.",
    ),
  ],
}

export function getQuestionsForPocusSubtopic(slug: string): MksapQuestion[] {
  return pocusQuestions[slug] ?? []
}
