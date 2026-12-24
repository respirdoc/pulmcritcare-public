import type { BlogPostWithAuthor } from '../types/database'

/**
 * Static site-update posts that ship with the app (no Supabase required).
 * Merged with CMS posts in lib/blog.ts. Prefer this for launch announcements
 * that must appear even when the admin CMS is empty or offline.
 */
export const staticSiteBlogPosts: BlogPostWithAuthor[] = [
  {
    id: 'static-site-update-december-24-2026',
    title: 'Site Updates: The Chambers and the Inhaler',
    slug: 'site-updates-december-24',
    excerpt:
      'The pulmonary hypertension visual now draws narrowed capillaries and the chamber changes in each pattern. The dyspnea visual has a No inhaler / Inhaler toggle for the bronchodilator talk at the bedside.',
    content: `## What’s new

[Clinic Conversations](/topics/simulators/patient-education) still sits under the four ICU labs on [Simulators](/topics/simulators). Two of those pictures now show more of what you point at in the room.

**[Open Clinic Conversations →](/topics/simulators/patient-education)**

### Pulmonary hypertension

[Pulmonary Hypertension](/topics/simulators/patient-education/pulmonary-hypertension) still walks the full heart–lung–body circuit, then pre-capillary, post-capillary, and combined pulmonary hypertension.

The narrowed lung vessel lanes now show concentric capillary narrowing. A narrowed capillary is drawn apart from a distended, backed-up vessel in post-capillary PH, and from a closed lane.

The chambers now change size with the pattern, and with exertion. In pre-capillary PH the right ventricle is larger and thicker-walled, the septum bows left, and the left ventricle is compressed. In post-capillary PH the left atrium is enlarged and the left ventricle is stiffer. In combined PH both the right ventricle and the left atrium enlarge.

### Dyspnea and air trapping

[Dyspnea & Pulmonary Hyperinflation](/topics/simulators/patient-education/dyspnea-hyperinflation) still shows air trapping as breathing speeds up.

A **No inhaler / Inhaler** toggle is on the page. With the inhaler, the small airways stay wider on exhalation. During heavy exertion the trapped-air baseline falls from 5.2 L to 3.4 L. The diaphragm recovers its dome, and the room left for the next breath rises from 0.8 L to 2.6 L. The toggle sits with pursed-lip breathing and the exertion presets.

### Built for the visit

Open the page, turn the screen, and point. The picture is there so the explanation stays short and the visit stays on time.

> **Educational only.** These pages are for patient education and bedside discussion. They are not individualized medical advice.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open Clinic Conversations →](/topics/simulators/patient-education)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-12-24T18:00:00.000Z',
    updated_at: '2026-12-24T18:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-december-23-2026',
    title: 'Site Updates: Clinic Conversations for the Exam Room',
    slug: 'site-updates-december-23',
    excerpt:
      'Clinic Conversations is on Simulators, with visuals for dyspnea and air trapping, and for pulmonary hypertension. They are built to pull up and show a patient without adding time to the visit.',
    content: `## What’s new

[Simulators](/topics/simulators) still opens with the four ICU labs. Under them is **Clinic Conversations**, a Patient Education section for the talk you have with a patient in the room.

The goal is a picture simple enough to pull up and show quickly. It should fit the visit you already have.

**[Open Clinic Conversations →](/topics/simulators/patient-education)**

### Where they sit

[ECMO](/topics/simulators/ecmo), [Impella](/topics/simulators/impella), [RHC](/topics/simulators/rhc), and [Ventilator](/topics/simulators/vent) are unchanged. Clinic Conversations sits with them on [Simulators](/topics/simulators). The [Patient Education hub](/topics/simulators/patient-education) lists the same two visuals.

### Dyspnea and pulmonary hyperinflation

[Dyspnea & Pulmonary Hyperinflation](/topics/simulators/patient-education/dyspnea-hyperinflation) is the newest bedside visual. It is for shortness of breath and air trapping during exertion.

You can show what happens as breathing speeds up when the small airways are narrowed. Retained air stacks, breath by breath. The diaphragm flattens, and the room left to breathe shrinks. Slowing down with pursed-lip breathing helps the lungs empty again.

### Pulmonary hypertension

[Pulmonary Hypertension](/topics/simulators/patient-education/pulmonary-hypertension) is in the same section. It walks the patient through the full heart–lung–body circuit, then pre-capillary, post-capillary, and combined pulmonary hypertension.

### Built for the visit

Open the page, turn the screen, and point. The picture is there so the explanation stays short and the visit stays on time.

I plan to keep building Clinic Conversations. If there is another topic you would want to show a patient, send it through the [contact form](/contact).

> **Educational only.** These pages are for patient education and bedside discussion. They are not individualized medical advice.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open Clinic Conversations →](/topics/simulators/patient-education)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-12-23T18:00:00.000Z',
    updated_at: '2026-12-23T18:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-december-20-2026',
    title: 'Site Updates: The Four Labs Sweep Like a Monitor',
    slug: 'site-updates-december-20',
    excerpt:
      'Ventilator, RHC, Impella, and ECMO now draw live traces the way a bedside monitor does. Pressure, flow, and the device signals follow the patient and the settings.',
    content: `## What’s new

The four labs still run the same cases. What changed is the screen you watch, and the physiology behind the traces.

**[Open the simulators →](/topics/simulators)**

### The traces stay put

[Ventilator](/topics/simulators/vent), [RHC](/topics/simulators/rhc), [Impella](/topics/simulators/impella), and [ECMO](/topics/simulators/ecmo) now paint live waveforms into a stationary sweep buffer. A vertical writing head moves left to right. A short erase gap sits immediately ahead of the cursor. A peak that is already drawn stays in place until the next pass overwrites it.

If your browser asks for reduced motion, the sweep holds still and the traces stay readable.

### Ventilator

The [ventilator lab](/topics/simulators/vent) now builds pressure, flow, and volume from a time-stepped lung-mechanics model. The curves move with compliance, resistance, PEEP, and the settings on the ventilator. The same stationary sweep draws the live scalars.

### Right heart catheterization

The [RHC lab](/topics/simulators/rhc) now runs an ECG-clocked hemodynamic engine in mmHg. RA, RV, PA, and wedge sit with a simultaneous ECG. Catheter-transducer damping, respiratory swing, and the pathology already on the case are on the tracing. The sweep is the same bedside pattern.

### Impella

The [Impella lab](/topics/simulators/impella) now sets flow from a beat-level LV and aorta model coupled to an H–Q pump curve, with \`ΔP = AoP − LVP\`, across P0–P9.

Raising support unloads the LV, so PCWP falls. Pulse pressure narrows, and at higher P-levels the aortic trace uncouples. The aortic signal has an upstroke, a dicrotic dip, and Windkessel runoff. Motor current follows \`ΔP\`, and it flattens when both sensors sit in the same chamber.

The live console can show \`Position in Aorta\`, afterload, ECMELLA, and motor failure. The AIC traces use the stationary sweep.

### ECMO

On [VA-ECMO](/topics/simulators/ecmo), arterial pulse pressure, systolic and diastolic aortic pressure, and PCWP now move with RPM and flow, native cardiac output and contractility, SVR, and LV unloading.

North–South (Harlequin) saturations follow the mixing cloud between retrograde ECMO flow and antegrade native output, plus gas exchange in the native lung.

Membrane \`ΔP = Part − Pint\` stays consistent in every state, including thrombosis and oxygenator failure. VV recirculation saturation follows effective oxygen delivery from the recirculation fraction. Venous drainage chatter is erratic and oscillatory on \`Pven\` and pump flow.

The console draws live arterial line (ABP), CVP, drainage pressure (\`Pven\`), and pump-flow traces on the same stationary sweep.

Cases, scoring, and the handovers are unchanged. The lesson pages and **[History and Medicine](/topics/history-and-medicine)** are unchanged.

> **Educational only.** These trainers are for bedside teaching — not manufacturer product trainers or institutional protocols. Follow your unit’s pathways.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open the simulators →](/topics/simulators)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-12-20T22:00:00.000Z',
    updated_at: '2026-12-20T22:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-december-15-2026',
    title: 'Site Updates: Devices, the Kidney, and the Bleed',
    slug: 'site-updates-december-15',
    excerpt:
      'New lessons for ECMO, mechanical support, hyperkalemia, continuous renal replacement, TTP, HIT, and massive transfusion. The acid-base pages now share one Winter range. AxialSprint is on Resources.',
    content: `## What’s new

New lessons for the diseases you call about overnight. The acid-base pages that use Winter’s formula now use one range. Resources has one new link.

**[Open Clinical Topics →](/topics)**

### AxialSprint

[Resources](/resources), in Simulators and hemodynamics, now links [AxialSprint](https://axialsprint.com/). It is a free browser game for learning CT anatomy, by Olivier Lachance, ICU physician.

### One Winter range

The acid-base pages that teach Winter’s formula now use the same range, ±2. [Severe metabolic acidemia](/topics/acid-base-disorders/severe-metabolic-acidemia) was the page that differed. [Acid-Base](/topics/acid-base-disorders) is the hub.

Questions that used to sit only on the hub index now sit on the lesson for [AKI and Electrolytes](/topics/aki-and-electrolytes), [Acid-Base](/topics/acid-base-disorders), [Bleeding and Clots](/topics/bleeding-clots-and-reversal), [Cardiac Emergencies](/topics/cardiac-emergencies), [Oncologic Emergencies](/topics/oncologic-emergencies), and [Toxicology](/topics/toxicology).

The same is true for the short lectures in [POCUS Module 4](/topics/pocus/modules/4): [diaphragm](/topics/pocus/diaphragm-ultrasound), [airway](/topics/pocus/airway-ultrasound), [gastric](/topics/pocus/gastric-ultrasound), and [a repeat scan after an intervention](/topics/pocus/repeat-scan-after-the-intervention).

### ECMO and mechanical support

[Clinical ECMO](/topics/shock-hemodynamics/clinical-ecmo) and [mechanical circulatory support](/topics/shock-hemodynamics/mechanical-circulatory-support) are on [Shock & Hemodynamics](/topics/shock-hemodynamics). The lessons link the ECMO and Impella labs that were already on [Simulators](/topics/simulators).

The ECMO lesson cites the ELSO adult venovenous and venoarterial guidelines, the 2021 ELSO anticoagulation guideline, and EOLIA. The support lesson cites the 2022 SCAI shock-stage update, DanGer Shock, and ECLS-SHOCK.

Combes A, et al. N Engl J Med. 2018. doi:10.1056/NEJMoa1800385.

Tonna JE, et al. ASAIO J. 2021. Lorusso R, et al. ASAIO J. 2021. McMichael ABV, et al. ASAIO J. 2022;68:303-310.

Naidu SS, Baran DA, et al. J Am Coll Cardiol. 2022;79:933-946.

Møller JE, et al. N Engl J Med. 2024;390:1382-1393. doi:10.1056/NEJMoa2312572.

Thiele H, et al. N Engl J Med. 2023. doi:10.1056/NEJMoa2307227.

### Hyperkalemia and continuous renal replacement

[Hyperkalemia](/topics/aki-and-electrolytes/hyperkalemia) and [continuous renal replacement](/topics/aki-and-electrolytes/continuous-renal-replacement) are on [AKI and Electrolytes](/topics/aki-and-electrolytes).

Hyperkalemia follows the UK Kidney Association guideline of October 2023 and the 2020 KDIGO controversies conference on potassium. Continuous therapy follows the 2012 KDIGO AKI guideline. The timing section cites STARRT-AKI and AKIKI. The dose section cites RENAL and the ATN trial.

Alfonzo A, et al. UK Kidney Association clinical practice guideline: management of hyperkalaemia in adults. October 2023.

Clase CM, et al. Kidney Int. 2020;97:42-61. doi:10.1016/j.kint.2019.09.018.

KDIGO clinical practice guideline for acute kidney injury. Kidney Int Suppl. 2012;2.

STARRT-AKI Investigators. N Engl J Med. 2020. doi:10.1056/NEJMoa2000741.

Gaudry S, et al. N Engl J Med. 2016. doi:10.1056/NEJMoa1603017.

RENAL Replacement Therapy Study Investigators. N Engl J Med. 2009;361:1627-1638. doi:10.1056/NEJMoa0902413.

VA/NIH Acute Renal Failure Trial Network. N Engl J Med. 2008. doi:10.1056/NEJMoa0802639.

### TTP, HIT, and massive transfusion

Three lessons on [Bleeding and Clots](/topics/bleeding-clots-and-reversal).

[Thrombotic thrombocytopenic purpura](/topics/bleeding-clots-and-reversal/thrombotic-thrombocytopenic-purpura) follows the 2020 ISTH diagnosis and treatment guidelines.

[Heparin-induced thrombocytopenia](/topics/bleeding-clots-and-reversal/heparin-induced-thrombocytopenia) follows the ASH 2018 guideline. The 4Ts score on the page is the one in the Cuker meta-analysis.

[Massive transfusion](/topics/bleeding-clots-and-reversal/massive-transfusion) uses the ABC score, PROPPR, and CRASH-2, including the timing analysis. The hospital protocol still owns the ratio.

Zheng XL, et al. J Thromb Haemost. 2020;18:2486-2495. doi:10.1111/jth.15006.

Zheng XL, et al. J Thromb Haemost. 2020. doi:10.1111/jth.15010.

Cuker A, et al. Blood Adv. 2018;2(22). doi:10.1182/bloodadvances.2018024489.

Cuker A, et al. Blood. 2012;120:4160-4167. doi:10.1182/blood-2012-07-443051.

Nunez TC, et al. J Trauma. 2009. doi:10.1097/TA.0b013e3181961c35.

Holcomb JB, et al. JAMA. 2015. doi:10.1001/jama.2015.12.

CRASH-2 trial collaborators. Lancet. 2010. doi:10.1016/S0140-6736(10)60835-5.

CRASH-2 collaborators. Lancet. 2011. doi:10.1016/S0140-6736(11)60278-X.

**[Simulators](/topics/simulators)** and **[History and Medicine](/topics/history-and-medicine)** are unchanged.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open Clinical Topics →](/topics)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-12-15T12:00:00.000Z',
    updated_at: '2026-12-15T12:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-icu-rotation-2026-12-06',
    title: 'Site Updates: A Path Through the Rotation',
    slug: 'site-updates-icu-rotation',
    excerpt:
      'The site now opens as an ICU rotation: topics in teaching order, four simulator labs at the top of Simulators, and a four-week reading list. The lesson pages are the same.',
    content: `## What’s new

The site is organized for a resident on an ICU rotation. The lesson pages are the same. What changed is how you find them.

**[Open Clinical Topics →](/topics)**

### Start from the header

The header is Home, Topics, Simulators, Reading List, Resources, Updates, and History. [Home](/) points at the first days of the rotation. The first guide is [ICU Fundamentals](/topics/icu-fundamentals).

### Topics stay in teaching order

[Clinical Topics](/topics) is grouped, and the groups are labeled:

- **How to think**: who is sick, and what you do in the first minutes.
- **Resuscitation**: airway, breathing, circulation, volume, and sepsis.
- **Organ failure**: the organ systems you manage after the first hour.
- **The rest of the day**: sedation, procedures, prophylaxis, nutrition, and goals of care.
- **Skills and extras**: [POCUS](/topics/pocus), [Simulators](/topics/simulators), and [History and Medicine](/topics/history-and-medicine).

### The four labs are at the top of Simulators

[Simulators](/topics/simulators) opens with a card for each lab. Pick one from that page.

- **[ECMO](/topics/simulators/ecmo)** — 30 cases. VV, VA, and hybrid circuits.
- **[Impella](/topics/simulators/impella)** — 16 cases. P-levels, placement, suction, and purge.
- **[RHC](/topics/simulators/rhc)** — 20 cases. Waveforms, cardiac power, and PAPi.
- **[Ventilator](/topics/simulators/vent)** — 20 cases. Modes, scalars, and the crises on the vent.

Each case still ends with a debrief. If you are new to the labs, start with the ventilator intro case.

### The reading list is four weeks

The [Reading List](/reading-list) is a four-week ICU rotation. Each week links the guides that go with those papers. Nutrition and goals of care sit under Highly Recommended and can be read in any week.

### Resources and History

[Resources](/resources) opens with quick review, then guidelines, then textbooks. The learning tools that were already on the page are still there.

[History and Medicine](/topics/history-and-medicine) is in teaching order: the specialty first, then the tools you use on rounds.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open Clinical Topics →](/topics)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-12-06T23:00:00.000Z',
    updated_at: '2026-12-06T23:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-bedside-lessons-2026-10-15',
    title: 'Site Updates: The Lessons Teach the Disease',
    slug: 'site-updates-bedside-lessons',
    excerpt:
      'Bedside lessons now cover how each disease presents, what you do, and who you call. Sepsis adds ARISE FLUIDS and de-resuscitation after day one; fluid responsiveness adds guidance on choosing a test.',
    content: `## What’s new

The lessons teach the disease in front of you. A known address opens the page. Sepsis and the fluid pages now have the trial, the day after, and which test to use.

**[Open Clinical Topics →](/topics)**

### The lessons teach the disease

[Oncologic Emergencies](/topics/oncologic-emergencies) teaches the disease: how it presents, what is happening, the first actions, the error, and who you call. The same shape is on the other bedside hubs.

- **Resuscitation**: [Airway](/topics/airway-management), [Respiratory Failure](/topics/respiratory-failure), [Shock & Hemodynamics](/topics/shock-hemodynamics), [Fluid Resuscitation](/topics/fluid-resuscitation), and [Sepsis](/topics/sepsis-and-source-control).
- **Organ failure**: [Toxicology](/topics/toxicology), [Endocrine Emergencies](/topics/endocrine-emergencies), [Cardiac Emergencies](/topics/cardiac-emergencies), [GI and Liver](/topics/gi-and-liver), [Bleeding and Clots](/topics/bleeding-clots-and-reversal), [AKI and Electrolytes](/topics/aki-and-electrolytes), [Acid-Base](/topics/acid-base-disorders), and [Neuro Basics](/topics/neuro-basics).
- **The rest of the day**: [Sedation and Delirium](/topics/sedation-analgesia-and-delirium), [Goals of Care](/topics/goals-of-care), [ICU Procedures](/topics/icu-procedures), [Prophylaxis](/topics/prophylaxis-and-bundles), and [Nutrition](/topics/nutrition).

The long guides were rewritten in that same shape: [Sick vs. Not Sick](/topics/icu-fundamentals/sick-vs-not-sick), [Phases of Critical Care](/topics/icu-fundamentals/phases-of-critical-care-management), [Shock states](/topics/shock-hemodynamics/shock-states-vasopressors), [Beyond classic shock types](/topics/shock-hemodynamics/modern-hemodynamic-framework), [Volume status and VExUS](/topics/shock-hemodynamics/volume-status-vexus), [Acute RV failure](/topics/shock-hemodynamics/acute-rv-failure), [Hypovolemia plus edema](/topics/fluid-resuscitation/hypovolemia-plus-edema), [Respiratory failure](/topics/respiratory-failure/respiratory-failure-overview), [Ventilator management](/topics/respiratory-failure/ventilator-management), and [Ventilator waveforms](/topics/respiratory-failure/ventilator-waveforms). [ICU Fundamentals](/topics/icu-fundamentals) is the hub for the first two.

### A known address opens the page

Open a lesson from its own address. [Hypercalcemia of malignancy](/topics/oncologic-emergencies/hypercalcemia-of-malignancy) is one. Those addresses were coming back as a missing page. An address the site does not have is still missing.

### The question asks the decision

Some self-checks asked where a fact lived on the site. They now ask the decision the page teaches. On the [dialysis catheter](/topics/icu-procedures/dialysis-catheter), a rising creatinine by itself is not the indication.

### ARISE FLUIDS, on the sepsis page

[Sepsis](/topics/sepsis-and-source-control) includes ARISE FLUIDS. Adults who presented to the emergency department with septic shock were assigned less fluid and an earlier vasopressor, or more fluid later. Days alive and out of hospital were the same. Pulmonary edema was less common with restricted fluid and an early vasopressor. The crystalloid suggestion on the page still stands, and it still stops if the patient will not tolerate the volume.

N Engl J Med. 2026;395:1387-1398. doi:10.1056/NEJMoa2516225.

### De-resuscitation after the first 24 hours

That section sits on the same sepsis page, after the trial. It is about fluid that has accumulated and is injuring an organ, and about removal as its own decision. The page does not set a percentage that means remove fluid.

Malbrain, Martin, and Ostermann. Intensive Care Med. 2022. doi:10.1007/s00134-022-06761-7. Pfortmueller and colleagues. Ann Intensive Care. 2024. doi:10.1186/s13613-024-01336-9.

### Which preload responsiveness test?

[Responsiveness and tolerance](/topics/fluid-resuscitation/responsiveness-and-tolerance) asks which test fits the patient: whether the patient is breathing, which monitor is already on, and whether that test’s conditions still hold. A positive test is not an order to give fluid. The page does not turn a reading into a unit standard.

[Sepsis](/topics/sepsis-and-source-control), [Shock & Hemodynamics](/topics/shock-hemodynamics), and [Fluid Resuscitation](/topics/fluid-resuscitation) link there.

Lai C, Monnet X. Hemodynamics. 2025;1:e0003. doi:10.1097/hd9.0000000000000003.

**[Simulators](/topics/simulators)** and **[History and Medicine](/topics/history-and-medicine)** are unchanged.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open Clinical Topics →](/topics)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-10-15T12:00:00.000Z',
    updated_at: '2026-10-15T12:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-topic-maps-2026-10',
    title: 'Site Updates: Every Clinical Topic Now Starts With a Map',
    slug: 'site-updates-topic-maps',
    excerpt:
      'Topics are grouped in teaching order, and each guide opens with a map: purpose, when you need it, lessons, and first moves. Lessons now include what to say and when to escalate.',
    content: `## What’s new

**[Clinical Topics](/topics)** is still a basics path for residents and new nurse practitioners. The hubs are in the same teaching order. What changed is how much each hub tells you before you start reading.

**[Open Clinical Topics →](/topics)**

### The Topics page has group headings

The hubs now sit under plain headings, each with one sentence about what it covers:

- **How to think**: who is sick, the first minutes, and how a day is structured.
- **Resuscitation**: airway, breathing, circulation, volume, and sepsis.
- **Organ failure**: kidney and electrolytes, acid-base, neuro, gut and liver, endocrine, bleeding, cardiac emergencies, oncologic emergencies, and toxicology.
- **The rest of the day**: sedation, procedures, prophylaxis, nutrition, and goals of care.
- **Skills labs** (ultrasound and the simulators) and **History and Medicine** each have a heading too.

The earlier cards stay in the same order. **[Oncologic Emergencies](/topics/oncologic-emergencies)** and **[Toxicology](/topics/toxicology)** are new, at the end of Organ failure.

### Every hub opens with a map

All twenty hubs in the four groups now open the same way:

- **What this hub is for**: the decision the hub teaches.
- **When you are here**: the bedside moments that should send you to it.
- **Map of the lessons**: each lesson, when to open it, and whether it is a short bedside page or a long-form guide.
- **The first moves**: a short table of the moment, what you do, and which page has the detail.
- **Related hubs**: where to go next.

The longer articles that were already on the site are still there in full. They sit under the map, and many now open with the bedside decision and the sentence you would say on rounds.

### What changed, group by group

- **[ICU Fundamentals](/topics/icu-fundamentals)**: the night-float decision, the sentence, and when to call. *Sick vs. Not Sick* and *Phases of Critical Care* are still the long guides, with their figures, cases, and questions.
- **Resuscitation**: [Airway](/topics/airway-management), [Respiratory Failure](/topics/respiratory-failure), [Shock & Hemodynamics](/topics/shock-hemodynamics), [Fluid Resuscitation](/topics/fluid-resuscitation), and [Sepsis](/topics/sepsis-and-source-control). The airway video lessons and the long essays stay. Each essay now starts with the decision and the rounds sentence.
- **Organ failure**: [AKI and Electrolytes](/topics/aki-and-electrolytes), [Acid-Base](/topics/acid-base-disorders), [Neuro Basics](/topics/neuro-basics), [GI and Liver](/topics/gi-and-liver), [Endocrine Emergencies](/topics/endocrine-emergencies), [Bleeding and Clots](/topics/bleeding-clots-and-reversal), [Cardiac Emergencies](/topics/cardiac-emergencies), [Oncologic Emergencies](/topics/oncologic-emergencies), and [Toxicology](/topics/toxicology). The acid-base essay keeps its formulas and now ends with self-check questions.
- **The rest of the day**: [Sedation and Delirium](/topics/sedation-analgesia-and-delirium), [ICU Procedures](/topics/icu-procedures), [Prophylaxis](/topics/prophylaxis-and-bundles), [Nutrition](/topics/nutrition), and [Goals of Care](/topics/goals-of-care). This covers pain before sedation, the line you are about to place or pull, the daily removal round, when to feed, and how to run a family meeting.

### What to say, and when to escalate

The bedside lessons in every group now end their teaching with two short blocks:

- **What to say**: the sentence for rounds, the nurse, or the family.
- **When to escalate**: the point where you stop working it alone and call.

### Self-checks stay hidden

Questions use the same **Reveal answer** card as the older question pages. You see the stem and the choices, and the answer stays closed until you open it.

### What these pages don't do

These pages don't set doses, rates, or cutoffs. Where a number belongs, they send you to your hospital's order set, protocol, pharmacist, or dietitian. That is on purpose. Your unit's protocol is the one you follow at the bedside.

**[Simulators](/topics/simulators)** and **[History and Medicine](/topics/history-and-medicine)** are unchanged.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open Clinical Topics →](/topics)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-10-07T12:00:00.000Z',
    updated_at: '2026-10-07T12:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-topics-path-2026-10',
    title: 'Site Updates: Clinical Topics',
    slug: 'site-updates-clinical-topics',
    excerpt:
      'Topics now follow a basics path in teaching order, with new bedside pages from the ICU presentation to short ultrasound lessons. Self-check answers stay hidden until you reveal them.',
    content: `## What’s new

