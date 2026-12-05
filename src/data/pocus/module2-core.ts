import type { PocusSubtopic } from '../pocus'

/** Adult POCUS — Module 2: Core Diagnostic Applications (adult patients only). Complete lectures. */
export const module2Topics: PocusSubtopic[] = [
  {
    slug: 'efast-exam',
    title: "Extended FAST (eFAST) Exam: Trauma, Free Fluid, and Pneumothorax Detection",
    shortTitle: "eFAST Exam",
    description: "Perform and interpret the adult eFAST exam for free fluid and pneumothorax in trauma and undifferentiated shock.",
    content: `## Learning Objectives

1. List eFAST views and the focused clinical question each answers in adults.
2. Acquire RUQ, LUQ, pelvic, subxiphoid cardiac, and bilateral lung windows systematically.
3. Identify free intraperitoneal and pericardial fluid on real example images and list false positives/negatives.
4. Assess lung sliding (including M-mode seashore) and understand lung-point limits.
5. Integrate eFAST into ATLS-style resuscitation without delaying critical interventions.
6. Document findings with certainty language matched to view quality and clinical stability.

## Clinical Context: Minutes That Change Trajectories

In adult trauma and selected undifferentiated shock, **eFAST** asks binary, action-linked questions: Is there free intraperitoneal fluid? Pericardial effusion? Pneumothorax pattern at scanned sites? It does **not** exclude all bleeding, all hollow-viscus injury, or all thoracic pathology.

eFAST runs **in parallel with resuscitation**, not instead of it.

![Figure 1. eFAST view map on the adult torso.](/pocus/efast-views-map.svg)

Core map: RUQ (Morison and caudal liver tip), LUQ (perisplenic/subphrenic), pelvis, subxiphoid heart, and bilateral anterior lung windows. In extreme instability, prioritize heart and lungs while the primary survey continues.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.

![Figure 2. e-FAST protocol regions (open-access schematic).](/pocus/efast/efast-protocol-schematic.jpg)

Schematic of e-FAST windows used in trauma ultrasound teaching: abdominal free-fluid pockets, pericardium, and thoracic/pleural assessment zones.

Source: Savoia P, et al. Focused Assessment with Sonography for Trauma (FAST). *J Med Ultrasound.* 2023;31:101-106. Figure 1. https://doi.org/10.4103/jmu.jmu_12_23 · PMC10413405. License: **CC BY-NC-SA 4.0** (non-commercial educational reuse with attribution).

## eFAST Mission and Limits

### What eFAST is good at
- Detecting **clinically important free fluid** in dependent peritoneal pockets
- Detecting **pericardial effusion** (especially subxiphoid)
- Suggesting **pneumothorax** where sliding is absent ± lung point

### What eFAST is bad at
- Retroperitoneal hemorrhage
- Early/minimal intraperitoneal bleeding
- Hollow viscus injury without free fluid
- Fully excluding pneumothorax (especially loculated/posterior)
- Reassuring an unstable patient solely because the screen looks “dry”

> **Resident Pearl.** Negative eFAST ≠ no injury. Negative eFAST + instability → keep looking (OR, CT if safe, other sources).

## View-by-View Technique with Example Images

### RUQ — Morison pouch and caudal liver tip

**Technique**
- Curvilinear probe; abdominal preset.
- Mid-axillary to posterior axillary line; identify liver–kidney interface.
- **Fan through** the entire Morison space.
- Sweep the **caudal liver tip / superior paracolic gutter**—the most sensitive RUQ subregion for free fluid in many series.
- Include right pleural space above the diaphragm when trained (hemothorax clues).

![Figure 3. Anatomic orientation of Morison’s pouch (hepatorenal recess).](/pocus/efast/morison-anatomy.png)

Labeled teaching image of Morison’s pouch anatomy—the dependent space between liver and right kidney where free fluid collects in the supine trauma patient.

Source: Drahreg01. *Ultrasound-image of Morison’s Pouch.* Wikimedia Commons. https://commons.wikimedia.org/wiki/File:MorisonNoText.png License: **CC BY-SA 3.0**.

![Figure 4. Normal RUQ FAST — no free fluid in Morison’s pouch.](/pocus/efast/lobo-fig3-normal-morison.jpg)

Normal right-upper-quadrant FAST view (RUQ2): hepatorenal interface without anechoic free fluid. A single normal still is **not** a complete RUQ exam—you must still sweep the caudal tip.

Source: Lobo V, et al. Caudal Edge of the Liver in the Right Upper Quadrant (RUQ) View Is the Most Sensitive Area for Free Fluid on the FAST Exam. *West J Emerg Med.* 2017;18(2):270-280. Figure 3. https://doi.org/10.5811/westjem.2016.11.30435 · PMC5305137. License: **CC BY 4.0**.

![Figure 5. Positive RUQ free fluid at the caudal liver edge (most sensitive subregion).](/pocus/efast/lobo-fig4-ff-caudal-tip.jpg)

Positive RUQ FAST: free fluid (FF) in the superior paracolic gutter around the **caudal liver edge**—often more sensitive than a mid-Morison frame alone. This is why “pretty Morison, no sweep” creates false negatives.

Source: Lobo V, et al. *West J Emerg Med.* 2017;18(2):270-280. Figure 4. https://doi.org/10.5811/westjem.2016.11.30435 · PMC5305137. License: **CC BY 4.0**.

![Figure 6. Free fluid in Morison’s pouch (additional clinical example).](/pocus/efast/morison-free-fluid.png)

Anechoic free fluid between liver and kidney. In trauma context this is hemoperitoneum until proven otherwise; in non-trauma contexts (e.g., ruptured ectopic) free fluid is still an emergency pathway.

Source: James Heilman, MD. *Fluid in between the liver and kidney…* Wikimedia Commons. https://commons.wikimedia.org/wiki/File:FluidMorisonsPouchEctop.PNG License: **CC BY-SA 3.0**.

![Figure 7. Side-by-side teaching: negative vs positive RUQ free fluid.](/pocus/efast/efast-ruq-neg-pos.jpg)

(a) Absence of free fluid — negative FAST at that frame. (b) Perihepatic/hepatorenal free fluid (arrowheads) — positive FAST assumed to be blood in the trauma context.

Source: Savoia P, et al. *J Med Ultrasound.* 2023;31:101-106. Figure 3. https://doi.org/10.4103/jmu.jmu_12_23 · PMC10413405. License: **CC BY-NC-SA 4.0**.

![Figure 8. RUQ hepato-diaphragmatic space (include in full RUQ sweep).](/pocus/efast/lobo-fig2-hepato-diaphragmatic.jpg)

RUQ teaching view including the hepato-diaphragmatic interface—fluid and pleural collections can hide here if you only stare at mid-Morison.

Source: Lobo V, et al. *West J Emerg Med.* 2017;18(2):270-280. Figure 2. https://doi.org/10.5811/westjem.2016.11.30435 · PMC5305137. License: **CC BY 4.0**.

### LUQ — Perisplenic and subphrenic spaces

**Technique**
- More posterior and cephalad than novices expect.
- Visualize spleno-diaphragmatic and splenorenal interfaces plus left paracolic gutter.
- Fluid may sit subphrenic rather than pure splenorenal.

![Figure 9. Normal LUQ FAST — spleno-diaphragmatic and splenorenal spaces.](/pocus/efast/lobo-fig5-normal-luq.jpg)

Normal left-upper-quadrant windows (LUQ1/LUQ2). Do not call LUQ negative after one anterior window—push posterior/cephalad.

Source: Lobo V, et al. *West J Emerg Med.* 2017;18(2):270-280. Figure 5. https://doi.org/10.5811/westjem.2016.11.30435 · PMC5305137. License: **CC BY 4.0**.

![Figure 10. Normal LUQ left paracolic gutter view.](/pocus/efast/lobo-fig6-luq-paracolic.jpg)

Normal LUQ3 / left paracolic gutter region—another dependent pocket that can hold free fluid in supine adults.

Source: Lobo V, et al. *West J Emerg Med.* 2017;18(2):270-280. Figure 6. https://doi.org/10.5811/westjem.2016.11.30435 · PMC5305137. License: **CC BY 4.0**.

![Figure 11. LUQ free-fluid teaching panel (protocol atlas).](/pocus/efast/efast-luq.jpg)

Left-upper-quadrant free-fluid examples from an e-FAST teaching series—compare with your live sweep of subphrenic and perisplenic recesses.

Source: Savoia P, et al. *J Med Ultrasound.* 2023;31:101-106. Figure 4. https://doi.org/10.4103/jmu.jmu_12_23 · PMC10413405. License: **CC BY-NC-SA 4.0**.

### Pelvis — Rectovesical / rectouterine pouch

**Technique**
- Transverse and longitudinal through a bladder acoustic window.
- Empty bladder reduces sensitivity—document as limited.
- Depth must reach **behind** the bladder.

![Figure 12. Normal female suprapubic FAST anatomy (spaces around bladder/uterus).](/pocus/efast/lobo-fig7.jpg)

Normal short-axis suprapubic FAST in a female patient showing lateral bladder spaces and the space between bladder and uterus / posterior to uterus—know where fluid hides.

Source: Lobo V, et al. *West J Emerg Med.* 2017;18(2):270-280. Figure 7. https://doi.org/10.5811/westjem.2016.11.30435 · PMC5305137. License: **CC BY 4.0**.

![Figure 13. Positive pelvic free fluid posterior to bladder (male patient).](/pocus/efast/lobo-fig8.jpg)

Suprapubic FAST with free fluid (FF) posterior to the bladder (anterior to prostate region)—classic positive pelvic pocket.

Source: Lobo V, et al. *West J Emerg Med.* 2017;18(2):270-280. Figure 8. https://doi.org/10.5811/westjem.2016.11.30435 · PMC5305137. License: **CC BY 4.0**.

![Figure 14. Pelvic e-FAST teaching panel.](/pocus/efast/efast-pelvis.jpg)

Pelvic free-fluid teaching images—correlate volume and clinical context (trauma vs physiologic fluid in reproductive-age women).

Source: Savoia P, et al. *J Med Ultrasound.* 2023;31:101-106. Figure 5. https://doi.org/10.4103/jmu.jmu_12_23 · PMC10413405. License: **CC BY-NC-SA 4.0**.

### Cardiac — Subxiphoid (and PLAX if needed)

**Technique**
- Flat probe under xiphoid aiming toward left shoulder; use liver as acoustic window.
- Identify anechoic separation of pericardial layers; integrate with vitals and mechanism.
- In penetrating chest trauma, do not skip this window.

![Figure 15. Pericardial effusion on ultrasound.](/pocus/efast/pericardial-effusion.png)

Circumferential anechoic fluid around the heart. In trauma, this raises cardiac injury / tamponade pathway concern—pair with clinical stability and chamber-collapse clues (advanced cardiac lecture expands physiology).

Source: James Heilman, MD. *Fluid around the heart as seen on ultrasound.* Wikimedia Commons. https://commons.wikimedia.org/wiki/File:PericardialeffusionUS.PNG License: **CC BY-SA 3.0**.

![Figure 16. Subxiphoid / cardiac e-FAST teaching panel.](/pocus/efast/efast-cardiac.jpg)

Cardiac windows from an e-FAST teaching atlas—practice recognizing effusion versus epicardial fat and pleural fluid (use PLAX aorta landmark when available).

Source: Savoia P, et al. *J Med Ultrasound.* 2023;31:101-106. Figure 6. https://doi.org/10.4103/jmu.jmu_12_23 · PMC10413405. License: **CC BY-NC-SA 4.0**.

### Lungs — Sliding survey (eFAST extension)

**Technique**
- Linear or phased array; anterior mid-clavicular zones at minimum.
- **Sliding present** → no PTX at that interspace.
- **Absent sliding** differential: PTX, mainstem intubation, apnea, adhesions, bullae, technical error.
- **Lung point** increases specificity for PTX when clearly seen.
- B-lines or lung pulse at a site argue against PTX there.

#### M-mode: Seashore (Sliding) vs Barcode (No Sliding) — real images

![Figure 17. Real M-mode seashore sign — sliding present.](/pocus/efast/seashore-sliding.jpg)

Adult lung ultrasound with M-mode through the pleural line: granular “sand” deep to the pleural line = **seashore sign** = **sliding present** at that interspace (no PTX *here*).

Source: Tinss. *Sea shore sign on a lung ultrasound.* Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Sea_shore_sign_on_a_lung_ultrasound.jpg License: **CC BY-SA 4.0**.

![Figure 18. Real M-mode lung point — seashore alternating with barcode.](/pocus/artifacts/lung-point-mmode.jpg)

M-mode showing intermittent sandy seashore segments (arrows) alternating with barcode-like stretches—the **lung point** transition, more specific for pneumothorax when clearly demonstrated. Absent sliding alone (barcode/stratosphere pattern) has a broader differential (mainstem intubation, apnea, adhesions, technical error)—always integrate multi-zone B-mode and clinical context.

Source: Gillman LM, et al. *Scand J Trauma Resusc Emerg Med.* 2009;17:34. Figure 10. https://doi.org/10.1186/1757-7241-17-34 · PMC2734531. License: **CC BY 2.0**.

![Figure 19. Lung e-FAST teaching panel (additional sliding / PTX-related patterns).](/pocus/efast/efast-lung.jpg)

Additional thoracic e-FAST teaching images—always integrate multi-zone B-mode assessment; one anterior zone does not clear an entire hemithorax.

Source: Savoia P, et al. *J Med Ultrasound.* 2023;31:101-106. Figure 7. https://doi.org/10.4103/jmu.jmu_12_23 · PMC10413405. License: **CC BY-NC-SA 4.0**.

![Figure 20. Teaching schematic summarizing seashore vs barcode.](/pocus/sliding-barcode.svg)

Quick conceptual reminder after the real M-mode images: seashore = sliding; barcode = no sliding (not automatically PTX without clinical correlation).

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.

## Free Fluid: How to Recognize It

| Observation | Interpretation notes |
| --- | --- |
| Anechoic angular collection in Morison / perisplenic / pelvis | Free fluid until proven otherwise in trauma |
| Collection at **caudal liver tip** | High-yield positive—do not stop at mid-Morison |
| Physiologic pelvic fluid (reproductive-age women) | Often small-volume—use amount, location, clinic |
| Ascites in medical patient | Not automatically “trauma positive” |
| Clotted blood | May be echogenic—do not require pure black fluid |
| Perinephric fat | Structured gray tissue, not free-flowing fluid |

## Pneumothorax Patterns — Real Image Examples

Use this gallery as a bedside pattern bank. Each finding is **site-specific** (that interspace only) unless you scan multiple zones.

### 1. Sliding present / seashore — no PTX *at this site*

| Suggests | Caveat |
| --- | --- |
| Visceral and parietal pleura apposed and moving | Does **not** clear the whole hemithorax—scan other zones |

![Figure 21. Real M-mode seashore sign (lung sliding present).](/pocus/efast/seashore-sliding.jpg)

Adult lung ultrasound: B-mode above, M-mode through the pleural line below. Granular “sand” deep to the pleural line = **seashore sign** = **sliding present**. Pneumothorax is excluded *at the sampled interspace*.

Source: Tinss. *Sea shore sign on a lung ultrasound.* Wikimedia Commons. https://commons.wikimedia.org/wiki/File:Sea_shore_sign_on_a_lung_ultrasound.jpg License: **CC BY-SA 4.0**.

### 2. Sliding absent / barcode (stratosphere) — PTX among other causes

| Suggests | Caveat |
| --- | --- |
| No pleural motion under the cursor | Differential: PTX, mainstem intubation, apnea, adhesions/pleurodesis, bullae, technical error—confirm multi-zone + clinical context |

![Figure 22. Real 2D + M-mode barcode / stratosphere sign (sliding absent).](/pocus/efast/ptx-signs-panel.jpg)

Labeled adult chest ultrasound: 2D view shows ribs, pleural line, and A-lines; M-mode shows continuous horizontal lines deep to the pleural line without sandy grain—the **barcode (stratosphere) sign** of **absent sliding**.

Source: Saraogi A. Lung ultrasound: Present and future. *Lung India.* 2015;32(3):250-257. Figure 6. https://doi.org/10.4103/0970-2113.156245 · PMC4429387. License: **CC BY-NC-SA 3.0**.

![Figure 23. Additional real M-mode barcode / stratosphere example (trauma/resuscitation context).](/pocus/artifacts/barcode-stratosphere-mmode.jpg)

Adult resuscitative chest ultrasound M-mode with barcode pattern throughout the deep field—another classic absent-sliding example from trauma ultrasonography teaching.

Source: Gillman LM, et al. *Scand J Trauma Resusc Emerg Med.* 2009;17:34. Figure 7. https://doi.org/10.1186/1757-7241-17-34 · PMC2734531. License: **CC BY 2.0**.

### 3. Lung point — high specificity for PTX

| Suggests | Caveat |
| --- | --- |
| Edge of pneumothorax where sliding returns | Not always found; absence of lung point does not exclude PTX |

![Figure 24. Real M-mode lung point — seashore alternating with barcode.](/pocus/artifacts/lung-point-mmode.jpg)

M-mode with intermittent sandy seashore segments (arrows) alternating with barcode-like stretches—the **lung point** transition. When clearly demonstrated, this is highly specific for pneumothorax.

Source: Gillman LM, et al. *Scand J Trauma Resusc Emerg Med.* 2009;17:34. Figure 10. https://doi.org/10.1186/1757-7241-17-34 · PMC2734531. License: **CC BY 2.0**.

### 4. B-lines (and lung pulse) — argue *against* PTX at that site

| Suggests | Caveat |
| --- | --- |
| Pleural surfaces apposed (B-lines arise from the pleural line and move with sliding); lung pulse = cardiac vibration transmitted to apposed pleura | B-line recognition is training-dependent; still map zones for other pathology (edema, fibrosis, pneumonia) |

![Figure 25. Real B-lines on lung ultrasound (argue against PTX at site).](/pocus/efast/li-g005.jpg)

Labeled adult lung windows showing single and multiple **B-lines** arising from the pleural line. True B-lines require pleural apposition—so **pneumothorax is not present at that site**. (Lung pulse is a dynamic M-mode finding of vertical cardiac pulsation of the pleural line without sliding—best learned live; it also argues against PTX at the sample site.)

Source: Saraogi A. *Lung India.* 2015;32(3):250-257. Figure 5. https://doi.org/10.4103/0970-2113.156245 · PMC4429387. License: **CC BY-NC-SA 3.0**.

![Figure 26. Additional B-line example (adult lung window).](/pocus/artifacts/b-lines-lung.jpg)

Further adult B-line morphology for pattern recognition—vertical laser-like lines from the pleural surface to depth.

Source: Tinss. *B lines on a lung ultrasound of a patient with fibrosis.* Wikimedia Commons. https://commons.wikimedia.org/wiki/File:B_lines_on_a_lung_ultrasound_of_a_patient_with_fibrosis.jpg License: **CC BY-SA 4.0**.

### 5. Subcutaneous emphysema — windows destroyed (E-lines)

| Suggests | Caveat |
| --- | --- |
| Soft-tissue air preventing a reliable pleural line view | Document as nondiagnostic for sliding; in trauma, soft-tissue air often coexists with underlying lung injury—treat clinically |

![Figure 27. Real E-lines from subcutaneous air (soft-tissue reverberations).](/pocus/efast/e-lines-subcutaneous-emphysema.jpg)

Panel (b): vertical **E-lines** generated by air in soft tissues (subcutaneous emphysema pattern)—reverberations that arise from above the expected pleural line and destroy a clean sliding exam. Panel (a) shows a different pathology (effusion) for contrast on the source plate.

Source: Saraogi A. *Lung India.* 2015;32(3):250-257. Figure 9. https://doi.org/10.4103/0970-2113.156245 · PMC4429387. License: **CC BY-NC-SA 3.0**.

### Quick reference summary

| Finding | Image examples above | Clinical action pearl |
| --- | --- | --- |
| Sliding / seashore | Figs 21 | No PTX *here*; keep mapping zones |
| Absent sliding / barcode | Figs 22–23 | PTX until proven otherwise *only with* clinical + multi-zone context |
| Lung point | Fig 24 | Strongly supports PTX when clear |
| B-lines (± lung pulse) | Figs 25–26 | PTX excluded *at site* |
| Subcutaneous emphysema (E-lines) | Fig 27 | Limited/nondiagnostic windows—document |

> **Resident Pearl.** Build a mental algorithm: B-lines or seashore → no PTX at site. Barcode alone → don’t rush to decompress a stable patient. Lung point → high-specificity rule-in. E-lines → you may not be seeing the pleura at all.

## Sequence Under Fire (Practical Adult Script)

1. Primary survey interventions ongoing.
2. Arrest/PEA trauma: **heart + lungs first**.
3. Hypotensive blunt trauma: RUQ (include caudal tip) → pelvis → LUQ → heart → lungs (local order varies).
4. Save clips while blood products run.
5. Closed-loop call-out: “Positive RUQ free fluid at caudal tip; pelvis dry; no pericardial effusion; bilateral anterior sliding.”

> **Student Tip.** Say findings with **location**. “Positive FAST” without saying where wastes team cognition.

## False Positives and False Negatives

| Type | Examples |
| --- | --- |
| False positive fluid | Perinephric fat, seminal vesicles, fluid-filled bowel, medical ascites mislabeled as acute bleed |
| False negative fluid | Early bleed, retroperitoneal, clotted blood, empty-bladder pelvis, incomplete caudal-tip sweep |
| False positive PTX | Mainstem intubation, bullae, apnea, adhesions, poor technique |
| False negative PTX | Loculated, posterior, small apical, unscanned zones |

## Clinical Integration Pathways

| eFAST pattern | Unstable adult | Stable adult |
| --- | --- | --- |
| + Abdominal free fluid | OR / IR pathway per trauma paradigm | CT further characterizes if appropriate |
| + Pericardial effusion | Cardiac/OR pathway consideration | Formal echo + monitoring |
| No sliding + lung point | Decompress if clinically indicated | Confirm imaging if time allows |
| All negative + unstable | Seek other hemorrhage sources | Do not discharge on eFAST alone |

## Documentation Language Examples

- “eFAST during primary survey: RUQ with anechoic free fluid at caudal liver tip on sweep; LUQ negative; pelvis limited by empty bladder; subxiphoid without pericardial effusion; anterior lung sliding present bilaterally (seashore M-mode).”
- “Negative eFAST for free fluid and anterior PTX pattern; does **not** exclude injury.”
- “Nondiagnostic LUQ due to subcutaneous emphysema.”

## Worked Vignettes

### Unstable blunt trauma, positive RUQ
**Scenario.** MVC, SBP 78, HR 128. RUQ shows angular anechoic fluid at caudal tip; pelvis dry; no effusion; sliding present.  
**Thinking.** Positive abdominal free fluid + instability → hemorrhage-control pathway, not CT tourism.  
**Action.** MTP as indicated, trauma surgery at bedside, complete eFAST quickly, prepare OR.

### Penetrating chest, subxiphoid effusion
**Scenario.** Stab wound left chest; subxiphoid shows circumferential effusion with collapse concern.  
**Thinking.** Penetrating trauma + effusion raises cardiac injury urgency.  
**Action.** Surgical pathway; avoid prolonged ED delay; continuous monitoring.

### “Negative FAST” still bleeding
**Scenario.** eFAST negative twice; pelvic binder on; progressive shock.  
**Thinking.** Retroperitoneal/pelvic bleeding may be FAST-negative.  
**Action.** Treat clinically—pelvis, IR/OR pathways; never let negative eFAST overrule shock physiology.

## Pitfalls Table

| Pitfall | Why harmful | Prevention |
| --- | --- | --- |
| Still-only mid-Morison | Miss caudal-tip fluid | Sweep liver tip / paracolic gutter |
| Superficial LUQ only | False negative | Posterior/cephalad windows |
| Empty bladder pelvis | Miss pelvic fluid | Note limitation; fill if appropriate |
| One-zone sliding = full clear | Miss PTX | Multi-zone humility |
| Probe delays airway | Wrong priorities | Parallel resuscitation |
| Medical ascites called “trauma +” without context | Wrong OR | History integration |

> **NP Quick Scan.** In trauma, communicate in one breath: **where** fluid is, cardiac window, lung sliding, and exam limits.

## Key Takeaways

- eFAST packages abdominal free fluid, pericardial, and lung-sliding questions for adult trauma/shock.
- The **caudal liver tip** is a high-yield free-fluid pocket—sweeps beat stills.
- Negative eFAST never excludes all bleeding or all PTX.
- Absent sliding has a differential; seashore supports sliding; lung point adds PTX specificity.
- Run eFAST in parallel with ATLS priorities, not instead of them.
- Document view quality, empty-bladder limits, and clinical correlation.
- Unstable + positive free fluid usually means action, not more hallway debate.

## Image Credits Summary (this lecture)

| Figures | Source | License |
| --- | --- | --- |
| Figs 4–5, 8–10, 12–13 (FAST windows) | Lobo et al., *West J Emerg Med* 2017;18:270-280 (PMC5305137) | CC BY 4.0 |
| Figs 2, 7, 11, 14, 16, 19 (e-FAST atlas panels) | Savoia et al., *J Med Ultrasound* 2023;31:101-106 (PMC10413405) | CC BY-NC-SA 4.0 |
| Figs 3, 6, 15 (Morison / effusion examples) | Wikimedia Commons (Drahreg01; James Heilman, MD) | CC BY-SA 3.0 |
| Figs 17, 21 seashore | Wikimedia Commons (Tinss) | CC BY-SA 4.0 |
| Figs 18, 23–24 barcode & lung point M-mode | Gillman et al., *Scand J Trauma Resusc Emerg Med* 2009;17:34 (PMC2734531) | CC BY 2.0 |
| Figs 22, 25, 27 (barcode panel, B-lines, E-lines) | Saraogi A., *Lung India* 2015;32:250-257 (PMC4429387) | CC BY-NC-SA 3.0 |
| Fig 26 B-lines | Wikimedia Commons (Tinss) | CC BY-SA 4.0 |
| Figs 1, 20 | PulmCritCare original schematics | Original educational figures |

## Additional Video & Reference Links

Optional further study (not required to complete this lecture). Open in a new tab when you want technique demos or extra cases:

### Videos
- [5 Minute Sono — EFAST (Jailyn Avila)](https://www.youtube.com/watch?v=2VtrOAbqBsw)
- [POCUS Geek — Extended FAST (EFAST) revised](https://www.youtube.com/watch?v=Xv0abFuo5gY)
- [Harvard Medical School CE — FAST Exam overview](https://www.youtube.com/watch?v=bsKBhAkp3fI)
- [Clarius — Extended FAST with Dr. Daniel Kim](https://www.youtube.com/watch?v=EIgaKBKlNpo)

### Open educational libraries & articles
- [The POCUS Atlas](https://www.thepocusatlas.com/) — labeled free fluid and PTX pattern examples
- [POCUS101 FAST](https://www.pocus101.com/) — view tutorials and pitfalls
- [Core Ultrasound — E-FAST](https://www.coreultrasound.com/efast/) — updated exam teaching
- [5 Minute Sono](https://5minsono.com/) — rapid view refreshers
- [LITFL Ultrasound Library](https://litfl.com/ultrasound-library/) — critical care trauma cases
- [Lobo et al. WestJEM 2017 — caudal liver edge (open access)](https://doi.org/10.5811/westjem.2016.11.30435)
- [Savoia et al. JMU 2023 — FAST review (open access)](https://doi.org/10.4103/jmu.jmu_12_23)
`,
    weight: 6,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- ATLS principles; institutional trauma pathways.
- ACEP emergency ultrasound guidelines (trauma applications).
- Evidence reviews on FAST/eFAST sensitivity and specificity limitations.
- International lung ultrasound recommendations (sliding, lung point).
- Local trauma bay documentation and image archiving standards.
`,
  },
  {
    slug: 'basic-focus-cardiac',
    title: "Basic Focused Cardiac Ultrasound (FOCUS): Parasternal, Apical, Subxiphoid Views, Pericardial Effusion, and Gross LV Function",
    shortTitle: "Basic FOCUS Cardiac",
    description: "Acquire adult FOCUS views and assess pericardial effusion and gross LV function with ASE-aligned, board-review-informed pearls.",
    content: `## Learning Objectives

1. Obtain PLAX, PSAX, apical four-chamber, and subxiphoid views in adults with appropriate presets.
2. Identify pericardial effusion and distinguish it from pleural fluid and epicardial fat.
3. Qualitatively grade gross LV systolic function for time-sensitive POCUS decisions.
4. Recognize gross RV size/strain clues and septal kinetic patterns that change pathways.
5. Apply Board Review Echo quantitative pearls cautiously and know when to escalate to comprehensive TTE.
6. Integrate FOCUS into hypotension, dyspnea, and arrest algorithms with honest window language.

## Clinical Context: Focused Questions, Not Fake Comprehensive Echo

**Focused Cardiac Ultrasound (FOCUS)** answers a small set of binary/categorical questions that change acute care. It is not a substitute for comprehensive transthoracic echocardiography when valve quantification, endocarditis evaluation, detailed diastology, prosthetic assessment, or subtle wall-motion mapping is required.

### Core FOCUS questions
1. Is there a **pericardial effusion**, and are there bedside clues to tamponade physiology?
2. Is **LV systolic function** hyperdynamic, normal, reduced, or severely reduced?
3. Is the **RV** grossly dilated or strained-appearing?
4. What is the **IVC/volume context** when paired?
5. Are windows adequate to support the claim?


![Figure 1. Adult FOCUS windows and primary questions.](/pocus/focus-windows.svg)

PLAX and PSAX for LV, AV/MV overview, and pericardium; A4C for LV/RV comparison and apical pathology clues; subxiphoid often best in shock and arrest. FOCUS is intentionally limited compared with comprehensive TTE.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Step-by-Step Adult Acquisition

### Parasternal long axis (PLAX)
- Left sternal border, 3rd–4th intercostal space; left lateral decubitus if safe.
- See LV, MV, AV, LA, ascending root portion, and **descending aorta landmark**.
- Depth: include posterior structures without drowning the heart in empty far field.


![Figure 2. PLAX anatomy landmarks for adult FOCUS.](/pocus/plax-anatomy.svg)

Identify the LV outflow path, mitral apparatus, LA, and descending thoracic aorta. The aorta landmark is essential for pericardial versus pleural fluid discrimination.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


### Parasternal short axis (PSAX)
- Rotate ~90° from PLAX.
- Mid-papillary level: circumferential LV function and septal shape.
- AV level and mitral levels add context for trained users; mid-pap is the POCUS workhorse for function.

### Apical four-chamber (A4C)
- Point to the **true apex**; probe on apex beat when palpable.
- Avoid **foreshortening**—a fat, round LV that is cut too high pretends EF is better than it is.
- Compare RV:LV size (gross).


![Figure 3. Apical foreshortening versus true long-axis A4C.](/pocus/a4c-foreshorten.svg)

Foreshortened apex truncates the LV long axis, underestimates cavity size, and overestimates systolic function. Lengthen the long axis before calling ‘normal EF.’

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


### Subxiphoid
- Flat probe under xiphoid toward left shoulder; liver acoustic window.
- Often the only available window in ventilated, post-op, or coding adults.
- Excellent for pericardial effusion detection.


> **Student Tip.** If you cannot get any window, say so. Subxiphoid saves careers in codes.


## Pericardial Effusion vs Pleural Fluid vs Fat


![Figure 4. PLAX landmark: pericardial fluid anterior to descending aorta versus pleural fluid posterolateral.](/pocus/pericardial-vs-pleural.svg)

Use the descending aorta every time on PLAX. Pericardial fluid tracks anterior to the descending aorta; pleural fluid lies posterolateral to it. Epicardial fat is anterior, granular, and moves with the heart.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


| Feature | Pericardial effusion | Pleural fluid | Epicardial fat |
| --- | --- | --- | --- |
| PLAX vs aorta | Anterior to desc. aorta | Posterolateral to aorta | N/A (anterior heart) |
| Appearance | Anechoic/complex separation of pericardial layers | Anechoic space in pleural compartment | Granular, moves with myocardium |
| Dependence | May be circumferential or loculated | Follows pleural spaces | Fixed anterior pattern |
| Action | Tamponade pathway if physiology + clinic | Drain decision with lung US | Do not call fat “effusion” |

### Effusion size language (qualitative)
| Size | Practical note |
| --- | --- |
| Small | May be localized; still real |
| Moderate | Circumferential possible |
| Large | Large separation—may be chronic and tolerated |

**Rate of accumulation + chamber collapse + blood pressure/perfusion** matter more than millimeters alone.


![Figure 5. Conceptual tamponade physiology cues for bedside integration.](/pocus/tamponade-physiology.svg)

FOCUS can show effusion and supportive signs (e.g., RA/RV collapse patterns, plethoric IVC in spontaneously breathing patients), but treatment decisions integrate shock, JVP/IVC, electrical alternans, and urgency. When uncertain, escalate imaging and specialists.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Gross LV Function Rubric

| Pattern | Visual bedside meaning | Common contexts |
| --- | --- | --- |
| Hyperdynamic | Small cavity, vigorous walls, often end-systolic obliteration | Hypovolemia, vasodilation/sepsis |
| Normal | Mid-normal excursion/thickening appearance | Many acute illnesses |
| Reduced | Mild–moderate global impairment | Cardiomyopathy, ischemia, sepsis cardiomyopathy |
| Severely reduced | Minimal excursion | Cardiogenic shock pathway |

Do **not** invent a fake precise EF (e.g., “EF 47%”) from one off-axis handheld clip. Category + confidence is safer.


> **Resident Pearl.** Foreshortened A4C makes EF look better than it is. Fix the window before you fix the pressors.


## RV Clues at FOCUS Level

- Gross RV dilation (A4C RV appearing larger than LV is a red flag pattern).
- Septal kinetics on PSAX:
  - **Pressure overload** → systolic septal flattening (“D-sign” in systole)
  - **Volume overload** → more diastolic flattening pattern (advanced nuance)
- McConnell-like patterns and formal strain metrics are beyond basic FOCUS certainty—escalate when PE management hinges on fine RV characterization.

## Board Review Echo Pearls (Quantitative Literacy)

The following pearls are for **literacy and escalation intelligence**, not for forcing full valve labs into every FOCUS exam.  
**Source citation:** From user’s personal **Board Review – Echo** materials in Google Drive (EchoSAP Learning Points; Valvular Stenosis; Valvular Regurgitation notes; ASE-related PDFs).

| Pearl | Formula / rule | FOCUS-level use |
| --- | --- | --- |
| Simplified Bernoulli | ΔP = 4v² | Peak velocity → pressure gradient concept |
| Expanded Bernoulli | 4(v₂² − v₁²) when proximal velocity not negligible | Avoid overestimating gradients |
| Mean vs peak | Mean gradient often ~**70% of peak** | EchoSAP-style board pearl |
| Stroke volume (LVOT) | SV ≈ **0.785 × d² × VTI** | Continuity thinking; d is LVOT diameter |
| Dimensionless index (AS) | **DI ≤ 0.25** suggests severe AS when measurable | Low-flow states confound absolute gradients |
| Low-flow AS | AS severity is **flow-dependent** | Low SV can mask severe AS—escalate |
| Regurgitation | Multiparametric ASE severity | Do not over-quantify on FOCUS alone |
| RV septal kinetics | Pressure vs volume overload patterns | PSAX D-sign timing literacy |


> **NP Quick Scan.** If management needs DI, mean gradient, or valve area, order comprehensive echo—don’t cosplay the echo lab with one off-axis clip.


### Continuity intuition (advanced users)
SV continuity: flow through LVOT equals flow through aortic valve (absent shunt).  
AVA concepts use SV / VTI_AV thinking. If you cannot measure LVOT diameter accurately, you cannot claim AVA.

## When to Escalate to Comprehensive Echo / Cardiology

- Valve disease quantification for intervention decisions
- Endocarditis evaluation
- Detailed diastolic function
- Prosthetic valves
- Unclear tamponade physiology with high stakes
- Regional WMA mapping for revascularization decisions when it changes care
- Poor windows with critical decisions pending
- Suspected low-flow severe AS, dynamic LVOT obstruction details, complex congenital (adult)

## Clinical Integration

| Scenario | FOCUS contribution |
| --- | --- |
| Undifferentiated shock | Empty hyperdynamic LV vs pump failure vs effusion vs RV strain clues |
| Post-intubation hypotension | Preload dependence vs new RV failure vs underfill |
| Dyspnea | Couple with lung US (B-lines vs dry A-lines) |
| Arrest (PEA) | Treatable findings: tamponade, profound underfill, massive RV—while not interrupting high-quality CPR inappropriately |

## Worked Vignettes

### Sepsis with hyperdynamic LV

**Scenario.** A 67-year-old with pneumonia, MAP 55 on norepinephrine, warm extremities. FOCUS: hyperdynamic LV, no effusion, small IVC with collapsibility (spontaneous breathing trial context).

**Thinking.** Pattern fits distributive shock with possible preload responsiveness—not primary cardiogenic failure.

**Action.** Continue source control and sepsis bundle; cautious fluids if lungs tolerate; reassess serially; do not start inotropes for ‘shock’ without pump failure phenotype.


### Malignancy and clear lungs, low voltage

**Scenario.** A 71-year-old with lung cancer, progressive dyspnea, clear A-lines, low voltages. Subxiphoid: large effusion with RA collapse; BP 88/60.

**Thinking.** Effusion + clinic + collapse signs raise tamponade physiology concern.

**Action.** Urgent pericardial drainage pathway, avoid high PEEP if possible until decompressed, continuous monitoring, formal imaging as time allows without delaying care.


### Syncope, harsh systolic murmur, low stroke volume concern

**Scenario.** An 82-year-old with syncope and loud AS murmur; FOCUS shows thick LV, calcified AV without quantitative Doppler.

**Thinking.** Board pearls matter: gradients are flow-dependent; DI and proper Doppler windows need comprehensive study.

**Action.** Do not claim ‘moderate AS’ from visual calcium alone. Admit/monitor, avoid hypotensive meds pitfalls, urgent comprehensive TTE, cardiology involvement.


## Documentation Language Examples

- “FOCUS: adequate PLAX/PSAX/subxiphoid. No pericardial effusion. LV grossly normal/hyperdynamic/reduced/severely reduced. RV not grossly dilated on A4C. Limitations: incomplete A4C due to habitus.”
- “Large pericardial effusion with RA collapse on subxiphoid; clinical concern for tamponade; cardiology/CT surgery notified.”
- “Nondiagnostic cardiac windows; cannot assess LV function.”

## Pitfalls Table

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| Fat called effusion | Unnecessary procedures | Texture + location rules |
| Pleural called pericardial | Wrong drainage target | PLAX aorta landmark |
| Foreshortened “normal EF” | Miss pump failure | True apex; multiwindow |
| Fake precise EF | False precision | Categorical grading |
| Visual AS severity | Wrong OR/TAVR path | Escalate for quant |
| CPR interruption for “perfect PLAX” | Outcome harm | Subxiphoid pulse checks per protocol |

## Key Takeaways

- FOCUS answers focused cardiac questions; it is not comprehensive TTE.
- Master PLAX landmarks to separate pericardial from pleural fluid.
- Avoid apical foreshortening when estimating systolic function.
- Grade LV categorically; escalate for valve quantification and DI/AVA needs.
- Board pearls: Bernoulli 4v², mean~70% peak, SV=0.785×d²×VTI, DI≤0.25, low-flow AS traps, RV pressure vs volume septal kinetics (user Board Review – Echo, Google Drive).
- Subxiphoid is often the shock/arrest window of choice.
- Honest nondiagnostic language protects patients when windows fail.

## Curated Open Visual Library (Adult Cases)

Use these open educational collections for additional labeled clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Cardiac](https://www.thepocusatlas.com/)** — Effusion, function, RV strain examples.
- **[POCUS101 Cardiac](https://www.pocus101.com/)** — Window tutorials and probe positions.
- **[Core Ultrasound — Echo](https://www.coreultrasound.com/)** — Acute care cardiac teaching.
- **[5 Minute Sono — Cardiac](https://5minsono.com/)** — Rapid FOCUS refreshers.
- **[ASE Guidelines Portal](https://www.asecho.org/)** — Comprehensive and FOCUS-related standards.`,
    weight: 7,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- Via et al. International evidence-based recommendations for focused cardiac ultrasound.
- ASE guidelines on chamber quantification and comprehensive TTE (escalation standards).
- ASE right heart assessment guidelines (context for RV findings).
- ACEP emergency ultrasound guidelines (cardiac applications).
- **From user’s personal Board Review – Echo materials in Google Drive:** EchoSAP Learning Points; Valvular Stenosis notes; Valvular Regurgitation notes; related ASE PDFs (Bernoulli, mean vs peak gradient, dimensionless index, SV/continuity, low-flow AS, RV overload septal kinetics).
`,
    videos: [
      { youtubeId: "EIgaKBKlNpo", title: "Extended FAST including cardiac window context (Clarius / Dr. Daniel Kim)" }
    ],
  },
  {
    slug: 'lung-pleural-ultrasound',
    title: "Lung and Pleural Ultrasound: A-lines, B-lines, Sliding, Consolidation, and Pleural Effusion",
    shortTitle: "Lung & Pleural Ultrasound",
    description: "Interpret adult lung ultrasound patterns for dyspnea, edema, consolidation, effusion, and pneumothorax clues.",
    content: `## Learning Objectives

1. Acquire anterior and posterolateral lung windows in adults using a zone-based approach.
2. Define A-lines, B-lines, lung sliding, consolidation, and pleural effusion signs.
3. Differentiate common pattern profiles cautiously (including cardiogenic interstitial patterns).
4. Identify pleural effusion and plan conceptually safe sampling zones.
5. Integrate lung ultrasound with cardiac views in adult respiratory failure.
6. List major false positives for absent sliding and overcalled B-lines.

## Clinical Context: The Lung Is an Artifact Organ

Air scatters ultrasound. Adult lung POCUS therefore reads **pleural-surface artifacts and consolidations**, not a CT-style parenchymal tour. That limitation is also its power: in minutes you can separate many dry-lung from wet-lung patterns, find effusions, and support PTX assessment—at the bedside without transport.


![Figure 1. Adult lung ultrasound pattern panels: A, B, C, and A′ (no sliding) concepts.](/pocus/lung-ultrasound-patterns.svg)

A-profile suggests aerated lung surface with sliding; multiple B-lines indicate interstitial syndrome at that zone; C-profile is consolidation; absent sliding raises pneumothorax among other causes. Profiles guide thinking—they do not replace clinical integration.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Zone-Based Acquisition (Adult)


![Figure 2. Practical adult lung zones for systematic scanning.](/pocus/lung-zones.svg)

Scan anterior and lateral zones bilaterally at minimum for dyspnea protocols; add posterior zones when position allows. Count and map findings—diffuse vs focal patterns change the differential.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


### Technique essentials
- Patient upright or semi-upright if possible for effusions; supine for trauma/PTX anterior survey.
- Linear probe for pleural detail; phased/curvilinear for efficient multi-zone and deeper effusion assessment.
- Depth: pleural line in upper third to mid screen for sliding/B-lines; increase depth for large effusions.
- Save clips for sliding and B-line burden.


> **Resident Pearl.** Count zones. One B-line is not flash pulmonary edema. Diffuse bilateral B-lines mean something different from a single focal cluster.


## Key Signs — Definitions Table

| Sign | What you see | Meaning (pattern level) |
| --- | --- | --- |
| **Lung sliding** | To-and-fro pleural shimmer | Visceral/parietal sliding; argues against PTX at site |
| **A-lines** | Horizontal reverberations | Aerated surface pattern |
| **B-lines** | Vertical laser artifacts from pleural line, erase A-lines, move with sliding | Interstitial syndrome if multiple per zone |
| **Consolidation** | Tissue-like lung ± dynamic air bronchograms | Pneumonia, atelectasis, contusion, etc. |
| **Quad sign / sinusoid** | Effusion geometry on B/M-mode | Pleural fluid patterns |
| **Lung point** | Sliding ↔ no-sliding border | High specificity PTX when clear |
| **Lung pulse** | Pleural pulse transmitted without sliding | Argues against PTX at site (training) |


![Figure 3. Sliding versus barcode/stratosphere teaching patterns.](/pocus/sliding-barcode.svg)

M-mode seashore (sliding) vs barcode (no sliding) supports education. Always reconcile with B-mode multi-zone assessment and the clinical story—mainstem intubation can abolish sliding without PTX.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Pattern Recognition for Dyspnea (Practical)

| Pattern | Typical bedside thought | Next integration |
| --- | --- | --- |
| Bilateral sliding + A-lines | Dry anterior lungs | Think PE, COPD/asthma, non-pulmonary—don’t stop workups solely on A-lines |
| Bilateral multiple B-lines | Interstitial syndrome | Cardiogenic edema vs noncardiogenic; add cardiac/IVC/history |
| Focal B-lines / consolidation | Pneumonia, focal process | CXR/CT as needed; antibiotics per clinic |
| Large effusion | Contribution to dyspnea | Drainage decision + safety views |
| Absent sliding ± lung point | PTX pathway | Stability decides urgency |


> **Student Tip.** A-lines do not ‘rule out PE.’ They say the anterior surface is aerated—not that emboli are absent.


## Pleural Effusion

### Findings
- Anechoic (or complex/echogenic) collection above diaphragm with compressive atelectasis possible.
- Spine sign: visualization of vertebral bodies above diaphragm through fluid.
- Estimate size qualitatively; mark safe pockets with anatomy (diaphragm, organs, lung edge).

### Complexity
| Appearance | Think about |
| --- | --- |
| Simple anechoic | Transudate possible—but don’t diagnose chemistry by US alone |
| Complex septated | Exudate/empyema possibilities—may need different drainage strategy |
| Homogeneously echogenic | Hemothorax/exudate considerations |


> **NP Quick Scan.** Before any thoracentesis: identify diaphragm, fluid, lung edge, and safe depth—then use real-time guidance when available.


## Pneumothorax Pathway (Lung US Role)

1. Anterior sliding present → PTX unlikely **at that site**
2. Sliding absent → broaden differential; multi-zone
3. Lung point → supports PTX
4. Unstable + high suspicion → treat without delay for perfect images
5. Post-procedure checks: document sliding after central lines / biopsies when indicated

## Integration with Cardiac FOCUS

| Lung pattern | Cardiac pairing | Management lean |
| --- | --- | --- |
| Diffuse B-lines | Dilated poorly functional LV / high filling clues | Diuresis/afterload pathway more than fluids |
| Diffuse B-lines | Hyperdynamic small LV | Noncardiogenic possibilities; careful fluids |
| Dry A-lines + RV strain clues | PE pathway considerations | Risk stratify; definitive testing |
| Unilateral consolidation | Usually not primary cardiogenic edema alone | Infection/obstruction workup |


![Figure 4. Conceptual link toward protocolized dyspnea algorithms (e.g., BLUE-style thinking).](/pocus/blue-protocol-flow.svg)

Basic lung US patterns are the building blocks of advanced BLUE/RUSH-style pathways taught later. Master signs first; protocols second.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Normal vs Pathologic Summary

| Finding | Often normal / expected | Pathologic pattern |
| --- | --- | --- |
| Few isolated B-lines | Dependent bases in some adults | ≥3 B-lines per zone, multi-zone bilateral |
| A-lines + sliding | Healthy aerated surface | A-lines without sliding → A′ concern |
| Small physiologic tracks | Rare thin anechoic | New/large symptomatic effusion |
| Dependent atelectasis | Post-op shallow breathing | Lobar consolidation with clinic of pneumonia |

## Worked Vignettes

### Flash edema after fluids

**Scenario.** A 78-year-old with sepsis received 3 L crystalloid; now hypoxic with bilateral crackles. Lung US: diffuse bilateral B-lines; cardiac: reduced LV.

**Thinking.** Iatrogenic volume overload phenotype on a vulnerable LV.

**Action.** Stop fluids, oxygen/NIV as indicated, diuresis/vasopressors per MAP, serial lung US to track B-line burden.


### COPD vs edema decision

**Scenario.** A 69-year-old smoker with dyspnea; unclear volume exam. Anterior zones mostly A-lines with sliding; posterolateral scant B-lines; LV hyperdynamic.

**Thinking.** Not a classic diffuse cardiogenic B-line pattern; favors alternative dyspnea causes though mixed disease exists.

**Action.** Treat bronchospasm as indicated, avoid reflexive large diuresis, consider PE workup if risk high, formal imaging as needed.


### Post-central-line desaturation

**Scenario.** After right IJ line, SpO2 falls; decreased right breath sounds debated. US: absent sliding right anterior with lung point; left sliding present.

**Thinking.** High concern for iatrogenic PTX.

**Action.** If unstable, decompress per protocol; if stable, confirm with institutional pathway (US/CXR) without delaying needed care; stop further elective attempts on that side.


## Documentation Language Examples

- “Lung US 8-zone: bilateral anterior A-lines with sliding; posterolateral right consolidation with dynamic air bronchograms; small right effusion.”
- “Diffuse bilateral B-lines (≥3/zone) consistent with interstitial syndrome; correlate with heart failure pathway.”
- “Anterior sliding present bilaterally; cannot exclude loculated posterior pneumothorax.”
- “Right pleural effusion with clear pocket; diaphragm identified; suitable for guided thoracentesis.”

## Pitfalls Table

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| One B-line = edema | Wrong diuresis | Zone counting + distribution |
| Absent sliding = auto chest tube | Wrong procedure | Differential + clinic |
| Ignoring posterior zones | Miss consolidation/effusion | Sit up / logroll if safe |
| Calling all consolidations pneumonia | Miss atelectasis/tumor/contusion | Clinic + air bronchograms nuance |
| Thoracentesis without diaphragm view | Organ puncture | Always map diaphragm |
| No cardiac pairing in shock/dyspnea | Incomplete phenotype | Add FOCUS when relevant |

## Key Takeaways

- Lung US interprets pleural artifacts and consolidations, not full CT anatomy.
- Map zones: distribution of A/B-lines and consolidations drives differentials.
- Sliding present argues against PTX at that site; absent sliding is multifactorial.
- Multiple bilateral B-lines define interstitial syndrome—integrate with cardiac findings.
- Effusion assessment includes complexity and safety landmarks before drainage.
- A-lines never fully exclude PE or other dry-lung emergencies.
- Save clips and document unscanned regions honestly.

## Curated Open Visual Library (Adult Cases)

Use these open educational collections for additional labeled clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Lung](https://www.thepocusatlas.com/)** — A/B-lines, PTX, consolidation, effusion examples.
- **[POCUS101 Lung](https://www.pocus101.com/)** — Zone technique tutorials.
- **[Core Ultrasound — Lung](https://www.coreultrasound.com/)** — Respiratory failure pattern teaching.
- **[5 Minute Sono — Lung](https://5minsono.com/)** — Rapid sign refreshers.
- **[LITFL Lung Ultrasound](https://litfl.com/ultrasound-library/)** — Critical care lung cases.`,
    weight: 8,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- International evidence-based recommendations for point-of-care lung ultrasound.
- BLUE protocol literature (Lichtenstein and subsequent validations)—pattern concepts.
- ACEP emergency ultrasound guidelines (thoracic applications).
- Institutional thoracentesis safety policies and training requirements.
`,
  },
  {
    slug: 'aaa-screening-aortic-pathology',
    title: "Abdominal Aortic Aneurysm (AAA) Screening and Aortic Pathology",
    shortTitle: "AAA & Aortic Pathology",
    description: "Screen the adult abdominal aorta for aneurysm and recognize POCUS limits for dissection and rupture.",
    content: `## Learning Objectives

1. Identify the adult abdominal aorta in proximal, mid, and distal segments using vertebral landmarks.
2. Measure aneurysm diameter with outer-to-outer technique in transverse and confirm longitudinally.
3. Differentiate aorta from IVC and other cystic structures.
4. Recognize bedside ultrasound strengths (diameter) and weaknesses (rupture detection).
5. Integrate AAA findings into pathways for unstable older adults with pain, syncope, or shock.
6. Document diameter, location, iliac involvement when seen, and exam limitations.

## Clinical Context: The Silent Killer You Can Measure in Minutes

Older adults with back, flank, or abdominal pain, syncope, or unexplained hypotension may harbor an **abdominal aortic aneurysm (AAA)**. Bedside ultrasound is excellent for **detecting and measuring** AAA diameter and imperfect for proving **rupture** (often retroperitoneal). A large AAA in an unstable patient is an emergency activation trigger—not a curiosity.

This lecture is **adult patients only**.


![Figure 1. Abdominal aortic measurement concept: outer-to-outer AP diameter at key levels.](/pocus/aaa-measure.svg)

Measure outside wall to outside wall in true transverse (orthogonal to vessel long axis). Proximal, mid, and distal segments matter; note thrombus and iliac extension when visible. Save labeled stills with calipers.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Anatomy Landmarks

- Aorta lies anterior to the vertebral body shadow, typically **left of midline**.
- IVC is rightward, thinner-walled, and compressible / respiratory-phasic (when accessible).
- Proximal: near celiac/SMA origins when visible.
- Distal: approach bifurcation into iliacs.
- Retroperitoneum hides rupture—do not expect a Hollywood “free fluid everywhere” picture.

## Step-by-Step Technique

1. Curvilinear probe, abdominal preset, adequate depth.
2. Start epigastrium in transverse; identify vertebral shadow + pulsatile round aorta.
3. Slide caudally to bifurcation; sample proximal/mid/distal.
4. Measure **outer wall to outer wall** maximal AP (and lateral if needed) diameter.
5. Confirm in longitudinal; avoid oblique cuts that falsely enlarge diameter.
6. If AAA present, note mural thrombus, max diameter, approximate length/location, iliacs if seen.
7. In unstable patients: once large AAA identified, **parallel resuscitation + vascular activation**—don’t ritualistically complete a teaching scan.


> **Resident Pearl.** Measure outer-to-outer and save labeled stills with calipers. Arguments about 4.8 vs 5.1 cm need proof.


## Diameter Interpretation (Adult Practical Table)

| AP diameter (approx) | Typical language | Action lean |
| --- | --- | --- |
| <3.0 cm | Normal caliber (common definition threshold) | Routine care as indicated |
| 3.0–4.4 cm | Small AAA | Outpatient vascular pathways if stable |
| 4.5–5.4 cm | Moderate AAA | Expedited specialty follow-up |
| ≥5.0–5.5 cm | Large (threshold varies by sex/guidelines) | Urgent specialty pathways; emergency if unstable |
| Rapid growth (history) | High concern | Expedite regardless of single cutoff |

Guidelines thresholds vary slightly by sex and society—know local vascular agreements.

## Aorta vs IVC vs Mimics

| Structure | Clues |
| --- | --- |
| Aorta | Thick walls, noncompressible, vertebral-associated, left of midline, arterial pulsation |
| IVC | Rightward, compressible, respiratory variation, thinner wall |
| Bowel cyst / other | Nonvascular, wrong landmark relationships |
| Para-aortic nodes | Not tubular continuous to bifurcation |


> **Student Tip.** If it compresses easily, it is not the abdominal aorta.


## Rupture and Acute Aortic Syndromes — Humility Zone

### What POCUS can do
- Identify large AAA that explains shock risk
- Sometimes show retroperitoneal hematoma clues or hemoperitoneum (insensitive)
- Support alternative diagnoses (e.g., free fluid from other sources, cardiac causes)

### What POCUS cannot reliably do
- Exclude rupture
- Fully evaluate thoracic aortic dissection
- Replace CT angiography when the patient is stable enough and diagnosis remains uncertain


> **NP Quick Scan.** In shock with a large AAA, call for help early—ultrasound starts the race; it does not finish the repair.


## Clinical Integration Pathways

| Scenario | Bedside US role | Next |
| --- | --- | --- |
| Unstable + large AAA | Diagnostic trigger | Vascular/OR/ED protocol activation, permissive resuscitation strategies per team |
| Stable + AAA found | Diameter documentation | Labs, cross-sectional imaging, vascular referral timing by size |
| Stable + high suspicion, aorta not seen | Document nondiagnostic | CT angiography if appropriate |
| Syncope workup older adult | Opportunistic aorta view | Don’t skip cardiac/neuro differentials |


![Figure 2. Keep AAA scanning inside diagnostic intent and escalation scope.](/pocus/pocus-scope-of-practice.svg)

Finding a 6 cm AAA is not the end of clinical thinking—hemodynamics, rupture likelihood, goals of care, and operative candidacy all matter. POCUS informs; teams decide.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Measurement Technique Details

1. Obtain a true short-axis circle (not oval from oblique probe angle).
2. Place calipers on the **outer** echogenic wall to the opposite **outer** wall.
3. Prefer anteroposterior diameter; add transverse diameter if asymmetric/saccular.
4. If mural thrombus is present, still measure outer wall to outer wall (do not measure only residual lumen).
5. Longitudinal view confirms fusiform shape and helps avoid tangent-slice overestimation.
6. When iliac arteries are seen, note aneurysmal dilation separately—isolated iliac aneurysms also matter.

### Thrombus and shape notes
| Feature | Why it matters |
| --- | --- |
| Circumferential mural thrombus | Common in large AAA; lumen looks smaller than true diameter |
| Saccular morphology | May warrant heightened concern and specialty input |
| Mobile intraluminal strands | Rare; image quality and clinical context |
| Adjacent free fluid | Not required for rupture diagnosis; still report if present |

## Documentation Language Examples

- “Abdominal aorta visualized proximal/mid/distal. Maximal outer-to-outer AP diameter 5.8 cm in mid-infrarenal segment with mural thrombus; iliacs incompletely seen. No free intraperitoneal fluid. Clinical concern for symptomatic AAA; vascular surgery notified.”
- “Limited study: distal aorta obscured by bowel gas; AAA cannot be excluded.”
- “Aorta 2.4 cm throughout visualized segments; no aneurysm identified on adequate views.”

## Worked Vignettes

### Syncope and back pain

**Scenario.** A 79-year-old with syncope, diaphoresis, SBP 90, tearing back pain. Bedside US: 6.2 cm AAA, no intraperitoneal fluid.

**Thinking.** Large AAA + instability is a vascular emergency even without sonographic rupture signs.

**Action.** Activate massive transfusion/vascular pathway per protocol, large-bore access, careful BP strategy per team, prepare OR/IR; do not wait for CT if unstable.


### Incidental 3.8 cm AAA on RUQ scan

**Scenario.** A 68-year-old scanned for biliary colic; aorta measured 3.8 cm while sliding through epigastrium.

**Thinking.** Small AAA in stable patient needs documentation and outpatient vascular follow-up, not ED panic.

**Action.** Complete indicated biliary care, document diameter with images, arrange surveillance pathway, risk factor counseling.


### Gas-obscured aorta, high suspicion

**Scenario.** Obese adult with hypotension and known smoking history; only proximal aorta seen at 2.6 cm; mid/distal invisible.

**Thinking.** Incomplete visualization is nondiagnostic for AAA exclusion.

**Action.** State limitation clearly; if still unstable, treat as undifferentiated shock with broad hemorrhage/obstructive/cardiogenic search (RUSH); CT when safe.


## Pitfalls Table

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| Inner-to-inner only / wrong borders | Undersize AAA | Outer-to-outer standard |
| Oblique slice | Oversize diameter | True transverse + long confirm |
| Measuring IVC | False AAA | Landmark + noncompressibility |
| “No free fluid = no rupture” | False reassurance | Retroperitoneal blindness |
| Teaching scan delays activation | Mortality | Parallel team actions |
| Ignoring iliac aneurysms | Incomplete risk | Follow bifurcation when feasible |

## Key Takeaways

- AAA POCUS shines at diameter detection/measurement, not rupture exclusion.
- Use vertebral landmark, left-of-midline aorta, outer-to-outer calipers.
- Sample proximal, mid, and distal segments; confirm longitudinally.
- Compressibility distinguishes IVC/mimics from aorta.
- Unstable + large AAA triggers activation pathways immediately.
- Nondiagnostic gas-filled abdomens require honest escalation language.
- Save labeled measurements—size drives specialty timing.

## Curated Open Visual Library (Adult Cases)

Use these open educational collections for additional labeled clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Aorta](https://www.thepocusatlas.com/)** — AAA examples and measurement teaching images.
- **[POCUS101 Aorta](https://www.pocus101.com/)** — Technique walkthroughs.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Acute aortic ultrasound teaching.
- **[5 Minute Sono — Aorta](https://5minsono.com/)** — Rapid AAA refreshers.`,
    weight: 9,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- SVS / societal AAA practice guidelines (diameter thresholds and surveillance—use current local standards).
- ACEP emergency ultrasound guidelines (aortic applications).
- Trauma and emergency vascular pathways for symptomatic AAA.
- Institutional documentation standards for measurements and notifications.
`,
  },
  {
    slug: 'hepatobiliary-gallbladder',
    title: "Hepatobiliary and Gallbladder Ultrasound: Cholecystitis, Stones, and Biliary Dilation",
    shortTitle: "Hepatobiliary & Gallbladder",
    description: "Adult RUQ ultrasound for stones, cholecystitis signs, and biliary dilation clues.",
    content: `## Learning Objectives

1. Locate the adult gallbladder in subcostal and intercostal windows with positional maneuvers.
2. Identify gallstones using echogenicity, clean shadowing, and mobility features.
3. Apply cholecystitis as a sonographic syndrome integrated with clinical findings—not a single sign.
4. Measure common bile duct when indicated and trained, with awareness of age-related norms.
5. Recognize pitfalls including contracted GB, edge shadow, WES complex, and gas.
6. Integrate hepatobiliary POCUS with labs, surgical consultation, and alternative diagnoses.

## Clinical Context: RUQ Pain Needs a Syndrome, Not a Single Pixel

Gallstones are common; acute cholecystitis is a **clinical–sonographic syndrome**. Wall thickening alone is nonspecific (heart failure, hypoalbuminemia, hepatitis, ascites). Sonographic Murphy sign requires disciplined technique. Adult POCUS excels at **finding stones**, supporting cholecystitis probability, and detecting biliary dilation clues—while knowing when to escalate to radiology US/CT/MRCP/surgery.


![Figure 1. Gallstone with clean acoustic shadow schematic.](/pocus/gb-stone-shadow.svg)

True stones are echogenic with clean posterior shadowing and often move with patient position unless impacted in the neck. Edge refraction shadows at the neck can mimic stones—challenge with multiple angles and patient maneuvers.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Technique — Adult Gallbladder

1. Curvilinear probe; abdominal preset.
2. Start subcostal sagittal/oblique along the costal margin; use the liver as window.
3. Ask for deep inspiration; roll to **left lateral decubitus** to bring GB forward.
4. Obtain **long and short axes**; sweep neck to fundus.
5. Intercostal windows when subcostal fails (body habitus, bowel gas).
6. Emergency scanning proceeds even if not NPO—document limitation (contracted GB after meals).


![Figure 2. Gallbladder and portal triad relationship for CBD context.](/pocus/cbd-gb-anatomy.svg)

Identify the portal vein and common duct anterior to it in the porta hepatis when measuring CBD. Know your training limits for duct measurement and when to request departmental imaging.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


### Patient positioning toolbox
| Position | Benefit |
| --- | --- |
| Supine | Starting survey |
| Left lateral decubitus | GB mobility; stone movement |
| Semi-upright | Sometimes reduces bowel gas |
| Prone/oblique variants | Rare rescue windows |


> **Student Tip.** No GB in the usual spot? Check for prior cholecystectomy scars/history before declaring ‘absent.’


## Gallstones — Criteria and Variants

| Feature | Interpretation |
| --- | --- |
| Echogenic focus + **clean shadow** | Classic stone |
| Mobility with position | Confirms freely mobile stone |
| Impacted neck stone | May not move; still real if body + shadow |
| Multiple stones | Cast confluent shadows |
| **WES complex** | Wall-Echo-Shadow: packed stones, lumen hard to see |
| Polyps | Non-shadowing, non-mobile soft tissue foci (not all need ED action) |

## Acute Cholecystitis — Sonographic Support (Not One Sign)

Supportive findings (combine):
- Gallstones or sludge
- Gallbladder wall thickening (often >3 mm—context dependent)
- Sonographic Murphy sign (probe pressure on GB fundus reproduces the patient’s pain)
- Pericholecystic fluid
- Distended GB (volume context)

| Sign | Strength | Nonspecific pitfalls |
| --- | --- | --- |
| Stones | Strong association | Stones without cholecystitis common |
| Wall thick | Supportive | HF, hypoalbuminemia, hepatitis, CKD, ascites |
| Sonographic Murphy | Useful if done correctly | Guarding, altered mental status invalidates |
| Pericholecystic fluid | Supportive | Ascites, other fluid sources |
| Alone wall thick | Weak | Never diagnose on wall alone |


> **Resident Pearl.** Sonographic Murphy requires pressure on the GB itself with reproduction of the patient’s exact pain—not ‘everywhere hurts.’


## Sludge, Acalculous Disease, and Critical Illness

- **Sludge:** dependent, mobile, low-to-mid level echoes without clean stone shadow; optimize gain to avoid fake sludge.
- **Acalculous cholecystitis:** critically ill adults (ICU)—harder diagnosis; low threshold for surgical/radiology escalation.
- **Emphysematous patterns / perforation clues:** advanced findings—urgent surgical pathways.

## Biliary Dilation / CBD

- Measure CBD when jaundice, cholangitis concern, pancreatitis, or elevated cholestatic labs and you are trained.
- Normal upper limits increase with age and post-cholecystectomy status—use institutional norms.
- Intrahepatic duct dilation is a complementary clue.
- POCUS CBD is **not** a full MRCP.

## Normal vs Pathologic Snapshot

| Structure | Typical normal-leaning | Concerning patterns |
| --- | --- | --- |
| GB lumen | Anechoic bile | Stones, sludge, masses |
| Wall | Thin | Thick + other cholecystitis features |
| CBD | Within age-expected | Dilated + labs/clinic of obstruction |
| Pericholecystic space | No fluid | New fluid with syndrome |

## Clinical Integration

| Pattern | Stable adult | Unstable / toxic adult |
| --- | --- | --- |
| Stones, no wall signs, negative Murphy | Symptomatic cholelithiasis pathways | Still search other shock causes |
| Stones + Murphy + thick wall | Surgical consult, labs, abx per practice | Urgent resuscitation + surgical pathway |
| Jaundice + dilated ducts | Cholangitis workup, source control timing | Sepsis bundle + emergent biliary decompression pathways |
| Nondiagnostic GB | Radiology US | Don’t delay source control thinking |

## Documentation Language Examples

- “GB distended with multiple mobile shadowing stones; wall 2 mm; negative sonographic Murphy; no pericholecystic fluid. Findings consistent with cholelithiasis without sonographic acute cholecystitis.”
- “Shadowing stone impacted in GB neck; wall 5 mm; positive sonographic Murphy; trace pericholecystic fluid—sonographic features supporting acute calculous cholecystitis; surgery notified.”
- “GB not clearly visualized (postprandial contracted vs body habitus); limited study.”
- “CBD measures X mm at porta; clinical correlation for obstruction.”

## Worked Vignettes

### Classic calculous cholecystitis

**Scenario.** A 45-year-old with fever, RUQ pain, and leukocytosis. US: mobile stones, wall 5 mm, positive sonographic Murphy.

**Thinking.** Syndrome-level diagnosis supports surgical consultation and antibiotics per local practice—not ‘wait and see’ without a plan.

**Action.** NPO, fluids, analgesia, labs, surgical consult, continuous reassessment for cholangitis/sepsis.


### Heart failure wall thickening trap

**Scenario.** A 70-year-old with anasarca and RUQ discomfort. Wall 6 mm, no stones, negative Murphy, dilated IVC, bilateral B-lines.

**Thinking.** Wall thickening from systemic venous congestion/hypoalbuminemia physiology—not automatic cholecystitis.

**Action.** Treat congestion; avoid unnecessary cholecystectomy pathway; reassess if focal sepsis signs evolve.


### Charcot-ish presentation

**Scenario.** A 66-year-old with fever, jaundice, hypotension. GB stones present; CBD appears dilated.

**Thinking.** Ascending cholangitis physiology is a source-control emergency; GB stones alone don’t finish the job.

**Action.** Sepsis resuscitation, broad antibiotics, urgent GI/IR/surgery for biliary decompression pathway, not only ‘cholecystitis orders.’


## Pitfalls Table

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| Edge shadow = stone | Wrong OR | Multi-angle; find stone body |
| Wall thick alone | False cholecystitis | Full syndrome + clinic |
| Fake sludge from gain | Wrong pathway | Optimize gain/TGC |
| Missed post-chole anatomy | Wasted time | History/scar check |
| Ignoring cholangitis | Sepsis death | Labs + duct + toxicity |
| Contracted postprandial GB | “Absent stones” | Note NPO status; intercostal windows |


![Figure 3. Artifact awareness at the gallbladder neck and lumen.](/pocus/common-artifacts.svg)

Edge shadows, side-lobe echoes, and reverberation can invent pathology inside the GB. Challenge before consult texts.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Key Takeaways

- Find the GB with subcostal, intercostal, and positional strategies.
- Stones: echogenic + clean shadow ± mobility; know WES complex.
- Cholecystitis is multi-sign + clinical—not wall thickness alone.
- Perform sonographic Murphy with anatomic precision.
- Optimize gain to avoid false sludge; escalate acalculous ICU cases early.
- CBD measurement is trained/indicated—not mandatory every RUQ scan.
- Document limits (gas, postprandial, body habitus) and surgical communication.

## Curated Open Visual Library (Adult Cases)

Use these open educational collections for additional labeled clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Biliary](https://www.thepocusatlas.com/)** — Stones, cholecystitis, duct examples.
- **[POCUS101 Gallbladder](https://www.pocus101.com/)** — Windows and measurement tutorials.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — RUQ ultrasound teaching.
- **[5 Minute Sono — GB](https://5minsono.com/)** — Rapid biliary refreshers.`,
    weight: 10,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- ACEP emergency ultrasound guidelines (biliary applications).
- Tokyo Guidelines and surgical society statements for acute cholecystitis (clinical integration).
- Standard sonography criteria for cholelithiasis and cholecystitis.
- Institutional pathways for cholangitis and biliary decompression.
`,
  },
  {
    slug: 'renal-bladder-gu',
    title: "Renal, Bladder, and Genitourinary Ultrasound: Hydronephrosis, Stones, and Volume Assessment",
    shortTitle: "Renal, Bladder & GU",
    description: "Adult renal and bladder POCUS for hydronephrosis, obstruction clues, retention, and volume context.",
    content: `## Learning Objectives

1. Image adult kidneys in long and short axes using liver and spleen windows.
2. Grade hydronephrosis qualitatively and recognize common mimics.
3. Estimate bladder volume and post-void residual with a practical method.
4. Explain hydronephrosis false positives and false negatives in stone disease.
5. Link GU ultrasound findings to AKI, retention, and urosepsis pathways.
6. Document laterality carefully on every image and note.

## Clinical Context: Obstruction, Retention, and Soft Signs

Adult GU POCUS answers practical questions: Is there **hydronephrosis** suggesting obstruction? Is the **bladder** full (retention) or empty? Is there a post-void residual driving overflow? It does **not** exclude ureteral stones (especially without hydro), replace CT when needed, or fully stage masses.


![Figure 1. Qualitative hydronephrosis grades (schematic).](/pocus/hydro-grades.svg)

Mild central renal pelvic splitting progresses to calyceal dilation and cortical thinning in severe chronic obstruction. Hydronephrosis suggests obstruction risk but is imperfect—absent hydro does not fully exclude acute stone, and presence is not always urolithiasis.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Kidney Technique (Adult)

1. Curvilinear probe; abdominal preset.
2. Posterior axillary line / mid-axillary coronal views.
3. Right kidney: liver window; left: spleen window (higher, harder).
4. Long axis (renal “football”) and short axis (C-shaped cortex around sinus).
5. Compare sides; measure length if relevant to chronic disease context.
6. **Label RIGHT and LEFT on every still**—nonnegotiable.


> **Student Tip.** Label RIGHT/LEFT on every still—wrong-side stents and consults are nightmares.


### What you should identify
- Cortex and sinus fat echogenicity
- Collecting system dilation vs parapelvic cysts
- Perinephric fluid (fornix rupture, other)
- Stones with shadow when visible (not all stones seen)

## Hydronephrosis Grading (Practical POCUS)

| Grade (qualitative) | Appearance | Notes |
| --- | --- | --- |
| None | Sinus fat without splitting | May still have stone |
| Mild | Pelvic splitting, calyces largely normal | Full bladder can cause |
| Moderate | Pelvis + calyceal dilation | More concerning if unilateral + pain/AKI |
| Severe | Marked dilation, cortical thinning if chronic | Urgent obstruction pathways if infected/AKI |

## Hydronephrosis Pitfalls Table

| Pitfall | Mechanism | What to do |
| --- | --- | --- |
| Full bladder → mild bilateral hydro | Back pressure | Recheck after void/catheter |
| Parapelvic cysts | Cystic spaces not connecting as pelvis | Trace continuity; color if trained |
| Extrarenal pelvis | Normal variant “full” pelvis | Compare calyces; clinic |
| Dehydration / early stone | Minimal hydro | Don’t exclude stone if high suspicion |
| Fornix rupture | Decompressed system + perinephric fluid | Look for fluid; CT if needed |
| Pregnancy physiology | Not covered as pediatric; adult pregnancy has dilated systems | Context + OB pathways |


> **Resident Pearl.** Unilateral hydro + fever/shock → obstructing infected stone emergency until proven otherwise.


## Bladder Volume and Retention


![Figure 2. Bladder volume estimation concept for adult acute care.](/pocus/bladder-volume.svg)

Volume estimates use multi-dimensional measurements times a correction factor (machine packages vary). Useful for retention and post-void residual; treat numbers as estimates, not lab-grade volumes.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


### Technique
- Suprapubic transverse and longitudinal.
- Measure height × width × depth × correction factor (often ~0.5–0.75 depending on system)—follow your machine’s bladder volume tool when available.
- Post-void residual: scan immediately after void attempt.
- Look for stones, clot, catheter balloon position, massive trabeculation clues (chronic obstruction).

| Finding | Clinical lean |
| --- | --- |
| Massive volume + pain | Acute retention—decompress |
| Massive volume + painless + AKI (older man) | Chronic retention / overflow—careful decompression strategy |
| Empty bladder + anuria | Prerenal/renal vs bilateral obstruction higher up / shock |
| Catheter in, large volume | Blocked/kinked/malpositioned catheter |


> **NP Quick Scan.** Before assuming ‘anuric AKI,’ scan the bladder. A blocked Foley is a five-minute save.


## Stones and Other GU Findings at POCUS Level

- Renal stones: echogenic + shadow; twinkle artifact if Doppler used and trained.
- Ureteral jets (advanced): presence is not a perfect rule-out.
- Masses/cysts: simple cysts common; complex masses need radiology follow-up—not POCUS “cleared.”
- Perinephric fluid: rupture, infection, trauma differentials.

## Clinical Integration Pathways

| Scenario | US findings | Action lean |
| --- | --- | --- |
| Flank pain, stable | Unilateral moderate hydro | Analgesia, UA, urology/CT per likelihood |
| Flank pain + fever + hydro | Possible pyo/obstruction | Emergency decompression pathway |
| AKI | Bilateral hydro | Obstruction workup, catheter, imaging |
| AKI | Empty bladder, no hydro | Medical AKI workup |
| Lower abdominal pain | Massive retention | Catheter; BPH pathway |
| Trauma | Perinephric/free fluid | Trauma pathway (with eFAST) |


![Figure 3. Document laterality, grade, bladder volume, and limitations every time.](/pocus/documentation-template.png)

GU POCUS errors are often clerical (wrong side) or overconfident (no hydro = no stone). Structure the note to prevent both.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Documentation Language Examples

- “RIGHT kidney: moderate hydronephrosis; LEFT kidney: no hydro. Bladder volume estimated 180 mL. No perinephric fluid. Limited evaluation for ureteral stone location.”
- “Bilateral mild hydronephrosis with bladder volume 900 mL; repeat renal views after decompression recommended.”
- “No hydronephrosis bilaterally on adequate views; does not exclude nonobstructing or early ureterolithiasis.”
- “Foley balloon visualized in bladder; residual volume high—flush/replace catheter.”

## Worked Vignettes

### Infected obstructing stone

**Scenario.** A 55-year-old with fever, flank pain, and hypotension. US: severe RIGHT hydronephrosis; LEFT normal; bladder empty.

**Thinking.** Urosepsis with unilateral obstruction is a source-control emergency (stent/nephrostomy), not antibiotics alone.

**Action.** Resuscitate, cultures, broad antibiotics, urgent urology/IR decompression, CT as coordinated without delaying source control.


### Painless retention and AKI

**Scenario.** An 82-year-old with progressive weakness, Cr 4.0, soft nontender abdomen. Bladder volume ~1.5 L; mild bilateral hydro.

**Thinking.** Chronic obstruction with post-renal AKI.

**Action.** Gentle catheter decompression per protocol, monitor electrolytes/post-obstructive diuresis, hold nephrotoxins, urology follow-up for outlet obstruction.


### CT-level suspicion, no hydro

**Scenario.** A 38-year-old with classic colic, hematuria, normal vitals; kidneys without hydro.

**Thinking.** Early or nonobstructing stone possible; absence of hydro lowers but does not eliminate stone probability.

**Action.** Analgesia, shared decision on CT vs expectant pathway based on risk, fever, solitary kidney, diagnostic uncertainty.


## Pitfalls Table

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| Wrong-side label | Wrong procedure | Annotate every image |
| Cyst called hydro | Unnecessary stent talk | Trace calyceal continuity |
| No hydro = no stone | Missed diagnosis | Clinical probability |
| Ignoring bladder in AKI | Missed retention | Always bladder view |
| Over-precise volume religion | False confidence | Call it an estimate |
| Missing infected hydro urgency | Septic shock | Fever + hydro = emergency |

## Key Takeaways

- Scan both kidneys in two planes; label laterality every time.
- Grade hydronephrosis qualitatively and know mimics (cysts, full bladder).
- Absent hydro does not fully exclude urolithiasis.
- Bladder volume/PVR quickly diagnoses retention and catheter failure.
- Unilateral hydro + infection signs demands urgent decompression pathways.
- AKI workups should include obstruction screens with renal + bladder views.
- Document limits and avoid overcalling masses—escalate complex lesions.

## Curated Open Visual Library (Adult Cases)

Use these open educational collections for additional labeled clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Renal](https://www.thepocusatlas.com/)** — Hydronephrosis and GU pathology examples.
- **[POCUS101 Renal/Bladder](https://www.pocus101.com/)** — Technique and volume tutorials.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — GU acute care teaching.
- **[5 Minute Sono — Renal](https://5minsono.com/)** — Rapid hydro and bladder refreshers.`,
    weight: 11,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- ACEP emergency ultrasound guidelines (renal applications).
- Urology pathways for obstructed infected kidney (emergency decompression).
- Standard sonography grading approaches for hydronephrosis.
- Institutional catheter and post-obstructive diuresis protocols.
`,
  },
  {
    slug: 'dvt-vascular-ivc',
    title: "Deep Vein Thrombosis (DVT) and Basic Vascular Ultrasound (Including IVC Collapsibility)",
    shortTitle: "DVT & Basic Vascular (IVC)",
    description: "Adult lower-extremity compression ultrasound and IVC assessment for volume and RAP context.",
    content: `## Learning Objectives

1. Perform two-region compression DVT ultrasound concepts per adult training protocols.
2. Distinguish vein from artery using compressibility, wall, and Doppler adjuncts.
3. Identify noncompressible thrombus patterns and know exam segment limitations.
4. Acquire IVC views and interpret collapsibility/plethora cautiously with clinical context.
5. Integrate DVT and IVC findings with PE risk and shock/fluid pathways.
6. Avoid common technical false positives and false negatives in compression and IVC exams.

## Clinical Context: Compressibility and Humility

Lower-extremity DVT POCUS is a high-yield adult skill when protocols, training, and privileging match. The core question is: **Does this venous segment fully coapt with graded compression?** A compressible vein at imaged sites is not a magical whole-leg clearance if your protocol is limited. IVC ultrasound is a **context clue** for right atrial pressure/volume tolerance—not a standalone fluid oracle.


![Figure 1. Compressible normal vein versus noncompressible thrombus schematic.](/pocus/dvt-compression.svg)

Graded compression until coaptation is the workhorse. Identify anatomy with light pressure first, then firm graded compression. Heavy uncontrolled pressure distorts the exam; incomplete segment evaluation overcalls ‘no DVT.’

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## DVT Compression Ultrasound — Adult Technique

### Probe and setup
- High-frequency linear probe; vascular/venous preset.
- Patient supine; frog-leg for femoral; prone or seated knee-flexed for popliteal as needed.
- Annotate RIGHT/LEFT and segment.

### Common two-region concept (protocol-dependent)
Many acute care protocols emphasize:
1. **Common femoral vein region** (including saphenofemoral junction area per training) through femoral vein segments specified by protocol
2. **Popliteal vein** through the trifurcation region per protocol

Follow **your institutional protocol** (2-region vs extended). This lecture teaches principles, not a license to freestyle beyond privileging.

### Compression rules
- Short-axis view preferred for compression.
- Compress until artery deforms slightly or vein fully coapts.
- Complete coaptation = no occlusive thrombus **at that site**.
- Noncompressible = DVT until proven otherwise (acute vs chronic features may need expertise).


> **Resident Pearl.** Color Doppler is adjunctive. Noncompressibility makes the diagnosis—not ‘no color fill’ on a poorly set scale.


## Vein vs Artery

| Feature | Vein | Artery |
| --- | --- | --- |
| Compressibility | Yes (normally) | No (with usual force) |
| Walls | Thinner | Thicker, more muscular |
| Pulsatility | Phasic / less | Visible arterial pulsation |
| Size | Often larger when dependent | Typically rounder |
| Doppler | Spontaneous phasic flow | Pulsatile arterial |

## Normal vs Pathologic Compression Table

| Finding | Interpretation |
| --- | --- |
| Full coaptation | No occlusive thrombus at site |
| Partial coaptation with visible thrombus | DVT present |
| Noncompressible, dilated, echogenic material | DVT pattern |
| Chronic DVT features (synechiae, scarred walls) | May need specialist interpretation |
| Tender noncompressible segment | Supports acute process clinically |

## IVC Assessment


![Figure 2. IVC small/collapsible versus dilated/plethoric patterns.](/pocus/ivc-collapsibility.svg)

Subxiphoid long-axis IVC entering the right atrium. Diameter and inspiratory collapsibility (spontaneous breathing) or ventilator interaction (positive pressure) must be interpreted with rhythm, RV function, intra-abdominal pressure, and clinical context—never in isolation.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


### Technique
- Phased or curvilinear; subxiphoid long axis.
- Identify IVC entering RA; hepatic vein confluence helps.
- Measure ~1–2 cm caudal to RA junction (standard teaching point).
- Observe respiratory variation appropriate to ventilatory mode.

### Interpretation humility table

| Pattern | Possible lean | Confounders |
| --- | --- | --- |
| Small + highly collapsible (SV breathing) | Lower RA pressure; possible fluid tolerant | Vigorous inspiration, intra-abd pressure extremes |
| Dilated + minimal collapse | Higher RA pressure; fluid-tolerant less likely | Tamponade, PE/RV failure, high PEEP, athlete |
| Intermediate | Indeterminate | Most real patients |
| Not visualized | Nondiagnostic | Body habitus, gas, surgery |


> **Student Tip.** IVC is a chapter, not the whole book. Pair with lungs, heart, perfusion, and the fluid question you are actually asking.


### Positive-pressure ventilation note
Collapsibility rules from spontaneous breathing **do not translate one-to-one** to controlled ventilation. Prefer multiparametric assessment (PLR if appropriate, stroke volume clues, lung water, perfusion response).

## Clinical Integration

| Question | Vascular/IVC contribution |
| --- | --- |
| Suspected DVT | Compression protocol; treat if positive and no contraindication |
| Possible PE | DVT positive raises probability; RV/FOCUS adds risk context |
| Shock fluid? | IVC + heart + lung B-lines + passive leg raise culture |
| Post-arrest | IVC plethora with RV strain may lean obstructive physiology |


![Figure 3. Revisit IVC only after cardiac windows when shock is undifferentiated.](/pocus/ivc-collapsibility.svg)

A plethoric IVC with a huge RV means something different than a plethoric IVC with tamponade effusion or with severe left failure and bilateral B-lines. Phenotype first.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Documentation Language Examples

- “Right lower extremity 2-region compression US: common femoral through protocol femoral sites and popliteal vein fully compressible without visualized thrombus. Left not examined. Limited exam—does not exclude calf DVT.”
- “Left common femoral vein noncompressible with intraluminal echogenic material—positive for DVT; anticoagulation considered; contraindications reviewed.”
- “IVC ~2.4 cm with <50% inspiratory collapse in spontaneous breathing; interpret with RV findings and lung water; not used as sole fluid decision.”
- “IVC not visualized; volume assessment nondiagnostic by IVC.”

## Worked Vignettes

### Cancer patient with swollen leg

**Scenario.** A 62-year-old with pancreatic cancer and unilateral leg swelling. Compression: noncompressible common femoral vein with visible thrombus.

**Thinking.** Positive proximal DVT in high-risk patient—treatment pathway unless absolute contraindication.

**Action.** Start anticoagulation per risk/benefit, mark extent per protocol, consider PE symptoms, arrange follow-up imaging if chronicity unclear.


### Negative 2-region, high residual suspicion

**Scenario.** A 40-year-old with calf pain only; 2-region exam compressible. Wells/risk intermediate.

**Thinking.** Calf DVT may be outside limited protocol; negative 2-region ≠ zero DVT risk.

**Action.** Communicate limits; consider whole-leg duplex, D-dimer pathways, or short-interval repeat per guidelines/institution—not false reassurance.


### IVC-only fluid decision gone wrong

**Scenario.** A learner gives 2 L based on ‘collapsible IVC’ in a patient with diffuse B-lines and reduced LV.

**Thinking.** IVC misread without lung/cardiac integration causes flash edema.

**Action.** Stop fluids, reassess phenotype (cardiogenic/mixed), diurese/support oxygenation, teach multiparametric volume assessment.


## Pitfalls Table

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| Color without compression | False ± DVT | Compress first |
| Compressing off-axis | False noncompressibility | True SAX, adequate force |
| Calling artery noncompressible as DVT | Wrong AC | Identify artery/vein pair |
| Limited protocol overclaim | Missed calf DVT | Document scope |
| IVC as sole fluid guide | Wrong fluids | Heart + lungs + clinic |
| Ignoring ventilator mode | Wrong IVC rules | Mode-specific humility |


> **NP Quick Scan.** If you will start lifelong anticoagulation narratives, make sure the compression images are archived and the protocol was complete.


## Key Takeaways

- Graded short-axis compression is the core adult DVT POCUS skill.
- Full coaptation excludes occlusive thrombus only at imaged segments.
- Vein vs artery discrimination prevents catastrophic false positives.
- Follow institutional 2-region vs extended protocols and privileging.
- IVC diameter/collapsibility is contextual—not a binary fluid switch.
- Integrate DVT/IVC with PE risk, FOCUS, and lung water.
- Document laterality, segments examined, and explicit limitations.

## Curated Open Visual Library (Adult Cases)

Use these open educational collections for additional labeled clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — DVT/Vascular](https://www.thepocusatlas.com/)** — Compression positive/negative examples.
- **[POCUS101 DVT & IVC](https://www.pocus101.com/)** — Protocol tutorials.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Vascular and volume teaching.
- **[5 Minute Sono — DVT/IVC](https://5minsono.com/)** — Rapid compression and IVC refreshers.`,
    weight: 12,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- ACEP and emergency medicine society statements on compression ultrasound for DVT.
- ASH/ACCP anticoagulation guidance (clinical treatment integration—use current versions).
- Critical care literature on IVC limitations for fluid responsiveness.
- Institutional DVT ultrasound protocols, QA, and privileging standards.
`,
  },
  {
    slug: 'soft-tissue-msk',
    title: "Soft Tissue, Skin, and Basic Musculoskeletal Ultrasound: Abscess, Cellulitis, Fracture, and Tendon",
    shortTitle: "Soft Tissue & Basic MSK",
    description: "Adult soft-tissue ultrasound for infection, abscess drainage planning, and basic MSK injury patterns.",
    content: `## Learning Objectives

1. Differentiate cellulitis, abscess, and complex fluid collections on adult soft-tissue ultrasound.
2. Plan drainage safely using depth, septations, proximity to vessels, and neurovascular landmarks.
3. Recognize foreign bodies and common soft-tissue mimics (lymph node, hematoma, necrosis, gas).
4. Apply basic musculoskeletal ultrasound patterns for tendon, joint effusion, and fracture line assessment.
5. Integrate findings with systemic signs of infection and escalate necrotizing infection pathways early.
6. Document indication, images, procedure plan, and limitations for defensible soft-tissue POCUS.

## Clinical Context

Soft-tissue complaints dominate emergency, urgent care, hospital medicine, and ICU wound services. Adult patients present with erythema, fluctuance, postoperative collections, injection-site infections, and traumatic swelling. The clinical question is usually binary and actionable: **Is there a drainable collection?** Secondary questions include foreign body, joint involvement, vascular proximity, and whether the soft-tissue picture could be **necrotizing soft-tissue infection (NSTI)** requiring surgical exploration rather than bedside incision and drainage (I&D).

Physical exam alone misclassifies many “cellulitis versus abscess” cases. Ultrasound improves drainage success and reduces unnecessary procedures, but it does **not** replace surgical judgment when systemic toxicity, rapid progression, crepitus, or pain out of proportion suggests NSTI.

This lecture is **adult patients only**. Pediatric soft-tissue algorithms and growth-plate MSK rules are out of scope.


![Figure 1. Probe selection for soft tissue and basic MSK.](/pocus/probe-selection.svg)

High-frequency linear probes (typically 10–15 MHz) dominate superficial soft tissue. Drop to curvilinear for deep thigh, obese abdominal wall, or large postoperative collections. Optimize frequency for the depth of interest—resolution at the skin surface is useless if the collection is 4 cm deep.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Pre-Scan Setup and Technique

### Patient and machine

1. Expose the entire region of interest and compare to the **contralateral side** when anatomy is distorted.
2. Position for comfort and drainage planning (dependent collections shift with posture).
3. Select **linear probe**, soft-tissue or MSK preset, shallow depth initially, then deepen until the deep fascia and muscle are seen.
4. Use **abundant gel** or a stand-off (gel mound, water bath for digits) to keep the near field in focus.
5. Keep the probe perpendicular to the skin; heel-toe to reduce anisotropy on tendons.
6. Scan systematically: center of erythema → margins → dependent regions → lymph node basins if relevant → joint space if the process is periarticular.

### Step-by-step soft-tissue survey

| Step | Action | Why |
| --- | --- | --- |
| 1 | Survey in two orthogonal planes | Avoid missing oblong collections |
| 2 | Measure three axes of any fluid pocket | Drainage planning and serial comparison |
| 3 | Color Doppler around collection | Map vessels; “to-and-fro” arterial injury; reactive hyperemia in cellulitis |
| 4 | Compress gently | Differentiate compressible fluid/phlegmon from solid mass |
| 5 | Trace to bone/joint if deep pain | Osteomyelitis/septic joint pathways need different escalation |
| 6 | Save labeled stills/clips | QA and medicolegal documentation |


> **Student Tip.** Start shallow and expand the field of view like a searchlight. Many “missed abscesses” sit at the edge of a small footprint that never left the center of erythema.


## Normal Soft-Tissue Architecture

| Layer | Ultrasound appearance |
| --- | --- |
| Skin/epidermis | Thin bright line at the top of the image |
| Subcutaneous fat | Hypoechoic lobules with thin hyperechoic septa |
| Fascia | Bright linear interface; should be continuous |
| Muscle | Fibrillar, anisotropic; hypoechoic fascicles with echogenic septa |
| Tendon | Bright fibrillar when perpendicular; dark (anisotropy artifact) if angled |
| Bone cortex | Bright line with dense posterior shadow |
| Vessel | Anechoic, compressible (vein) or pulsatile noncompressible (artery) |


![Figure 2. Artifacts that matter in soft tissue.](/pocus/common-artifacts.svg)

Anisotropy makes tendons look dark and “torn.” Edge shadowing around rounded collections can mimic debris. Reverberation from air or foreign material can obscure deeper planes. Always re-angle before diagnosing tendon rupture.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Pathologic Findings

### Cellulitis

- **Cobblestoning**: hypoechoic fluid tracks through fat lobules without a discrete drainable cavity.
- Increased subcutaneous thickness vs contralateral side.
- Doppler may show hyperemia.
- No well-defined walled collection.

### Abscess

- Discrete hypoechoic or anechoic collection, often with internal debris, septations, or mobile particles (“swirl” with probe pressure).
- Posterior acoustic enhancement common.
- Surrounding hyperemia; **absence of internal Doppler flow** in pure fluid (solid tumors or nodes may have internal vessels).
- Measure depth from skin to pocket and pocket size; note overlying vessel loops.

### Complex / special collections

| Pattern | Suggests | Next thought |
| --- | --- | --- |
| Dirty shadowing / comet tails in soft tissue | Gas | NSTI / gas-forming infection until proven otherwise |
| Heterogeneous solid-cystic with internal flow | Mass, node, vascular malformation | Do not I&D blindly |
| Layering debris after trauma | Hematoma | Timing and coagulopathy; not all need drainage |
| Periarticular fluid + joint line tenderness | Possible septic joint | Aspiration pathway, ortho |
| Linear bright foreign body with shadow/reverb | FB | Mark and plan removal; wood may be subtle |

### Soft-tissue gas and NSTI red flags

Ultrasound can show **soft-tissue gas** earlier than some plain films, but **NSTI remains a clinical diagnosis**. Pain out of proportion, rapid spread, hemodynamic toxicity, bullae, and crepitus mandate surgical consultation regardless of a “pretty” cellulitis scan.


> **Resident Pearl.** If you see soft-tissue gas on ultrasound in a toxic adult, stop optimizing images and start the surgical/NSTI pathway. The probe is not the treatment.


## Drainage Planning Checklist

1. Is there a **discrete, accessible fluid pocket** large enough to drain?
2. What is the **shortest safe path** avoiding vessels and nerves?
3. Is the collection **septated/loculated** (may need multiple approaches or IR/surgery)?
4. Is the patient **anticoagulated** or thrombocytopenic enough to change approach?
5. Is this actually a **pseudoaneurysm**, lymph node, or hernia? (Color Doppler + clinical context.)
6. Consent, timeout, analgesia, culture plan, and post-drainage re-scan.


![Figure 3. Safety loop concepts transfer from vascular access to soft-tissue drainage.](/pocus/us-guided-access-safety.svg)

Identify target, map vessels with color, keep the needle tip visible, and confirm decompression after the procedure. Continuous tip visualization prevents inadvertent vascular or nerve injury.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Basic Musculoskeletal Patterns (Adult)

### Joint effusion

- Anechoic or complex fluid distending the joint recess (e.g., suprapatellar pouch for knee).
- Compare sides; small physiologic fluid exists.
- Aspiration still follows sterile technique and local policy for septic arthritis workups.

### Tendon

- Fibrillar continuity on long-axis when beam is perpendicular.
- **Anisotropy** is the classic false-positive for tear—heel-toe until the tendon brightens.
- Dynamic flexion/extension can show gap or snagging.

### Fracture line (adjunct)

- Cortical step-off or discontinuity with soft-tissue swelling.
- Useful for ribs, long-bone cortices, and some facial bones as an **adjunct**—not a full skeletal survey replacement.
- High clinical suspicion + normal US → radiograph/CT as indicated.

| Finding | Supportive of | Limitation |
| --- | --- | --- |
| Cortical step-off | Fracture | Incomplete survey; greenstick/pediatric rules N/A here (adult curriculum) |
| Suprapatellar fluid | Knee effusion | Does not determine crystal vs septic without fluid analysis |
| Hypoechoic tendon gap | Tear | Anisotropy mimic |
| Noncompressible vein nearby | Concurrent DVT risk context | Separate DVT protocol if indicated |

## Clinical Integration

| Clinical story | Likely US pattern | Decision impact |
| --- | --- | --- |
| Warm plaque, no fluctuance | Cobblestoning | Antibiotics ± close follow-up; avoid unnecessary I&D |
| Point fluctuance | Discrete abscess | I&D or IR drain; map vessels |
| Diabetic foot erythema | Collection vs phlegmon vs gas | Escalate early; low threshold for advanced imaging/surgery |
| Traumatic swelling | Hematoma ± FB | FB search; avoid missing open joint |
| Joint pain + fever | Effusion | Aspiration pathway |


> **NP Quick Scan.** Mark the skin in the procedure position after you map the pocket. Collections move when the patient sits up for I&D after you scanned them flat.


## Worked Vignettes

### “Cellulitis” that needs drainage

**Scenario.** A 54-year-old with diabetes has forearm erythema. No fluctuance is felt. WBC is elevated; afebrile.

**Thinking.** Exam under-detects deep collections. Ultrasound should survey the entire erythematous field and dependent forearm.

**Action.** If a 2.5 cm debris-filled pocket is found with a safe path, plan I&D, cultures, glucose control, and recheck. If only cobblestoning, treat cellulitis and arrange close follow-up with return precautions.


### Postoperative abdominal wall “seroma”

**Scenario.** A 68-year-old day 6 after laparotomy has a tense, erythematous wound bulge and low-grade fever.

**Thinking.** Distinguish sterile seroma/hematoma from abscess; map relation to fascia; consider deep organ-space infection.

**Action.** Scan soft tissue and consider deeper imaging/surgical review rather than bedside drainage of every fluid pocket near a fresh anastomosis pathway.


### Knee pain after injection

**Scenario.** A 72-year-old with OA presents with warm knee and limited flexion after recent injection.

**Thinking.** Ultrasound can confirm effusion and guide aspiration; analysis differentiates septic arthritis vs flare.

**Action.** Identify suprapatellar fluid, use sterile technique, aspirate, and do not delay antibiotics if septic arthritis is likely after cultures.


## Pitfalls

| Pitfall | Why it happens | Prevention |
| --- | --- | --- |
| Missing abscess at edge of field | Tunnel vision on center of redness | Expand survey; two planes |
| I&D of pseudoaneurysm/node | No color Doppler | Always Doppler before cutting |
| “Tendon tear” from anisotropy | Probe angle | Heel-toe until fibrils bright |
| Calling NSTI “abscess” | Anchoring on drainable fluid | Gas + toxicity → surgery |
| Incomplete FB search | Wrong frequency/depth | High frequency + stand-off; multiplane |
| Draining into vessel | No tip visualization | In-plane when possible; color map |

## Key Takeaways

- Soft-tissue US answers drainable collection vs cellulitis with higher accuracy than exam alone.
- Map vessels and depth before every I&D; tip visualization still matters.
- Gas and clinical toxicity override a “cellulitis only” scan—think NSTI.
- Anisotropy is the great tendon mimic; re-angle before diagnosing rupture.
- Joint effusion detection guides aspiration; fluid analysis makes the diagnosis.
- Adult scope only; document images, measurements, and limitations.
- Compare contralateral anatomy when landmarks are obliterated by edema.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Soft Tissue](https://www.thepocusatlas.com/)** — Abscess, cellulitis, and FB examples.
- **[POCUS101 Soft Tissue](https://www.pocus101.com/)** — Technique and image galleries.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Acute care soft-tissue teaching.
- **[5 Minute Sono Soft Tissue](https://5minsono.com/)** — Rapid abscess vs cellulitis refreshers.`,
    weight: 13,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- ACEP and specialty society guidance on soft-tissue ultrasound applications.
- Evidence reviews comparing clinical exam versus ultrasound for abscess detection.
- Surgical literature on NSTI clinical diagnosis and early exploration.
- Institutional policies for bedside I&D, culture handling, and MSK aspiration privileges.
`,
  },
  {
    slug: 'ocular-ultrasound',
    title: "Ocular Ultrasound: Retinal Detachment, Vitreous Hemorrhage, and Optic Nerve Measurement",
    shortTitle: "Ocular Ultrasound",
    description: "Adult ocular POCUS for retinal detachment, vitreous hemorrhage, and elevated ICP clues via ONSD\u2014with safety first.",
    content: `## Learning Objectives

1. List absolute and relative safety rules for adult ocular ultrasound, including open-globe precautions.
2. Acquire standard axial ocular views with reduced mechanical index and minimal pressure.
3. Differentiate retinal detachment, vitreous hemorrhage, posterior vitreous detachment, and lens pathology patterns.
4. Measure optic nerve sheath diameter (ONSD) carefully and interpret it only as an adjunct ICP clue.
5. Integrate ocular POCUS with ophthalmology consultation thresholds and head imaging when indicated.
6. Document technique, findings, and limitations without overclaiming “rule-out RD” certainty.

## Clinical Context

Adult ocular complaints—flashes/floaters, sudden vision loss, trauma, headache with visual change—require rapid risk stratification. Comprehensive ophthalmologic exam (including slit lamp and dilated fundoscopy when appropriate) remains foundational. **Ocular POCUS** is a focused adjunct when lids are swollen, fundoscopy is limited, or you need a rapid bedside screen for patterns such as retinal detachment (RD) versus vitreous hemorrhage (VH), or when noninvasive ICP clues are being considered via ONSD.

This curriculum is **adult patients only**.

## CRITICAL SAFETY SECTION (Read Before Any Scan)

Ocular ultrasound can injure the eye if performed carelessly. Treat every trauma patient as a **possible open globe** until proven otherwise.

### Absolute / high-stakes rules

1. **Do not place pressure on a suspected open globe.** If globe rupture is possible (penetrating mechanism, peaked pupil, severe subconjunctival hemorrhage with flat anterior chamber, extruded contents), **do not perform ocular US**; shield the eye and obtain emergent ophthalmology.
2. **Use ocular or small-parts preset with reduced mechanical index (MI).** Many machines have an **ocular preset** that limits acoustic output—**use it**. If no ocular preset exists, manually reduce MI/output per manufacturer guidance and institutional policy; avoid unnecessary prolonged Doppler.
3. **Generous gel mound / barrier; hover technique.** Create a gel stand-off so the probe floats with **minimal to no direct pressure** on the globe. Consider transparent film dressing barriers per protocol.
4. **Closed eyelid only** for standard emergency ocular US technique in this curriculum; never force a swollen lid open with the probe.
5. **Minimize scan time.** Obtain the needed views and stop.
6. **No unnecessary ocular Doppler** for routine RD screens; pulsed/color energy adds exposure—use only when indicated and trained.
7. **Clean equipment** meticulously; gel in wounds/abrasions is undesirable—follow trauma eye protocols.


![Figure 1. Ocular ultrasound concept: vitreous chamber landmarks and retinal detachment pattern.](/pocus/ocular-rd.svg)

Through a closed lid with a gel mound, the anechoic vitreous chamber is framed by the bright posterior globe wall. A retinal detachment typically appears as a bright, continuous membrane tethered at the optic disc, moving with eye motion but not crossing the disc insertion in the classic description. Always interpret with safety limits and ophthalmology backup.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



> **Resident Pearl.** If the story is penetrating trauma and the eye looks wrong, the correct ultrasound is often no ultrasound—shield and call ophthalmology.


## Technique: Step-by-Step

### Setup

| Item | Recommendation |
| --- | --- |
| Probe | High-frequency linear |
| Preset | **Ocular** (reduced MI) |
| Patient | Supine or semi-recumbent; fixate on a target if able |
| Coupling | Thick gel layer on closed lid; minimal pressure |
| Depth | Include entire globe + several cm posterior for optic nerve |
| Gain | Enough to see vitreous pathology without “snow” |

### Acquisition sequence

1. **Consent/explain** light pressure sensation; instruct gentle eye movements on command if safe.
2. **Transverse (axial) sweeps** through the globe superior to inferior.
3. **Sagittal sweeps** nasal to temporal.
4. Ask for **eye movement** (up/down/left/right) while watching membranes to characterize mobility (RD vs VH vs PVD patterns).
5. Identify **optic nerve** shadow posteriorly; for ONSD, measure sheath width 3 mm behind the globe (protocol-dependent) in the plane that best shows the nerve—average more than one measurement if your protocol requires.
6. Save clips of dynamic membrane motion—stills under-call pathology.

### What “good enough” looks like

- Full globe contour without deformation from probe pressure.
- Lens and posterior wall identifiable.
- Vitreous chamber evaluated in two planes with dynamic motion.
- Optic nerve visualized when ONSD is part of the question.


> **Student Tip.** If the globe looks flattened under your probe, you are pushing too hard—add gel and lighten up immediately.


## Normal Findings

| Structure | Appearance |
| --- | --- |
| Anterior chamber | Small anechoic space (limited detail vs slit lamp) |
| Lens | Oval echogenic structure; cataracts may increase echogenicity |
| Vitreous | Normally anechoic (may see occasional debris with age) |
| Retina/choroid/sclera complex | Bright posterior wall (layers not always separable on POCUS) |
| Optic nerve | Hypoechoic stripe posterior to globe with sheath borders |

## Pathologic Patterns

### Retinal detachment (RD)

- Bright, continuous, relatively thick membrane within the vitreous cavity.
- Classically **tethered at the optic disc**; funnel shape when extensive.
- Moves with eye motion but maintains attachment pattern.
- Macula-on vs macula-off distinction may be suggested but **ophthalmology determines urgency details**—still treat concerning RD patterns as time-sensitive.

### Vitreous hemorrhage (VH)

- Mobile echogenic debris layering or swirling in vitreous (“washing machine” with eye movement).
- May obscure fundus; US helps when view is black.
- Can coexist with RD—look carefully underneath dense hemorrhage.

### Posterior vitreous detachment (PVD)

- Thinner, highly mobile membrane; may insert differently than classic RD.
- Weiss ring concepts are clinical/fundoscopic; on US, mobility and attachment help but overlap exists—**when uncertain, treat as possible RD and refer**.

### Other findings

| Finding | Notes |
| --- | --- |
| Lens dislocation | Lens not in expected position; trauma context |
| Intraocular FB | Bright reflector ± shadow/reverb; CT often complementary |
| Globe rupture signs | May show loss of volume/contour—but **do not press to “confirm”** |
| Elevated ONSD | Adjunct for raised ICP suspicion—not standalone diagnosis |

### ONSD as ICP adjunct

ONSD enlargement correlates with raised ICP in research settings but cutoffs vary by population, technique, and laterality. Use only as **one data point** with neuro exam, CT/MRI, and neurosurgical judgment. Asymmetric traumatic eyes invalidate simple interpretation.


![Figure 2. QA mindset for high-risk exams including ocular POCUS.](/pocus/pocus-qa-pitfalls.svg)

High-stakes negative claims (“no RD”) require adequate dynamic clips, correct preset/MI, and humility about mimics. Nondiagnostic windows or dense VH limiting assessment must be documented explicitly.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Clinical Integration

| Presentation | POCUS role | Typical next step |
| --- | --- | --- |
| Flashes/floaters, curtain | RD vs VH pattern | Urgent ophthalmology |
| Trauma, closed lids | Avoid if open globe risk; else screen | CT/ophthalmology per trauma protocol |
| Sudden vision loss | VH/RD patterns | Same-day eye consult pathway |
| ICU coma, ICP question | ONSD adjunct only | Imaging + neurocritical care decisions |


> **NP Quick Scan.** Ocular preset on, gel mound up, pressure down. If any open-globe concern—stop, shield, consult.


## Worked Vignettes

### Curtain over vision

**Scenario.** A 61-year-old with high myopia reports sudden floaters and a progressive field cut. Fundoscopy is limited by cataract.

**Thinking.** Need rapid membrane characterization without delaying ophthalmology.

**Action.** Linear ocular preset, gel mound, dynamic clips: if disc-tethered bright membrane, call ophthalmology emergently as RD pathway; if only swirling debris, still urgent evaluation for VH causes.


### Assault with periorbital swelling

**Scenario.** A 28-year-old is punched in the eye; lids are massively swollen; concern for open globe is moderate (mechanism + chemosis).

**Thinking.** Safety first: do not press on a potentially ruptured globe.

**Action.** If open globe cannot be excluded clinically, shield, update tetanus, NPO, antibiotics per protocol, emergent ophthalmology/CT—skip US. If ophthalmology clears globe integrity later, US may help when indicated.


### Neuro ICU ICP adjunct

**Scenario.** A 55-year-old with ICH has borderline exam changes; invasive ICP monitor not yet placed.

**Thinking.** ONSD is adjunctive only.

**Action.** Measure bilaterally with ocular safety settings; integrate with CT and neuro exam—do not withhold treatment based on a “normal” ONSD alone.


## Pitfalls

| Pitfall | Consequence | Prevention |
| --- | --- | --- |
| Pressure on open globe | Extrusion/worsened injury | Trauma screening questions; when in doubt, do not scan |
| High MI / non-ocular preset | Unnecessary acoustic exposure | Always ocular preset |
| Static still only | Miss mobile RD/VH features | Clips with eye movement |
| Overcalling PVD vs RD | Delayed care or false alarm | Uncertain = urgent ophthalmology |
| ONSD as sole ICP tool | False reassurance | Multimodal neuro assessment |
| Diagnosing everything behind dense VH | False negative RD | Document limited exam; refer |

## Key Takeaways

- Safety dominates ocular POCUS: reduced MI, minimal pressure, no scan if open globe possible.
- Dynamic clips distinguish membrane patterns better than stills.
- RD is time-sensitive—low threshold for ophthalmology.
- VH can hide RD; nondiagnostic honesty is required.
- ONSD is an ICP clue, not a standalone diagnosis.
- Adult ocular POCUS complements—not replaces—formal eye evaluation.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Ocular](https://www.thepocusatlas.com/)** — RD, VH, and ocular pathology stills.
- **[POCUS101 Ocular Ultrasound](https://www.pocus101.com/)** — Technique and safety-oriented teaching.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Emergency ocular US reviews.
- **[5 Minute Sono Ocular](https://5minsono.com/)** — Rapid ocular exam refreshers.`,
    weight: 14,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- ACEP emergency ultrasound literature on ocular applications and safety considerations.
- Ophthalmology trauma guidelines regarding open-globe protection.
- Research syntheses on ONSD and intracranial pressure (technique-dependent cutoffs).
- Manufacturer acoustic output guidance for ophthalmic presets.
`,
  },
  {
    slug: 'first-trimester-obstetric-pocus',
    title: "First-Trimester Obstetric POCUS: Viability, Location, and Basic Dating",
    shortTitle: "First-Trimester Obstetric POCUS",
    description: "Adult first-trimester POCUS for IUP location, viability signs, and dating basics within scope and policy.",
    content: `## Learning Objectives

1. Define adult first-trimester POCUS goals: pregnancy location, viability signs, and basic dating within privileges.
2. Perform a systematic transabdominal survey and know when endovaginal imaging or OB consultation is required.
3. Apply discriminatory-zone concepts without misusing β-hCG as a standalone rule-out for ectopic pregnancy.
4. Recognize definite IUP, concerning adnexal masses/free fluid, and indeterminate scans that need escalation.
5. Integrate hemodynamic instability into an ectopic rupture pathway regardless of incomplete imaging.
6. Document scope, findings, limitations, and follow-up in a medicolegally defensible way.

## Clinical Context and Scope (Adult Only)

First-trimester point-of-care ultrasound in **adult** emergency and acute care settings answers focused questions:

1. Is there an **intrauterine pregnancy (IUP)**?
2. Are there signs concerning for **ectopic pregnancy**?
3. Are there basic **viability** findings (cardiac activity) when an IUP is seen?
4. What is a rough **gestational age** by crown–rump length (CRL) when measurable?

This is **not** comprehensive obstetrical ultrasound, fetal anatomy survey, aneuploidy screening, or management of later-trimester pregnancy. **Privileges, credentialing, and local policy** define who may perform and act on these exams. When findings are indeterminate—or the patient is unstable—**escalate early** to obstetrics/gynecology and definitive imaging.

Pediatric/adolescent pregnancy care has additional consent and safeguarding rules outside this adult curriculum’s operational focus; apply institutional policy if such patients present.


![Figure 1. Scope discipline for first-trimester POCUS.](/pocus/pocus-scope-of-practice.svg)

Map the exam to diagnostic intent: location and viability clues that change ED/ICU disposition. Anything beyond privileges—complex adnexal characterization, detailed dating conflicts, molar pregnancy nuance—needs specialty ultrasound and OB involvement.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Safety, Consent, and Privileging

- Confirm **indication** (pain, bleeding, syncope, positive pregnancy test with risk factors).
- Discuss **limitations**: transabdominal POCUS can miss early IUP and many ectopics.
- Use **ALARA** mindset; obstetric presets when available.
- Know your **credentialed pathway**: which findings you may independently clear vs which require confirmatory radiology/OB US.
- **Rh status, methotrexate contraindications, and quantitative β-hCG trends** remain laboratory/clinical companions—not ultrasound replacements.


> **Resident Pearl.** An empty uterus plus a positive pregnancy test is an ectopic until the location is proven—or a formal pathway says otherwise. Never discharge an indeterminate scan without a plan.


## Technique: Transabdominal First-Trimester Survey

### Preparation

| Item | Detail |
| --- | --- |
| Probe | Curvilinear (endovaginal only if trained/privileged and indicated) |
| Bladder | Moderately full improves TA window for uterus |
| Patient | Supine, privacy, chaperone per policy |
| Depth/gain | Uterus centered; ovaries/adnexae in field when possible |

### Step-by-step

1. **Longitudinal uterus** in midline: cervix to fundus; identify endometrial stripe.
2. **Transverse uterus** sweeps from cervix to fundus.
3. Search for **gestational sac** location—must be **intrauterine**, not just “in the pelvis.”
4. If sac present, look for **yolk sac** and **embryo/CRL** and **cardiac activity** with M-mode where policy allows (avoid prolonged Doppler spectral on embryo; follow local obstetric US safety norms).
5. Evaluate **cul-de-sac** for free fluid (also Morison if unstable—ruptured ectopic can present as atraumatic hemoperitoneum).
6. Survey **adnexae** for masses, ring-like structures, or obvious ectopic gestational sacs (limited sensitivity on TA).
7. If TA nondiagnostic and patient stable, pursue **endovaginal US** by credentialed provider or formal study.


![Figure 2. Free fluid search matters in suspected ruptured ectopic.](/pocus/morison-pouch.svg)

Unstable first-trimester adults need a FAST-oriented free fluid search while resuscitation begins. Blood in Morison’s pouch can be the first imaging clue of rupture even before a definitive ectopic sac is seen.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Defining an IUP (Bedside-Useful Criteria)

Educational consensus for **definite IUP** on POCUS generally requires an intrauterine gestational sac with a **yolk sac** and/or embryo (exact institutional definitions vary). A double decidual sign alone is less reliable for novice rule-in. **Pseudogestational sac** of ectopic pregnancy can fool the untrained eye—humility saves lives.

### Dating basics

- **CRL** is preferred for first-trimester dating once an embryo is measurable.
- Mean sac diameter is less precise; know your machine packages and when to defer formal biometry.
- Communicate dates as **approximate** when obtained on POCUS.

## Ectopic Pregnancy Pathways

### Risk enhancers (not required for disease)

Prior ectopic, tubal surgery, IUD in situ, PID history, assisted reproduction, smoking—but **any pregnant adult with pain/bleeding can have ectopic**.

### Concerning sonographic patterns

| Finding | Concern |
| --- | --- |
| Empty uterus + free fluid (especially complex) | Possible rupture / hemoperitoneum |
| Adnexal mass separate from ovary | Possible ectopic |
| “Tubal ring” / extrauterine yolk sac or embryo | Diagnostic when clear |
| Complex cul-de-sac fluid | Blood until proven otherwise |
| Heterotopic pregnancy | Rare overall; higher with assisted reproduction—IUP does not always end the search in that population |

### β-hCG and the discriminatory zone — use carefully

The discriminatory zone concept (β-hCG level above which an IUP should be visible on transvaginal US) is **modality- and institution-dependent** and **does not exclude ectopic** below any magic number. Multiple gestations and failing pregnancies complicate interpretation. **Never** use a “low” β-hCG alone to rule out ectopic in a symptomatic patient.

### Unstable patient algorithm (concept)

1. Resuscitate ABCs; two large-bore IVs; type and screen/crossmatch.
2. Bedside US: uterus + free fluid (FAST windows).
3. **OB/GYN at the bedside**—do not delay for perfect images.
4. Rh immunoglobulin decisions, labs, and operative planning per OB.


> **NP Quick Scan.** Syncope + positive pregnancy test: think ruptured ectopic until you have a better story. Scan for free fluid while you call OB.


## Viability Signs (Focused)

- **Cardiac activity** within an embryo of appropriate size is the key bedside viability marker.
- Absent cardiac activity may mean nonviable pregnancy **or** embryo too small / poor windows—use discriminatory criteria and formal US rather than hasty declarations on limited TA views.
- Clinical management of miscarriage (expectant, medical, surgical) is an OB decision beyond basic POCUS labeling.

## Clinical Integration Table

| Scenario | POCUS finding | Action theme |
| --- | --- | --- |
| Spotting, stable | Clear IUP + FHR | Outpatient OB follow-up per policy; precautions |
| Pain, stable | Empty uterus, no fluid | Formal US + β-hCG trend + strict ectopic precautions |
| Pain, unstable | Free fluid ± empty uterus | Resuscitate + emergent OB |
| Assisted reproduction | IUP seen | Still consider heterotopic if ongoing pain |
| Indeterminate | Poor windows | Do not clear; escalate imaging |


![Figure 3. Documentation structure for first-trimester POCUS.](/pocus/documentation-template.png)

Record LMP/β-hCG if known, TA vs TV approach, IUP present/absent/indeterminate, cardiac activity, free fluid, adnexal views quality, interpretation, limitations, and explicit follow-up plan. Archive images.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Worked Vignettes

### Indeterminate and dangerous if discharged casually

**Scenario.** A 29-year-old at 6 weeks by LMP has unilateral pain and spotting. β-hCG is 900. TA US shows empty uterus without free fluid; adnexae poorly seen.

**Thinking.** This is an indeterminate location pregnancy until proven otherwise.

**Action.** Do not label “normal pregnancy.” Arrange definitive US, OB contact, ectopic precautions, and timed β-hCG follow-up per protocol.


### Unstable rupture pathway

**Scenario.** A 34-year-old with known early pregnancy arrives hypotensive with shoulder pain.

**Thinking.** Hemoperitoneum physiology until disproven.

**Action.** Resuscitate, FAST/Morison and pelvis free fluid search, emergent OB—OR may proceed based on clinical instability even without a visualized ectopic sac.


### Clear IUP on TA

**Scenario.** A 31-year-old with mild bleeding has an intrauterine yolk sac and embryo with cardiac activity on adequate views.

**Thinking.** Location problem largely answered for most spontaneously conceived pregnancies.

**Action.** Document cardiac activity, approximate CRL dating, bleeding precautions, OB follow-up; still examine for other causes of severe pain if out of proportion.


## Pitfalls

| Pitfall | Why harmful | Prevention |
| --- | --- | --- |
| Calling pseudosac an IUP | Missed ectopic | Require yolk sac/embryo per protocol |
| Clearing on TA only when early | False reassurance | Know sensitivity limits; escalate |
| Misusing discriminatory zone | Missed ectopic at “low” hCG | Symptoms trump numbers |
| Ignoring free fluid | Missed rupture | Always look in unstable/painful patients |
| Practicing beyond privileges | Wrong dispositions | Credentialing + confirmatory pathways |
| No follow-up plan | Bounce-back rupture | Written ectopic precautions |

## Key Takeaways

- First-trimester adult POCUS focuses on location, viability clues, and free fluid—not comprehensive OB ultrasound.
- Empty uterus + pregnancy = ectopic pathway until location is established.
- β-hCG discriminatory zones never fully exclude ectopic in symptomatic patients.
- Unstable patients get resuscitation and OB, not prolonged image hunting.
- Privileges and documentation define safe practice boundaries.
- Indeterminate scans require explicit follow-up—not optimistic discharge language.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — First Trimester](https://www.thepocusatlas.com/)** — IUP and pathology examples.
- **[POCUS101 OB/First Trimester](https://www.pocus101.com/)** — Technique walkthroughs.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Ectopic and early pregnancy teaching.
- **[5 Minute Sono Early Pregnancy](https://5minsono.com/)** — Rapid first-trimester refreshers.`,
    weight: 15,
    module: 2 as const,
    moduleName: "Core Diagnostic Applications",
    textbookReferences: `## References

- ACEP emergency ultrasound guidelines relevant to first-trimester applications.
- ACOG guidance on early pregnancy evaluation and ectopic pregnancy.
- Institutional privileging, Rh IG, and ectopic follow-up protocols.
- ALARA and obstetric ultrasound safety statements from imaging societies.
`,
  }
]
