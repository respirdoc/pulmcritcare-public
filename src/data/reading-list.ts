export interface ReadingArticle {
  slug: string
  authors: string
  title: string
  journal: string
  year: string
  citation: string
  pubmedUrl?: string
  fullTextUrl?: string
  overview: string
  topicSummary: string
  clinicalRelevance: string
  keyPoints: string[]
}

export interface ReadingGuideLink {
  label: string
  to: string
}

export interface ReadingWeek {
  week: number
  title: string
  lectureIdeas: string
  relatedGuides: ReadingGuideLink[]
  articles: ReadingArticle[]
}

export const readingListTitle = 'ICU Rotation Reading List'

export const readingWeeks: ReadingWeek[] = [
  {
    week: 1,
    title: 'Shock, Sepsis, and Respiratory Failure',
    lectureIdeas:
      'Undifferentiated shock, sepsis resuscitation, vasopressors and inotropes, acute hypoxemic respiratory failure and ARDS, and bedside ultrasound for shock and procedures.',
    relatedGuides: [
      { label: 'Shock & Hemodynamics', to: '/topics/shock-hemodynamics' },
      { label: 'Sepsis', to: '/topics/sepsis-and-source-control' },
      { label: 'Respiratory Failure', to: '/topics/respiratory-failure' },
      { label: 'POCUS', to: '/topics/pocus' },
    ],
    articles: [
      {
        slug: 'surviving-sepsis-campaign-2026',
        authors: 'Prescott HC, Antonelli M, Alhazzani W, et al.',
        title: 'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026',
        journal: 'Critical Care Medicine',
        year: '2026',
        citation:
          'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026. Critical Care Medicine. 2026.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/41869847/',
        overview:
          'The 2026 Surviving Sepsis Campaign guidelines provide updated, evidence-based recommendations for recognizing and managing sepsis and septic shock. This is the foundational reference for ICU resuscitation protocols, quality metrics, and time-sensitive bundle elements.',
        topicSummary:
          'The 2026 Surviving Sepsis Campaign guidelines represent the most current international consensus on sepsis and septic shock management, building on prior iterations while incorporating new trial data and refined methodology. The document organizes recommendations using GRADE methodology, distinguishing strong from weak recommendations and highlighting areas where evidence remains limited. Key domains include early recognition and antimicrobial therapy, hemodynamic resuscitation with fluids and vasopressors, source control, and adjunctive therapies such as corticosteroids and blood product transfusion.\n\nFluid resuscitation remains a central but contested topic. The guidelines address when to initiate balanced crystalloids, how to assess fluid responsiveness, and when to transition from fluid boluses to vasopressor support. Norepinephrine is reaffirmed as first-line vasopressor for septic shock, with guidance on adding vasopressin or epinephrine when MAP targets are not achieved. The recommendations also cover lactate-guided resuscitation, dynamic hemodynamic monitoring, and the role of echocardiography in evaluating cardiac function during sepsis.\n\nBeyond hemodynamics, the guidelines address ventilation strategies for sepsis-induced ARDS, glucose control targets, venous thromboembolism prophylaxis, stress ulcer prophylaxis, and renal replacement therapy timing. Quality improvement and bundle compliance are emphasized as mechanisms to reduce sepsis mortality. Understanding which recommendations are strong versus conditional helps residents apply evidence flexibly at the bedside rather than treating every element as mandatory.',
        clinicalRelevance:
          'Sepsis is among the most common reasons IM residents admit patients to the MICU, and hospital sepsis bundles are directly derived from these guidelines. Reading the 2026 update ensures you understand the evidence behind every order you write—from the one-hour antibiotic target to the choice of norepinephrine over dopamine—and prepares you to participate meaningfully in sepsis reviews and quality improvement meetings during your rotation.',
        keyPoints: [
          'Emphasizes early recognition, source control, and hemodynamic resuscitation.',
          'Reviews updated recommendations on fluids, vasopressors, and monitoring.',
          'Guides institutional sepsis pathways and performance improvement.',
          'Uses GRADE methodology to distinguish strong vs. conditional recommendations.',
          'Addresses adjunctive therapies including corticosteroids, transfusion, and VTE prophylaxis.',
        ],
      },
      {
        slug: 'sepsis-and-septic-shock-nejm-2024',
        authors: 'Meyer NJ, Prescott HC',
        title: 'Sepsis and Septic Shock',
        journal: 'New England Journal of Medicine',
        year: '2024',
        citation:
          'Meyer NJ, Prescott HC. Sepsis and Septic Shock. New England Journal of Medicine. 2024;391:2133-46.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39774315/',
        overview:
          'A contemporary NEJM review synthesizing sepsis pathophysiology, phenotypes, and bedside management. Excellent bridge between textbook physiology and practical ICU decision-making for residents.',
        topicSummary:
          'This NEJM review provides a clinically oriented synthesis of sepsis from basic mechanisms through frontline management. The authors describe sepsis as a dysregulated host response to infection leading to organ dysfunction, moving beyond older definitions focused solely on SIRS criteria. They review how endothelial dysfunction, microcirculatory failure, and immunologic dysregulation combine to produce the clinical syndromes of sepsis and septic shock that residents encounter on overnight admissions.\n\nThe review walks through the initial hours of management in a practical sequence: obtaining cultures before antibiotics when feasible, selecting empiric broad-spectrum coverage, initiating fluid resuscitation with attention to fluid responsiveness, and escalating to vasopressors when hypotension persists despite adequate volume. It discusses the evolving concept of sepsis phenotypes—identifying subgroups of patients who may respond differently to fluids, corticosteroids, or other interventions based on clinical and biomarker profiles.\n\nLater sections address common complications including acute respiratory failure, acute kidney injury, coagulopathy, and critical illness myopathy. The authors also discuss long-term outcomes and post-intensive care syndrome, reminding clinicians that sepsis management extends beyond the acute resuscitation phase. The review is written at a level that connects pathophysiology to the specific decisions residents make during rounds and handoffs.',
        clinicalRelevance:
          'This review bridges the gap between textbook definitions and the chaotic reality of a sepsis admission at 2 AM. It gives IM residents a coherent mental model for why patients deteriorate, what to prioritize in the first six hours, and how to communicate with consultants about escalation—skills you will use on nearly every ICU rotation shift.',
        keyPoints: [
          'Defines sepsis as dysregulated host response to infection with organ dysfunction.',
          'Covers initial resuscitation, antimicrobial timing, and hemodynamic support.',
          'Discusses evolving concepts in sepsis phenotyping and personalized therapy.',
          'Reviews common sepsis complications including ARDS, AKI, and coagulopathy.',
          'Addresses long-term outcomes and post-intensive care syndrome.',
        ],
      },
      {
        slug: 'circulatory-shock-nejm-2013',
        authors: 'Vincent JL, De Backer D',
        title: 'Circulatory Shock',
        journal: 'New England Journal of Medicine',
        year: '2013',
        citation:
          'Vincent JL, De Backer D. Circulatory Shock. New England Journal of Medicine. 2013;369(18):1726-34.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/24171518/',
        overview:
          'Classic review of the four shock states—distributive, cardiogenic, hypovolemic, and obstructive—with emphasis on pathophysiology and clinical differentiation at the bedside.',
        topicSummary:
          'Vincent and De Backer provide a foundational framework for understanding circulatory shock by categorizing it into four mechanistic types: hypovolemic, cardiogenic, obstructive, and distributive. Each type is defined by the primary failure point in the circulatory system—insufficient preload, pump failure, mechanical obstruction, or vasodilation with maldistribution of blood flow. The authors explain how stroke volume and systemic vascular resistance interact to produce the hemodynamic profiles characteristic of each shock state.\n\nThe review emphasizes bedside differentiation using history, physical examination, and readily available monitoring. Hypovolemic shock presents with decreased preload and compensatory tachycardia; cardiogenic shock features pulmonary congestion and poor cardiac output; obstructive shock from tamponade, massive PE, or tension pneumothorax produces elevated filling pressures with inadequate forward flow; distributive shock from sepsis or anaphylaxis shows warm extremities early and profound vasodilation. The authors integrate point-of-care tools available in 2013 and discuss how lactate, ScvO2, and echocardiographic findings refine the diagnosis.\n\nManagement principles follow directly from classification. Fluid resuscitation is central to hypovolemic and many distributive shock states but harmful in cardiogenic shock without careful monitoring. Vasopressors and inotropes are selected based on the dominant hemodynamic deficit. The review concludes by stressing that mixed shock states are common in critically ill patients and that repeated reassessment is essential as the dominant physiology evolves during resuscitation.',
        clinicalRelevance:
          'Undifferentiated hypotension is one of the most common ICU emergencies IM residents must manage, and misclassifying shock type leads to harmful fluid boluses or delayed vasopressors. This article provides the conceptual scaffolding for every subsequent shock lecture and helps you build a systematic approach you can apply during RACE team activations and bedside assessments.',
        keyPoints: [
          'Teaches a structured approach to undifferentiated hypotension.',
          'Links physical exam, hemodynamics, and ultrasound findings to shock type.',
          'Foundation for choosing fluids, vasopressors, and definitive therapies.',
          'Defines four shock categories: hypovolemic, cardiogenic, obstructive, and distributive.',
          'Stresses that mixed shock states are common and require serial reassessment.',
        ],
      },
      {
        slug: 'ards-nejm-2017',
        authors: 'Thompson BT, Chambers RC, Liu KD',
        title: 'Acute Respiratory Distress Syndrome',
        journal: 'New England Journal of Medicine',
        year: '2017',
        citation:
          'Thompson BT, Chambers RC, Liu KD. Acute Respiratory Distress Syndrome. New England Journal of Medicine. 2017;377(6):562-72.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/28792873/',
        overview:
          'Comprehensive ARDS review covering Berlin definition, ventilator strategies, adjunctive therapies, and prognosis. Essential reading for managing acute hypoxemic respiratory failure in the MICU.',
        topicSummary:
          'This NEJM review covers ARDS from epidemiology and definition through evidence-based management and prognosis. The authors apply the Berlin definition, which classifies ARDS by timing (within one week of a known insult), imaging criteria (bilateral opacities), origin of edema (not fully explained by cardiac failure), and severity based on PaO2/FiO2 ratio (mild, moderate, severe). Common precipitants include pneumonia, aspiration, pancreatitis, transfusion, and sepsis—conditions IM residents frequently manage before ICU transfer.\n\nVentilator management is the cornerstone of therapy. The review details lung-protective ventilation using low tidal volumes (6 mL/kg predicted body weight), plateau pressure limits, and appropriate PEEP titration to prevent ventilator-induced lung injury. It discusses prone positioning for moderate-to-severe ARDS, neuromuscular blockade in early severe ARDS, and the limited role of inhaled pulmonary vasodilators. Fluid management strategy—preferring a conservative approach once hemodynamically stable—is highlighted given its impact on oxygenation and ventilator-free days.\n\nAdjunctive and rescue therapies including ECMO, recruitment maneuvers, and extracorporeal CO2 removal are reviewed with attention to which patients may benefit. The authors address common clinical challenges such as distinguishing ARDS from cardiogenic pulmonary edema, managing refractory hypoxemia, and setting realistic expectations for recovery. Mortality has improved over decades but remains substantial, particularly in severe ARDS with multiorgan failure.',
        clinicalRelevance:
          'ARDS is a core MICU diagnosis that IM residents encounter during every ICU rotation, often in patients they admitted from the floor. Understanding lung-protective ventilation, when to prone, and how to manage refractory hypoxemia directly affects patient outcomes and helps you participate confidently in ventilator discussions with respiratory therapy and critical care attendings.',
        keyPoints: [
          'Defines ARDS severity and common precipitants.',
          'Reinforces lung-protective ventilation and prone positioning when indicated.',
          'Reviews fluid strategy, ECMO considerations, and outcomes.',
          'Applies Berlin definition criteria for diagnosis and severity classification.',
          'Covers adjunctive therapies including neuromuscular blockade and inhaled vasodilators.',
        ],
      },
      {
        slug: 'bedside-ultrasonography-icu-part-1',
        authors: 'Beaulieu Y, Marik PE',
        title: 'Bedside Ultrasonography in the ICU: Part 1',
        journal: 'Chest',
        year: '2005',
        citation:
          'Beaulieu Y, Marik PE. Bedside Ultrasonography in the ICU: Part 1. Chest. 2005;128:881-895.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/16100182/',
        overview:
          'Introduces core ICU ultrasound applications including vascular access, pleural evaluation, and basic cardiac views. Part 1 builds the procedural and diagnostic framework for point-of-care ultrasound.',
        topicSummary:
          'Part 1 of this two-part Chest series introduces point-of-care ultrasound (POCUS) as an extension of the physical examination in the ICU. The authors argue that ultrasound should be performed and interpreted at the bedside by the treating clinician, allowing real-time correlation of imaging findings with the clinical scenario. They review equipment basics, probe selection, and fundamental imaging conventions that allow clinicians to orient images correctly and avoid common pitfalls.\n\nProcedural applications receive substantial attention. Ultrasound-guided central venous catheterization reduces arterial puncture and pneumothorax compared to landmark technique, and the article describes optimal probe positioning for internal jugular and subclavian access. Thoracentesis and pleural effusion characterization—including distinguishing simple from complex effusions and identifying the optimal intercostal space for needle insertion—are covered with attention to patient positioning and real-time needle visualization.\n\nBasic diagnostic applications include lung ultrasound for pneumothorax, interstitial syndrome, and consolidation; and introductory cardiac views for assessing pericardial effusion, gross ventricular function, and volume status. The authors emphasize that POCUS is goal-directed—it answers specific clinical questions rather than replacing comprehensive formal echocardiography or radiology-performed studies. Safety considerations, training requirements, and documentation standards are discussed to promote responsible adoption in the ICU.',
        clinicalRelevance:
          'POCUS is now expected of IM residents on ICU rotations, and this article establishes the procedural safety and diagnostic reasoning behind techniques you will use daily—from placing central lines to ruling out pneumothorax before thoracentesis. Mastering these fundamentals reduces complications and speeds up clinical decision-making when radiology is not immediately available.',
        keyPoints: [
          'Covers ultrasound-guided vascular access and pleural procedures.',
          'Reviews basic cardiac and lung ultrasound windows.',
          'Emphasizes safety, image acquisition, and clinical integration.',
          'Introduces probe selection, imaging conventions, and equipment basics.',
          'Frames POCUS as a goal-directed extension of the physical examination.',
        ],
      },
      {
        slug: 'bedside-ultrasonography-icu-part-2',
        authors: 'Beaulieu Y, Marik PE',
        title: 'Bedside Ultrasonography in the ICU: Part 2',
        journal: 'Chest',
        year: '2005',
        citation:
          'Beaulieu Y, Marik PE. Bedside Ultrasonography in the ICU: Part 2. Chest. 2005;128:1766-1781.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/16162786/',
        overview:
          'Part 2 extends ICU ultrasound to hemodynamic assessment, DVT evaluation, and abdominal applications. Pairs with Part 1 for a complete bedside ultrasound curriculum during week 1.',
        topicSummary:
          'Part 2 extends the POCUS curriculum into advanced hemodynamic assessment and additional organ systems. The authors describe how bedside echocardiography can answer focused questions about ventricular function, pericardial tamponade, and volume status using parasternal long-axis, apical four-chamber, and subcostal views. Inferior vena cava diameter and respiratory variation are presented as tools to assess preload responsiveness, with appropriate caveats about their limitations in ventilated patients and right ventricular dysfunction.\n\nLower extremity compression ultrasound for deep vein thrombosis screening is covered as a rapid, bedside alternative to formal vascular lab studies in ICU patients who cannot easily be transported. The technique focuses on compressibility of the femoral and popliteal veins and when a complete versus limited two-point examination is appropriate. Selected abdominal applications include evaluation for free fluid in the hepatorenal space, bladder volume measurement, and identification of gross structural abnormalities.\n\nThe authors emphasize iterative scanning—repeating focused examinations as the clinical picture evolves—rather than treating ultrasound as a one-time diagnostic test. Integration with other hemodynamic data (CVP, arterial waveform, lactate trends) is stressed to avoid over-reliance on any single finding. Limitations of operator dependency, false reassurance from technically limited images, and the need for structured training pathways are discussed candidly.',
        clinicalRelevance:
          'Shock differentiation and volume assessment are daily challenges on ICU rounds, and Part 2 teaches the ultrasound skills that help you determine whether a patient needs fluids, pressors, or further imaging. Combined with Part 1, this completes a practical POCUS foundation that makes you more effective during resuscitations and less dependent on delayed formal studies.',
        keyPoints: [
          'Applies ultrasound to volume status and shock differentiation.',
          'Reviews DVT screening and selected abdominal findings.',
          'Reinforces iterative scanning during clinical deterioration.',
          'Covers focused echocardiography views for tamponade and ventricular function.',
          'Discusses IVC assessment for volume status with appropriate clinical caveats.',
        ],
      },
    ],
  },
  {
    week: 2,
    title: 'Sedation, Delirium, and Ventilator Weaning',
    lectureIdeas:
      'The ABCDEF bundle, light sedation, delirium screening and prevention, spontaneous breathing trials, safe extubation, and mechanical ventilation basics and graphics.',
    relatedGuides: [
      { label: 'Sedation and Delirium', to: '/topics/sedation-analgesia-and-delirium' },
      { label: 'Respiratory Failure', to: '/topics/respiratory-failure' },
      { label: 'Ventilator Simulator', to: '/topics/simulators' },
    ],
    articles: [
      {
        slug: 'padis-focused-update-2025',
        authors: 'Lewis K, Balas MC, Stollings JL, et al.',
        title:
          'A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU (PADIS Focused Update)',
        journal: 'Critical Care Medicine',
        year: '2025',
        citation:
          'Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU (PADIS Focused Update). Critical Care Medicine. 2025.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39982143/',
        overview:
          'The PADIS focused update refines best practices for the ABCDEF bundle—assessing and treating pain, choosing sedation depth, screening for delirium, promoting early mobility, and supporting sleep in critically ill adults.',
        topicSummary:
          'The 2025 PADIS focused update revises selected recommendations from the 2018 PADIS guidelines based on new evidence in pain management, sedation, delirium, immobility, and sleep disruption. The guidelines continue to champion the ABCDEF bundle as an integrated approach to improving ICU outcomes: Assess and treat pain, Both spontaneous awakening and breathing trials, Choice of sedation, Delirium monitoring and management, Early mobility, and Family engagement. Each element is interconnected—deep sedation impairs mobility, increases delirium risk, and prolongs mechanical ventilation.\n\nPain management recommendations emphasize routine assessment with validated tools (e.g., CPOT for nonverbal patients) and an analgesia-first approach using opioids judiciously alongside multimodal strategies. Sedation guidance favors targeting light sedation (RASS 0 to -1) when possible, avoiding benzodiazepines as first-line agents due to their association with delirium, and preferring propofol or dexmedetomidine depending on clinical context. The update addresses sedation for specific populations including patients on ECMO, those with alcohol withdrawal, and patients requiring neuromuscular blockade.\n\nDelirium prevention and management recommendations highlight non-pharmacologic interventions—reorientation, sleep promotion, hearing aids and glasses, early mobilization—as first-line strategies. Pharmacologic treatment of delirium is reserved for patients who pose safety risks, with guidance on agent selection and duration. Updated sections on early mobility address safety criteria, staffing models, and outcomes data. Sleep disruption interventions including environmental modifications, clustering care, and minimizing overnight disturbances are reviewed as modifiable factors that influence delirium and recovery.',
        clinicalRelevance:
          'The ABCDEF bundle is implemented in most academic ICUs, and IM residents write the sedation orders and delirium screens that determine bundle compliance. This focused update tells you which sedatives to reach for, how to titrate to light sedation, and why benzodiazepine-heavy regimens harm your patients—knowledge that directly shapes daily practice on a ventilated-patient service.',
        keyPoints: [
          'Prioritizes analgesia-first and light sedation strategies.',
          'Updates delirium prevention and non-pharmacologic interventions.',
          'Supports early mobility and family engagement in ICU care.',
          'Recommends avoiding benzodiazepines as first-line sedatives due to delirium risk.',
          'Integrates the ABCDEF bundle as a unified approach to ICU liberation.',
        ],
      },
      {
        slug: 'sedation-and-delirium-nejm-2014',
        authors: 'Reade MC, Finfer S',
        title: 'Sedation and Delirium in the Intensive Care Unit',
        journal: 'New England Journal of Medicine',
        year: '2014',
        citation:
          'Reade MC, Finfer S. Sedation and Delirium in the Intensive Care Unit. New England Journal of Medicine. 2014;370(5):444-54.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/24476433/',
        overview:
          'Accessible NEJM review on ICU sedation targets, delirium epidemiology, and evidence behind daily interruption of sedation. Ideal for understanding why deep sedation harms outcomes.',
        topicSummary:
          'Reade and Finfer provide an accessible overview of why sedation practices in the ICU have shifted dramatically over the past two decades. Historically, deep sedation was common—partly to ensure patient comfort and reduce memory of traumatic experiences, and partly because lighter sedation was logistically harder to manage. Accumulating evidence from trials such as those establishing daily sedation interruption and spontaneous awakening trials demonstrated that lighter sedation shortens duration of mechanical ventilation, reduces delirium incidence, and may improve long-term cognitive outcomes.\n\nThe review compares major sedative and analgesic agents used in the ICU. Propofol offers rapid titration but carries risk of propofol infusion syndrome at high doses. Dexmedetomidine provides sedation with less respiratory depression and may facilitate awake mobility, though it can cause bradycardia and hypotension. Benzodiazepines, while effective anxiolytics, are strongly associated with delirium and prolonged ventilation. Opioids are essential for pain control but contribute to ileus, immunosuppression, and withdrawal when used chronically.\n\nDelirium affects a substantial proportion of ICU patients and is an independent predictor of mortality, prolonged hospitalization, and long-term cognitive impairment. The authors review risk factors (age, sepsis, benzodiazepines, sleep deprivation, immobility), screening tools (CAM-ICU), and prevention strategies. They emphasize that delirium is not an unavoidable consequence of critical illness but a modifiable complication whose prevention should be a daily quality goal for ICU teams.',
        clinicalRelevance:
          'IM residents often inherit patients on propofol or midazolam drips and must decide whether to lighten sedation for a spontaneous awakening trial. This review explains the evidence behind those daily decisions and helps you recognize delirium on rounds rather than attributing agitation to pain or anxiety alone.',
        keyPoints: [
          'Links deep sedation to prolonged ventilation and delirium.',
          'Compares common sedative agents and monitoring approaches.',
          'Highlights delirium screening and preventive strategies.',
          'Reviews evidence supporting daily sedation interruption and SAT protocols.',
          'Identifies delirium as an independent predictor of mortality and cognitive decline.',
        ],
      },
      {
        slug: 'liberation-from-mechanical-ventilation-2017',
        authors: 'Schmidt GA, Girard TD, Kress JP, et al.',
        title:
          'Liberation From Mechanical Ventilation in Critically Ill Adults: Executive Summary of an Official American College of Chest Physicians/American Thoracic Society Clinical Practice Guideline',
        journal: 'Chest',
        year: '2017',
        citation:
          'Schmidt GA, Girard TD, Kress JP, et al. Liberation From Mechanical Ventilation in Critically Ill Adults: Executive Summary of an Official American College of Chest Physicians/American Thoracic Society Clinical Practice Guideline. Chest. 2017;151(1):160-165.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/27939101/',
        overview:
          'Authoritative guideline on ventilator liberation including spontaneous breathing trials, sedation optimization, and extubation readiness. Core reference for safe weaning protocols.',
        topicSummary:
          'This ACCP/ATS clinical practice guideline provides evidence-based recommendations for liberating critically ill adults from mechanical ventilation. The guideline addresses the full weaning continuum: assessing readiness for spontaneous breathing trials (SBTs), conducting SBTs safely, determining extubation readiness, and managing patients at high risk for extubation failure. Prerequisites for an SBT typically include resolution of the acute illness precipitating intubation, adequate oxygenation on low FiO2 and PEEP, hemodynamic stability without escalating vasopressor requirements, and the ability to initiate inspiratory effort.\n\nThe guideline recommends a spontaneous breathing trial of 30 to 120 minutes using either a T-piece or low levels of pressure support (typically 5–8 cm H2O) with PEEP ≤5 cm H2O. It reviews how to interpret SBT failure (tachypnea, hypoxemia, diaphoresis, agitation, hemodynamic instability) and when to retry. For patients who fail initial SBTs, the guideline addresses progressive weaning strategies including gradual reduction of pressure support and daily reassessment.\n\nHigh-risk extubation scenarios—including patients with COPD, heart failure, obesity, airway edema, or prolonged intubation—receive specific attention. The guideline discusses prophylactic noninvasive ventilation after extubation in selected high-risk patients, the role of cuff leak testing for patients at risk of post-extubation stridor, and post-extubation monitoring protocols. Integration with sedation minimization, early mobilization, and nutrition is emphasized as essential to successful ventilator liberation rather than optional adjuncts.',
        clinicalRelevance:
          'Failed extubation prolongs ICU stay and increases mortality, yet premature extubation also harms patients. This guideline gives IM residents the criteria and confidence to participate in SBT decisions, recognize high-risk extubation patients, and understand when to request prophylactic NIV or delay extubation for further optimization.',
        keyPoints: [
          'Defines criteria for SBTs and extubation readiness.',
          'Addresses high-risk extubation and post-extubation support.',
          'Integrates sedation, nutrition, and mobilization into weaning.',
          'Recommends 30–120 minute SBTs with T-piece or low pressure support.',
          'Discusses prophylactic NIV and cuff leak testing for selected patients.',
        ],
      },
      {
        slug: 'mechanical-ventilation-micu-presentation',
        authors: 'PulmCritCare Faculty',
        title: 'Mechanical Ventilation in the MICU',
        journal: 'Teaching Presentation',
        year: '2026',
        citation: '"Mechanical Ventilation in the MICU" teaching presentation.',
        fullTextUrl:
          'https://docs.google.com/presentation/d/1ylZn4ZlUAN-YmB6iVSLO93vkABfhCXXJ/edit?usp=share_link&ouid=106759204527315442709&rtpof=true&sd=true',
        overview:
          'Internal teaching presentation reviewing mechanical ventilation modes, waveforms, alarms, and common MICU scenarios. Use alongside the journal articles to connect physiology with ventilator graphics at the bedside.',
        topicSummary:
          'This internal teaching presentation provides a structured introduction to mechanical ventilation as practiced in the MICU. It begins with fundamental concepts: how positive-pressure ventilation interacts with respiratory mechanics, the significance of compliance and resistance, and how ventilator settings translate into transpulmonary pressures and gas exchange. Understanding the pressure-volume relationship helps clinicians appreciate why lung-protective strategies limit tidal volumes and plateau pressures.\n\nThe presentation reviews common ventilator modes including volume-assist control, pressure-assist control, pressure support ventilation, and SIMV. For each mode, it explains what triggers a breath, how flow is delivered, and what limits cycling. Waveform interpretation is emphasized—recognizing normal inspiratory and expiratory flow patterns, identifying auto-PEEP (intrinsic PEEP) from incomplete exhalation, and detecting patient-ventilator dyssynchrony such as double triggering, ineffective efforts, and flow starvation.\n\nClinical application sections connect ventilator management to common MICU scenarios: ARDS (low tidal volume, adequate PEEP, prone positioning considerations), obstructive physiology such as COPD and asthma (longer expiratory times, minimizing auto-PEEP), and acute neuromuscular weakness. Alarm troubleshooting, initial settings for newly intubated patients, and a systematic approach to the deteriorating ventilated patient are covered. The presentation is designed to complement journal articles by translating published recommendations into the practical language of ventilator graphics and bedside adjustments.',
        clinicalRelevance:
          'Ventilator alarms are among the most frequent overnight pages for IM residents on ICU rotations, and understanding waveforms transforms those pages from anxiety-provoking crises into solvable problems. This presentation connects the physiology you learned in medical school to the ventilator screen at the bedside, making you safer when adjusting settings and more articulate during interdisciplinary rounds.',
        keyPoints: [
          'Reviews volume- vs. pressure-targeted ventilation.',
          'Interprets waveforms, auto-PEEP, and patient-ventilator dyssynchrony.',
          'Applies ventilator settings to ARDS and obstructive physiology.',
          'Explains ventilator modes, triggering, and cycling mechanics.',
          'Provides systematic approaches to initial settings and alarm troubleshooting.',
        ],
      },
    ],
  },
  {
    week: 3,
    title: 'Hematologic, Endocrine, and GI Emergencies',
    lectureIdeas:
      'Acute bleeding and coagulopathy, endocrine crises including DKA/HHS, adrenal crisis, and thyroid emergencies, and massive upper and lower GI bleeding.',
    relatedGuides: [
      { label: 'Bleeding and Clots', to: '/topics/bleeding-clots-and-reversal' },
      { label: 'Endocrine Emergencies', to: '/topics/endocrine-emergencies' },
      { label: 'GI and Liver', to: '/topics/gi-and-liver' },
    ],
    articles: [
      {
        slug: 'hematological-emergencies-icu-2025',
        authors: 'Garg R',
        title:
          'Hematological emergencies in intensive care unit: recognition, management protocols, and multidisciplinary care',
        journal: 'Journal of Health and Allied Sciences',
        year: '2025',
        citation:
          'Garg R. Hematological emergencies in intensive care unit: recognition, management protocols, and multidisciplinary care (2025 review covering thrombocytopenia, coagulopathy, TTP/HUS).',
        fullTextUrl:
          'https://jhas-bsh.com/hematological-emergencies-in-intensive-care-unit-recognition-management-protocols-and-multidisciplinary-care/',
        overview:
          '2025 review addressing thrombocytopenia, coagulopathy, TTP, and HUS in the ICU. Focuses on rapid recognition, transfusion thresholds, and when to involve hematology for time-sensitive therapies.',
        topicSummary:
          'This 2025 review addresses hematologic emergencies that present in or develop during ICU admission, emphasizing rapid recognition and protocol-driven management. Thrombocytopenia in critically ill patients has a broad differential including sepsis-induced consumptive coagulopathy, heparin-induced thrombocytopenia (HIT), disseminated intravascular coagulation (DIC), drug-induced thrombocytopenia, and primary hematologic disorders. The author provides a framework for evaluating platelet trends in context of clinical status, medications, and laboratory markers such as fibrinogen, D-dimer, and peripheral smear findings.\n\nCoagulopathy management is organized by mechanism. Dilutional coagulopathy from massive resuscitation requires component replacement guided by viscoelastic testing or conventional coagulation studies. DIC complicating sepsis or malignancy demands treatment of the underlying trigger alongside thoughtful use of blood products. The review stresses that not all bleeding in the ICU requires normalization of every laboratory value—goal-directed transfusion reduces unnecessary exposure.\n\nThrombotic microangiopathies including thrombotic thrombocytopenic purpura (TTP) and hemolytic uremic syndrome (HUS) are highlighted as time-critical diagnoses. TTP presents with microangiopathic hemolytic anemia, thrombocytopenia, and organ dysfunction; plasma exchange must not be delayed pending ADAMTS13 results. The review outlines multidisciplinary protocols integrating hematology, nephrology, and transfusion medicine, and discusses when to initiate immunosuppressive therapy, rituximab, and caplacizumab in contemporary TTP management.',
        clinicalRelevance:
          'A dropping platelet count or unexplained hemolysis on morning labs is a scenario every IM resident faces in the ICU, and missing TTP or failing to reverse coagulopathy can be catastrophic. This review gives you the differential framework and urgency thresholds to escalate appropriately to hematology and transfusion medicine.',
        keyPoints: [
          'Differentiates consumptive vs. dilutional coagulopathy.',
          'Covers TTP/HUS red flags and plasma exchange urgency.',
          'Emphasizes multidisciplinary protocols for bleeding patients.',
          'Provides a structured approach to ICU thrombocytopenia differential diagnosis.',
          'Advocates goal-directed transfusion rather than laboratory normalization alone.',
        ],
      },
      {
        slug: 'acute-endocrine-disorders-aacn-2024',
        authors: 'Bakare LS, et al.',
        title: 'Rapid Refresher on Acute Endocrine Disorders',
        journal: 'AACN Advanced Critical Care',
        year: '2024',
        citation:
          'Bakare LS, et al. Rapid Refresher on Acute Endocrine Disorders. AACN Advanced Critical Care. 2024;35(2):85-96.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/38848568/',
        overview:
          'Concise refresher on adrenal crisis, thyroid storm, myxedema coma, and DKA/HHS—high-yield for recognizing endocrine catastrophes masquerading as undifferentiated shock or altered mental status.',
        topicSummary:
          'This AACN rapid refresher provides a clinically oriented overview of endocrine emergencies that ICU clinicians must recognize and treat promptly. Adrenal crisis is discussed as acute cortisol deficiency presenting with refractory hypotension, abdominal pain, hyponatremia, and hyperkalemia—often triggered by infection, surgery, or abrupt glucocorticoid withdrawal in patients with chronic steroid use. The article stresses that adrenal crisis can mimic septic shock and that empiric stress-dose hydrocortisone should not be withheld while diagnostic workup proceeds.\n\nThyroid storm and myxedema coma represent opposite extremes of thyroid dysfunction. Thyroid storm features hyperthermia, tachycardia, altered mental status, and gastrointestinal symptoms in a patient with hyperthyroidism, often precipitated by infection or medication nonadherence. Management priorities include beta-blockade (propranolol preferred for its additional T4-to-T3 conversion inhibition), thionamides, iodine given at least one hour after thionamide initiation, and supportive care. Myxedema coma presents as hypothermia, bradycardia, altered mental status, and hypoventilation requiring mechanical ventilation, with levothyroxine and glucocorticoid replacement as cornerstones of therapy.\n\nThe review also contrasts diabetic ketoacidosis and hyperosmolar hyperglycemic state, highlighting differences in onset, degree of dehydration, ketosis, and mental status changes. It provides practical guidance on fluid resuscitation priorities, insulin initiation, electrolyte monitoring (especially potassium and phosphate), and identifying precipitating illnesses. A recurring theme is that endocrine emergencies are frequently precipitated by intercurrent infection or medication changes, and treating the underlying trigger is as important as hormone replacement.',
        clinicalRelevance:
          'Endocrine catastrophes frequently arrive in the ICU as "septic shock" or "altered mental status" without an obvious source, and IM residents who know the clues—hypothermia instead of fever, refractory hypotension despite fluids, or steroid-dependent patients with intercurrent illness—can initiate life-saving therapy hours earlier.',
        keyPoints: [
          'Lists triggers and bedside clues for adrenal insufficiency.',
          'Summarizes thyroid storm and myxedema coma management priorities.',
          'Contrasts DKA vs. HHS resuscitation and insulin protocols.',
          'Stresses empiric stress-dose steroids in suspected adrenal crisis.',
          'Emphasizes identifying and treating precipitating illnesses in all endocrine emergencies.',
        ],
      },
      {
        slug: 'hyperglycemic-crises-diabetes-care-2024',
        authors: 'Umpierrez GE, Davis GM, ElSayed NA, et al.',
        title: 'Hyperglycemic Crises in Adults With Diabetes: A Consensus Report',
        journal: 'Diabetes Care',
        year: '2024',
        citation:
          'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic Crises in Adults With Diabetes: A Consensus Report. Diabetes Care. 2024;47(8):1257-1275.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39052901/',
        overview:
          'Consensus report on DKA and hyperosmolar hyperglycemic state management, including fluid resuscitation, insulin dosing, electrolyte monitoring, and transition to subcutaneous insulin.',
        topicSummary:
          'This ADA consensus report provides updated, practical guidance on managing diabetic ketoacidosis (DKA) and hyperosmolar hyperglycemic state (HHS) in adults. Diagnostic criteria are clearly defined: DKA requires hyperglycemia, ketosis, and metabolic acidosis (pH <7.3 or bicarbonate <18 mEq/L), while HHS is characterized by severe hyperglycemia (often >600 mg/dL), hyperosmolality (>320 mOsm/kg), and minimal ketosis, with profound dehydration and altered mental status. Many ICU patients present with mixed features, and the report acknowledges overlapping presentations.\n\nFluid resuscitation is the first therapeutic priority in both conditions. Isotonic crystalloid (0.9% saline or balanced crystalloid) is recommended initially, with typical deficits of 3–6 liters in DKA and up to 8–10 liters in HHS. The report provides guidance on fluid rate titration, when to transition to half-normal saline, and how to adjust for comorbid heart failure or renal insufficiency. Insulin therapy is initiated after initial fluid resuscitation and potassium confirmation—typically as a continuous IV infusion at 0.1 units/kg/hr, with bolus dosing no longer routinely recommended.\n\nElectrolyte management receives detailed attention. Potassium replacement is mandatory once levels fall below 5.2 mEq/L and renal function permits, as insulin drives potassium intracellularly and life-threatening hypokalemia can develop during treatment. Bicarbonate therapy is reserved for severe acidosis (pH <6.9) with careful risk-benefit consideration. The report addresses cerebral edema risk (primarily in pediatric populations but relevant to young adults), phosphate replacement indications, and criteria for transitioning to subcutaneous insulin and discontinuing IV insulin once anion gap closes and the patient can eat.',
        clinicalRelevance:
          'DKA and HHS are among the most common medical emergencies IM residents manage, often in the ED or ICU with electrolyte shifts that can cause arrhythmias if mishandled. This consensus report is the definitive reference for safe insulin and fluid protocols, potassium replacement timing, and knowing when patients are ready for transition off the drip.',
        keyPoints: [
          'Defines diagnostic criteria for DKA and HHS.',
          'Provides stepwise fluid and insulin protocols.',
          'Highlights potassium, bicarbonate, and cerebral edema considerations.',
          'Recommends continuous insulin infusion without routine bolus dosing.',
          'Outlines criteria for transition from IV to subcutaneous insulin.',
        ],
      },
      {
        slug: 'gi-bleed-icu-wjccm-2025',
        authors: 'Nagesh VK, et al.',
        title:
          'Management of gastrointestinal bleed in the intensive care setting, an updated literature review',
        journal: 'World Journal of Critical Care Medicine',
        year: '2025',
        citation:
          'Nagesh VK, et al. Management of gastrointestinal bleed in the intensive care setting, an updated literature review. World Journal of Critical Care Medicine. 2025;14(1):101639.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/40060732/',
        overview:
          'Updated review of upper and lower GI hemorrhage in critically ill patients, covering resuscitation, transfusion strategies, endoscopy timing, and interventional radiology or surgery escalation.',
        topicSummary:
          'This 2025 review synthesizes current evidence on managing gastrointestinal hemorrhage in critically ill ICU patients, where bleeding often occurs in the context of coagulopathy, anticoagulation, mechanical ventilation, and hemodynamic instability. The authors distinguish upper GI bleeding (UGIB) sources such as peptic ulcer disease, varices, and Mallory-Weiss tears from lower GI bleeding (LGIB) sources including diverticulosis, angiodysplasia, and ischemic colitis, noting that localization guides the diagnostic and therapeutic pathway.\n\nResuscitation principles parallel trauma and sepsis management: establish large-bore IV access, activate transfusion protocols early for hemodynamically unstable patients, and correct coagulopathy with targeted reversal agents rather than empiric massive transfusion unless indicated. The review discusses restrictive transfusion strategies (typically targeting hemoglobin ≥7 g/dL, with higher thresholds for active ischemia or massive bleeding) and the timing of platelet and plasma replacement in patients on anticoagulants or antiplatelet agents.\n\nFor UGIB, proton pump inhibitor therapy, octreotide and antibiotics for suspected variceal bleeding, and urgent endoscopy within 12–24 hours for high-risk patients are emphasized. For LGIB, colonoscopy timing depends on bleeding rate and localization with CT angiography or tagged red blood cell scans. The review addresses when to escalate to interventional radiology for embolization or surgery for refractory hemorrhage, and discusses rebleeding risk stratification using clinical scores. Special considerations for ICU patients—including enteral feeding interruptions, stress ulcer prophylaxis, and resumption of anticoagulation—are covered.',
        clinicalRelevance:
          'GI bleeding in the ICU frequently involves patients you are already managing for other critical illnesses, and coordinating resuscitation with endoscopy, hepatology, and surgery requires clear priorities. This review helps IM residents understand transfusion thresholds, when to push for urgent endoscopy, and how to manage anticoagulation in a rebleeding patient.',
        keyPoints: [
          'Approaches massive UGIB and LGIB with parallel resuscitation and localization.',
          'Reviews PPIs, octreotide, antibiotics in variceal bleed, and endoscopy timing.',
          'Discusses anticoagulation reversal and rebleeding risk.',
          'Supports restrictive transfusion strategies in stable patients.',
          'Addresses escalation to interventional radiology or surgery for refractory bleeding.',
        ],
      },
    ],
  },
  {
    week: 4,
    title: 'Neurologic Emergencies, Post-Arrest Care, and AKI',
    lectureIdeas:
      'Status epilepticus, post–cardiac arrest care and neurologic prognosis, and acute kidney injury.',
    relatedGuides: [
      { label: 'Neuro Basics', to: '/topics/neuro-basics' },
      { label: 'Cardiac Emergencies', to: '/topics/cardiac-emergencies' },
      { label: 'AKI and Electrolytes', to: '/topics/aki-and-electrolytes' },
    ],
    articles: [
      {
        slug: 'status-epilepticus-icu-2024',
        authors: 'Rossetti AO, Claassen J, Gaspard N',
        title: 'Status epilepticus in the ICU',
        journal: 'Intensive Care Medicine',
        year: '2024',
        citation:
          'Rossetti AO, Claassen J, Gaspard N. Status epilepticus in the ICU. Intensive Care Medicine. 2024;50(1):1-16.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/38015296/',
        overview:
          'Modern review of convulsive and nonconvulsive status epilepticus in ICU patients, including EEG monitoring, second-line agents, and refractory status pathways.',
        topicSummary:
          'This 2024 Intensive Care Medicine review addresses status epilepticus (SE) as a neurologic emergency with significant morbidity and mortality, particularly in ICU populations where nonconvulsive seizures are easily missed. The authors define SE as seizure activity lasting more than five minutes or recurrent seizures without return to baseline—a time threshold after which neuronal injury risk increases and first-line therapy should already be underway. Convulsive SE presents with overt tonic-clonic activity, while nonconvulsive SE manifests as persistent altered mental status with epileptiform activity on EEG, often in patients with prior brain injury, sepsis, or recent cardiac arrest.\n\nTreatment follows a timed escalation algorithm. First-line therapy consists of benzodiazepines (IV lorazepam, IM midazolam, or IV diazepam) administered promptly. Second-line agents include levetiracetam, fosphenytoin, and valproic acid, with evidence supporting comparable efficacy among these options. Refractory status epilepticus—seizures persisting despite adequate first- and second-line therapy—requires ICU-level care with continuous EEG monitoring and anesthetic infusions (propofol, midazolam, or pentobarbital), though anesthetic therapy carries risks of hypotension, infection, and delayed neuroprognostication.\n\nThe review emphasizes continuous EEG monitoring for ICU patients with unexplained encephalopathy, particularly after cardiac arrest, traumatic brain injury, or subarachnoid hemorrhage. It discusses super-refractory status epilepticus, new-onset refractory status epilepticus (NORSE) and its autoimmune workup, and the importance of identifying underlying precipitants such as metabolic derangements, drug toxicity, and central nervous system infections. Withdrawal of antiseizure therapy and anesthetic infusions requires structured EEG-guided protocols to detect recurrence.',
        clinicalRelevance:
          'Nonconvulsive status epilepticus is a frequently missed cause of persistent coma in the ICU, and IM residents who understand timed escalation algorithms can initiate appropriate therapy before neurology arrives. This review is essential for managing the encephalopathic patient who "should have woken up by now" after sedation was stopped.',
        keyPoints: [
          'Stresses early benzodiazepine dosing and timed escalation.',
          'Highlights nonconvulsive seizures in encephalopathic patients.',
          'Reviews anesthetic infusions and continuous EEG monitoring.',
          'Defines refractory and super-refractory status epilepticus management pathways.',
          'Discusses NORSE and autoimmune encephalitis workup in new-onset refractory cases.',
        ],
      },
      {
        slug: 'post-cardiac-arrest-care-aha-2025',
        authors: 'Hirsch KG, et al.',
        title:
          'Post–Cardiac Arrest Care: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care',
        journal: 'Circulation (AHA Guidelines)',
        year: '2025',
        citation:
          'Hirsch KG, et al. Post–Cardiac Arrest Care: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care.',
        fullTextUrl: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001375',
        overview:
          '2025 AHA guidelines on post-arrest care including hemodynamic targets, oxygenation/ventilation goals, targeted temperature management, coronary angiography, and multidisciplinary neuroprognostication.',
        topicSummary:
          'The 2025 AHA post-cardiac arrest care guidelines provide updated recommendations for the comprehensive management of comatose survivors after cardiac arrest. Immediate post-return of spontaneous circulation (ROSC) priorities include securing the airway, optimizing oxygenation (targeting SpO2 94–98% to avoid hyperoxia), maintaining normocapnia, and establishing hemodynamic monitoring with targeted MAP ≥65 mmHg using fluids and vasopressors as needed. The guidelines address when to initiate vasopressor support and the role of early echocardiography in identifying cardiogenic contributors to arrest.\n\nCoronary angiography is recommended for patients with ST-elevation myocardial infarction and should be considered for hemodynamically stable patients without STEMI when a cardiac etiology is suspected. Temperature management recommendations have evolved: the guidelines discuss targeted temperature management (TTM) with active control to prevent fever (maintaining temperature ≤37.5°C) rather than mandatory induction of hypothermia at 32–36°C for all comatose survivors, reflecting updated trial evidence. Shivering management, sedation during temperature control, and rewarming protocols are addressed.\n\nNeurologic monitoring and prognostication are integrated throughout. Continuous EEG, serial neurologic examinations, and avoidance of premature withdrawal of life-sustaining treatment are emphasized. The guidelines discuss seizure detection and treatment, glucose control, stress ulcer and VTE prophylaxis, and structured ICU protocols that improve outcomes. Quality metrics including time to targeted temperature, time to coronary angiography, and multidisciplinary neuroprognostication timelines are presented as systems-level goals for post-arrest care pathways.',
        clinicalRelevance:
          'Post-arrest patients are among the most complex admissions IM residents encounter, requiring simultaneous hemodynamic, respiratory, cardiac, and neurologic management. These guidelines define the standard of care for the first 72 hours after ROSC and prepare residents to participate in code team follow-up, coronary angiography decisions, and the emotionally charged discussions around neurologic prognosis.',
        keyPoints: [
          'Defines immediate post-ROSC stabilization priorities.',
          'Updates temperature management and seizure monitoring recommendations.',
          'Integrates cardiac and neurologic evaluation timelines.',
          'Recommends avoiding hyperoxia and targeting MAP ≥65 mmHg.',
          'Addresses coronary angiography criteria and fever prevention strategies.',
        ],
      },
      {
        slug: 'neurologic-prognosis-after-cardiac-arrest-2009',
        authors: 'Young GB',
        title: 'Neurologic Prognosis after Cardiac Arrest',
        journal: 'New England Journal of Medicine',
        year: '2009',
        citation:
          'Young GB. Neurologic Prognosis after Cardiac Arrest. New England Journal of Medicine. 2009;361:605-11.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/19657124/',
        overview:
          'Foundational review on neuroprognostication after cardiac arrest, emphasizing delayed assessment, multimodal testing, and avoiding premature withdrawal of care.',
        topicSummary:
          'Young\'s NEJM review remains a foundational text on neurologic prognostication after cardiac arrest, addressing one of the most consequential decisions in critical care: determining which comatose survivors will recover meaningful neurologic function. The author explains that anoxic brain injury produces a clinical course often marked by early coma, followed by a period during which sedatives, hypothermia, metabolic derangements, and seizures can confound examination—making accurate early prediction of poor outcome unreliable and potentially leading to self-fulfilling prophecies if life-sustaining treatment is withdrawn prematurely.\n\nThe review describes a multimodal prognostication approach combining clinical examination (motor responses, brainstem reflexes, myoclonus status epilepticus), electrophysiologic studies (somatosensory evoked potentials, EEG patterns such as burst suppression), neuroimaging (diffusion-weighted MRI findings), and serum biomarkers (neuron-specific enolase). No single test is perfectly predictive, and the highest reliability comes from concordant abnormal findings across multiple modalities obtained after confounders have cleared—typically no earlier than 72 hours post-arrest, and longer if hypothermia or sedatives were used.\n\nThe author emphasizes that prognostication should never rest on a single data point and must be communicated with appropriate uncertainty to families making life-and-death decisions. Multidisciplinary teams including neurology, critical care, and palliative care should participate in structured family meetings. The review also discusses the ethical dimension of prognostic uncertainty and the importance of distinguishing "very poor" from "absolutely hopeless" outcomes, given that even patients with initially grim examinations occasionally achieve meaningful recovery.',
        clinicalRelevance:
          'IM residents are often present for family meetings in the days after cardiac arrest and may be asked about prognosis before attendings arrive. This review instills the discipline of delayed, multimodal assessment and protects against the harm of premature pessimism—one of the most important ethical competencies in ICU medicine.',
        keyPoints: [
          'Warns against early prognostication while sedatives or hypothermia active.',
          'Reviews exam, EEG, somatosensory evoked potentials, and imaging.',
          'Supports multidisciplinary goals-of-care discussions.',
          'Advocates multimodal testing with concordant abnormal findings before poor prognosis.',
          'Stresses communicating prognostic uncertainty appropriately to families.',
        ],
      },
      {
        slug: 'acute-kidney-injury-lancet-2025',
        authors: 'Ostermann M, et al.',
        title: 'Acute kidney injury',
        journal: 'The Lancet',
        year: '2025',
        citation: 'Ostermann M, et al. Acute kidney injury. The Lancet. 2025.',
        pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39826969/',
        overview:
          'Comprehensive 2025 Lancet review on AKI epidemiology, KDIGO staging, prevention bundles, and indications for renal replacement therapy in critically ill adults.',
        topicSummary:
          'This 2025 Lancet review provides a comprehensive update on acute kidney injury (AKI) in critically ill adults, covering epidemiology, pathophysiology, staging, prevention, and treatment. AKI affects approximately one-third of ICU patients and is independently associated with increased mortality, chronic kidney disease, and prolonged mechanical ventilation. The KDIGO criteria—based on changes in serum creatinine and urine output—remain the standard staging system, and the review emphasizes that urine output monitoring alone can detect AKI earlier than creatinine rise alone.\n\nPathophysiology is discussed in terms of hemodynamic, inflammatory, and nephrotoxic mechanisms. Ischemia-reperfusion injury, sepsis-mediated inflammation, and direct nephrotoxin exposure (aminoglycosides, vancomycin, contrast, NSAIDs) frequently coexist in ICU patients. Prevention strategies include hemodynamic optimization with goal-directed resuscitation, avoidance of nephrotoxic drug combinations, maintenance of adequate perfusion pressure, and conservative fluid management once resuscitation is complete. The review discusses biomarkers such as NGAL and cystatin C as emerging tools for earlier detection, though creatinine and urine output remain the clinical standard.\n\nRenal replacement therapy (RRT) indications include refractory hyperkalemia, severe metabolic acidosis, uremic complications (encephalopathy, pericarditis), and volume overload unresponsive to diuretics. The review addresses timing of RRT initiation—early versus delayed strategies—and modality selection (continuous vs. intermittent hemodialysis). Recovery trajectories, renal recovery definitions, and the transition from ICU to nephrology follow-up are discussed. Quality improvement bundles for AKI prevention in hospitalized patients are presented as systems-level interventions that reduce incidence and severity.',
        clinicalRelevance:
          'AKI is ubiquitous in the MICU and drives decisions about drug dosing, fluid balance, and dialysis that IM residents manage daily. This Lancet review provides the evidence base for KDIGO staging you will document in notes, nephrotoxin avoidance you can implement on rounds, and the clinical triggers for calling nephrology about renal replacement therapy.',
        keyPoints: [
          'Applies KDIGO criteria and urine output monitoring.',
          'Reviews nephrotoxin avoidance and hemodynamic optimization.',
          'Guides timing and modality selection for dialysis.',
          'Discusses AKI pathophysiology including ischemic, inflammatory, and toxic mechanisms.',
          'Addresses renal recovery trajectories and chronic kidney disease risk after ICU AKI.',
        ],
      },
    ],
  },
]