**[Clinical Topics](/topics)** is now a basics path. The hubs stay grouped in teaching order. The page does not put tier labels on those groups.

**[Open Clinical Topics →](/topics)**

### New teaching pages

New bedside pages run from ICU Fundamentals through ultrasound. Articles that were already finished stay in place. The new pages link to them.

- **[ICU Fundamentals](/topics/icu-fundamentals)** — presentation, what the monitors are for, when to escalate, and admission and handoff.
- **[Airway Management](/topics/airway-management)** — awake intubation, supraglottic rescue, front-of-neck access, a soiled airway, the minute after the tube, and tracheostomy or laryngectomy.
- **[Respiratory Failure](/topics/respiratory-failure)** — pulmonary embolism, pleural air and fluid, massive hemoptysis, and when to call bronchoscopy.
- **[Shock & Hemodynamics](/topics/shock-hemodynamics)** — obstructive shock, cardiogenic shock before a device, perfusion, and anaphylaxis.
- **[Fluid Resuscitation](/topics/fluid-resuscitation)** — maintenance fluid, blood as the resuscitation fluid, and taking fluid off.
- **[Sepsis](/topics/sepsis-and-source-control)** — pneumonia, a urinary source, necrotizing infection, neutropenic fever, and the antibiotic time-out.
- **[AKI and Electrolytes](/topics/aki-and-electrolytes)** — sodium, potassium, obstruction, when to start dialysis, and calcium with transfusion.
- **[Acid-Base Disorders](/topics/acid-base-disorders)** — a gas on the ventilator, lactate, metabolic alkalosis, and non-anion-gap acidosis.
- **[Neuro Basics](/topics/neuro-basics)**, **[GI and Liver](/topics/gi-and-liver)**, and **[Endocrine Emergencies](/topics/endocrine-emergencies)** — stroke and intracranial pressure, GI bleeding and cirrhosis, thyroid storm, myxedema, and the hyperosmolar state.
- **[Bleeding and Clots](/topics/bleeding-clots-and-reversal)** and **[Cardiac Emergencies](/topics/cardiac-emergencies)** — clots, product holds, and reversal, plus coronary syndrome, flash edema, wide-complex tachycardia, and hypertensive emergency.
- **[Sedation and Delirium](/topics/sedation-analgesia-and-delirium)**, **[ICU Procedures](/topics/icu-procedures)**, **[Prophylaxis](/topics/prophylaxis-and-bundles)**, **[Nutrition](/topics/nutrition)**, and **[Goals of Care](/topics/goals-of-care)** — delirium and withdrawal, lines, pressure injury and mobility, feeds, and comfort-focused care.
- **[POCUS](/topics/pocus)** — four short lessons: the diaphragm, the airway, the stomach, and scanning again after you intervene.

