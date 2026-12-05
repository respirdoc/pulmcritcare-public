import type { PocusSubtopic } from '../pocus'

/** Adult POCUS — Module 3: Procedural Guidance & Advanced Applications (adult patients only). Complete lectures. */
export const module3Topics: PocusSubtopic[] = [
  {
    slug: 'us-guided-procedures-vascular-taps',
    title: "Ultrasound-Guided Procedures Part 1: Central/Peripheral Vascular Access and Thoracentesis/Paracentesis",
    shortTitle: "US-Guided Access & Taps",
    description: "Adult ultrasound-guided vascular access and fluid drainage with safety-first technique.",
    content: `## Learning Objectives

1. Apply a universal safety loop for adult ultrasound-guided vascular access and fluid drainage.
2. Differentiate in-plane versus out-of-plane needle guidance and prove continuous tip visualization.
3. Perform conceptual steps for US-guided PIV and central venous access including vein vs artery confirmation.
4. Map safe pleural and peritoneal fluid pockets and mark in the procedure position.
5. Integrate pre- and post-procedure lung sliding checks for thoracic procedures and failed subclavian/IJ attempts.
6. Document consent, sterile technique, wire/catheter confirmation, and complications surveillance.

## Clinical Context

Ultrasound-guided procedures are among the highest-value adult POCUS applications: they convert blind landmark attempts into image-guided interventions with fewer mechanical complications. This lecture covers **peripheral and central venous access**, **arterial line concepts**, and **thoracentesis/paracentesis** safety. It is **adult patients only** and assumes institutional privileging, timeout culture, and sterile standards.


![Figure 1. Ultrasound-guided access safety loop.](/pocus/us-guided-access-safety.svg)

Identify the vessel, confirm vein versus artery (compressibility, Doppler, anatomy), track the needle tip continuously, confirm wire in the lumen before dilation, and reassess for complications (including lung sliding after neck/chest attempts).

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 2. In-plane needle trajectory concept for procedures.](/pocus/nerve-block-inplane.svg)

In-plane imaging shows the shaft and tip along the beam. Out-of-plane shows a single bright dot—always fan distally/proximally to prove the dot is the tip, not the mid-shaft lying above a deeper structure.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Universal Procedural Safety Loop

1. **Indication and consent** (benefits, risks: bleeding, infection, PTX, failure, LAST if local anesthetic used heavily).
2. **Timeout**: patient, procedure, side/site, anticoagulation review.
3. **Ergonomics**: machine and operator on the correct side so eyes, needle, and screen align.
4. **Preset and depth**: vascular/msks/soft tissue; center the target in the near-mid field.
5. **Tip visualization rule**: if you cannot see the tip, you are not guiding—stop advancing.
6. **Confirmation**: wire/catheter in vein; fluid return; post-procedure checks.
7. **Documentation and image archive**.


> **Resident Pearl.** The most dangerous millimeter is the one you advance without seeing the tip. Park the needle. Find the tip. Then move.


## In-Plane vs Out-of-Plane

| Mode | What you see | Strength | Failure mode |
| --- | --- | --- | --- |
| In-plane | Entire needle path | Best tip certainty when aligned | Steep angles; easy to slip off-plane |
| Out-of-plane | Cross-section “dot” | Familiar for short-axis vessel views | Dot may be shaft; deeper structures at risk |

**Hybrid discipline:** short-axis vessel identification + long-axis confirmation of wire when possible.

## Ultrasound-Guided Peripheral IV (PIV)

### When US-PIV shines
Obesity, edema, history of difficult access, IVDU scarring, multiple failed landmark attempts—especially when time-critical labs/meds are needed without immediately escalating to CVC.

### Steps

1. Linear probe; venous preset; tourniquet as appropriate.
2. Choose a **compressible**, adequately sized vein with a straight segment.
3. Map nearby arteries; avoid high-risk zones without experience (e.g., near brachial artery).
4. Clean skin; sterile gel/probe cover standards per policy (even for PIV, follow local infection-control rules).
5. Enter at an angle that allows tip tracking; watch tip enter lumen; advance catheter off needle per device instructions.
6. Confirm flush and secure; re-scan if infiltration suspected later.

## Central Venous Access (IJ focus; principles transfer)

### Pre-scan

- Identify IJ and carotid; note size, depth, overlap anatomy (carotid under IJ is a classic risk map).
- Trendelenburg if tolerated for IJ to increase vein size and reduce air embolism risk.
- Assess for thrombus (unexpected noncompressibility)—do not dilate a clotted IJ casually.

### Critical confirmations

| Checkpoint | Method |
| --- | --- |
| Vein not artery | Compressibility + pulsatility + Doppler as needed + anatomy |
| Needle tip in vein | Continuous US visualization |
| Wire in vein | US visualization in long axis / orthogonal confirmation |
| After dilation/catheter | Venous waveform/pressure, blood gas if uncertain, US catheter position concepts |
| Post-neck/chest | **Lung sliding** to evaluate iatrogenic PTX |

Subclavian/axillary and femoral sites follow the same tip and confirmation philosophy with site-specific anatomy and infection/PTX risk profiles.


> **Student Tip.** Short-axis IJ look-alikes: if it does not compress and it pulses, it is not your target—even if it is convenient.


## Arterial Access Concepts

- Linear probe; identify artery by noncompressibility and pulsatile Doppler.
- Tip visualization still mandatory—hematoma and occlusion risks rise with blind passes.
- Confirm arterial waveform after cannulation.

## Thoracentesis Guidance

### Goals
Find the **largest safe pocket**, measure **depth to fluid** and **depth to lung**, avoid the diaphragm and solid organs, and mark in the **true procedure position** (sitting vs recumbent changes everything).

### Steps

1. Curvilinear or phased + linear for surface marking as needed; lung/abdominal presets.
2. Scan multiple interspaces; identify effusion, atelectatic lung, diaphragm, heart/liver/spleen as relevant.
3. Prefer sites above the diaphragm with adequate depth of fluid throughout the respiratory cycle.
4. Color Doppler on the chest wall path if concern for vessels (especially posterior).
5. Sterile technique; real-time or mark-and-stick per training—real-time preferred when anatomy is complex.
6. **Post-procedure lung US**: new absence of sliding raises concern for PTX (integrate clinically).

| Finding | Implication |
| --- | --- |
| Large simple effusion | Usually favorable for drainage |
| Heavily septated/complex | May need IR/thoracic surgery pathway |
| Fluid only in extreme expiration | Higher dry-tap/injury risk—reposition or abort |
| Consolidation without effusion | Do not “tap a white-out” without confirming fluid |


![Figure 3. Pleural fluid versus other opacities.](/pocus/lung-ultrasound-patterns.svg)

Ultrasound distinguishes effusion (anechoic collection with lung flapping/atelectasis patterns) from consolidation and from pneumothorax patterns. Always identify the diaphragm before committing to a needle path.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Paracentesis Guidance

1. Map ascites pockets—typically lower quadrants; avoid inferior epigastric vessels (use color near the expected vessel path).
2. Measure wall thickness and depth to bowel; ensure a stable fluid depth.
3. Prefer lateral rectus approaches when trained; institutional protocols vary for diagnostic vs large-volume taps.
4. For large-volume paracentesis, plan albumin protocols per medicine/critical care guidelines when indicated.
5. Post-procedure: monitor for bleeding, hypotension, perforation signs.


> **NP Quick Scan.** Mark the pocket in the position you will tap. A perfect image lying flat is useless if the patient sits up and the fluid shifts away from your mark.


## Asepsis and Equipment

Ultrasound does **not** replace sterile technique. Use probe covers and sterile gel for invasive procedures. Disinfect probes between patients per manufacturer and infection-control policy (especially after contact precautions).

## Clinical Integration

| Problem | US contribution | Decision |
| --- | --- | --- |
| Difficult PIV | Visible forearm/upper arm veins | US-PIV vs EJ vs CVC |
| Shock needing central access | IJ size/patency map | US-guided CVC |
| Dyspnea + dullness | Effusion map | Tap vs diuresis vs advanced imaging |
| New ascites + fever | Pocket + wall vessels | Diagnostic paracentesis |

## Worked Vignettes

### Hypotensive septic adult needing access

**Scenario.** A 72-year-old with pneumonia is hypotensive; peripheral attempts fail.

**Thinking.** Need reliable access for pressors; minimize delays and arterial puncture.

**Action.** US-guided IJ or IO as bridge per ACLS logistics; continuous tip view; confirm wire; post-procedure sliding check if neck/chest site.


### Therapeutic thoracentesis

**Scenario.** A 68-year-old with known malignant effusion is dyspneic; CXR shows white-out.

**Thinking.** Confirm drainable fluid and safe depth; avoid solid tumor/consolidation-only hemithorax.

**Action.** Sit patient, map largest pocket above diaphragm, mark, sterile real-time tip guidance if available, limited volume per protocol, reassess sliding and symptoms.


### Diagnostic paracentesis

**Scenario.** A 59-year-old with cirrhosis has abdominal pain and fever.

**Thinking.** Need ascites analysis for SBP; coagulopathy is common but not an absolute barrier under usual thresholds—follow local policy.

**Action.** Map pocket, color for epigastrics, sterile diagnostic tap, send cell count/culture in blood culture bottles per best practice.


## Pitfalls

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| Advancing without tip | Arterial injury, PTX, nerve injury | Tip rule absolute |
| Dilating artery | Catastrophic vascular injury | Multi-method vein proof + wire US |
| Marking in wrong position | Dry tap / organ puncture | Procedure-position mapping |
| Skipping post-CVC lung check | Missed PTX | Sliding assessment |
| Tapping septated complex fluid blindly | Failure/complications | IR/thoracic pathway |
| Nonsterile probe on field | Infection | Cover + sterile gel |

## Key Takeaways

- Continuous needle-tip visualization is non-negotiable for guided procedures.
- Vein versus artery confirmation uses compressibility, Doppler, and anatomy—not hope.
- Confirm wire in vein before dilation.
- Map and mark thoracentesis/paracentesis pockets in the true procedure position.
- Reassess lung sliding after thoracic risk procedures.
- Sterile technique remains mandatory with ultrasound.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Procedures](https://www.thepocusatlas.com/)** — Access and drainage image examples.
- **[POCUS101 Procedures](https://www.pocus101.com/)** — Vascular access and taps tutorials.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Procedure safety teaching.
- **[5 Minute Sono Procedures](https://5minsono.com/)** — Short technique videos.`,
    weight: 16,
    module: 3 as const,
    moduleName: "Procedural Guidance & Advanced Applications",
    textbookReferences: `## References

- Evidence base for ultrasound-guided CVC and difficult PIV success/complication reduction.
- British Thoracic Society / pleural procedures safety literature and local chest tube/tap policies.
- Ascites analysis and large-volume paracentesis guidance (AASLD and critical care sources).
- Institutional central line bundles and probe disinfection policies.
`,
  },
  {
    slug: 'us-guided-procedures-blocks-lp-arthro',
    title: "Ultrasound-Guided Procedures Part 2: Nerve Blocks, Lumbar Puncture, and Arthrocentesis",
    shortTitle: "US-Guided Blocks, LP & Joints",
    description: "Adult regional anesthesia landmarks, LP assistance, and joint aspiration guidance within privileging.",
    content: `## Learning Objectives

1. Describe conceptual ultrasound targets for common adult regional nerve blocks within privileging.
2. Apply in-plane needle guidance and local anesthetic spread visualization while preventing intraneural and intravascular injection.
3. Recognize local anesthetic systemic toxicity (LAST) and outline initial management priorities.
4. Use ultrasound to improve lumbar puncture landmarking in difficult adult anatomy.
5. Identify joint effusions and plan arthrocentesis paths that avoid neurovascular structures.
6. Document consent, timeout, neurovascular exams, and abort criteria when anatomy is unfavorable.

## Clinical Context

Part 2 extends procedural ultrasound into **regional anesthesia adjuncts**, **lumbar puncture assistance**, and **arthrocentesis**. These skills sit at the intersection of EM, anesthesia, orthopedics, and hospital medicine. Practice strictly within **training, privileging, and supervision**. Adult patients only.


![Figure 1. In-plane nerve block needle path and local anesthetic spread concept.](/pocus/nerve-block-inplane.svg)

Visualize the nerve (or fascial plane target), keep the entire needle trajectory in view, aspirate before injection, and watch hypoechoic local anesthetic spread around—not into—the nerve. Stop if the patient has severe paresthesia or the nerve swells suspiciously (intraneural concern).

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 2. The same safety loop applies: identify, avoid vessels, see the tip, confirm effect, monitor for complications.](/pocus/us-guided-access-safety.svg)

Color Doppler before needle insertion reduces inadvertent vascular puncture. Continuous tip control is identical in philosophy to vascular access—only the target changed.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Nerve Blocks — Conceptual Framework (Not a Full Anesthesia Course)

### Why ultrasound helps
- Higher block success for many peripheral targets
- Lower local anesthetic volume for some plane blocks
- Reduced vascular puncture versus landmark-only techniques when used correctly

### Common adult acute-care targets (know locally which you may perform)

| Block family | Typical adult use case | Ultrasound idea |
| --- | --- | --- |
| Fascia iliaca / femoral region | Hip fracture analgesia | Fascial plane deposit under US |
| Interscalene / supraclavicular concepts | Shoulder/upper extremity (specialty settings) | Brachial plexus anatomy—high skill/risk |
| Forearm nerve blocks | Hand procedures | Median/ulnar/radial around vessels |
| Serratus / ESP concepts | Rib pain, thoracic analgesia pathways | Plane blocks—training dependent |
| Hematoma block adjunct | Wrist fracture (institution-specific) | Visualize fracture hematoma |

**If you are not privileged for a block, do not improvise it from a blog post at 3 a.m.** Use systemic multimodal analgesia and consult anesthesia/regional services.

### Injection hygiene (universal)

1. Consent including **LAST**, nerve injury, block failure, conversion to other anesthesia.
2. Monitoring: continuous pulse oximetry ± ECG/BP depending on block and setting.
3. Calculate **toxic dose limits** by lean body weight and mixture; include top-ups and surgeons’ local.
4. **Aspirate**, inject in **small aliquots**, watch spread, maintain verbal contact.
5. Never inject against high resistance or into a visibly swelling nerve.
6. Post-block neurovascular checks and fall precautions when limbs are numb.

## LAST — Local Anesthetic Systemic Toxicity

### Recognition
- Prodrome: tinnitus, metallic taste, circumoral numbness, agitation
- CNS: seizures, coma
- CV: hypertension/tachycardia → arrhythmias, conduction block, bradycardia, cardiovascular collapse
- May be delayed; may present primarily with cardiovascular collapse (especially bupivacaine)

### Immediate management priorities (educational outline — follow ACLS + local LAST protocol)

1. **Stop injection**; call for help; airway/oxygenation; benzodiazepines for seizures.
2. **Lipid emulsion therapy** per institutional LAST checklist (know where the kit lives **before** you block).
3. Avoid certain drugs per ASRA-style checklists (e.g., caution with vasopressin/local anesthetic interactions—use your posted algorithm).
4. Prepare for prolonged resuscitation; ECMO-capable centers for refractory cases.


> **Resident Pearl.** Before any block: know the max dose, the lipid kit location, and the aspiration-aliquot rhythm. LAST is rare until it is sitting in your bay.


## Ultrasound-Assisted Lumbar Puncture

### Problem
Obesity, scoliosis, osteoarthritis, and prior spine surgery obscure landmark L3–L4/L4–L5 spaces.

### Technique concept

1. Curvilinear probe; longitudinal paramedian and transverse interlaminar views.
2. Identify spinous processes, lamina, interspinous space; estimate **depth to ligamentum/canal**.
3. Mark midline and level; some perform real-time US-guided LP if trained.
4. Standard sterile LP follows; US reduces attempts in difficult anatomy in multiple studies.

| US finding | Use |
| --- | --- |
| Wide interlaminar window | Favorable level |
| Very deep canal | Longer needle planned |
| Heavy shadowing/hardware | Consider fluoroscopy/IR |


> **Student Tip.** Mark the space with the patient in the **same curled position** you will use for the LP—marks migrate when posture changes.


## Arthrocentesis Guidance

### Goals
Confirm **effusion**, choose the safest path, avoid tendons/vessels, improve success in obese joints.

### High-yield joints in acute care

| Joint | US role |
| --- | --- |
| Knee | Suprapatellar recess fluid; lateral/medial approach planning |
| Hip | Anterior effusion (requires training; septic hip is high stakes) |
| Ankle/shoulder/wrist | Effusion confirmation + vessel/tendon map |
| Small joints | Higher frequency; specialty help often wise |

Septic arthritis remains a **clinical + laboratory** diagnosis from synovial fluid. Ultrasound finds fluid; it does not replace cell count, Gram stain, culture, and crystals.


![Figure 3. Probe choice for blocks, LP, and joints.](/pocus/probe-selection.svg)

Linear high-frequency probes dominate superficial nerves and most peripheral joints. Curvilinear probes help deep hip targets and lumbar spine windows in larger adults.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Clinical Integration

| Need | US-guided option | Escalation |
| --- | --- | --- |
| Hip fracture pain | Fascia iliaca pathway if privileged | Anesthesia/regional team |
| Difficult LP | Marking / real-time LP | Fluoroscopy |
| Hot swollen knee | Confirm effusion + guided tap | Ortho if prosthetic joint |
| Large local planned | Dose calc + LAST readiness | Crash cart/lipid kit |

## Worked Vignettes

### Elderly hip fracture

**Scenario.** An 86-year-old with femoral neck fracture has severe pain and opioid sensitivity (hypercarbia risk).

**Thinking.** Regional fascia iliaca/femoral plane techniques can reduce opioid load if privileged providers available.

**Action.** Consult credentialed performer; if proceeding, full LAST preparation, sterile US in-plane deposit, neurovascular checks, still coordinate ortho time-to-OR.


### Obese adult needs LP rule-out meningitis

**Scenario.** A 45-year-old BMI 48 with fever and headache; landmarks not palpable.

**Thinking.** US level and depth marking reduces traumatic/failed attempts.

**Action.** Position, map interlaminar window, mark, sterile LP; if windows impossible, IR-guided LP.


### Possible septic knee

**Scenario.** A 67-year-old with warm knee effusion and fever; on warfarin.

**Thinking.** US confirms fluid and guides path; coagulation plan per policy.

**Action.** Guided arthrocentesis with sterile technique; send full synovial studies; do not inject steroids if infection possible.


## Pitfalls

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| Intraneural injection | Nerve injury | See spread; stop if nerve swells / severe pain |
| Intravascular bolus | LAST | Doppler, aspirate, aliquots |
| Exceeding toxic dose | LAST | Weight-based ceilings; account for all local |
| LP mark in wrong posture | Failed LP | Same-position marking |
| Arthrocentesis without infection workup | Missed septic joint | Always send studies when infection possible |
| Practicing beyond privilege | Preventable injury | Know your credential list |

## Key Takeaways

- Ultrasound improves target identification for blocks, LP, and joint aspiration but does not replace training.
- In-plane tip control and watching anesthetic spread are core safety skills.
- LAST preparation is part of the block—not an afterthought.
- LP ultrasound marking must match the procedure posture.
- Joint US finds fluid; lab analysis diagnoses septic arthritis.
- Abort when anatomy, visibility, or patient factors are unsafe.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — MSK/Procedures](https://www.thepocusatlas.com/)** — Joint and procedure examples.
- **[POCUS101 Nerve Block / LP](https://www.pocus101.com/)** — Technique primers.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Acute care procedure teaching.
- **[5 Minute Sono](https://5minsono.com/)** — LP and arthrocentesis refreshers.`,
    weight: 17,
    module: 3 as const,
    moduleName: "Procedural Guidance & Advanced Applications",
    textbookReferences: `## References

- ASRA LAST checklist and regional anesthesia safety advisories.
- Evidence for ultrasound-assisted lumbar puncture in difficult anatomy.
- Specialty society statements on ED regional analgesia privileges.
- Institutional protocols for arthrocentesis of native vs prosthetic joints.
`,
  },
  {
    slug: 'rush-protocol',
    title: "The RUSH Protocol: Rapid Ultrasound for Shock/Hypotension (Full Integration of Cardiac + IVC + Abdomen + Lung)",
    shortTitle: "RUSH Protocol",
    description: "Integrate adult cardiac, IVC, FAST, aorta, and lung findings for rapid shock phenotyping.",
    content: `## Learning Objectives

1. Perform a structured adult RUSH exam integrating cardiac, IVC, FAST, aorta, and lung windows.
2. Phenotype undifferentiated hypotension into pump, tank, and pipe categories with explicit next actions.
3. Recognize obstructive patterns including tamponade physiology and RV strain suggestive of massive PE pathways.
4. Apply Board Review echo pearls (Bernoulli, VTI trends, low-flow AS traps) when RUSH finds valvular or stroke-volume clues.
5. Avoid protocol tunnel vision by reconciling ultrasound with ECG, lactate, hemoglobin, and clinical trajectory.
6. Document a timed resuscitation US note that updates after each major intervention.

## Clinical Context

**RUSH (Rapid Ultrasound for Shock and Hypotension)** packages multi-window adult POCUS into a resuscitation rhythm. It is not a religion—it is a **cognitive forcing function** so you do not stare at one organ while the patient dies from another. Use it for undifferentiated hypotension, peri-arrest, and shock that is not making sense.

This curriculum is **adult patients only**.


![Figure 1. RUSH protocol flow integrating heart, volume conduits, and vascular “pipes.”](/pocus/rush-protocol-flow.svg)

Move deliberately through pump (cardiac windows), tank (IVC + FAST free fluid + lung water/PTX), and pipes (aorta + DVT windows when indicated). The goal is a working shock phenotype in minutes, not a perfect echo report.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 2. Shock phenotypes linked to bedside ultrasound patterns.](/pocus/shock-phenotypes.png)

Hypovolemic/distributive patterns often show small hyperdynamic LV and collapsible IVC (with caveats). Cardiogenic patterns show poor LV function ± wet lungs. Obstructive patterns include tamponade physiology and RV pressure overload. Overlap is common—re-scan after therapy.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## RUSH Components — Step-by-Step

### 1. Pump — Cardiac windows
- **Subxiphoid**: effusion, gross function, often best in arrest.
- **PLAX / PSAX**: LV size/function, pericardial effusion vs pleural, D-sign.
- **Apical 4-chamber**: RV:LV ratio, gross comparison (avoid foreshortening).
- Ask: pumping? underfilled? RV-dominant? effusion with collapse physiology?


![Figure 3. FOCUS windows used inside RUSH.](/pocus/focus-windows.svg)

Each window answers a different failure mode. Subxiphoid for effusion and code contexts; parasternal for LV/RV relationship and effusion vs pleural; apical for chamber comparison when not foreshortened.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 4. Tamponade physiology concepts embedded in the pump exam.](/pocus/tamponade-physiology.svg)

Effusion size alone is not tamponade. Combine chamber collapse signs (e.g., RV diastolic collapse in clinical context), IVC plethora, and hemodynamic instability. Chronic large effusions may be tolerated; small acute effusions can kill.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


### 2. Tank — Volume in / volume out / containment failure
- **IVC**: size and collapsibility/distensibility with breathing mode (spontaneous vs ventilated rules differ).
- **FAST windows**: Morison, splenorenal, pelvis—bleeding or ascites context.
- **Lungs**: B-lines (flooded tank / permeability), A-lines (dry pattern), sliding (PTX as obstructive “tank failure” of venous return).


![Figure 5. IVC as a tank gauge with limits.](/pocus/ivc-collapsibility.svg)

A small, highly collapsible IVC supports low right atrial pressure states but is not a fluid-responsiveness oracle in isolation. A plethoric IVC appears in tamponade, PE, right heart failure, and high PEEP—interpret with the pump and lungs.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


### 3. Pipes — Major vascular catastrophe and obstruction to flow
- **Aorta**: AAA with instability changes everything.
- **Femoral/popliteal compressions** when PE/DVT pathway is live (HI-PE suspicion).
- Clinical integration with bleeding sources not visible on RUSH (retroperitoneum).

## Phenotype → Action Table

| Pattern bundle | Working phenotype | Early actions |
| --- | --- | --- |
| Small LV, flat IVC, dry lungs, ± free fluid | Hypovolemia / hemorrhage / distributive underfill | Fluids vs blood products; find bleed; source control |
| Poor LV, wet lungs, full IVC | Cardiogenic | Pressors/inotropes per type; diurese when congested; respiratory support |
| RV dilated, D-sign, full IVC, A-lines | Obstructive (PE pathway) | Oxygenation/vent strategy; thrombolysis/IR/surgical pathways per risk |
| Effusion + collapse signs + plethora IVC | Tamponade physiology | Urgent drainage pathway |
| Large AAA + instability | Vascular catastrophe | Massive transfusion mindset + vascular surgery |
| Absent sliding + shock | PTX obstructive | Needle/finger thoracostomy per setting |


> **Resident Pearl.** RUSH is iterative. Treat, then re-scan. A single frozen phenotype after 2 liters and norepinephrine is malpractice of the mind.


## Board Review Echo Pearls Inside RUSH (Adult)

These pearls synthesize standard echocardiography teaching used in board-style review—including concepts emphasized in the user’s **Board Review – Echo (Google Drive) teaching materials**—applied at the RUSH bedside when windows and time allow. They do **not** convert RUSH into comprehensive TTE.

### Simplified Bernoulli
- ΔP ≈ **4v²** (peak instantaneous gradient related to peak velocity).
- High-velocity TR jet informs estimated PASP when RAP is estimated carefully—**RUSH still prioritizes morphology** (RV size/function) over chasing perfect numbers in crashing patients.

### LVOT VTI as a trend tool
- LVOT VTI (and derived stroke distance) is best used as a **consistent trend** before/after fluids, pressors, or inotropes—not a magic absolute that replaces blood pressure and perfusion exam.
- Keep the same window, depth, and sample technique when comparing.

### Low-flow aortic stenosis trap
- Severe AS may show **lower velocities/gradients when flow is low** (low LVOT VTI / low stroke volume).
- Calcified immobile AV + low flow → **do not exclude significant AS**; escalate to comprehensive echo (dimensionless index, AVA quant, low-dose dobutamine protocols as indicated).

### Dimensionless index (DI)
- DI (LVOT VTI / AV VTI) helps when inconsistent gradients confuse the picture; very low DI supports significant stenosis in proper exams—**board pearl for escalation**, not a mandatory RUSH measurement.

### Severe TR and hepatic vein
- Severe TR often associates with **hepatic vein systolic flow reversal** patterns on Doppler teaching files.
- In shock, severe TR complicates IVC/RAP interpretation and right heart volume overload narratives.

### AR multiparametric humility
- Acute severe AR (e.g., dissection pathways) can present with semi-closed MV concepts and rapid equalization—**if suspected, get comprehensive imaging/CT surgery pathways**, not POCUS false reassurance.

### Tamponade physiology recap
- **RV diastolic collapse** is more specific than isolated RA collapse in teaching hierarchies; integrate with IVC plethora and clinical shock.
- Loculated post-surgical effusions may compress locally without classic four-chamber signs.


> **Student Tip.** If RUSH shows a bright calcified AV and a tiny LVOT VTI in shock, write “possible low-flow AS—needs formal echo” rather than “no AS because gradient isn’t high.”


## Clinical Integration Beyond the Probe

Always reconcile with:
- ECG (MI, strain, arrhythmia)
- Hemoglobin/lactate/ABG
- Ventilator settings (PEEP alters IVC and RV)
- Meds already given (sedation, narcotics, antihypertensives)


![Figure 6. Pericardial versus pleural fluid—do not mistag the pump problem.](/pocus/pericardial-vs-pleural.svg)

Pleural fluid tracks posterolateral to the descending aorta on PLAX teaching views; pericardial fluid is anterior to the aorta. Wrong label → wrong procedure.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Worked Vignettes

### Syncope and abdominal pain in an older adult

**Scenario.** A 78-year-old is diaphoretic with back/abdominal pain and SBP 78.

**Thinking.** RUSH must include aorta early—not after a leisurely complete echo.

**Action.** Cardiac windows quickly, then aorta outer-to-outer; if AAA + instability, activate vascular/OR while blood products and permissive strategies proceed.


### Post-intubation collapse

**Scenario.** A 64-year-old with COPD is intubated and becomes near-PEA.

**Thinking.** PTX, auto-PEEP physiology, and tamponade/pump failure are all live.

**Action.** Disconnect circuit briefly if auto-PEEP suspected; scan sliding and subxiphoid; treat PTX if indicated; reassess RV/LV.


### Hypotension with swollen leg and clear lungs

**Scenario.** A 51-year-old post-op has SBP 85, SpO2 91%, clear A-line lungs, RV large on A4C.

**Thinking.** Obstructive PE phenotype until proven otherwise.

**Action.** Support BP/oxygenation; formal PE risk pathway (CT vs empiric therapy if peri-arrest); limited DVT windows if they will not delay life-saving care.


## Pitfalls

| Pitfall | Problem | Fix |
| --- | --- | --- |
| Protocol in rigid order while bleeding out | Delay | Jump to highest-yield window for the story |
| IVC-only fluid decisions | Wrong phenotype | Always pair with heart + lungs |
| Foreshortened A4C “RV dilation” | False PE call | True apex, multi-window RV |
| Effusion size = tamponade | Over/under treatment | Physiology + clinic |
| Ignoring AAA | Missed surgical shock | Pipes are part of RUSH |
| No re-scan | Static wrong story | Serial exams |

## Key Takeaways

- RUSH structures adult shock ultrasound into pump, tank, and pipes.
- Phenotype drives action; overlap is common—iterate.
- Tamponade and RV strain are physiology diagnoses, not still-image stickers.
- Board pearls: Bernoulli 4v², VTI trends, low-flow AS, DI, TR/hepatic vein, multiparametric AR humility.
- Post-intervention re-scanning is part of the protocol.
- Document timed findings linked to resuscitation decisions.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Shock/RUSH](https://www.thepocusatlas.com/)** — Multi-window shock pathology.
- **[POCUS101 RUSH](https://www.pocus101.com/)** — Protocol walkthroughs.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Hypotension algorithms.
- **[5 Minute Sono RUSH](https://5minsono.com/)** — Rapid protocol refreshers.`,
    weight: 18,
    module: 3 as const,
    moduleName: "Procedural Guidance & Advanced Applications",
    textbookReferences: `## References

- Original and modern RUSH protocol descriptions in emergency medicine ultrasound literature.
- ASE/international focused cardiac ultrasound recommendations.
- User Board Review – Echo Google Drive materials (Bernoulli, low-flow AS, DI, TR/hepatic vein, AR multiparametric assessment, VTI trends, tamponade physiology teaching points).
- Institutional massive transfusion, PE, and tamponade pathways.
`,
    videos: [
      { youtubeId: "Xv0abFuo5gY", title: "POCUS Geek \u2014 EFAST multi-window approach useful for shock integration" }
    ],
  },
  {
    slug: 'advanced-lung-blue-protocol',
    title: "Advanced Lung Ultrasound and the BLUE Protocol: Respiratory Failure and Dyspnea Differentiation",
    shortTitle: "Advanced Lung & BLUE Protocol",
    description: "BLUE-profile approach to adult acute respiratory failure with PLAPS and venous integration.",
    content: `## Learning Objectives

1. Apply the adult BLUE protocol logic tree using A-lines, B-lines, lung sliding, PLAPS, and venous integration.
2. Differentiate pneumonia, pulmonary edema, PE-compatible patterns, and pneumothorax signatures in acute respiratory failure.
3. Perform a systematic lung zone survey and recognize consolidations, shred sign, and effusion patterns.
4. Integrate cardiac and venous findings so BLUE profiles are not over-literal.
5. Use serial lung ultrasound to track recruitment, diuresis, and post-procedure changes.
6. State limitations including interstitial mimics, ARDS heterogeneity, and when CT remains necessary.

## Clinical Context

Acute dyspnea and hypoxemic respiratory failure are daily adult ICU/ED problems. **Lung ultrasound** often outperforms late chest radiographs for effusions, consolidations, and alveolar-interstitial syndromes, and it pairs naturally with cardiac views. The **BLUE protocol** (Bedside Lung Ultrasound in Emergency) provides a researched profile approach—useful as a **scaffold**, not as absolute truth without clinical context.

Adult patients only.


![Figure 1. BLUE protocol flow concept for acute respiratory failure.](/pocus/blue-protocol-flow.svg)

Start with anterior lung sliding and A/B profiles, then add PLAPS (posterolateral alveolar/pleural syndrome) and deep venous ultrasound when PE is in play. Profiles suggest pneumonia, edema, PE, or PTX pathways but must be integrated with history, labs, and cardiac findings.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 2. Core lung ultrasound patterns.](/pocus/lung-ultrasound-patterns.svg)

A-lines suggest aerated lung (with sliding). B-lines indicate interstitial-alveolar water or fibrosis patterns when diffuse. Consolidation shows tissue-like lung with possible dynamic air bronchograms. PTX pathways hinge on absent sliding plus lung point when present.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 3. Lung zones for systematic scanning.](/pocus/lung-zones.svg)

Scan anterior, lateral, and posterior zones bilaterally. Label and save representative clips from each region so serial exams are comparable after diuresis or recruitment.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 4. Sliding versus barcode/stratosphere patterns on M-mode.](/pocus/sliding-barcode.svg)

Seashore pattern supports sliding; barcode pattern appears when sliding is absent—but absent sliding is not pathognomonic for PTX (mainstem intubation, pleurodesis, severe fibrosis, apnea). Lung point is more specific when found.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Technique — Advanced Lung Survey

1. **Probe**: phased or curvilinear; linear for detailed pleural line.
2. **Preset**: lung (turn off features that destroy A-line artifacts if needed).
3. **Orientation**: probe indicator per local convention; ribs as wings, pleural line between.
4. **Anterior first** in dyspnea protocols, then lateral/posterior (PLAPS).
5. **Clip respiratory cycles**; note ventilated vs spontaneous.

### Pattern definitions (teaching)

| Pattern | Definition (concept) | Common associations |
| --- | --- | --- |
| A-line dominant + sliding | Reverberation artifacts of air | Normal aerated lung; PE possible if hypoxic |
| Multiple B-lines | Vertical laser artifacts erasing A-lines | Edema, inflammation, fibrosis |
| Bilateral anterior B-profile | Diffuse B-lines | Cardiogenic edema or noncardiogenic (need heart/IVC/clinic) |
| Consolidation / shred sign | Tissue-like lung, irregular border | Pneumonia, atelectasis |
| PLAPS | Posterolateral consolidation and/or effusion | Pneumonia pathway in BLUE logic |
| Lung point | Intermittent sliding transition | PTX support |
| A' profile | A-lines without sliding | PTX pathway until explained otherwise |

## BLUE Logic (Educational Summary)

Classic BLUE associations (simplified for teaching):

- **B profile** (anterior bilateral B-lines with sliding) → pulmonary edema pathway
- **A profile + DVT** → PE pathway strongly supported
- **A profile without DVT** → still may be PE; needs full clinical integration
- **A' (no sliding) + lung point** → PTX
- **PLAPS with A or B variants** → pneumonia considerations
- **Nondiagnostic / mixed** → common in ARDS, multifocal disease, chronic lung disease


> **Resident Pearl.** BLUE profiles are likelihood morphologies. An A-line profile does not grant permission to ignore PE pretest probability—it often raises it when the patient is hypoxic without alveolar flooding.


## Cardiac and Venous Integration

Lung US without heart US mislabels edema:

| Heart/IVC clue | Favors |
| --- | --- |
| Poor LV, large LA clues, full IVC, bilateral B | Cardiogenic edema |
| Hyperdynamic underfilled LV, flat IVC, patchy B | Noncardiogenic / early sepsis ARDS patterns |
| RV strain + A-lines + DVT | PE physiology |
| Normal everything + wheeze history | Asthma/COPD pathway (BLUE “A profile” asthma/COPD association in original work—still clinic first) |

## Normal vs Pathologic Comparison

| Question | Helpful positive | Important negative limit |
| --- | --- | --- |
| PTX? | Lung point; absent sliding + clinical | Absent sliding alone insufficient |
| Edema? | Diffuse B-lines + cardiac congestion | Fibrosis also makes B-lines |
| Pneumonia? | Focal B/consolidation + PLAPS | Early pneumonia can be subtle |
| Effusion? | Anechoic collection above diaphragm | Loculated pockets elsewhere |

## Clinical Integration and Serial Exams

- **Diuresis**: count zones with B-lines before/after.
- **Recruitment/PEEP**: consolidation vs re-aeration patterns (research and expert use).
- **Post-central line**: sliding check.
- **Weaning**: large effusion or extensive consolidation informs failure risk.

### Practical BLUE-plus checklist for adult respiratory failure

1. History first: cardiac disease, fever, VTE risk, trauma, aspiration, immunosuppression.
2. Anterior sliding yes/no bilaterally (and after procedures).
3. A vs B profile anteriorly; note symmetry.
4. Lateral and posterior (PLAPS) windows—do not stop at the front chest.
5. Cardiac window: LV function, RV size, effusion.
6. IVC + optional venous compressions when PE pathway is live.
7. Decide: treat edema, treat pneumonia/sepsis, PE workup, decompress PTX, or escalate to CT.
8. Time-stamp and re-scan after the intervention that should change aeration or water.

### Ventilated adult nuances

Positive-pressure ventilation alters venous return and can create or worsen RV strain. Absent sliding after intubation should prompt immediate assessment for mainstem intubation and pneumothorax before assuming chronic pleural disease. Lung ultrasound can also identify large effusions contributing to difficult weaning and can guide whether drainage is likely to help.

| Ventilated scenario | Lung US contribution |
| --- | --- |
| Sudden desaturation | Sliding, B vs A change, new consolidation |
| High driving pressure | Bilateral B-lines vs focal disease informs phenotype |
| Liberation attempt | Effusion size, extensive consolidation burden |
| Proning candidate discussions | Posterior consolidations mapped when logistically feasible |


> **NP Quick Scan.** When the CXR is a white-out, lung US tells you fluid vs consolidation vs combination in minutes—map before you tap or escalate.


## Worked Vignettes

### Flash pulmonary edema

**Scenario.** A 70-year-old with ESRD misses dialysis, presents with orthopnea and pink froth.

**Thinking.** Expect bilateral B profile + congestion physiology.

**Action.** Lung US confirms diffuse B-lines; cardiac window for function; urgent ultrafiltration/BiPAP pathway; re-scan after fluid removal.


### Hypoxic A-lines

**Scenario.** A 45-year-old after long flight has SpO2 88%, clear lungs, A-lines everywhere, small RV enlargement.

**Thinking.** BLUE A profile with PE risk—do not call “normal lungs” as reassurance against PE.

**Action.** CTPA or equivalent pathway if stable; peri-arrest PE treatment algorithms if unstable; add venous US if it will not delay.


### Focal pneumonia

**Scenario.** A 62-year-old with fever, focal crackles, and hypotension.

**Thinking.** PLAPS consolidation supports pneumonia; still assess heart for septic cardiomyopathy and fluid tolerance.

**Action.** Antibiotics, source control, careful fluids guided by multiorgan US.


## Pitfalls

| Pitfall | Why | Prevention |
| --- | --- | --- |
| Treating BLUE as perfect | Mixed diseases common | Clinical Bayesian thinking |
| B-lines = Lasix automatically | ARDS/fibrosis/pneumonia | Add cardiac/IVC/VExUS context |
| No posterior zones | Miss PLAPS | Full zone survey |
| Barcode = auto chest tube | Many non-PTX causes | Lung point + clinic |
| Ignoring mainstem intubation | Absent left sliding | Check tube depth |

## Key Takeaways

- BLUE organizes adult respiratory failure US into actionable profiles.
- A/B lines, sliding, PLAPS, and veins are the core vocabulary.
- Edema vs noncardiogenic patterns need cardiac integration.
- A-line hypoxia raises PE concern—do not stop workups prematurely.
- Serial lung US tracks therapy better than many radiographs.
- CT remains essential for many PE, complex, and surgical questions.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Lung](https://www.thepocusatlas.com/)** — A/B lines, PTX, consolidation galleries.
- **[POCUS101 Lung](https://www.pocus101.com/)** — BLUE-oriented teaching.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Dyspnea algorithms.
- **[5 Minute Sono Lung](https://5minsono.com/)** — Pattern refreshers.`,
    weight: 19,
    module: 3 as const,
    moduleName: "Procedural Guidance & Advanced Applications",
    textbookReferences: `## References

- Lichtenstein BLUE protocol foundational literature and subsequent critiques/extensions.
- International evidence-based recommendations for point-of-care lung ultrasound.
- ARDS and cardiogenic edema imaging comparison studies.
- Local ventilator and PE response pathways.
`,
  },
  {
    slug: 'advanced-cardiac-pocus',
    title: "Advanced Cardiac POCUS: Right Heart Strain, Tamponade Physiology, Hemodynamic Assessment, and Echo Mimics",
    shortTitle: "Advanced Cardiac POCUS",
    description: "Adult advanced cardiac POCUS: RV strain, tamponade, hemodynamics, and mimics with board-review pearls.",
    content: `## Learning Objectives

1. Acquire and interpret advanced adult FOCUS findings: RV strain patterns, pericardial tamponade physiology, and gross valvular red flags.
2. Apply Board Review echo pearls including Bernoulli, low-flow AS, dimensionless index concepts, TR/hepatic vein clues, AR humility, and VTI trends.
3. Differentiate pericardial effusion from pleural fluid and fat pad mimics.
4. Use qualitative and semi-quantitative hemodynamic tools (chamber size, IVC, LVOT VTI trends) without overclaiming full TTE capability.
5. Recognize when urgent comprehensive echocardiography or cardiology intervention is mandatory.
6. Avoid foreshortening and off-axis pitfalls that create false RV dilation or false EF impressions.

## Clinical Context

**Advanced cardiac POCUS** builds on basic FOCUS. You still answer focused questions, but with richer pattern recognition for **RV failure/strain**, **tamponade physiology**, **hemodynamic trending**, and **echo mimics**. Adult patients only. Comprehensive TTE/TEE remains required for detailed valve quantification, endocarditis workups, prosthetic valves, complex congenital disease, and many preoperative decisions.


![Figure 1. Advanced use of standard FOCUS windows.](/pocus/focus-windows.svg)

PLAX/PSAX for LV/RV relationship, septal kinetics, and effusion mapping; apical for RV:LV ratio when not foreshortened; subxiphoid for effusion and code contexts; add IVC and lung windows for hemodynamics.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 2. Tamponade physiology schematic.](/pocus/tamponade-physiology.svg)

Clinical shock + pericardial effusion + supportive collapse signs + systemic venous congestion pattern. Size is not physiology—rate of accumulation and pericardial compliance matter.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 3. Pericardial versus pleural fluid on parasternal teaching views.](/pocus/pericardial-vs-pleural.svg)

Fluid relative to the descending aorta helps separate pleural from pericardial collections. Fat pad mimics are typically anterior, granular, and move with the heart without true free-flowing effusion behavior.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 4. Apical foreshortening creates false chamber relationships.](/pocus/a4c-foreshorten.svg)

An off-axis or foreshortened A4C can exaggerate RV appearance or distort EF impressions. Slide to a true apex and compare with PSAX/PLAX before declaring RV dilation.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Technique Add-Ons Beyond Basic FOCUS

1. Optimize **depth and gain** so valves and pericardium are clear without white-out.
2. Use **PSAX mid-papillary** for D-sign (systolic D-sign suggests RV pressure overload).
3. Measure or qualitatively track **LVOT VTI** with pulsed Doppler when trained—same site each time.
4. Color Doppler screens for gross valvular regurgitation (direction/extent)—not full quantitative multi-parameter exams.
5. Hepatic vein Doppler when assessing severe TR congestion themes (and VExUS overlap).
6. Always integrate **ECG and blood pressure**—echo without vitals is incomplete.

## RV Strain Patterns

| Finding | Interpretation theme |
| --- | --- |
| RV:LV ratio increased in true A4C | RV dilation |
| Systolic D-sign (PSAX) | RV pressure overload |
| McConnell-like regional pattern | Suggestive but not pathognomonic for PE |
| Hyperacute massive PE physiology | RV failure + underfilled LV + shock |
| Chronic PH | Thickened RV walls may accompany dilation |

**Action:** unstable PE pathways are clinical + RV imaging + risk scores—not ultrasound alone.

## Tamponade Physiology (Advanced Nuance)

- **RA systolic collapse** sensitive but less specific.
- **RV diastolic collapse** more specific in classic teaching.
- **IVC plethora** with reduced collapse supports elevated intrapericardial constraint.
- Respiratory chamber exchange extremes on Doppler (advanced) if trained—do not delay care to obtain research-grade mitral inflow variation.
- **Loculated effusion** after cardiac surgery may cause regional tamponade without global classic signs—have a high suspicion and low threshold for comprehensive imaging/surgical review.

## Board Review Echo Pearls (Core Teaching Block)

The following high-yield pearls align with board-style echocardiography review and the user’s **Board Review – Echo Google Drive materials**. Use them to avoid classic traps; escalate for full quantitation.

### 1. Simplified Bernoulli
- **ΔP = 4v²** relates velocity to pressure gradient.
- Example teaching use: TR velocity informs PASP estimate when RAP is estimated (PASP ≈ 4v² + RAP) on proper exams.
- In crashing patients, morphology may outrank imperfect Doppler numbers.

### 2. Low-flow, low-gradient aortic stenosis trap
- When **LVOT VTI/stroke volume is low**, even severe AS may not generate high jet velocity/gradient.
- Clues: heavy calcification, reduced cusp opening, low flow → **cannot exclude severe AS** on a “modest” gradient.
- Needs comprehensive evaluation (AVA, **dimensionless index**, possible dobutamine protocol).

### 3. Dimensionless index (DI)
- DI = LVOT VTI / AV VTI (dimensionless).
- Very low DI supports significant stenosis independent of some blood pressure/flow assumptions—**board pearl for recognizing when to escalate**, not a mandate for every FOCUS.

### 4. Severe TR and hepatic vein Doppler
- Severe TR is associated with **hepatic vein systolic reversal** patterns in Doppler teaching.
- Severe TR confounds RAP estimation from IVC alone and contributes to congestive hepatopathy/VExUS severe patterns.

### 5. Aortic regurgitation — multiparametric humility
- AR severity needs **multiple parameters** (jet width, vena contracta, diastolic flow reversal in aorta, pressure half-time concepts, LV dilation)—no single color jet “eyeball” is enough for definitive grading.
- Acute severe AR (endocarditis, dissection) is a surgical emergency pathway—POCUS may show fluttering MV concepts/poor CO but should trigger definitive imaging.

### 6. LVOT VTI trends
- Best as a **within-patient trend** after fluids, vasopressors, inotropes, or RVAD/Impella discussions.
- Maintain consistent Doppler angle and sample location.

### 7. Tamponade vs large effusion without physiology
- Large chronic effusions may lack collapse; small acute post-procedural effusions may be fatal.
- Treat the physiology and trajectory.


> **Resident Pearl.** Calcified AV + low LVOT VTI + shock: write “possible low-flow AS physiology—urgent comprehensive echo,” not “AS ruled out.”



> **Student Tip.** Bernoulli is 4v squared—not 4v. Mixing that up scrambles every gradient conversation on rounds.


## Hemodynamic Assessment Toolbox (POCUS-Level)

| Tool | Use | Limit |
| --- | --- | --- |
| Qualitative LVEF | Cardiogenic vs not | Off-axis error |
| LVOT VTI trend | Stroke distance change | Angle dependence |
| IVC | RAP clue | Ventilator/TR/tamponade confounds |
| Lung B-lines | Left-sided filling tolerance | Fibrosis mimics |
| RV pattern | Obstruction/PH/PE pathways | Chronic vs acute |
| Gross color valves | Red flags | Not full quant |

## Mimics and Pitfalls Table

| Mimic / trap | Looks like | Discriminator |
| --- | --- | --- |
| Epicardial fat pad | Anterior effusion | Granular, moves with heart, typical location |
| Pleural effusion | Pericardial effusion | Relation to descending aorta; posterolateral wrap |
| Foreshortened A4C | RV dilation / odd EF | Reposition to true apex; confirm other windows |
| Chronic RV remodeling | Acute PE RV | History, wall thickness, clinical acuity |
| Severe TR | “Fluid responsive IVC” misread | Hepatic veins, clinical congestion |

## Clinical Integration / Escalation Triggers

Urgent comprehensive echo / cardiology:
- Unclear shock after RUSH
- Suspected acute valvular catastrophe
- Prosthetic valve concerns
- Endocarditis with complications
- Regional tamponade suspicion
- Low-flow AS uncertainty driving decisions
- Mechanical support planning


> **NP Quick Scan.** If the patient is crashing and you see a large effusion with collapse signs, the next step is a drainage pathway—not a 20-minute Doppler dissertation.


## Worked Vignettes

### Oncology patient with tachycardia and low voltage

**Scenario.** A 58-year-old with lung cancer has progressive dyspnea, SBP 88, muffled sounds.

**Thinking.** Tamponade physiology until disproven.

**Action.** Subxiphoid/PLAX confirm effusion + collapse signs; IVC plethora; urgent drainage with appropriate specialty (cards/CT surgery) based on location and local practice.


### Hypotension with calcific AV

**Scenario.** An 82-year-old with known AS murmur is septic and hypotensive; bedside jet looks “only” 3 m/s but leaflets barely move; LVOT VTI is low.

**Thinking.** Low-flow trap is live; afterload and sepsis interact with AS.

**Action.** Resuscitate carefully; avoid pure vasodilator chaos without understanding valve; urgent comprehensive echo; ICU/cards collaboration.


### RV-dominant shock after travel

**Scenario.** A 49-year-old collapses; A4C RV>>LV, PSAX D-sign, A-line lungs.

**Thinking.** Obstructive PE phenotype.

**Action.** Supportive care + institutional massive PE pathway; formal therapy decisions beyond POCUS alone.


## Pitfalls Summary

| Pitfall | Fix |
| --- | --- |
| Numbers without images/clinic | Integrate |
| Calling AS mild on low flow | Escalate for DI/AVA |
| Single parameter AR grade | Multiparametric / formal echo |
| Missing loculated tamponade | Surgical history awareness |
| Over-reliance on one window | Multi-window confirmation |

## Key Takeaways

- Advanced cardiac POCUS adds RV strain, tamponade physiology, and hemodynamic trends to basic FOCUS.
- Board pearls: Bernoulli 4v², low-flow AS, DI, TR/hepatic vein, multiparametric AR, VTI trends.
- Effusion size ≠ tamponade; physiology and clinic rule.
- Fat pad and pleural fluid are classic effusion mimics.
- Foreshortening falsely alters RV and EF impressions.
- Know hard stops for comprehensive echo and interventional pathways.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — Cardiac](https://www.thepocusatlas.com/)** — Tamponade, RV strain, effusion mimics.
- **[POCUS101 Cardiac](https://www.pocus101.com/)** — Window guides and pathology.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Shock echo teaching.
- **[5 Minute Sono Cardiac](https://5minsono.com/)** — Rapid cardiac refreshers.
- **[ASE Educational Resources](https://www.asecho.org/)** — Formal echo standards beyond POCUS.`,
    weight: 20,
    module: 3 as const,
    moduleName: "Procedural Guidance & Advanced Applications",
    textbookReferences: `## References

- International evidence-based recommendations for focused cardiac ultrasound.
- ASE chamber quantification and valvular regurgitation/stenosis guideline themes (formal echo).
- User Board Review – Echo Google Drive materials: Bernoulli equation applications, low-flow low-gradient AS, dimensionless index, severe TR hepatic vein patterns, multiparametric AR assessment, LVOT VTI trending, tamponade physiology.
- Massive PE and pericardial drainage institutional pathways.
`,
  },
  {
    slug: 'critical-care-advanced-gi-volume',
    title: "Critical Care & Advanced GI Applications: Bowel Obstruction, Appendicitis, Hernias, and Volume Status Beyond IVC",
    shortTitle: "Advanced GI & Volume Beyond IVC",
    description: "Adult critical care GI POCUS and multiorgan volume/congestion concepts beyond IVC alone.",
    content: `## Learning Objectives

1. Integrate multiorgan adult volume assessment beyond IVC alone, including VExUS congestion grading concepts.
2. Recognize small-bowel obstruction (SBO) ultrasound patterns and know when CT/surgery is required.
3. State the limits of appendix ultrasound in adults and appropriate escalation.
4. Identify hernia-related bowel concerns and incarceration red flags at a POCUS level.
5. Link venous congestion findings to fluid tolerance, decongestion, and right heart evaluation.
6. Use the internal volume-status curriculum pathway for deeper VExUS mastery.

## Clinical Context

Critical care volume management fails when it is reduced to a single IVC clip. Modern adult ICU practice separates **fluid responsiveness** (will stroke volume rise?) from **fluid tolerance** (will more volume harm lungs/kidneys/liver?). Gastrointestinal POCUS adds SBO patterns, limited appendix evaluation, and hernia assessment for selected adults—always with CT and surgical backup when needed.

**Deep dive resource:** for the full VExUS teaching pathway used on this site, see  
**[Volume Status & VExUS](/topics/shock-hemodynamics/volume-status-vexus)**.


![Figure 1. IVC is necessary but not sufficient for volume phenotyping.](/pocus/ivc-collapsibility.svg)

IVC size/collapse estimates right atrial pressure trends but confounds abound (ventilation, TR, tamponade, PE, athlete habitus). Pair IVC with lungs, heart, and venous Doppler congestion scoring.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 2. Multiorgan shock and volume phenotypes.](/pocus/shock-phenotypes.png)

Hypoperfusion with venous congestion is not treated the same as hypoperfusion with empty venous reservoirs. VExUS helps label systemic venous excess when IVC is dilated.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.



![Figure 3. Document multiorgan volume exams explicitly.](/pocus/documentation-template.png)

Record IVC, lung water, cardiac function, VExUS components (hepatic/portal/renal Doppler), GI findings, interpretation (responsive vs tolerant vs congested), and the therapeutic change you will re-scan after.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Volume Status Beyond IVC — Framework

| Question | Tools |
| --- | --- |
| Is the tank empty? | Small collapsible IVC, hyperdynamic underfilled LV, dry lungs, VExUS 0 |
| Is the patient fluid responsive? | PLR/end-expiratory occlusion + **LVOT VTI change**, pulse pressure variation (select cases) |
| Is the patient already congested? | B-lines, RV strain, **VExUS 2–3**, congestive labs |
| Should I diurese? | Congestion + adequate perfusion or need for decongestion despite pressors (nuanced) |

### VExUS concepts (summary)

**Venous Excess Ultrasound (VExUS)** grades systemic venous congestion:

1. **IVC gate:** if max IVC diameter **&lt; 2 cm**, VExUS grade **0** (stop; no significant systemic congestion by protocol). If **≥ 2 cm**, proceed.
2. **Hepatic vein Doppler:** normal S>D; severe pattern includes **S reversal** / D-dominant severe abnormalities.
3. **Portal vein Doppler:** rising pulsatility; severe pulsatility (high pulsatility index teaching thresholds).
4. **Intrarenal venous Doppler:** continuous → biphasic → discontinuous with systolic interruption when severely congested.
5. **Grade** by counting severe organ abnormalities (see detailed algorithm on the VExUS page).

**VExUS is good for:** spotting clinically meaningful venous congestion, tracking decongestion, linking cardiorenal injury risk.  
**VExUS is not:** a standalone CO monitor, a reason to ignore the RV/LV, or a fluid-responsiveness test by itself.

High VExUS grades should prompt a careful **cardiac** look (RV function, TR severity, tamponade, left heart failure) rather than reflexive diuretic-only thinking without diagnosis.


> **Resident Pearl.** IVC ≥ 2 cm is a gate, not a diagnosis. The organ Dopplers tell you whether venous excess is real—and the heart often tells you why.



> **NP Quick Scan.** Bookmark /topics/shock-hemodynamics/volume-status-vexus for waveform examples and grading details when you are on service.


## GI Applications in Critical Care

### Small bowel obstruction (SBO)

**Supportive US patterns:**
- Dilated small bowel loops (often &gt;2.5 cm teaching threshold) 
- To-and-fro or absent effective peristalsis
- “Keyboard” plicae circulares in jejunum
- Free fluid between loops (more concerning)
- Transition point sometimes seen (operator dependent)

| Finding | Implication |
| --- | --- |
| Dilated hyperperistaltic loops early | Obstruction physiology |
| Akinetic dilated loops + free fluid | Higher severity concern |
| Hernia defect with bowel | Possible cause |

**Limits:** closed-loop, ischemia, and complete mapping often need **CT** and surgical evaluation. US is adjunctive, excellent for rapid support of the diagnosis and for repeat exams.

### Appendix (adult limits)

- Adult appendix visualization rates are lower than in many pediatric series; body habitus and bowel gas limit windows.
- A non-compressible, dilated, blind-ending tubular structure with periappendiceal fluid supports appendicitis **when clearly seen**.
- **Non-visualization ≠ normal appendix.**
- Pregnant and atypical adults need low threshold for OB/surgical pathways and advanced imaging.

### Hernia

- Dynamic US with Valsalva can show defect and contents in accessible anterior abdominal wall hernias.
- Signs concerning for incarceration: nonreducible bowel, absent peristalsis in the hernia sac, free fluid, pain out of proportion—**surgical consultation**, not serial curiosity.


![Figure 4. Gas and artifact challenge GI ultrasound.](/pocus/common-artifacts.svg)

Bowel gas creates shadowing and reverberation that hide the appendix and transition points. Change patient position, graded compression, and multiple windows—then escalate to CT when the question remains operative.

Source: Original teaching schematic for PulmCritCare. License/credit: Original educational figure.


## Clinical Integration Pathways

| ICU problem | Multiorgan US plan | Action theme |
| --- | --- | --- |
| AKI on pressors after fluids | IVC + VExUS + lungs + RV | Stop fluids; decongest if VExUS high |
| Still hypotensive, dry lungs, VExUS 0 | PLR + VTI | Consider monitored fluid challenge |
| Vomiting, distension, sepsis | SBO pattern search + free fluid | CT/surgery, NGT, resuscitation |
| RLQ pain indeterminate | Appendix attempt | If not seen, image/escalate |
| Painful bulge | Hernia dynamics | Reduce only if appropriate; surgery if strangulation concern |

## Worked Vignettes

### Cardiorenal congestion

**Scenario.** A 74-year-old with HFpEF has rising creatinine after several fluid boluses for “soft BPs.” Lungs show B-lines; IVC is 2.4 cm.

**Thinking.** Likely fluid intolerant with venous congestion.

**Action.** Perform VExUS (see /topics/shock-hemodynamics/volume-status-vexus); if grade 2–3, decongest and reassess perfusion with smarter pressor strategy rather than another liter.


### Possible SBO in the ICU

**Scenario.** A 66-year-old with prior laparotomies has bilious emesis and distension.

**Thinking.** US may show dilated loops quickly while awaiting CT.

**Action.** NPO, decompress, scan for free fluid/hernia, urgent CT/surgical review—do not delay definitive imaging because US “looks like SBO.”


### Appendix non-visualization

**Scenario.** A 28-year-old adult with RLQ pain; US does not show the appendix.

**Thinking.** Indeterminate exam.

**Action.** Do not discharge as “normal US.” Use clinical scores, labs, OB/gyn considerations if applicable, and CT or surgical consult per pathway.


## Pitfalls

| Pitfall | Harm | Prevention |
| --- | --- | --- |
| IVC-only fluid dogma | Pulmonary edema, AKI | Multiorgan + VExUS |
| Treating VExUS without heart exam | Missed PE/tamponade/TR driver | Always cardiac context |
| Calling appendix normal when not seen | Missed appendicitis | Nonvis ≠ normal |
| Delaying CT for pretty SBO clips | Ischemia | US adjunct, not destination |
| Forcing hernia reduction with peritonitis | Perforation/worse ischemia | Surgical pathway |

## Key Takeaways

- Separate fluid responsiveness from fluid tolerance using multiorgan POCUS.
- VExUS grades venous congestion after an IVC ≥ 2 cm gate—details at /topics/shock-hemodynamics/volume-status-vexus.
- High VExUS should trigger cardiac review and decongestion thinking.
- SBO has supportive US patterns but CT/surgery remain central.
- Adult appendix US is limited; non-visualization is indeterminate.
- Hernia ultrasound is dynamic; incarceration is surgical.

## Curated Open Visual Library

Use these open educational collections for additional labeled adult clinical stills and clips. Review each source’s license before reuse outside teaching.

- **[The POCUS Atlas — GI / Abdomen](https://www.thepocusatlas.com/)** — SBO and abdominal pathology examples.
- **[POCUS101 Abdomen](https://www.pocus101.com/)** — Bowel and volume-related tutorials.
- **[Core Ultrasound](https://www.coreultrasound.com/)** — Critical care ultrasound synthesis.
- **[5 Minute Sono](https://5minsono.com/)** — Bowel and IVC refreshers.`,
    weight: 21,
    module: 3 as const,
    moduleName: "Procedural Guidance & Advanced Applications",
    textbookReferences: `## References

- Beaubien-Souligny and subsequent VExUS literature; practical reviews (e.g., Assavapokee et al., Ultrasound J 2024).
- PulmCritCare internal topic: Volume Status & VExUS (\`/topics/shock-hemodynamics/volume-status-vexus\`).
- SBO ultrasound accuracy literature versus CT.
- Surgical guidelines for appendicitis and complicated hernia management.
`,
  }
]