export const additionalReading: ReadingArticle[] = [
  {
    slug: 'nutritional-support-icu-bmj-2025',
    authors: 'Reignier J, et al.',
    title: 'Nutritional Support in the ICU',
    journal: 'BMJ',
    year: '2025',
    citation: 'Reignier J, et al. Nutritional Support in the ICU. BMJ. 2025;388:e077979.',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/39746713/',
    fullTextUrl: 'https://doi.org/10.1136/bmj-2023-077979',
    overview:
      'BMJ review on when and how to feed critically ill adults, including enteral vs. parenteral routes, calorie/protein targets, and managing refeeding risk.',
    topicSummary:
      'This 2025 BMJ review addresses nutritional support as a core component of ICU care that is frequently overlooked amid hemodynamic and respiratory priorities. Critically ill patients are at high risk for malnutrition due to catabolic stress, prolonged NPO status, and inadequate feeding during early resuscitation. The authors review how malnutrition contributes to impaired wound healing, increased infection risk, prolonged ventilator dependence, and worse functional outcomes at discharge.\n\nEnteral nutrition (EN) via nasogastric or post-pyloric feeding tubes is preferred whenever the gastrointestinal tract is functional, as it maintains gut mucosal integrity, reduces bacterial translocation, and is associated with fewer infectious complications compared to parenteral nutrition (PN). The review discusses when to initiate EN (within 24–48 hours in most patients who are hemodynamically stable), how to advance feeds to target goals, and when trophic feeding (low-volume feeds) is appropriate during hemodynamic instability. PN is reserved for patients with intestinal failure, bowel obstruction, or enteral intolerance that cannot be resolved.\n\nCalorie and protein targets remain debated. Overfeeding may increase CO2 production and complicate weaning, while underfeeding perpetuates catabolism. The review discusses protein targets of approximately 1.2–2.0 g/kg/day in critically ill patients and the limited evidence for specific calorie goals. Refeeding syndrome—characterized by hypophosphatemia, hypokalemia, and hypomagnesemia when feeding is initiated in malnourished patients—receives detailed attention with monitoring and supplementation protocols. Complications including aspiration, diarrhea, feeding intolerance, and elevated gastric residuals are addressed with practical management strategies.',
    clinicalRelevance:
      'Nutrition orders are part of every ICU admission, and IM residents who understand when to start enteral feeds, how to recognize refeeding risk, and when parenteral nutrition is truly indicated can prevent complications that prolong length of stay. This review turns nutrition from an afterthought into a deliberate part of your daily checklist.',
    keyPoints: [
      'Supports early enteral nutrition when feasible.',
      'Addresses malnutrition risk and trophic feeding strategies.',
      'Reviews complications and intolerance management.',
      'Recommends EN over PN when the gastrointestinal tract is functional.',
      'Details refeeding syndrome monitoring and electrolyte supplementation protocols.',
    ],
  },
  {
    slug: 'end-of-life-care-icu-sccm-2025',
    authors: 'Marshall MF, et al.',
    title: 'Society of Critical Care Medicine Clinical Practice Guidelines on Adult End-of-Life Care in the ICU',
    journal: 'Critical Care Medicine',
    year: '2025',
    citation:
      'Marshall MF, et al. Society of Critical Care Medicine Clinical Practice Guidelines on Adult End-of-Life Care in the ICU. Critical Care Medicine. 2025;53(12):e2734-e2746.',
    fullTextUrl:
      'https://journals.lww.com/ccmjournal/fulltext/2025/12000/society_of_critical_care_medicine_clinical.32.aspx',
    overview:
      'SCCM guidelines on palliative and end-of-life care in the ICU, including communication, symptom management, withdrawal of life-sustaining treatment, and family support.',
    topicSummary:
      'The 2025 SCCM clinical practice guidelines on end-of-life care in the ICU provide evidence-based recommendations for palliative care integration throughout the critical illness trajectory, not only in the final hours of life. The guidelines emphasize that palliative care principles—symptom management, communication, psychosocial support, and shared decision-making—should be applied from ICU admission for all patients with life-threatening illness, alongside disease-directed therapy. Early goals-of-care conversations improve family satisfaction and reduce non-beneficial interventions without increasing mortality.\n\nCommunication recommendations address how to conduct family meetings, share prognostic information honestly while maintaining hope, use structured frameworks (such as the VALUE mnemonic), and document decisions clearly in the medical record. For patients transitioning to comfort-focused care, the guidelines provide detailed protocols for withdrawing mechanical ventilation, vasopressor support, and artificial nutrition/hydration. Symptom management during terminal weaning prioritizes opioids for dyspnea, benzodiazepines for anxiety and agitation, and anticipatory dosing rather than reactive treatment of distress.\n\nThe guidelines address ethical and legal considerations including surrogate decision-making, advance directives, DNR/DNI orders in the ICU, and cultural and religious factors that influence end-of-life preferences. Family support extends to bereavement care, including condolence follow-up and referral to grief resources. Quality metrics for ICU palliative care—such as timing of palliative consultation, family presence during dying, and symptom control scores—are presented as institutional improvement targets. The guidelines also discuss clinician wellness and moral distress, recognizing that end-of-life care burdens the ICU team as well as patients and families.',
    clinicalRelevance:
      'Nearly every IM resident will participate in a family meeting about withdrawing life support during their ICU rotation, often for the first time. These SCCM guidelines provide the communication frameworks, symptom management protocols, and ethical grounding to approach those conversations with competence and compassion rather than avoidance.',
    keyPoints: [
      'Emphasizes early goals-of-care conversations.',
      'Provides frameworks for symptom control during terminal weaning.',
      'Supports structured family meetings and bereavement care.',
      'Recommends palliative principles from ICU admission, not only at end of life.',
      'Addresses protocols for withdrawing ventilation, vasopressors, and artificial nutrition.',
    ],
  },
]

export function getAllReadingArticles(): ReadingArticle[] {
  return [
    ...readingWeeks.flatMap((week) => week.articles),
    ...additionalReading,
  ]
}

export function getReadingArticleBySlug(slug: string): ReadingArticle | undefined {
  return getAllReadingArticles().find((article) => article.slug === slug)
}

export function getReadingWeekForArticle(slug: string): ReadingWeek | undefined {
  return readingWeeks.find((week) => week.articles.some((article) => article.slug === slug))
}