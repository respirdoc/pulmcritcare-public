import { teachingLesson } from '../teaching-page'

export const giLessons = [
  teachingLesson(
    'upper-gi-bleed',
    'Upper GI bleed',
    'Resuscitate first. Stable patients use a hemoglobin threshold. Octreotide is not the nonvariceal drug.',
    1,
    {
      bedside:
        'Upper gastrointestinal bleeding is hematemesis or melena until endoscopy says otherwise. If the pressure is low, replace volume with crystalloid now. Do not wait for a hemoglobin of 7 g/dL while the patient is unstable. In a stable patient with no cardiovascular disease, transfuse red cells when the hemoglobin is 7 g/dL or lower and aim at 7 to 9 g/dL. In a stable patient with cardiovascular disease, transfuse at 8 g/dL or lower and aim at 10 g/dL or higher. Do not give octreotide for nonvariceal bleeding. Variceal drugs are on the cirrhosis lesson. After endoscopic hemostasis, or for an adherent clot left alone, give a high-dose proton-pump inhibitor. One schedule is 80 mg intravenously, then 8 mg/hour for 72 hours. Twice-daily intravenous or oral high-dose regimens are alternatives. The order set chooses the schedule.',
      rounds:
        '“Hematemesis, pressure 80 systolic. Crystalloid is in. I am not using 7 g/dL as the plan while he is unstable. No octreotide: this is not a known varix. Endoscopy after the pressure returns, within 24 hours. He is still vomiting blood, so the airway is intubated before the scope. The proton-pump inhibitor schedule is the order set.”',
      mechanism:
        'Blood in the stomach is lost volume and a threatened airway. Hemoglobin lags the bleed, so an unstable patient is resuscitated before a laboratory threshold. A proton-pump inhibitor raises gastric pH and stabilizes clot after a high-risk ulcer is treated. Octreotide lowers portal pressure. That is a variceal action, and the ESGE guideline does not recommend it for nonvariceal bleeding. Gralnek and colleagues, Endoscopy 2021, is the source for these thresholds.',
      algorithm: [
        'Assess the circulation. If the patient is unstable, start crystalloid immediately. Massive bleeding uses the hospital transfusion ratio. That ratio is the protocol.',
        'A stable patient with no cardiovascular disease: transfuse when hemoglobin is 7 g/dL or lower. After transfusion, aim at 7 to 9 g/dL.',
        'A stable patient with acute or chronic cardiovascular disease: transfuse when hemoglobin is 8 g/dL or lower. After transfusion, aim at 10 g/dL or higher.',
        'Do not give octreotide for nonvariceal bleeding. If the bleed is variceal, use the cirrhosis lesson.',
        'Withhold a vitamin K antagonist. If the patient is unstable on warfarin, give low-dose vitamin K plus prothrombin complex concentrate, or plasma if the concentrate is unavailable. Do not delay endoscopy for the reversal. The concentrate dose and the vitamin K milligrams are the hospital chart.',
        'A proton-pump inhibitor before endoscopy may be considered and must not delay the scope. After hemostasis, or for an adherent clot not treated, give high-dose therapy: for example 80 mg intravenously then 8 mg/hour for 72 hours, or a twice-daily intravenous or oral high-dose regimen. The order set chooses the schedule.',
        'Endoscopy after resuscitation, within 24 hours of presentation. Do not make 12 hours, or 6 hours, the routine.',
        'Do not intubate every patient for the scope. Intubate for ongoing hematemesis, agitation, or encephalopathy when the patient cannot protect the airway.',
      ],
      table: {
        caption: 'Who gets which transfusion threshold',
        headers: ['Patient', 'Transfuse when', 'After transfusion'],
        rows: [
          ['Unstable', 'Volume now. Do not wait for 7 g/dL', 'Crystalloid first. Massive bleeding uses the hospital ratio'],
          ['Stable, no cardiovascular disease', 'Hemoglobin 7 g/dL or lower', 'Aim at 7 to 9 g/dL'],
          ['Stable, cardiovascular disease', 'Hemoglobin 8 g/dL or lower', 'Aim at 10 g/dL or higher'],
          ['Nonvariceal ulcer after hemostasis', 'Not a transfusion rule', 'High-dose proton-pump inhibitor. The order set chooses the schedule'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Hematemesis, coffee-ground emesis, or melena. The defining finding of the emergency is hemodynamic instability or ongoing large-volume blood loss. A stable patient with a single black stool is a different clock.`,
        },
        {
          heading: 'The error',
          body: `Waiting for hemoglobin to fall to 7 g/dL in a hypotensive patient. Giving octreotide for an ordinary ulcer. Delaying endoscopy to finish a reversal infusion. Intubating every patient before the scope. Sending a stable patient with cardiovascular disease home on a target of 7 g/dL.`,
        },
        {
          heading: 'Who to call',
          body: `Call gastroenterology for endoscopy within 24 hours after resuscitation, and call the airway team when hematemesis, agitation, or encephalopathy means the patient cannot protect the airway.`,
        },
      ],
      caseStem:
        'A patient with coronary disease vomits blood once and is now stable, heart rate 90, pressure 120 systolic. Hemoglobin is 7.6 g/dL. Someone orders octreotide and says no transfusion is needed because the hemoglobin is above 7.',
      caseMove:
        'This patient has cardiovascular disease and is stable. The transfusion threshold is 8 g/dL or lower, with a post-transfusion target of 10 g/dL or higher. Do not use the 7 g/dL rule. Do not give octreotide for a nonvariceal bleed. Start the order-set proton-pump inhibitor without delaying endoscopy. Scope within 24 hours after the circulation is stable.',
      questions: [
        {
          prompt:
            'Hematemesis, pressure 78 systolic. Hemoglobin is 9.2 g/dL. What is the first move?',
          choices: [
            'Replace volume with crystalloid now. Do not wait for the hemoglobin to reach 7 g/dL.',
            'Hold all fluid until the hemoglobin is 7 g/dL.',
            'Start octreotide, because every upper bleed is variceal until proven otherwise.',
            'Intubate every patient before any other order.',
          ],
          answer: 'A',
          why: 'Unstable patients get immediate volume replacement with crystalloid. The 7 g/dL threshold is for stable patients without cardiovascular disease. Octreotide is not recommended for nonvariceal bleeding.',
        },
        {
          prompt:
            'A stable patient with no cardiovascular disease has a hemoglobin of 6.4 g/dL. The transfusion plan is:',
          choices: [
            'Transfuse red cells. The threshold is 7 g/dL or lower, and the post-transfusion target is 7 to 9 g/dL.',
            'Transfuse to a hemoglobin above 10 g/dL, because that is the target for every patient.',
            'No transfusion, because the patient is stable.',
            'Plasma only, with no red cells.',
          ],
          answer: 'A',
          why: 'Stable patients without cardiovascular disease use a restrictive strategy: transfuse at 7 g/dL or lower and aim at 7 to 9 g/dL. The 10 g/dL target is for stable patients who have cardiovascular disease.',
        },
        {
          prompt: 'Endoscopy has treated a bleeding ulcer. Which proton-pump inhibitor statement matches the guideline?',
          choices: [
            'High-dose therapy, for example 80 mg intravenously then 8 mg/hour for 72 hours. Twice-daily intravenous or oral high-dose regimens are alternatives. The order set chooses the schedule.',
            'No acid suppression after hemostasis.',
            'Octreotide instead of a proton-pump inhibitor.',
            'A proton-pump inhibitor only if endoscopy is delayed past 72 hours.',
          ],
          answer: 'A',
          why: 'After endoscopic hemostasis, ESGE recommends high-dose proton-pump inhibitor therapy. The infusion example is 80 mg then 8 mg/hour for 72 hours, and twice-daily intravenous or oral high-dose regimens are allowed alternatives.',
        },
      ],
      pearls: [
        'Unstable: crystalloid now. The 7 g/dL rule is for the stable patient without cardiovascular disease.',
        'Cardiovascular disease, and stable: threshold 8 g/dL, target 10 g/dL or higher.',
        'Octreotide is not the nonvariceal drug. Endoscopy within 24 hours after resuscitation.',
      ],
      pitfalls: [
        'Waiting for 7 g/dL while the pressure is low.',
        'Octreotide for an ulcer.',
        'Routine intubation before every endoscopy.',
      ],
      related: [
        { href: '/topics/gi-and-liver/cirrhosis-in-the-icu', label: 'Cirrhosis in the ICU' },
        { href: '/topics/gi-and-liver/lower-gi-bleed', label: 'Lower GI bleed' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  teachingLesson(
    'acute-liver-failure',
    'Acute liver failure',
    'New confusion and a liver coagulopathy, without chronic liver disease. Acetylcysteine if acetaminophen is possible.',
    2,
    {
      bedside:
        'Acute liver failure is an acute abnormality of the liver blood tests in a person without chronic liver disease, a coagulopathy caused by the liver, and a clinically apparent change in consciousness from hepatic encephalopathy. Call a transplant center. If acetaminophen is possible, or the time of ingestion is unknown, start intravenous acetylcysteine. The labeled total is 300 mg/kg over 21 hours: 150 mg/kg in 200 mL of 5 percent dextrose over 60 minutes, then 50 mg/kg in 500 mL over 4 hours, then 100 mg/kg in 1,000 mL over 16 hours. Patients under 40 kg, and patients who cannot take that volume, use the weight-adjusted table on the label. If a known ingestion was more than 8 hours ago, start acetylcysteine immediately.',
      rounds:
        '“No known cirrhosis. INR is rising, she is confused, and the bottle at the bedside is acetaminophen. Transplant center is called. Acetylcysteine is the three-bag regimen, 150 then 50 then 100 mg/kg. I am not waiting on a level drawn at two hours. She is not bleeding, so I am not giving plasma to decorate the INR.”',
      mechanism:
        'The liver fails fast enough that the brain and the clotting factors fail with it. Acetaminophen depletes glutathione. Acetylcysteine restores that pathway. The Acetadote label is the three-bag intravenous schedule, 300 mg/kg over 21 hours. A level drawn less than 4 hours after ingestion can mislead, and treatment that would be delayed beyond 8 hours after a known ingestion should start immediately. The 2017 EASL guideline defines the syndrome as acute liver-test abnormality without chronic liver disease, coagulopathy of liver cause, and hepatic encephalopathy. Cirrhosis with encephalopathy is a different disease and is on the cirrhosis lesson.',
      algorithm: [
        'Name the syndrome: acute liver-test abnormality, no underlying chronic liver disease, coagulopathy from the liver, and hepatic encephalopathy. Cirrhosis is not this diagnosis.',
        'Call a transplant center.',
        'If acetaminophen is possible, or the time of ingestion is unknown or the history is unreliable, start intravenous acetylcysteine.',
        'The labeled schedule for a patient who can take the volume is 150 mg/kg in 200 mL of 5 percent dextrose over 60 minutes, then 50 mg/kg in 500 mL over 4 hours, then 100 mg/kg in 1,000 mL over 16 hours. Under 40 kg, or when fluid must be restricted, use the label’s weight-adjusted table.',
        'If a known ingestion was more than 8 hours ago, start acetylcysteine now. Do not wait on a level drawn less than 4 hours after ingestion.',
        'If the patient is bleeding, plasma is the order set. Do not delay the transplant call or the antidote to treat a number in a patient who is not bleeding.',
      ],
      table: {
        caption: 'Intravenous acetylcysteine, patients who can take the standard volume',
        headers: ['Bag', 'Dose', 'Diluent and time'],
        rows: [
          ['First', '150 mg/kg', '200 mL of 5 percent dextrose over 60 minutes'],
          ['Second', '50 mg/kg', '500 mL of 5 percent dextrose over 4 hours'],
          ['Third', '100 mg/kg', '1,000 mL of 5 percent dextrose over 16 hours'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Confusion, a new coagulopathy, and abnormal liver tests in a person whose liver was not already cirrhotic. The defining finding is hepatic encephalopathy plus a liver coagulopathy without chronic liver disease. Jaundice can be present. A patient with known cirrhosis and confusion is the cirrhosis lesson, not this one.`,
        },
        {
          heading: 'The error',
          body: `Waiting on a four-hour level when the ingestion was already more than eight hours ago. Using the adult bag volumes in a patient under 40 kg. Treating cirrhosis as acute liver failure. Delaying the transplant call to correct a laboratory number in a patient who is not bleeding.`,
        },
        {
          heading: 'Who to call',
          body: `Call the transplant center as soon as the syndrome is named, because the window for transplant is part of the treatment, and call the intensivist if the airway or the brain is failing.`,
        },
      ],
      caseStem:
        'A young adult is confused. There is no history of cirrhosis. The family found an empty acetaminophen bottle. Ingestion was about 10 hours ago. A colleague wants a plasma transfusion for the INR and a level before any antidote. The patient weighs 70 kg and is not bleeding.',
      caseMove:
        'Call the transplant center. Start the three-bag acetylcysteine regimen now, because more than 8 hours have passed. Do not wait on the level. Use 150 mg/kg in 200 mL of 5 percent dextrose over 60 minutes, then 50 mg/kg in 500 mL over 4 hours, then 100 mg/kg in 1,000 mL over 16 hours. Do not give plasma to treat the INR while the patient is not bleeding.',
      questions: [
        {
          prompt: 'Which picture is acute liver failure?',
          choices: [
            'Acute liver-test abnormality, no chronic liver disease, a liver coagulopathy, and hepatic encephalopathy.',
            'Known cirrhosis with confusion and ascites.',
            'An isolated high bilirubin in an awake patient with normal thinking.',
            'Chronic hepatitis with a stable INR and a normal mental status.',
          ],
          answer: 'A',
          why: 'The EASL definition is an acute liver-test abnormality without chronic liver disease, coagulopathy of liver cause, and clinically apparent hepatic encephalopathy. Cirrhosis with encephalopathy is a different syndrome.',
        },
        {
          prompt:
            'Acetaminophen ingestion was 10 hours ago. The patient weighs 70 kg and can take standard volumes. What is the intravenous acetylcysteine schedule?',
          choices: [
            '150 mg/kg in 200 mL of 5 percent dextrose over 60 minutes, then 50 mg/kg in 500 mL over 4 hours, then 100 mg/kg in 1,000 mL over 16 hours. Start now.',
            'Wait for a level, because 10 hours is still early.',
            'A single 150 mg/kg dose and then stop.',
            'The adult bag volumes, even if the patient weighed 30 kg.',
          ],
          answer: 'A',
          why: 'The label is those three bags, 300 mg/kg over 21 hours. If more than 8 hours have passed since a known ingestion, start immediately. Patients under 40 kg use the weight-adjusted table.',
        },
        {
          prompt: 'The INR is high and the patient is not bleeding. What do you do with plasma?',
          choices: [
            'Do not give plasma to treat the number. Do not let that number delay the transplant call or acetylcysteine.',
            'Give plasma until the INR is normal, before any other treatment.',
            'Plasma replaces acetylcysteine.',
            'Plasma is required in every patient with this syndrome, bleeding or not.',
          ],
          answer: 'A',
          why: 'The antidote and the transplant call come first. If the patient is bleeding, plasma is the order set. A nonbleeding patient is not treated by chasing the INR.',
        },
      ],
      pearls: [
        'No chronic liver disease, coagulopathy, and encephalopathy.',
        'Acetylcysteine is three bags, 150 then 50 then 100 mg/kg, when the patient can take those volumes.',
        'More than 8 hours after a known ingestion: start acetylcysteine now.',
      ],
      pitfalls: [
        'Waiting on a late level.',
        'Adult fluid volumes in a patient under 40 kg.',
        'Calling cirrhosis acute liver failure.',
      ],
      related: [
        { href: '/topics/gi-and-liver/cirrhosis-in-the-icu', label: 'Cirrhosis in the ICU' },
        { href: '/topics/toxicology/acetaminophen-and-removal', label: 'Acetaminophen and removal' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  teachingLesson(
    'acute-pancreatitis',
    'Acute pancreatitis',
    'Lactated Ringer solution, reassessed early. No antibiotics for sterile necrosis. ERCP for cholangitis.',
    3,
    {
      bedside:
        'Acute pancreatitis is epigastric pain with the pancreatic enzyme rise or imaging that shows it. Give lactated Ringer solution rather than normal saline, moderately aggressive, and give more if the patient is hypovolemic. Reassess within 6 hours and over the next 24 to 48 hours. A falling BUN is the goal. The hourly rate is the order set, and the heart or the kidney that cannot take fluid sets a lower rate. Do not give prophylactic antibiotics for severe pancreatitis, and do not treat sterile necrosis with antibiotics. If there is cholangitis, arrange ERCP within 24 hours. Without cholangitis, do not do early ERCP in the first 72 hours of biliary pancreatitis.',
      rounds:
        '“Gallstone pancreatitis. No fever, no cholangitis. Lactated Ringer is running. I will reassess the BUN within 6 hours. No antibiotics: the necrosis, if any, is not infected. No ERCP in the first 72 hours without cholangitis. The hourly rate is the order set because the history includes heart failure.”',
      mechanism:
        'Pancreatitis pulls fluid into the retroperitoneum. Early volume matters, and too much volume harms a failing heart or kidney. Lactated Ringer solution is preferred to normal saline. Infection of necrosis is a later event. Antibiotics do not prevent that infection and are used when necrosis is already infected, together with drainage. A stone plus cholangitis is a blocked infected duct and needs ERCP. A stone without cholangitis does not need ERCP in the first 72 hours. Tenner and colleagues, the 2024 ACG guideline, is the source for these choices.',
      algorithm: [
        'Name pancreatitis: epigastric pain plus enzymes or imaging. Look for alcohol, a stone, and a triglyceride or a drug if those are not the story.',
        'Start lactated Ringer solution rather than normal saline. Moderately aggressive volume, plus more if the patient is hypovolemic. The order set sets the hourly rate. Slow down if the heart or the kidney cannot take it.',
        'Reassess volume within 6 hours and through 24 to 48 hours. The goal is a falling BUN. Watch for overload.',
        'Do not give prophylactic antibiotics for severe pancreatitis. Do not give antibiotics for sterile necrosis.',
        'Infected necrosis gets antibiotics that penetrate necrosis, plus drainage when the patient needs it. In a stable patient, delay intervention about 4 weeks so the collection can wall off.',
        'Biliary pancreatitis without cholangitis: medical therapy, not ERCP in the first 72 hours.',
        'Cholangitis: ERCP within 24 hours.',
        'Mild disease: a low-fat solid diet within 24 to 48 hours if the patient tolerates it. Do not keep the patient nil by mouth out of habit.',
      ],
      table: {
        caption: 'What changes the plan',
        headers: ['Finding', 'Action'],
        rows: [
          ['Hypovolemia, early hours', 'Lactated Ringer solution. More fluid if still dry. Reassess by 6 hours. Falling BUN'],
          ['Heart or kidney failure', 'The order set sets a slower rate. Watch for overload'],
          ['Severe disease, sterile necrosis', 'No prophylactic antibiotics'],
          ['Cholangitis', 'ERCP within 24 hours'],
          ['Biliary pancreatitis, no cholangitis', 'No ERCP in the first 72 hours'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Epigastric pain, often after alcohol or a fatty meal, with vomiting. The defining finding of the emergency in the first day is hypovolemia, not a collection. Fever and cholangitis are a different emergency inside the same patient. Necrosis that looks infected comes later.`,
        },
        {
          heading: 'The error',
          body: `Normal saline by habit when lactated Ringer solution is available. A fixed flood in heart failure. Prophylactic antibiotics for severe disease or sterile necrosis. Early ERCP because a stone might be there, without cholangitis. Keeping a mild case nil by mouth for days.`,
        },
        {
          heading: 'Who to call',
          body: `Call gastroenterology for ERCP when cholangitis is present, and call surgery or interventional radiology when infected necrosis needs drainage, because the duct and the collection are not treated by fluid alone.`,
        },
      ],
      caseStem:
        'Gallstone pancreatitis. The patient is tachycardic and dry. Blood cultures are not back. Someone orders normal saline at a high rate “until the pancreas cools,” imipenem because the case might become severe, and ERCP tonight because the ultrasound showed a stone. There is no fever, no jaundice, and no cholangitis. Heart and kidneys are normal.',
      caseMove:
        'Use lactated Ringer solution, moderately aggressive, and reassess the BUN within 6 hours. The order set sets the hourly number. Do not start prophylactic antibiotics. Do not book ERCP in the first 72 hours without cholangitis. A suspected duct stone without cholangitis is screened with MRCP or endoscopic ultrasound before ERCP, not treated by a diagnostic ERCP.',
      questions: [
        {
          prompt: 'Which fluid does the guideline suggest for acute pancreatitis?',
          choices: [
            'Lactated Ringer solution rather than normal saline, moderately aggressive, with more fluid if the patient is hypovolemic.',
            'Normal saline only, because lactate in the fluid worsens pancreatitis.',
            'No intravenous fluid unless the blood pressure is already low.',
            'Albumin as the required first liter.',
          ],
          answer: 'A',
          why: 'The ACG guideline suggests lactated Ringer solution over normal saline and moderately aggressive resuscitation, with additional boluses if there is hypovolemia. The hourly rate is the order set.',
        },
        {
          prompt: 'Severe pancreatitis, necrosis on the scan, no infection. You should:',
          choices: [
            'Not give prophylactic antibiotics.',
            'Start broad antibiotics now so the necrosis does not infect.',
            'Fine-needle aspiration of the necrosis as a routine.',
            'Operate tonight while the collection is still forming.',
          ],
          answer: 'A',
          why: 'The guideline suggests against prophylactic antibiotics in severe pancreatitis and against antibiotics for sterile necrosis. In a stable patient, intervention on necrosis is delayed, preferably about 4 weeks.',
        },
        {
          prompt: 'Biliary pancreatitis with cholangitis. The endoscopy plan is:',
          choices: [
            'ERCP within 24 hours.',
            'No ERCP for 72 hours, because that is the rule for every gallstone pancreatitis.',
            'Diagnostic ERCP tonight even though there is no cholangitis.',
            'Antibiotics only, with no plan to drain the duct.',
          ],
          answer: 'A',
          why: 'Without cholangitis, the suggestion is medical therapy rather than ERCP in the first 72 hours. With cholangitis, the guideline’s key concept is ERCP within 24 hours.',
        },
      ],
      pearls: [
        'Lactated Ringer solution. Reassess by 6 hours. Falling BUN.',
        'No prophylactic antibiotics. No antibiotics for sterile necrosis.',
        'ERCP within 24 hours for cholangitis. Not in the first 72 hours without it.',
      ],
      pitfalls: [
        'Flooding a failing heart.',
        'Antibiotics for severe disease that is not infected.',
        'Early ERCP because a stone might be present.',
      ],
      related: [
        { href: '/topics/gi-and-liver/intra-abdominal-infection', label: 'Intra-abdominal infection' },
        { href: '/topics/fluid-resuscitation', label: 'Fluid resuscitation' },
        { href: '/topics/gi-and-liver/cirrhosis-in-the-icu', label: 'Cirrhosis in the ICU' },
      ],
    },
  ),
  teachingLesson(
    'bowel-ischemia',
    'Bowel ischemia',
    'Pain out of proportion is mesenteric ischemia until CT angiography says otherwise.',
    4,
    {
      bedside:
        'Severe abdominal pain with a soft abdomen is acute mesenteric ischemia until it is disproven. No blood test is accurate enough to prove or exclude dead bowel. An elevated lactate can support the suspicion and does not clear it when the lactate is normal. CT angiography is done as soon as possible. Peritonitis means infarction has likely already happened: operate without waiting for another test. Start broad-spectrum antibiotics early, and give intravenous unfractionated heparin unless it is contraindicated. The antibiotic and the heparin rate are the order set.',
      rounds:
        '“Pain out of proportion, abdomen soft, lactate normal. That lactate does not clear mesenteric ischemia. CT angiography is being done now. Antibiotics are in. Heparin is in unless a contraindication appears. Surgery knows. I am not calling this ileus.”',
      mechanism:
        'The gut can be ischemic while the peritoneal lining has not yet declared infarction, so the exam is quiet and the pain is not. Mucosal injury lets bacteria across early, which is why antibiotics start before the scan is pretty. Lactate rises in many of these patients and also rises from dehydration, so it cannot separate early ischemia from dead bowel. Once peritonitis is present, infarction has usually already occurred and delay costs survival. Bala and colleagues, World Journal of Emergency Surgery 2017, grade the pain statement 1B and CT angiography 1A.',
      algorithm: [
        'Treat severe pain out of proportion to a quiet exam as acute mesenteric ischemia until it is disproven.',
        'Do not use lactate, the white count, or a plain film to clear the diagnosis. An elevated lactate may assist. A normal lactate does not.',
        'CT angiography as soon as possible.',
        'Start broad-spectrum antibiotics early. Start intravenous unfractionated heparin unless it is contraindicated. The order set sets the drug and the rate.',
        'Peritonitis or an abdominal catastrophe: operate promptly. Do not wait on another confirmatory test.',
        'Mesenteric venous thrombosis without peritonitis can be managed without an immediate operation. That decision is the surgeon’s, with anticoagulation.',
        'Do not label the picture ileus.',
      ],
      table: {
        caption: 'What the exam changes',
        headers: ['Finding', 'Meaning', 'Move'],
        rows: [
          ['Pain, soft abdomen', 'Ischemia until disproven', 'CT angiography now. Antibiotics. Heparin unless contraindicated'],
          ['Normal lactate', 'Does not exclude ischemia', 'Do not cancel the scan'],
          ['Peritonitis', 'Infarction has likely occurred', 'Operate without delay'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Sudden severe abdominal pain, sometimes with vomiting, diarrhea, or blood in the stool, and an exam that is quieter than the pain. The defining finding is pain out of proportion to the examination. About 95 percent of patients in the series cited by the guideline had abdominal pain. Peritonitis means the window for saving bowel has usually closed.`,
        },
        {
          heading: 'The error',
          body: `Calling it gastroenteritis or ileus because the abdomen is soft. Sending the patient back because the lactate is normal. Delaying CT angiography for a plain film. Watching peritonitis overnight. Skipping antibiotics because the scan is not back.`,
        },
        {
          heading: 'Who to call',
          body: `Call surgery as soon as the suspicion is real, because peritonitis needs an operation without delay and the scan does not replace that decision.`,
        },
      ],
      caseStem:
        'A patient with atrial fibrillation has sudden severe abdominal pain. The abdomen is soft. Lactate is normal. A plain film is ordered and the working diagnosis is written as ileus. No surgeon has been called.',
      caseMove:
        'This is mesenteric ischemia until CT angiography says otherwise. A normal lactate does not clear it. A plain film does not either. Start broad-spectrum antibiotics and intravenous unfractionated heparin unless there is a contraindication. The order set sets both. Call surgery now. If the exam becomes peritonitis, the operation is not delayed for another test.',
      questions: [
        {
          prompt: 'Severe abdominal pain and a soft abdomen. The working diagnosis is:',
          choices: [
            'Acute mesenteric ischemia until it is disproven.',
            'Ileus, because the abdomen is soft.',
            'Gastroenteritis, if the lactate is normal.',
            'A diagnosis that can wait for tomorrow’s plain film.',
          ],
          answer: 'A',
          why: 'Pain out of proportion to the exam is acute mesenteric ischemia until disproven. That statement is recommendation 1B. A soft abdomen is the early finding, not a reason to call it ileus.',
        },
        {
          prompt: 'The lactate is normal. What does that do to the plan?',
          choices: [
            'Nothing that cancels CT angiography. No laboratory test is accurate enough to exclude ischemic bowel.',
            'It excludes mesenteric ischemia.',
            'It proves the bowel is already dead.',
            'It replaces CT angiography.',
          ],
          answer: 'A',
          why: 'No lab is sufficiently accurate to identify or exclude ischemic or necrotic bowel. An elevated lactate may assist. A normal lactate does not clear the diagnosis. CT angiography is recommendation 1A and should be done as soon as possible.',
        },
        {
          prompt: 'The abdomen is now peritonitic. You should:',
          choices: [
            'Operate promptly. Do not wait on another confirmatory test.',
            'Repeat the lactate in 6 hours and then decide.',
            'Start a clear-liquid diet for ileus.',
            'Anticoagulate and observe peritonitis overnight.',
          ],
          answer: 'A',
          why: 'Prompt laparotomy for overt peritonitis is recommendation 1A. Peritonitis means infarction has likely already occurred.',
        },
      ],
      pearls: [
        'Pain out of proportion is mesenteric ischemia until disproven.',
        'A normal lactate does not cancel CT angiography.',
        'Peritonitis goes to the operating room.',
      ],
      pitfalls: [
        'Ileus as the label for a soft abdomen and severe pain.',
        'A plain film instead of CT angiography.',
        'Antibiotics held until the scan is reported.',
      ],
      related: [
        { href: '/topics/gi-and-liver/intra-abdominal-infection', label: 'Intra-abdominal infection' },
        { href: '/topics/gi-and-liver/abdominal-compartment-syndrome', label: 'Abdominal compartment' },
        { href: '/topics/shock-hemodynamics', label: 'Shock and hemodynamics' },
      ],
    },
  ),
  teachingLesson(
    'lower-gi-bleed',
    'Lower GI bleed',
    'Unstable bleeding is resuscitated with blood. The restrictive threshold is for the stable patient.',
    1,
    {
      bedside:
        'Unstable lower gastrointestinal bleeding is resuscitated with blood, not with crystalloid as the plan, and not by waiting for the hemoglobin to fall on a laboratory slip. A stable patient without ischemia is transfused at a hemoglobin below 7 g/dL. Massive bleeding ignores that number and uses the hospital transfusion ratio. If the patient is unstable on warfarin, give vitamin K 10 mg intravenously and a prothrombin complex concentrate. The concentrate dose follows the INR on the hospital chart. Localize the site after the patient is safe.',
      rounds:
        '“Unstable lower bleed. Blood is going in. Vitamin K 10 mg intravenously is in because the patient is on warfarin and hypotensive, and the concentrate dose is the chart for this INR. The abdomen is soft. Endoscopy and surgery know. We are not using 7 g/dL as the plan while the pressure is low.”',
      mechanism:
        'Blood loss from below is still loss of oxygen-carrying capacity. Crystalloid does not replace red cells, factors, or platelets. A stable patient can wait for localization and can use a restrictive transfusion threshold. An unstable patient needs blood now, because the hemoglobin lags the bleed. Reversing warfarin with vitamin K and a concentrate stops further factor loss. The concentrate dose depends on the INR and the product, which is why the chart sets it.',
      algorithm: [
        'If the patient is unstable, resuscitate with blood. Do not wait for the hemoglobin to catch up. Do not use 7 g/dL as the plan during hemorrhagic shock.',
        'A stable patient without ischemia: transfuse for a hemoglobin below 7 g/dL.',
        'Massive bleeding: use the hospital ratio of red cells, plasma, and platelets, and replace calcium. The ratio is the protocol.',
        'Unstable bleeding on warfarin: vitamin K 10 mg intravenously plus prothrombin complex concentrate. The concentrate dose is the hospital chart for the INR.',
        'Call gastroenterology and surgery to localize the site after resuscitation has started. A soft abdomen is not compartment syndrome.',
      ],
      table: {
        caption: 'Stable and unstable are different plans',
        headers: ['Patient', 'Resuscitation', 'Threshold'],
        rows: [
          ['Unstable', 'Blood now', 'Do not wait for 7 g/dL'],
          ['Stable, no ischemia', 'Restrictive transfusion', 'Hemoglobin below 7 g/dL'],
          ['Warfarin and unstable', 'Vitamin K 10 mg IV plus concentrate', 'Concentrate dose is the INR chart'],
          ['Massive bleeding', 'Hospital product ratio, plus calcium', 'The protocol sets the ratio'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Hematochezia or maroon stool, with or without shock. The defining finding of the emergency is instability: hypotension, a rising heart rate, or ongoing large-volume blood loss. A stable patient with a small amount of blood is a different clock.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Arterial or diverticular bleeding can empty the circulation before the hemoglobin moves. Transfused red cells restore oxygen delivery. Vitamin K restores the liver’s production of factors over hours. The concentrate restores them in minutes.`,
        },
        {
          heading: 'First actions',
          body: `If the patient is unstable, give blood and call the service that can localize the bleed. Do not apply the 7 g/dL threshold during shock. If the patient is stable and not ischemic, transfuse below 7 g/dL. If warfarin is the cause of an unstable bleed, give vitamin K 10 mg intravenously and prothrombin complex concentrate from the INR chart.`,
        },
        {
          heading: 'The error',
          body: `Watching the morning hemoglobin in a hypotensive patient. Using crystalloid as the resuscitation. Applying 7 g/dL during active hemorrhagic shock. Reversing warfarin with vitamin K alone when the patient is unstable.`,
        },
        {
          heading: 'Who to call',
          body: `Call the blood bank, gastroenterology, and surgery, because localization and transfusion have to happen together.`,
        },
      ],
      caseStem:
        'A patient on warfarin is passing large amounts of blood and is hypotensive. The INR is 6. The plan is to watch the hemoglobin and use the stable-patient threshold. The abdomen is soft.',
      caseMove:
        'Give blood now. Give vitamin K 10 mg intravenously and prothrombin complex concentrate using the hospital chart for this INR. Do not use 7 g/dL as the plan while the patient is in shock. A soft abdomen means compartment syndrome is not the second problem.',
      questions: [
        {
          prompt:
            'Hypotensive, passing large amounts of blood. Someone wants to wait for the hemoglobin and apply a 7 g/dL threshold. You should:',
          choices: [
            'Give blood now. The 7 g/dL threshold is for a stable patient, not for hemorrhagic shock.',
            'Give crystalloid until the morning laboratory returns.',
            'Transfuse only if the hemoglobin is already under 7 g/dL on a lagged sample.',
            'Observe, because lower-tract bleeding is never unstable.',
          ],
          answer: 'A',
          why: 'Unstable bleeding is resuscitated with blood. The restrictive threshold applies when the patient is stable and not ischemic.',
        },
        {
          prompt:
            'The bleeding has stopped. The patient is stable, with no ischemia, and the hemoglobin is 6.5 g/dL. The transfusion decision is:',
          choices: [
            'Transfuse. The usual threshold in a stable patient without ischemia is a hemoglobin below 7 g/dL.',
            'Start a massive transfusion protocol.',
            'Give platelets as the only product.',
            'Withhold blood until the hemoglobin is 10 g/dL.',
          ],
          answer: 'A',
          why: 'Seven grams per deciliter is the restrictive threshold for the stable patient. Massive transfusion is a different pathway.',
        },
        {
          prompt: 'Unstable gastrointestinal bleeding on warfarin, INR 6. The reversal is:',
          choices: [
            'Vitamin K 10 mg intravenously plus prothrombin complex concentrate. The concentrate dose is the hospital chart for the INR.',
            'Vitamin K by mouth only, and no blood.',
            'Heparin.',
            'A concentrate dose invented without the INR.',
          ],
          answer: 'A',
          why: 'Serious warfarin bleeding gets intravenous vitamin K and a concentrate. The chart matches the concentrate to the INR. Blood still resuscitates the shock.',
        },
      ],
      pearls: [
        'Say unstable or stable before quoting 7 g/dL.',
        'Vitamin K 10 mg is intravenous for an unstable bleed.',
        'A soft abdomen is not compartment syndrome.',
      ],
      pitfalls: [
        'The stable-patient threshold during hemorrhagic shock.',
        'Crystalloid as the resuscitation fluid.',
        'Vitamin K without a concentrate when the patient is unstable.',
      ],
      related: [
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/fluid-resuscitation/blood-is-the-resuscitation-fluid', label: 'Blood is the resuscitation fluid' },
      ],
    },
  ),
  teachingLesson(
    'cirrhosis-in-the-icu',
    'Cirrhosis in the ICU',
    'Variceal bleeding, infected ascites, and encephalopathy with a trigger. Not acute liver failure.',
    2,
    {
      bedside:
        'Cirrhosis in the ICU is a variceal bleed, infection in ascites, a kidney that is easy to empty or to flood, and encephalopathy with a trigger. It is not acute liver failure, which is encephalopathy and coagulopathy in a liver that was not cirrhotic. For a variceal bleed, give octreotide 50 mcg intravenously as a bolus, then 50 mcg per hour, and ceftriaxone 1 g intravenously daily, plus blood and an airway plan. Tap ascites when infection would change treatment. A neutrophil count in ascites of at least 250 cells/mm³ is spontaneous bacterial peritonitis. Cefotaxime 2 g intravenously every 8 hours is the usual regimen. Do not give a benzodiazepine for encephalopathy. Do not diurese a patient who is empty, and do not flood a patient who is tense.',
      rounds:
        '“Cirrhosis, hematemesis, MAP soft. Octreotide 50 mcg is in, then 50 mcg per hour. Ceftriaxone 1 g is in. Blood is running and the airway is watched. The tense ascites will be tapped. We are not starting a benzodiazepine for the confusion.”',
      mechanism:
        'Portal hypertension feeds varices and ascites. Blood in the gut and infection are the common reasons encephalopathy worsens. A benzodiazepine deepens that confusion. Bacteria in ascites can be present without a rigid abdomen, so the cell count is how the diagnosis is made. Cefotaxime covers the usual organisms. Octreotide lowers portal pressure. Ceftriaxone reduces the bacterial infection that follows a variceal bleed. The cirrhotic kidney falls if the circulation is emptied by diuresis or flooded when the abdomen is already tense.',
      algorithm: [
        'Variceal bleed: two points of access, blood, an airway plan, endoscopy. Octreotide 50 mcg intravenously, then 50 mcg per hour. Ceftriaxone 1 g intravenously daily.',
        'Tap ascites when infection would change treatment. A neutrophil count of at least 250 cells/mm³ is spontaneous bacterial peritonitis. Give cefotaxime 2 g intravenously every 8 hours.',
        'AASLD 2021 practice guidance: albumin 1.5 g/kg on day 1 and 1 g/kg on day 3 for spontaneous bacterial peritonitis. The guidance says that trial dose was arbitrarily determined and has remained the standard recommendation, and it assigns no Class, level of evidence, or GRADE. Greatest benefit is described when urea nitrogen is above 30 mg/dL, creatinine is above 1 mg/dL, or bilirubin is above 5 mg/dL.',
        'Encephalopathy: find the trigger, which is blood, infection, a drug, or constipation. Do not give a benzodiazepine. Lactulose is used, and the order set sets the grams.',
        'Do not diurese an empty patient. Do not give a large crystalloid load to a tense abdomen.',
        'Encephalopathy and coagulopathy without preexisting cirrhosis is acute liver failure, not this illness. Transfer that patient to a transplant center.',
      ],
      table: {
        caption: 'Two drugs for a variceal bleed',
        headers: ['Drug', 'Dose', 'Why'],
        rows: [
          ['Octreotide', '50 mcg IV, then 50 mcg per hour', 'Lowers portal pressure'],
          ['Ceftriaxone', '1 g IV daily', 'Infection after a variceal bleed'],
          ['Cefotaxime', '2 g IV every 8 hours', 'Spontaneous bacterial peritonitis'],
          ['Albumin', '1.5 g/kg day 1, then 1 g/kg day 3', 'High-risk peritonitis'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Known cirrhosis with hematemesis, confusion, tense ascites, or a rising creatinine. The defining finding of a variceal emergency is bleeding with portal hypertension. The defining finding of infected ascites is a neutrophil count of at least 250 cells/mm³, which can occur in a soft abdomen.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Portal pressure ruptures varices and fills the peritoneum. Infection and blood in the gut worsen encephalopathy. A sedative does not remove either trigger. Albumin supports the circulation in high-risk peritonitis while the antibiotic treats the bacteria.`,
        },
        {
          heading: 'First actions',
          body: `For hematemesis, give blood, watch the airway, call endoscopy, start octreotide 50 mcg then 50 mcg per hour, and give ceftriaxone 1 g intravenously daily. Tap tense ascites. If the neutrophil count is at least 250 cells/mm³, give cefotaxime 2 g intravenously every 8 hours, and add albumin 1.5 g/kg on day 1 and 1 g/kg on day 3 when AASLD 2021 describes greatest benefit: creatinine above 1 mg/dL, urea nitrogen above 30 mg/dL, or bilirubin above 5 mg/dL. Do not give a benzodiazepine.`,
        },
        {
          heading: 'The error',
          body: `A standing benzodiazepine for encephalopathy. Diuresis of an empty patient, or a crystalloid flood into a tense abdomen. Skipping the tap because the abdomen is not rigid. Treating cirrhosis as acute liver failure, or the reverse.`,
        },
        {
          heading: 'Who to call',
          body: `Call endoscopy for the bleed, and call a transplant center if the illness is acute liver failure rather than cirrhosis.`,
        },
      ],
      caseStem:
        'A patient with known cirrhosis is confused and vomiting blood. Someone orders a standing benzodiazepine. The abdomen is tense with ascites. No tap has been done. Blood pressure is soft.',
      caseMove:
        'Stop the benzodiazepine. Give blood, octreotide 50 mcg then 50 mcg per hour, and ceftriaxone 1 g intravenously daily. Call endoscopy and watch the airway. Tap the ascites. Do not diurese this patient.',
      questions: [
        {
          prompt:
            'Known cirrhosis, hematemesis, and a soft blood pressure. Which drugs do you start, and at what dose?',
          choices: [
            'Octreotide 50 mcg intravenously, then 50 mcg per hour, and ceftriaxone 1 g intravenously daily, plus blood and an airway plan.',
            'A benzodiazepine infusion as the treatment of confusion.',
            'Octreotide 50 mcg once and no antibiotic.',
            'A large crystalloid bolus and no endoscopy call.',
          ],
          answer: 'A',
          why: 'Variceal bleeding is treated with octreotide at that dose, ceftriaxone 1 g daily, blood, and endoscopy. A benzodiazepine is not the treatment of encephalopathy.',
        },
        {
          prompt:
            'Ascites is tapped because infection would change treatment. The neutrophil count is 400 cells/mm³. The antibiotic is:',
          choices: [
            'Cefotaxime 2 g intravenously every 8 hours. A count of at least 250 cells/mm³ is spontaneous bacterial peritonitis.',
            'No antibiotic, because the abdomen is not rigid.',
            'Vancomycin alone.',
            'A benzodiazepine.',
          ],
          answer: 'A',
          why: 'Spontaneous bacterial peritonitis is a neutrophil count of at least 250 cells/mm³. Cefotaxime 2 g every 8 hours is the usual regimen. The abdomen does not have to be rigid.',
        },
        {
          prompt:
            'Spontaneous bacterial peritonitis, creatinine 1.6 mg/dL, bilirubin 5 mg/dL. What is added to the antibiotic?',
          choices: [
            'Albumin 1.5 g/kg on day 1 and 1 g/kg on day 3. These labs mark high-risk infection.',
            'A standing benzodiazepine.',
            'Furosemide as the only additional drug, in an empty patient.',
            'No albumin at any creatinine.',
          ],
          answer: 'A',
          why: 'AASLD 2021 describes greatest benefit when creatinine is above 1 mg/dL, urea nitrogen is above 30 mg/dL, or bilirubin is above 5 mg/dL. Creatinine 1.6 mg/dL meets that creatinine criterion. The schedule is 1.5 g/kg on day 1 and 1 g/kg on day 3. The guidance assigns no Class or GRADE and says the dose was arbitrarily determined.',
        },
      ],
      pearls: [
        'Confusion gets a trigger list before a sedative.',
        'A neutrophil count of 250 cells/mm³ is the tap result that matters.',
        'Acute liver failure is encephalopathy and coagulopathy without cirrhosis.',
      ],
      pitfalls: [
        'A benzodiazepine as the treatment of encephalopathy.',
        'Diuresis of an empty patient.',
        'Skipping the tap because the abdomen is not peritoneal.',
      ],
      related: [
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
      ],
    },
  ),
  teachingLesson(
    'abdominal-compartment-syndrome',
    'Abdominal compartment',
    'A sustained pressure above 20 mm Hg with new organ failure. Measure through the bladder.',
    3,
    {
      bedside:
        'A tense abdomen with oliguria, rising ventilator pressures, or hypotension is compartment physiology until it is measured. Intra-abdominal hypertension is a sustained pressure at or above 12 mm Hg. Abdominal compartment syndrome is a sustained pressure above 20 mm Hg with new organ failure. Measure through the bladder. WSACS 2013 definition 2 uses a maximal instillation volume of 25 mL of sterile saline. The recommendation to adopt that trans-bladder technique is not graded. Before the operating room, decompress the stomach, stop unnecessary fluid, and treat a rigid abdominal wall. Call surgery if organs are failing and the pressure stays high.',
      rounds:
        '“Tense abdomen, peak pressures up, urine down. Bladder pressure is 24 mm Hg with 25 mL or less in the bladder. That is compartment syndrome, not just hypertension. The stomach is decompressed, fluid is stopped, and surgery is called. No further liter while we wait.”',
      mechanism:
        'Pressure in the abdomen pushes the diaphragm up and compresses the inferior vena cava and the renal veins. Ventilator pressures rise, venous return falls, and urine falls. The bladder transmits that pressure if it is measured with a small instilled volume. A large instillation creates its own pressure and lies. Nasogastric decompression, stopping fluid, and relaxing the abdominal wall sometimes drop the pressure. If organs keep failing above 20 mm Hg, the abdomen has to be opened.',
      algorithm: [
        'Measure when the belly is tense and urine, ventilator pressures, or blood pressure are worsening.',
        'Use the bladder. The maximal instillation volume is 25 mL of sterile saline.',
        'A sustained pressure at or above 12 mm Hg is intra-abdominal hypertension. A sustained pressure above 20 mm Hg with new organ failure is compartment syndrome.',
        'Before the operating room: decompress the stomach, stop unnecessary fluid, and treat a rigid abdominal wall.',
        'Call surgery if organs are failing and the pressure stays above 20 mm Hg. Do not give another liter while waiting.',
      ],
      table: {
        caption: 'What the pressure means',
        headers: ['Pressure', 'Name', 'Action'],
        rows: [
          ['Sustained at or above 12 mm Hg', 'Intra-abdominal hypertension', 'Treat the contributors and remeasure'],
          ['Sustained above 20 mm Hg plus new organ failure', 'Compartment syndrome', 'Decompress, stop fluid, call surgery'],
          ['Measurement', 'Bladder, WSACS definition 2', 'Maximal instillation 25 mL of sterile saline'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A tense abdomen after a large resuscitation, with less urine, higher airway pressures, or a falling blood pressure. The defining finding is a sustained bladder pressure above 20 mm Hg together with that new organ failure.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The abdomen becomes a compartment. Venous return, renal perfusion, and diaphragmatic descent all fall. Organ failure at a pressure above 20 mm Hg is the syndrome. A pressure at or above 12 mm Hg without organ failure is hypertension, and it is watched and treated before it becomes the syndrome.`,
        },
        {
          heading: 'First actions',
          body: `Measure bladder pressure with a maximal instillation of 25 mL of sterile saline. If the pressure is above 20 mm Hg and an organ is newly failing, decompress the stomach, stop unnecessary fluid, treat a rigid wall, and call surgery. Do not add fluid while the abdomen is tense.`,
        },
        {
          heading: 'The error',
          body: `More crystalloid into a tense abdomen. Never measuring because the belly “looks full” rather than measuring it. Instilling a large volume and treating the artifact as the pressure. Opening the abdomen with no surgeon.`,
        },
        {
          heading: 'Who to call',
          body: `Call surgery when the pressure stays above 20 mm Hg and an organ is failing, because decompression is an operation.`,
        },
      ],
      caseStem:
        'After a large resuscitation the abdomen is tense, peak airway pressures are up, and urine has fallen. Nobody has measured a bladder pressure. More fluid is proposed.',
      caseMove:
        'Stop the fluid. Measure bladder pressure with a maximal instillation of 25 mL of sterile saline. A sustained pressure above 20 mm Hg with this organ failure is compartment syndrome. Decompress the stomach and call surgery.',
      questions: [
        {
          prompt:
            'Bladder pressure is 24 mm Hg, urine has fallen, and airway pressures are up. What is the diagnosis, and what is the cutoff?',
          choices: [
            'Abdominal compartment syndrome. It is a sustained pressure above 20 mm Hg with new organ failure.',
            'Normal. Any pressure under 30 mm Hg is ignored.',
            'Intra-abdominal hypertension only, because organ failure does not count.',
            'Ascites, and the treatment is more crystalloid.',
          ],
          answer: 'A',
          why: 'Above 20 mm Hg plus new organ failure is the syndrome. A sustained pressure at or above 12 mm Hg without organ failure is hypertension. More fluid is the wrong next liter.',
        },
        {
          prompt: 'How is the pressure measured?',
          choices: [
            'Through the bladder, with a maximal instillation of 25 mL of sterile saline.',
            'By palpation, recorded as a number.',
            'With 250 mL in the bladder so the number is easier to see.',
            'Only after the abdomen is already open.',
          ],
          answer: 'A',
          why: 'WSACS 2013 definition 2 is intermittent measurement through the bladder with a maximal instillation of 25 mL of sterile saline. The recommendation to adopt that technique is not graded. A larger instillation creates its own pressure.',
        },
        {
          prompt: 'Before the operating room, and while surgery is coming, you should:',
          choices: [
            'Decompress the stomach, stop unnecessary fluid, and treat a rigid abdominal wall. Do not give another liter.',
            'Give a liter of crystalloid to support urine output.',
            'Ignore the ventilator pressures.',
            'Open the abdomen with no surgeon.',
          ],
          answer: 'A',
          why: 'Those measures sometimes lower the pressure. They do not replace surgery when organs are failing and the pressure stays high.',
        },
      ],
      pearls: [
        'Twelve millimeters of mercury is hypertension. Above 20 with organ failure is the syndrome.',
        'Massive resuscitation is when you measure, not when you are surprised.',
        'Say which organ is failing, not only the number.',
      ],
      pitfalls: [
        'More fluid into a tense abdomen.',
        'A large instilled volume treated as the real pressure.',
        'Never measuring because the belly looks full.',
      ],
      related: [
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
        { href: '/topics/fluid-resuscitation', label: 'Fluid Resuscitation' },
        { href: '/topics/respiratory-failure', label: 'Respiratory Failure' },
      ],
    },
  ),
  teachingLesson(
    'feeding-intolerance-and-the-acute-abdomen',
    'Feeding intolerance',
    'A soft quiet belly is ileus. A rigid belly, free air, or pain out of proportion is surgical.',
    4,
    {
      bedside:
        'A soft, quiet belly after an opioid or an operation is ileus, not peritonitis. A rigid abdomen, peritonitis, or free air is a surgical call. Pain out of proportion and a rising lactate are bowel ischemia until a surgeon has weighed in. Hold feeds for obstruction or a gut that must rest, and restart them when that reason ends. A nasogastric tube decompresses the stomach. It is not nutrition.',
      rounds:
        '“Ileus after the opioid. Soft belly, no peritonitis, no free air. Feeds were held for the operation and that reason has ended, so they restart. The nasogastric tube is decompression, not the calorie plan. Lactate and pain out of proportion would be a surgical call.”',
      mechanism:
        'Opioids and a recent laparotomy slow the bowel. That ileus is uncomfortable and quiet, and the abdomen stays soft. Peritonitis and dead bowel declare themselves with rigidity, free air, or pain that exceeds the exam, often with a rising lactate. A nasogastric tube empties the stomach so it does not aspirate. Calories require a feeding tube or a diet, which restart when obstruction, ischemia, and a mandatory rest have ended.',
      algorithm: [
        'A soft, quiet belly after a drug or an operation is ileus until the exam says otherwise.',
        'Peritonitis, a rigid abdomen, or free air: call surgery.',
        'Pain out of proportion and a rising lactate: call surgery for possible bowel ischemia. Do not call that simple ileus.',
        'Hold feeds for obstruction or a gut that must rest. Restart when that reason ends.',
        'Use a nasogastric tube to decompress. Do not count it as nutrition.',
      ],
      table: {
        caption: 'Ileus or an acute abdomen',
        headers: ['Exam', 'Name', 'Action'],
        rows: [
          ['Soft, quiet, on an opioid', 'Ileus', 'Decompress if needed. Restart feeds when the hold reason ends'],
          ['Rigid, peritonitis, or free air', 'Acute abdomen', 'Call surgery'],
          ['Pain out of proportion, rising lactate', 'Possible ischemia', 'Call surgery. Do not call it ileus'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `A patient who is not tolerating feeds, or a belly that is quiet after surgery. The defining finding of ileus is a soft abdomen without peritonitis. The defining finding of the surgical abdomen is rigidity, free air, or pain out of proportion.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Ileus is a motility failure. Ischemia is a perfusion failure. Lactate rises late in dead bowel, so pain out of proportion is the earlier clue. A nasogastric tube does not cross the pylorus as a feeding plan.`,
        },
        {
          heading: 'First actions',
          body: `Examine for peritonitis, rigidity, and free air. If those are present, or if pain is out of proportion and lactate is rising, call surgery and hold feeds. If the belly is soft and the reason for holding feeds has ended, restart them. Decompress a full stomach. Do not list the nasogastric tube as the nutrition order.`,
        },
        {
          heading: 'The error',
          body: `Calling surgery for a soft post-operative ileus. Leaving feeds off after the reason to hold them has ended. Treating ischemic pain as constipation. Counting nasogastric drainage as a diet.`,
        },
        {
          heading: 'Who to call',
          body: `Call surgery for rigidity, free air, or pain out of proportion, because those are ischemia or perforation until proved otherwise.`,
        },
      ],
      caseStem:
        'After a laparotomy the belly is soft and quiet and the patient is on an opioid. Feeds were stopped and never restarted. A nasogastric tube is the only nutrition order. There is no peritonitis and no free air.',
      caseMove:
        'This is ileus. Restart feeds because the reason to hold them, the immediate operation, has ended, if the gut is allowed to be used. The nasogastric tube decompresses. It is not the calorie plan. Do not call surgery for a soft belly.',
      questions: [
        {
          prompt: 'Which belly is the surgical call?',
          choices: [
            'Peritonitis, a rigid abdomen, or free air.',
            'A soft quiet belly on an opioid, with no free air.',
            'A patient who is hungry.',
            'A nasogastric tube that drained 200 mL.',
          ],
          answer: 'A',
          why: 'Rigidity, peritonitis, and free air are the acute abdomen. A soft quiet belly on an opioid is ileus.',
        },
        {
          prompt: 'Pain is out of proportion to a soft exam, and the lactate is rising. You should:',
          choices: [
            'Call surgery for possible bowel ischemia. Do not label this simple ileus.',
            'Start a bowel regimen and reassess in a day.',
            'Advance the diet.',
            'Treat the lactate with crystalloid and no exam.',
          ],
          answer: 'A',
          why: 'Pain out of proportion and a rising lactate are ischemia until a surgeon has weighed in. Ileus does not produce that picture.',
        },
        {
          prompt: 'Feeds were held for an operation. The belly is soft and that reason has ended. The nasogastric tube is still in. You should:',
          choices: [
            'Restart feeds. The nasogastric tube is decompression, not nutrition.',
            'Leave feeds off indefinitely because a tube is in place.',
            'Count nasogastric drainage as the calorie plan.',
            'Call surgery because the belly is soft.',
          ],
          answer: 'A',
          why: 'Feeds restart when the reason for holding them ends. A nasogastric tube empties the stomach. It does not feed the patient.',
        },
      ],
      pearls: [
        'Say ileus or peritonitis. They are not synonyms.',
        'Write the reason feeds are held, and what restarts them.',
        'Opioids slow the gut. They do not create free air.',
      ],
      pitfalls: [
        'Calling surgery for a soft post-operative ileus.',
        'Leaving feeds off after the reason has ended.',
        'Treating ischemia as constipation.',
      ],
      related: [
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
        { href: '/topics/nutrition', label: 'Nutrition' },
        { href: '/topics/gi-and-liver/intra-abdominal-infection', label: 'Intra-abdominal infection' },
      ],
    },
  ),
  teachingLesson(
    'intra-abdominal-infection',
    'Intra-abdominal infection',
    'Antibiotics cover the wait. Drainage is the treatment. Shock is a different clock from a stable abscess.',
    5,
    {
      bedside:
        'Biliary obstruction, an abscess, a leak, and peritonitis keep seeding the blood until they are drained. Antibiotics cover that wait. In shock, the drain or the operation happens now. A stable patient with a contained abscess can be scheduled. When a cephalosporin is the beta-lactam, add metronidazole 500 mg intravenously every 8 hours for anaerobes. Piperacillin-tazobactam or a carbapenem already includes that cover, and the order set sets those milligrams and the infusion time.',
      rounds:
        '“Cholangitis in shock. Ceftriaxone is running and metronidazole 500 mg intravenously is in. The duct is still obstructed. Gastroenterology is coming to drain it now. This is not a stable abscess that can wait until morning.”',
      mechanism:
        'An obstructed infected biliary tree and an undrained abscess are closed spaces. Antibiotics treat the bacteremia and the interval. They do not open the duct or empty the collection. A contained abscess in a patient who is not in shock can be drained on a planned clock. Septic shock cannot. Gut flora includes anaerobes, so a cephalosporin needs metronidazole. A beta-lactam/beta-lactamase inhibitor or a carbapenem already covers them.',
      algorithm: [
        'Name biliary obstruction, abscess, leak, or peritonitis.',
        'Start antibiotics that cover gut flora. If the beta-lactam is a cephalosporin, add metronidazole 500 mg intravenously every 8 hours. If it is piperacillin-tazobactam or a carbapenem, do not stack a second anaerobic drug by habit. The order set sets the beta-lactam milligrams and the infusion time.',
        'In shock, arrange drainage or the operation now.',
        'A stable patient with a contained abscess is a planned procedure.',
        'Call surgery or gastroenterology while the vasopressor is running if the duct or the collection is still closed.',
      ],
      table: {
        caption: 'Cover and drainage',
        headers: ['Situation', 'Antibiotic', 'Clock'],
        rows: [
          ['Cephalosporin chosen', 'Add metronidazole 500 mg IV every 8 hours', 'The beta-lactam dose is the order set'],
          ['Piperacillin-tazobactam or a carbapenem', 'Anaerobes are included', 'Do not add metronidazole by habit'],
          ['Shock and a closed duct or abscess', 'Antibiotics are the bridge', 'Drain now'],
          ['Stable contained abscess', 'Antibiotics if infected', 'A planned drain'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Fever, jaundice, or a tender abdomen, with or without shock. The defining finding is a closed, infected space: an obstructed duct, an abscess, a leak, or peritonitis.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Bacteria cross into the blood from a space that antibiotics reach poorly. Drainage removes the source. Anaerobes are part of gut flora, which is why metronidazole is added to a cephalosporin.`,
        },
        {
          heading: 'First actions',
          body: `Start the antibiotic. Add metronidazole 500 mg intravenously every 8 hours if the beta-lactam is a cephalosporin. Call for drainage now if the patient is in shock. Schedule the drain if the patient is stable and the abscess is contained.`,
        },
        {
          heading: 'The error',
          body: `Antibiotics as the only plan for an obstructed duct. The same emergency clock for every stable abscess. Forgetting anaerobic cover when a cephalosporin is used alone. Adding metronidazole to a drug that already covers anaerobes, out of habit, is a smaller error than missing the drain.`,
        },
        {
          heading: 'Who to call',
          body: `Call surgery or gastroenterology now if the patient is in shock, because that service drains the duct or the abscess.`,
        },
      ],
      caseStem:
        'A patient with cholangitis is hypotensive on norepinephrine. Ceftriaxone was started. No anaerobic drug was added. No one has called the service that can decompress the biliary tree.',
      caseMove:
        'Add metronidazole 500 mg intravenously every 8 hours because ceftriaxone does not cover anaerobes. Call for decompression now. This is the shock clock, not a stable abscess.',
      questions: [
        {
          prompt:
            'Cholangitis, hypotension, norepinephrine running, and ceftriaxone already infusing. The duct is still obstructed. You should:',
          choices: [
            'Add metronidazole 500 mg intravenously every 8 hours and call for drainage now. The antibiotic does not open the duct.',
            'Wait until morning because antibiotics are in.',
            'Add a second cephalosporin and no drainage.',
            'Stop the vasopressor to see the native pressure before any call.',
          ],
          answer: 'A',
          why: 'A cephalosporin needs metronidazole 500 mg every 8 hours for anaerobes. Shock means the duct is drained now. Antibiotics cover the wait.',
        },
        {
          prompt: 'A stable patient has a contained abscess and a normal blood pressure. What changes compared with shock?',
          choices: [
            'The clock. The drain can be planned. Shock is drained now.',
            'Nothing. Both wait until the next day.',
            'The stable patient needs a larger crystalloid bolus and no drain.',
            'Shock never needs a drain.',
          ],
          answer: 'A',
          why: 'Stability is the difference between a scheduled drain and an emergency. Antibiotics still do not empty the collection.',
        },
        {
          prompt: 'Piperacillin-tazobactam is already the chosen drug. What do you not add by habit?',
          choices: [
            'Metronidazole. Piperacillin-tazobactam already covers anaerobes. The order set sets its milligrams.',
            'A surgical consultation if the patient is in shock and the abscess is undrained.',
            'Blood cultures.',
            'A search for the source.',
          ],
          answer: 'A',
          why: 'Metronidazole 500 mg every 8 hours is the partner for a cephalosporin. It is not stacked onto piperacillin-tazobactam or a carbapenem by habit.',
        },
      ],
      pearls: [
        'Say the anatomy: biliary, abscess, leak, or peritonitis.',
        'Name the person who will drain it.',
        'Metronidazole 500 mg every 8 hours is the anaerobic partner for a cephalosporin.',
      ],
      pitfalls: [
        'Antibiotics as the only plan for an obstruction.',
        'The same emergency clock for every abscess.',
        'A cephalosporin with no anaerobic drug.',
      ],
      related: [
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
        { href: '/topics/gi-and-liver/feeding-intolerance-and-the-acute-abdomen', label: 'Feeding intolerance' },
      ],
    },
  ),
]
