import { teachingLesson } from '../teaching-page'

export const sepsisLessons = [
  teachingLesson(
    'pneumonia-and-ventilator-associated-pneumonia',
    'Pneumonia',
    'Name where it started. Fever alone is not ventilator-associated pneumonia.',
    1,
    {
      bedside:
        'Community, hospital, and ventilator-associated pneumonia are separated by the history, not by the height of the fever. After intubation, the diagnosis needs a new or worsening infiltrate plus worse gas exchange or secretions. For inpatient severe community pneumonia without risk factors for MRSA or Pseudomonas, IDSA/ATS 2019 recommends a beta-lactam plus a macrolide (strong recommendation, moderate quality of evidence) or a beta-lactam plus a respiratory fluoroquinolone (strong recommendation, low quality of evidence). Recommendation 9.2 says the agents and doses are the same as recommendation 9.1, where ceftriaxone 1 to 2 g daily and azithromycin 500 mg daily are examples, not the only regimen. Hospital and ventilator-associated regimens come from the local antibiogram. The pharmacy sets vancomycin and the antipseudomonal beta-lactam, because levels and kidney function change them.',
      rounds:
        '“Hospital-onset pneumonia. The regimen is the one this hospital uses for that setting. Gas exchange is being supported. We will tap the effusion only if the fluid would change treatment. Fever with an unchanged film is not ventilator-associated pneumonia.”',
      mechanism:
        'The organisms depend on where the patient has been and which tubes have been in place. Community pathogens are covered by a beta-lactam and a macrolide, or by a beta-lactam and a respiratory fluoroquinolone. After several days of hospitalization or ventilation, Pseudomonas and resistant gram-positive organisms enter the list, which is why the antibiogram replaces a single national recipe. A fever with a clear film and unchanged secretions is colonization or another source. An effusion that is infected, or that would change the drug, has to be sampled. Antibiotics do not drain an empyema.',
      algorithm: [
        'Separate community-onset, hospital-onset, and ventilator-associated pneumonia from the history.',
        'For the ventilated patient, require a new or worsening infiltrate plus worse gas exchange or secretions. Do not treat fever alone.',
        'Severe community pneumonia: a beta-lactam plus a macrolide (strong recommendation, moderate quality of evidence), or a beta-lactam plus a respiratory fluoroquinolone (strong recommendation, low quality of evidence). Ceftriaxone 1 to 2 g daily and azithromycin 500 mg daily are examples from recommendation 9.1, not the only regimen.',
        'Hospital and ventilator-associated infection: use the local antibiogram. The pharmacy sets the vancomycin dose and the antipseudomonal beta-lactam, including the infusion time.',
        'Tap or drain an effusion when the fluid would change treatment or the collection is an empyema.',
      ],
      table: {
        caption: 'Which pneumonia',
        headers: ['Setting', 'What has to be true', 'Usual cover'],
        rows: [
          ['Community, severe', 'The story starts outside the hospital', 'Beta-lactam plus macrolide, or beta-lactam plus a respiratory fluoroquinolone'],
          ['Example community pair', 'One regimen inside recommendation 9.1, not the only regimen', 'Ceftriaxone 1 to 2 g IV daily plus azithromycin 500 mg daily'],
          ['Ventilator-associated', 'New infiltrate plus worse gas exchange or secretions', 'The local antibiogram, not fever alone'],
          ['Effusion', 'The fluid would change treatment', 'Tap or drain. A drug does not empty an empyema'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Cough, fever, a new infiltrate, or worse gas exchange. The defining finding for ventilator-associated pneumonia is a new or worsening infiltrate after intubation together with worse gas exchange or secretions. Fever alone is not that finding.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Bacteria reach the alveoli by aspiration or by the tube. The inflammatory fluid shunts blood and drops the oxygen tension. A parapneumonic effusion becomes an empyema when the pleura is infected, and antibiotics do not empty that space.`,
        },
        {
          heading: 'First actions',
          body: `Name the setting. If the patient is in shock, draw cultures without a long delay and start the antibiotic in the same hour. For severe community pneumonia, give a beta-lactam plus a macrolide (strong recommendation, moderate quality of evidence) or a beta-lactam plus a respiratory fluoroquinolone (strong recommendation, low quality of evidence). Ceftriaxone 1 to 2 g daily plus azithromycin 500 mg daily is an example from recommendation 9.1, not the only regimen. For ventilator-associated infection, open the local regimen. Sample an effusion that would change treatment.`,
        },
        {
          heading: 'The error',
          body: `A ventilator-associated regimen for fever with an unchanged film. A national recipe that ignores a local resistant organism. Leaving an empyema on antibiotics alone.`,
        },
        {
          heading: 'Who to call',
          body: `Call the intensivist if gas exchange is failing, and call the procedural service if an effusion needs drainage.`,
        },
      ],
      caseStem:
        'A patient intubated for a drug overdose has a fever on day three. Secretions are unchanged, the film is unchanged, and gas exchange is stable. Someone orders a ventilator-associated regimen because the temperature rose.',
      caseMove:
        'Do not start that regimen for fever alone. Examine for a line, the urine, and another source. If the film and the gas exchange worsen together, then use the local ventilator-associated regimen.',
      questions: [
        {
          prompt:
            'Intubated for three days, new fever, unchanged film, unchanged secretions, stable gas exchange. The antibiotic decision is:',
          choices: [
            'Do not start a ventilator-associated regimen. Fever alone is not the diagnosis.',
            'Start the broadest ventilator regimen because the temperature moved.',
            'Ceftriaxone and azithromycin, labeled as ventilator-associated pneumonia.',
            'No exam, because a fever on a ventilator is always pneumonia.',
          ],
          answer: 'A',
          why: 'Ventilator-associated pneumonia needs a new or worsening infiltrate plus worse gas exchange or secretions. Fever alone is another source until that picture appears.',
        },
        {
          prompt:
            'Severe community-acquired pneumonia, no MRSA or Pseudomonas risk. Which statement matches IDSA/ATS 2019?',
          choices: [
            'A beta-lactam plus a macrolide (strong recommendation, moderate quality of evidence), or a beta-lactam plus a respiratory fluoroquinolone (strong recommendation, low quality of evidence). Ceftriaxone 1 to 2 g daily and azithromycin 500 mg daily are examples, not the only regimen.',
            'Vancomycin alone.',
            'An oral macrolide and a plan to reassess in three days while the patient is in shock.',
            'No antibiotic until the sputum culture returns.',
          ],
          answer: 'A',
          why: 'Recommendation 9.2 gives those two class choices and those grades. It says the agents and doses are the same as 9.1, where ceftriaxone 1 to 2 g daily and azithromycin 500 mg daily are examples.',
        },
        {
          prompt: 'There is a large pleural effusion and the fluid would change treatment. You should:',
          choices: [
            'Tap or drain it. Antibiotics do not empty an empyema.',
            'Ignore the fluid because pneumonia is only in the lung tissue.',
            'Wait until after discharge.',
            'Add a second antibiotic and skip the procedure.',
          ],
          answer: 'A',
          why: 'An effusion is sampled when the result would change treatment, and an empyema is drained. The drug does not replace that.',
        },
      ],
      pearls: [
        'Say community, hospital, or ventilator-associated before the drug name.',
        'A culture without a matching film and gas exchange is not an indication.',
        'The pharmacy sets vancomycin. The level is not a number to invent.',
      ],
      pitfalls: [
        'Fever alone labeled as ventilator-associated pneumonia.',
        'A community pair for a patient who has been ventilated for a week with a local resistant organism.',
        'An undrained empyema.',
      ],
      related: [
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/respiratory-failure', label: 'Respiratory Failure' },
        {
          href: '/topics/respiratory-failure/pneumothorax-and-pleural-effusion',
          label: 'Pneumothorax and pleural effusion',
        },
      ],
    },
  ),
  teachingLesson(
    'urinary-source-and-obstruction',
    'Urinary source',
    'A culture without a matching story is colonization. An obstructed kidney has to be drained.',
    2,
    {
      bedside:
        'Do not call the urine the source because a culture grew and the temperature moved. Asymptomatic bacteriuria is not treated, except in pregnancy and before urologic surgery that crosses mucosa. IDSA 2009: if an indwelling catheter has been in place for more than 2 weeks at the onset of catheter-associated UTI and is still indicated, replace the catheter (A-I). Obtain the culture from the freshly placed catheter (A-II). An obstructed infected kidney is source control: image it and drain it. Antibiotics do not empty a blocked collecting system.',
      rounds:
        '“The bag culture does not match the story. The catheter has been in for three weeks. We are not treating colonization. If the kidney is blocked, urology drains it. The antibiotic milligrams are the order set.”',
      mechanism:
        'A catheter colonizes the bladder. Bacteria in that urine are not an infection until the story matches: fever with a urinary syndrome, or shock with no better source, after a properly collected specimen. Obstruction converts the infection into a closed-space emergency. Antibiotics cannot drain it. Replacing a long-dwelling catheter before the culture reduces the chance that the result is the biofilm rather than the patient.',
      algorithm: [
        'Ask whether the story matches a urinary source. A culture without that story is not the source. Do not treat asymptomatic bacteriuria, except in pregnancy and before urologic mucosal surgery.',
        'If the catheter has been in place for more than 2 weeks at the onset of catheter-associated UTI and is still indicated, replace it (A-I), then culture the new catheter (A-II).',
        'Remove a catheter that has no current indication.',
        'If obstruction is possible, image it and drain it. Call urology for an infected obstructed kidney.',
        'The antibiotic is the local regimen for pyelonephritis or urosepsis. The order set sets the milligrams.',
      ],
      table: {
        caption: 'Urine is not one diagnosis',
        headers: ['Finding', 'What it is', 'Action'],
        rows: [
          ['Positive culture, no syndrome', 'Colonization or asymptomatic bacteriuria', 'Do not treat, with the two exceptions'],
          ['Catheter in more than 2 weeks, still indicated', 'IDSA 2009 recommendation 46', 'Replace it (A-I). Culture the new catheter (A-II)'],
          ['Infected obstructed kidney', 'Closed-space infection', 'Image, drain, call urology'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Fever, flank pain, or shock, with a urinary story. The defining finding of an emergency is obstruction of an infected kidney, not a positive culture from a bag.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Bacteria in a closed renal pelvis seed the blood and cannot be cleared until the pelvis is drained. A catheter biofilm grows organisms that are not invading tissue.`,
        },
        {
          heading: 'First actions',
          body: `Match the culture to the story. Do not treat asymptomatic bacteriuria outside pregnancy and urologic mucosal surgery. If the catheter has been in place for more than 2 weeks at the onset of catheter-associated UTI and is still indicated, replace it (A-I) and culture the new catheter (A-II). Image and drain an obstructed kidney, and call urology. Start the local antibiotic. The order set sets the milligrams.`,
        },
        {
          heading: 'The error',
          body: `Treating a bag culture because the temperature moved. Leaving an obstructed kidney on antibiotics alone. Culturing a catheter that has been in for weeks without replacing it.`,
        },
        {
          heading: 'Who to call',
          body: `Call urology when the kidney is obstructed or an infected stone is the source, because antibiotics do not drain a closed space.`,
        },
      ],
      caseStem:
        'A chronically catheterized patient has a fever and is comfortable, with a soft abdomen and no flank pain. A bag culture is growing an organism. The catheter has been in for three weeks. The plan is a new antibiotic and a liter of fluid.',
      caseMove:
        'This is not septic shock, and the culture may be colonization. Do not treat asymptomatic bacteriuria. Ask whether the catheter is still indicated. If this is catheter-associated UTI, the catheter has been in more than 2 weeks, and it is still indicated, replace it (A-I) and culture the new catheter (A-II).',
      questions: [
        {
          prompt:
            'A comfortable patient has a positive bag culture and no urinary symptoms. Which treatment is correct?',
          choices: [
            'Do not treat. Asymptomatic bacteriuria is treated in pregnancy and before urologic mucosal surgery, not for a bag culture alone.',
            'Start a broad antibiotic because any positive culture is the source.',
            'Give a fluid bolus as the treatment of colonization.',
            'Call urology for immediate drainage of a non-obstructed bladder.',
          ],
          answer: 'A',
          why: 'Colonization is common. The two usual exceptions are pregnancy and urologic surgery that crosses mucosa.',
        },
        {
          prompt:
            'Septic shock and an infected kidney with a blocked ureter. The source-control action is:',
          choices: [
            'Image and drain it, and call urology. Antibiotics do not empty the collecting system.',
            'A longer antibiotic course with the obstruction left in place.',
            'Observation until the creatinine peaks.',
            'Replace the bladder catheter and do nothing else.',
          ],
          answer: 'A',
          why: 'An obstructed infected kidney is a closed space. Drainage is the treatment. The antibiotic covers the interval.',
        },
        {
          prompt:
            'The catheter has been in for three weeks, it must stay, and a culture is needed. You should:',
          choices: [
            'Replace the catheter (A-I), then culture the new one (A-II). Both apply when it has been in more than 2 weeks and is still indicated at the onset of catheter-associated UTI.',
            'Culture the bag and treat whatever grows.',
            'Leave a three-week catheter in place and call the result sterile.',
            'Start antifungal therapy because the catheter is old.',
          ],
          answer: 'A',
          why: 'IDSA 2009 recommendation 46: if the catheter has been in place for more than 2 weeks at the onset of catheter-associated UTI and is still indicated, replace it (A-I). Culture from the freshly placed catheter is A-II.',
        },
      ],
      pearls: [
        'Ask when the catheter went in, and whether today is the day it comes out.',
        'Flank pain, a solitary kidney, or anuria raises obstruction on the list.',
        'A bag specimen is a dirty specimen.',
      ],
      pitfalls: [
        'Treating colonization because the temperature moved.',
        'Leaving an obstructed kidney on antibiotics alone.',
        'Culturing a months-old catheter without replacing it.',
      ],
      related: [
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
        { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis' },
      ],
    },
  ),
  teachingLesson(
    'skin-soft-tissue-and-necrotizing-infection',
    'Necrotizing infection',
    'Pain out of proportion is a surgical emergency. Antibiotics do not replace the operation.',
    3,
    {
      bedside:
        'Pain out of proportion, bullae, crepitus, or a toxic patient is necrotizing infection until a surgeon says otherwise. Mark the border and look again. IDSA 2014 empiric therapy is vancomycin or linezolid plus piperacillin-tazobactam or a carbapenem (strong, low). Penicillin plus clindamycin is for documented group A streptococcal necrotizing fasciitis (strong, low). Adult clindamycin 600 to 900 mg intravenously every 8 hours is the table dose, not a separate graded sentence. Adding clindamycin before the organism is known, for toxin suppression, is common practice. That graded recommendation does not cover the empiric use. The pharmacy sets the vancomycin dose. Antibiotics cover the wait. They do not remove dead tissue. If the neck or the floor of the mouth is involved, the airway is part of the first plan.',
      rounds:
        '“Necrotizing infection until surgery says otherwise. The border is marked. Vancomycin is pharmacy-dosed and piperacillin-tazobactam is running, which is the empiric combination (strong, low). Clindamycin for toxin suppression before the organism is known is common practice, not the graded sentence. The graded clindamycin use is penicillin plus clindamycin after group A streptococcus is documented (strong, low). The operating room is called. The airway is part of the plan because this is in the neck.”',
      mechanism:
        'The infection spreads along fascia faster than the skin findings suggest. Pain that exceeds the visible skin means the tissue underneath is dying. A pen mark shows whether the border moved. Surgery is source control. The graded clindamycin sentence is penicillin plus clindamycin after group A streptococcus is documented, because clindamycin reduces toxin production. Vancomycin or linezolid covers resistant gram-positive organisms. The beta-lactam or carbapenem covers the mixed flora. None of those drugs debride necrotic fascia.',
      algorithm: [
        'Treat pain out of proportion, bullae, crepitus, or a toxic patient as a surgical emergency. Do not wait for imaging if the patient is worsening.',
        'Mark the border and look again.',
        'Give vancomycin or linezolid plus piperacillin-tazobactam or a carbapenem. That empiric combination is strong, low. If group A streptococcus is documented, give penicillin plus clindamycin (strong, low). The adult table dose of clindamycin is 600 to 900 mg intravenously every 8 hours. Empiric clindamycin for toxin suppression is common practice and is not that graded sentence. The pharmacy sets the vancomycin dose.',
        'Call surgery now. A delayed call is a larger operation.',
        'If the neck or the floor of the mouth is involved, plan the airway in the same hour.',
      ],
      table: {
        caption: 'Drugs cover the wait',
        headers: ['Role', 'Drug', 'Dose'],
        rows: [
          ['Resistant gram-positive organisms', 'Vancomycin or linezolid', 'Pharmacy sets vancomycin'],
          ['Mixed gram-negative and anaerobic flora', 'Piperacillin-tazobactam or a carbapenem', 'The order set sets the milligrams and the infusion'],
          ['Documented group A streptococcus', 'Penicillin plus clindamycin (strong, low)', 'Clindamycin 600 to 900 mg IV every 8 hours is the table dose'],
          ['Dead fascia', 'Surgery', 'Not a drug'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Severe pain, a toxic patient, and skin findings that are milder than the pain. Bullae, crepitus, or a border that moves are the visible clues. The defining finding is pain out of proportion, or systemic toxicity, not a small patch of cellulitis that is improving.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Bacteria and toxin spread in the fascial plane. Skin can still look nearly normal while muscle and fascia are dead. The graded use of clindamycin is with penicillin after group A streptococcus is documented. Only excision removes the dead tissue.`,
        },
        {
          heading: 'First actions',
          body: `Call surgery. Mark the border. Start vancomycin or linezolid plus piperacillin-tazobactam or a carbapenem (strong, low). If group A streptococcus is documented, add the graded pair: penicillin plus clindamycin (strong, low), with clindamycin 600 to 900 mg intravenously every 8 hours from the adult table. Empiric clindamycin before that documentation is common practice and is not the graded sentence. Ask the pharmacy for the vancomycin dose. If the infection is in the neck or the floor of the mouth, secure an airway plan before the swelling closes it.`,
        },
        {
          heading: 'The error',
          body: `Oral antibiotics and a look tomorrow. An unmarked border. A complete drug regimen with no surgeon. Forgetting the airway when the neck is the site.`,
        },
        {
          heading: 'Who to call',
          body: `Call surgery immediately, because the operation is source control, and call the airway team if the neck or the floor of the mouth is involved.`,
        },
      ],
      caseStem:
        'A patient has severe pain in the thigh and only a small patch of red skin. They are becoming confused. The plan is oral antibiotics and a reassessment tomorrow. No one has marked the border.',
      caseMove:
        'Call surgery now. Mark the border. Start vancomycin or linezolid plus piperacillin-tazobactam or a carbapenem (strong, low). Penicillin plus clindamycin (strong, low) is for documented group A streptococcus. Empiric clindamycin for toxin suppression is common practice and is not that graded sentence. This cannot wait until tomorrow.',
      questions: [
        {
          prompt:
            'Severe thigh pain, a small red patch, and new confusion. The plan so far is an oral antibiotic and a look tomorrow. You should:',
          choices: [
            'Call surgery now, mark the border, and start intravenous antibiotics. Tomorrow is the wrong clock.',
            'Continue the oral antibiotic because the red patch is small.',
            'Wait for an MRI before any call if the patient is becoming confused.',
            'Give clindamycin tablets as the only treatment.',
          ],
          answer: 'A',
          why: 'Pain out of proportion and systemic toxicity are a surgical emergency. Antibiotics cover the wait. They do not replace the operation.',
        },
        {
          prompt: 'Which regimen matches the first antibiotics, and what does clindamycin do?',
          choices: [
            'Empiric therapy is vancomycin or linezolid plus piperacillin-tazobactam or a carbapenem (strong, low). Penicillin plus clindamycin is for documented group A streptococcus (strong, low). Clindamycin 600 to 900 mg intravenously every 8 hours is the table dose. Empiric toxin-suppression clindamycin is common practice and is not that graded sentence.',
            'Clindamycin 300 mg by mouth once, and no surgeon.',
            'Vancomycin alone, with no beta-lactam and no clindamycin.',
            'A macrolide for community pneumonia.',
          ],
          answer: 'A',
          why: 'IDSA 2014 grades the empiric broad combination and, separately, penicillin plus clindamycin after group A streptococcus is documented. Both are strong, low. The 600 to 900 mg table dose is not its own graded sentence. Empiric clindamycin for toxin suppression is common practice outside that graded sentence. Surgery is still required.',
        },
        {
          prompt: 'The infection is in the floor of the mouth. What else is part of the first hour?',
          choices: [
            'An airway plan, because swelling can close the airway, plus the surgical call.',
            'A skin marker only.',
            'A diet advance.',
            'Discharge on oral therapy once clindamycin is ordered.',
          ],
          answer: 'A',
          why: 'Neck and floor-of-mouth infection threatens the airway while the surgeon is coming.',
        },
      ],
      pearls: [
        'Mark the border. Memory is a poor ruler.',
        'A nearly normal skin edge does not cancel pain out of proportion.',
        'Say operating room in the first call.',
      ],
      pitfalls: [
        'Waiting overnight on a toxic patient.',
        'An unmarked border.',
        'A full antibiotic recipe and no surgeon.',
      ],
      related: [
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/airway-management', label: 'Airway Management' },
      ],
    },
  ),
  teachingLesson(
    'antibiotic-time-out',
    'Antibiotic time-out',
    'Typically at 48 hours, name the day, the source, the culture, and the end date.',
    5,
    {
      bedside:
        'The CDC Core Elements describe an antibiotic time-out, typically 48 hours after the antibiotic is started. That document assigns no GRADE strength. Say the day number, the source, the culture result, and an end date. Narrow when the cultures allow a narrower drug. Stop the drug when the syndrome was not infection. A falling white count is not a reason to keep a drug that has no job.',
      rounds:
        '“Day three. Pulmonary source was the question, and the film never showed an infiltrate. Cultures are negative and the patient is well. We are stopping the drug and writing that the course is finished. A falling white count does not keep it on the list.”',
      mechanism:
        'Empiric therapy is a bridge until the lab and the course of illness say what is true. Continued broad therapy after that information arrives selects resistant organisms and causes drug toxicity. The leukocyte count falls for many reasons and does not prove the current drug is still indicated. An unwritten stop is restarted by the next shift.',
      algorithm: [
        'Typically at 48 hours, state the day number, the source, the culture results, and the planned end date.',
        'Narrow when the cultures allow a narrower drug.',
        'Stop the drug when the syndrome was not infection.',
        'Do not continue a drug only because the white count is falling.',
        'Write the decision so the next shift does not restart a finished course.',
      ],
      table: {
        caption: 'The time-out',
        headers: ['What you say', 'If the answer is', 'Order'],
        rows: [
          ['Day number', 'typically 48 hours of empiric therapy', 'Reassess now'],
          ['Culture', 'A narrower drug covers the organism', 'Narrow'],
          ['Syndrome', 'There was no infection', 'Stop, and write that'],
          ['White count', 'Falling, and there is still no source', 'Not an indication to continue'],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `An antibiotic that was started for a possible infection and is still running after two or three days. The defining finding of a completed course is a syndrome that was not infection, or a culture that allows a narrower drug.`,
        },
        {
          heading: 'Pathophysiology',
          body: `Broad therapy suppresses normal flora and selects resistant organisms. Once the pathogen is known, the extra drugs add harm without adding cover.`,
        },
        {
          heading: 'First actions',
          body: `Typically at 48 hours, say the day, the source, the culture, and the end date. Narrow if a narrower drug covers the organism. Stop the drug if there was no infection. Write the stop so it is not restarted tonight.`,
        },
        {
          heading: 'The error',
          body: `Continuing a broad drug because the white count is drifting down. A verbal stop that is not in the chart. Renewing the same regimen every morning with no end date.`,
        },
        {
          heading: 'Who to call',
          body: `Call the stewardship or infectious-diseases clinician when the culture is difficult or the patient is worse as the drug is stopped, because the source may be wrong.`,
        },
      ],
      caseStem:
        'A broad antibiotic was started for possible pneumonia. The film never showed an infiltrate, cultures are negative, and the patient is well. It is day four. The white count is drifting down. The drug is still on the morning list with no end date.',
      caseMove:
        'Stop it. The syndrome was not pneumonia. The reassessment was due typically at 48 hours. Write that the course is finished. A falling white count is not a reason to continue.',
      questions: [
        {
          prompt:
            'Day four of a broad antibiotic. No infiltrate, negative cultures, and the patient is well. The white count is falling. You should:',
          choices: [
            'Stop the drug and write that the course is finished. A falling white count is not an indication.',
            'Continue until discharge because the white count is falling.',
            'Add a second broad antibiotic.',
            'Ignore the day number.',
          ],
          answer: 'A',
          why: 'The syndrome was not infection. The CDC Core Elements describe a time-out typically at 48 hours and assign no GRADE strength. The leukocyte count does not keep a drug that has no job.',
        },
        {
          prompt: 'Cultures grow an organism that a narrower drug covers. The order is:',
          choices: [
            'Narrow, and write the end date.',
            'Add a second broad drug.',
            'Continue every empiric agent because the patient is in the ICU.',
            'Stop the drug that matches the culture and keep the others.',
          ],
          answer: 'A',
          why: 'The culture exists so the regimen can narrow. The end date is part of the order.',
        },
        {
          prompt: 'When is the empiric regimen reassessed?',
          choices: [
            'Typically at 48 hours, with the day number, the source, the culture, and an end date.',
            'Only on the day of discharge.',
            'Every six hours by adding a drug.',
            'Never, once the first dose is in.',
          ],
          answer: 'A',
          why: 'Forty-eight to 72 hours is the stewardship window. The four statements make the indication visible.',
        },
      ],
      pearls: [
        'An end date is an order.',
        'Write “not infection” when that is the conclusion.',
        'Prophylaxis and treatment are different indications.',
      ],
      pitfalls: [
        'Continuing broad therapy after cultures have answered.',
        'A falling white count used as the indication.',
        'A verbal stop that is not in the chart.',
      ],
      related: [
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/icu-fundamentals/daily-icu-checklist', label: 'Daily checklist' },
        { href: '/topics/prophylaxis-and-bundles', label: 'Prophylaxis' },
      ],
    },
  ),
]