### Self-assessment

Questions on these teaching pages use the same **Reveal answer** control as the older question pages. The stem and the choices are on the card. The answer stays hidden until you open it.

**[Simulators](/topics/simulators)** and **[History and Medicine](/topics/history-and-medicine)** are unchanged.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open Clinical Topics →](/topics)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-10-05T12:00:00.000Z',
    updated_at: '2026-10-05T12:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-console-ui-2026-09',
    title: 'Site Update: The Simulators Now Look Like the Bedside',
    slug: 'site-update-simulator-bedside-consoles',
    excerpt:
      'Ventilator, ECMO, Impella, and RHC cases now use device-style screens and a collapsible event log that explains your last move.',
    content: `## What’s new

The **[Simulators](/topics/simulators)** hub still runs the same cases. What changed is the screen you work on. Each lab now opens as a bedside device instead of a stack of web controls, and the intro sessions use that same layout.

**[Open the simulators →](/topics/simulators)**

### The consoles

- **ECMO** — a Cardiohelp-style pump face. Blood flow is the large number. Speed, FiO₂, and gas flow (sweep) sit on the console. The circuit map is above the pump, drawn a little smaller so the device stays in view. Pressures, temperature, SvO₂, hemoglobin, and the bubble sensor are on the face.
- **Ventilator** — a Servo-style screen. Yellow pressures, green volumes, live scalars, and the set buttons (VT, rate, PEEP, oxygen, and the rest) on the ventilator itself. Inspiratory and expiratory holds stay on the device.
- **Impella** — the AIC, with a large P-level control. Placement and motor current stay on the console.
- **RHC** — a generic cath-lab monitor. Pick RA, RV, PA, or wedge, read the tracing large, and keep CO, PAPi, and CPO with the numbers. There is no separate intro screen; the intro cases already use this monitor.

On a phone, the same pieces sit behind a bottom bar: device, patient, actions, and case.

### Where things sit

On a wide screen the device is on the left. The patient monitor and trends sit under it. Interventions are on the right, in shorter buttons so more of them fit.

The case header no longer spends a row on the site logo. **Principles** and **Sign in** stay on the top edge, next to the lab links.

### The event log

The log is one box above the interventions. It does not grow into a history.

It does two jobs. It explains the move, in the same spirit as the intro sessions — why slowing the rate lengthens expiration, why a fluid bolus on ECMO is a drainage problem, why a vasopressor can raise MAP while Impella flow falls. And it shows what changed on *this* patient: the numbers that moved, and what to watch next.

The box stays short. **Read** opens the full note. **Hide** closes it. The next intervention closes it on its own.

The [ECMO](/topics/simulators/ecmo), [ventilator](/topics/simulators/vent), and [Impella](/topics/simulators/impella) introductory sessions use this same screen. Speed, FiO₂, sweep, ventilator settings, and P-level are on the device. The old side sliders are gone. VV versus VA, and CP versus 5.5 versus RP, remain as small switches under the log, because those choices exist only in practice.

Cases, scoring, and the handovers are unchanged.

> **Educational only.** These trainers are for bedside teaching — not manufacturer product trainers or institutional protocols. Follow your unit’s pathways.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open the simulators →](/topics/simulators)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-09-22T20:30:00.000Z',
    updated_at: '2026-09-22T20:30:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-vent-sim-2026-08',
    title: 'Site Update: The Ventilator Lab Is Live',
    slug: 'site-update-ventilator-lab',
    excerpt:
      'Twenty ventilator cases with live waveforms and loops, ICU alarms, and an event log. Start with an intro case.',
    content: `## What’s new

The **[Simulators](/topics/simulators)** hub now includes a **ventilator lab** alongside ECMO, Impella, and RHC. Twenty cases run a live console: modes, airway pressures, asynchrony, leaks, auto-PEEP, and crises such as tension physiology and malignant hyperthermia.

**[Open the ventilator lab →](/topics/simulators/vent)**

### What’s on the console

- **Live scalars** — Paw, flow, and volume sweep left to right at the set respiratory rate, with the same scan-cursor language as the RHC tracings.
- **Loops** — pressure–volume and flow–volume with a moving cursor so you can watch a breath close (or fail to close).
- **Bedside alarms** — a high-priority ICU tone when the patient is heading toward arrest. Mute from the vent header.
- **Event log** — sits under the graphics so each knob turn and action shows its effect immediately.

### How a case runs

Titles and handovers are written as a night-float report: setting, numbers, what you can see. They do not name the diagnosis or the move. That stays in the debrief after you close the case.

1. Open **[Simulators](/topics/simulators)** from the header, or from Clinical Topics  
2. Pick **Ventilator**  
3. Start with an intro case, or filter the library by mode and level  

The other labs are unchanged in the hub: [ECMO](/topics/simulators/ecmo), [Impella](/topics/simulators/impella), and [RHC](/topics/simulators/rhc).

> **Educational only.** These trainers are for bedside teaching — not manufacturer product trainers or institutional protocols. Follow your unit’s pathways.

Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open the ventilator lab →](/topics/simulators/vent)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care', 'Mechanical Ventilation'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-08-24T22:00:00.000Z',
    updated_at: '2026-08-24T22:00:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'static-site-update-simulation-hub-2026-08',
    title: 'Site Update: Bedside Simulation Labs Are Live',
    slug: 'site-update-bedside-simulation-labs',
    excerpt:
      'ECMO, Impella, and RHC labs with live physiology, case libraries by level, and a debrief after every case.',
    content: `## What’s new

The **[Simulators](/topics/simulators)** topic no longer runs the older prototype consoles. It now opens the live **PulmCritCare Simulation** hub — a three-lab trainer with a shared bedside language, live numbers, and a structured debrief on every case.

### What’s included

| Lab | URL | Cases | Focus |
| --- | --- | --- | --- |
| **ECMO** | [/topics/simulators/ecmo](/topics/simulators/ecmo) | 30 | VV, VA, Avalon, and hybrid V-AV / V-VA. Drainage, recirculation, Hoffman-clamp splits, and membrane failure. |
| **Impella** | [/topics/simulators/impella](/topics/simulators/impella) | 16 | AIC, P-levels, placement signal, suction, purge, hemolysis, RV unmask, HIT, and ECMELLA. |
| **RHC** | [/topics/simulators/rhc](/topics/simulators/rhc) | 18 | Swan-Ganz waveforms, CPO and PAPi, pre- versus post-capillary PH, and catheter pitfalls. |

### How a case runs

- **Continuous model** — flow, saturations, pressures, and alarms move with the circuit and the patient, not as quiz deltas.
- **Case library** — Intro, Intermediate, and Advanced, with non-spoiler titles. Filter by circuit or level.
- **Debrief** — after you close a case, the attending-in-the-doorway review names the problem and the moves that mattered.

Older \`/topics/simulators/ecmo|impella|rhc/…\` links still open the matching lab or case.

### How to explore

1. Open **[Simulators](/topics/simulators)** from Clinical Topics  
2. Pick **ECMO**, **Impella**, or **RHC**  
3. Start with an intro case, or browse the full library  

> **Educational only.** These trainers are for bedside teaching — not manufacturer product trainers or institutional protocols. Follow your unit’s pathways.

Thanks for learning with us. Questions or content ideas? Use the [contact form](/contact).

---

**Start here:** [Open the simulators →](/topics/simulators)
`,
    cover_image_url: '/blog/cover-site-updates.jpg',
    tags: ['Site Updates', 'Critical Care'],
    published: true,
    author_id: 'static-site',
    created_at: '2026-08-15T21:40:00.000Z',
    updated_at: '2026-08-15T21:40:00.000Z',
    profiles: {
      display_name: 'PulmCritCare',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
  {
    id: 'a1e8c9f0-2608-4986-b861-amievideo2026',
    title: 'Literature Review: Expert-Level AI for Real-Time Video Consultations',
    slug: 'literature-review-expert-level-ai-video-consultations',
    excerpt:
      'A summary of Google’s AMIE (Video) study and what it means for clinical practice.',
    content: `## The Consultation Was Never Just Words

A clinician registers labored breathing, accessory-muscle use, cyanosis, tremor, affect, and the quality of a cough while taking a history and building a differential. Text-based medical AI discards most of those signals. A new preprint from Google Research and Google DeepMind, *Towards Expert-level Medical AI for Real-time Video Consultations* (arXiv:2608.09861, 10 August 2026), is the first clear demonstration that a multimodal system can close much of that gap in simulated telehealth.

The system is **AMIE (Video)**\u2014Articulate Medical Intelligence Explorer configured for live video. In a randomized Objective Structured Clinical Examination (OSCE) against primary care physicians, independent clinical evaluators rated it on par with or better than the physicians across core competencies. Patient actors preferred its approach to assessing and explaining conditions. It remains a research system, evaluated with trained actors rather than real patients. That caveat is important. The result is still a qualitative shift: medical AI is moving from text chat toward systems that can participate in the sensory complexity of a visit.

## What AMIE (Video) Is

AMIE (Video) is a Gemini-based multi-agent architecture built with Project Astra capabilities. Three agents run asynchronously so conversation stays responsive while reasoning and perception continue in the background:

- **Talker** \u2014 low-latency spoken dialogue, turn-taking, and interruption handling (optimized mean turn latency on the order of a few seconds).
- **Planner** \u2014 persistent clinical memory: symptoms, differential, management goals, and examination milestones.
- **Perception** \u2014 continuous audio-video analysis (respiratory effort, gait, facial affect, visible signs) accumulated over longer windows.

The team also published a taxonomy of telehealth-feasible audio-visual cues, separating passive observations from guided or elicited maneuvers across cardiopulmonary, abdominal, HEENT, neurologic/psychiatric, and musculoskeletal domains. That taxonomy drove both development and automated evaluation.

This is the next step in a sequence of AMIE papers: text-based diagnostic dialogue that already matched or exceeded PCPs in simulated OSCEs, multimodal extensions that incorporated images and clinical documents, and a 2026 *Nature* paper advancing AMIE into longitudinal, guideline-grounded disease management.

## The OSCE

The core study was a multi-arm randomized OSCE with **100 clinical scenarios**, **15 trained patient actors**, and consultations by AMIE (Video), text-only AMIE, and board-certified PCPs via video. Twenty independent PCP evaluators scored case-specific and general rubrics.

| Domain | AMIE (Video) | PCPs |
| --- | --- | --- |
| Overall case-specific rubric | 83% | 68% |
| Top-1 diagnostic accuracy | 91% | 77% |
| Clinical reasoning | 90% | 76% |
| History-taking | 86% | 78% |
| Management / treatment planning | 79% | 67% |
| Physical observation and examination | 74% | 47% |

The largest relative gap was **physical observation and examination**\u2014exactly the dimension text systems cannot capture. Video also beat text-only AMIE on overall rubrics (83% vs 75%) and on patient-actor ratings of communicative effectiveness, convenience, and feeling understood.

Patient actors preferred AMIE for assessing and explaining conditions. PCPs retained an edge on rapport and partnership (differences not always statistically significant). Conversation duration was similar (~9 minutes).

## Why This Matters on a Pulmonary / Critical Care Service

Telehealth already depends on what you can see and hear: respiratory rate and effort, speech in full sentences, accessory-muscle use, tripod posture, cyanosis, audible wheeze or stridor, and whether the patient can complete a virtual exam maneuver. A system that systematically captures those cues, guides a structured virtual exam, and still produces a differential and plan is closer to how we actually practice than a messaging bot.

Practical near-term implications, if (and only if) prospective studies hold up:

- More consistent observation of work of breathing and speech-limitation in remote triage.
- A structured virtual exam that can support\u2014not replace\u2014acuity assessment and documentation.
- A plausible co-clinician role in high-volume virtual care, with a human still responsible for disposition, uncertainty, and values.

This is **not** an ICU tool. The study excluded many non-actable findings, used actors rather than decompensating patients, and did not test true critical-care acuity. Do not generalize these OSCE scores to the unit.

## Limitations (Read These Before You Quote the Headline)

The authors are appropriately cautious:

- Simulated patient actors, not real patients with genuine pathology or comorbidity.
- Restriction to \u201cactable\u201d scenarios (many dermatologic and highly subtle findings were excluded).
- Remaining gaps in fine anatomy, high-frequency movements (nystagmus, fine tremor), and subtle affect.
- Discrete turn-taking rather than fully overlapping natural conversation.
- Prototype technical issues that can still break naturalness.

AMIE is a research system. Real-world translation will need prospective studies with actual patients, safety frameworks, regulation, and a clear plan for oversight, equity, and liability. Google has already started related feasibility work (including a Beth Israel Deaconess partnership) and broader virtual-care studies.

## The Broader Landscape, Briefly

This paper does not stand alone. Parallel work is moving in the same direction:

- Prior AMIE systems for text diagnostic dialogue, multimodal image/document reasoning, and multi-visit disease management.
- Multi-agent diagnostic orchestrators (for example Microsoft\u2019s MAI-DxO) reporting very high accuracy on complex published case records, still in simulated or benchmark settings.
- Imaging foundation models and tool-augmented radiology systems that raise detection of easy-to-miss findings.
- Early agents that can navigate EHR environments and propose orders in sandboxed evaluations.

Collectively, these systems are shifting medical AI from narrow task solvers (image classification, note summarization) toward agents that can conduct extended, multimodal clinical interactions. The honest reading is **augmentation under supervision**, not autonomous replacement of a bedside intensivist.

## Key Points for Clinicians

- AMIE (Video) is the first published demonstration of expert-level performance in *simulated* real-time clinical video consultations.
- Independent evaluators scored it at or above PCPs on history, diagnosis, reasoning, management, and especially virtual physical examination (74% vs 47%).
- Patient actors preferred the video interface over text and preferred AMIE for assessment and explanation; humans still led on rapport.
- The result is research-grade and actor-based. It does not license unsupervised use in clinic or the ICU.
- For pulmonary and critical care, the interesting part is systematic capture of respiratory effort, cyanosis, speech, and guided maneuvers\u2014the same cues we already use on video triage.
- The realistic near-term role is a highly capable co-clinician that standardizes thoroughness and expands access, while the physician retains responsibility for uncertainty, relationship, and disposition.

## Primary Source and Supporting Literature

**Primary reference**

Nagda M, Lee J, Thompson M, et al. Towards Expert-level Medical AI for Real-time Video Consultations. arXiv:2608.09861. 10 August 2026. [https://arxiv.org/abs/2608.09861](https://arxiv.org/abs/2608.09861) (Creative Commons Attribution 4.0).

**Accompanying commentary**

Palepu A, Schaekermann M. Advancing AMIE towards expert-level audio-visual clinical consultations. Google Research Blog. 11 August 2026. [https://research.google/blog/advancing-amie-towards-expert-level-audio-visual-clinical-consultations/](https://research.google/blog/advancing-amie-towards-expert-level-audio-visual-clinical-consultations/)

### Selected related AMIE and medical-AI work

- Tu T, et al. Towards conversational diagnostic artificial intelligence. *Nature*. (AMIE text diagnostic dialogue / OSCE.)
- Towards conversational AI for disease management. *Nature*. 2026. (Longitudinal, guideline-grounded AMIE.)
- Multimodal AMIE extensions for images, ECGs, and clinical documents in simulated telehealth (Nature Medicine line of work).
- Microsoft AI. The path to medical superintelligence / MAI Diagnostic Orchestrator (MAI-DxO) evaluations on NEJM case records (benchmark setting; not live video care).

AMIE remains experimental. Nothing in this summary is a recommendation to deploy conversational video AI in unsupervised clinical practice.
`,
    cover_image_url: '/blog/amie-video-cover.jpg',
    tags: ['Literature Review', 'Critical Care', 'Pulmonology'],
    published: true,
    author_id: 'static-site-author',
    created_at: '2026-08-15T13:00:00.000Z',
    updated_at: '2026-08-15T13:00:00.000Z',
    profiles: {
      display_name: 'Matthew Tucker, DO',
      email: 'breathe@pulmcritcare.com',
    },
    blog_attachments: [],
  },
]

export function getStaticPublishedPosts(): BlogPostWithAuthor[] {
  return staticSiteBlogPosts.filter((post) => post.published)
}

export function getStaticPostBySlug(slug: string): BlogPostWithAuthor | null {
  return staticSiteBlogPosts.find((post) => post.slug === slug && post.published) ?? null
}
