import { teachingLesson } from '../teaching-page'

/** Meningitis is the bedside page. The sepsis hub links here and does not repeat it. */
export const neuroLessons = [
  teachingLesson(
    'meningitis-at-the-bedside',
    'Meningitis at the bedside',
    'Antibiotics before the scan when the patient is crashing. Dexamethasone with the first dose if pneumococcus is likely.',
    1,
    {
      bedside:
        'Fever, headache, neck stiffness, and a toxic or confused patient is bacterial meningitis until the cerebrospinal fluid says otherwise. If the puncture will be delayed, draw blood cultures and start antibiotics before the scan. For ages 2 to 50 years, IDSA 2004 Table 4 uses vancomycin plus a third-generation cephalosporin (A-III). Add ampicillin above age 50. Adult ceftriaxone is 4 g a day, divided every 12 to 24 hours (Table 6, A-III). Dexamethasone 0.15 mg/kg every 6 hours for 2 to 4 days, the first dose 10 to 20 minutes before or with the first antibiotic, is recommended for suspected or proven pneumococcal meningitis in adults (A-I).',
      rounds:
        '“Bacterial meningitis until the fluid says otherwise. Blood cultures are drawn. Ceftriaxone 2 g is going in now, with vancomycin from the pharmacy, because the puncture is waiting on the scan. Dexamethasone 0.15 mg/kg is with that first dose. The pupils are equal and the exam is not a herniation exam, so the needle follows. Droplet precautions are up.”',
      mechanism:
        'Bacteria in the subarachnoid space drive cytokines, edema, and vasculitis. That is why a delay in antibiotics costs brain, and why dexamethasone given with the first antibiotic reduced unfavorable outcomes in adults, mostly when the organism was pneumococcus. A lumbar puncture after antibiotics can still show the formula. It is less likely to grow the organism. Imaging is for the patient whose exam says a mass or a pressure gradient, not a clearance test for infection.',
      algorithm: [
        'Treat fever, headache, neck stiffness, and confusion as bacterial meningitis. Draw blood cultures.',
        'If the patient is unstable or the puncture is delayed for imaging, start antibiotics before the scan. Ages 2 to 50: vancomycin plus ceftriaxone or cefotaxime (Table 4, A-III). Older than 50: add ampicillin. Adult ceftriaxone is 4 g a day, every 12 to 24 hours (Table 6, A-III). The pharmacy sets vancomycin to a trough near 15 to 20 mcg/mL (B-III). The 2004 text writes that target as mg/mL.',
        'Give dexamethasone 0.15 mg/kg intravenously every 6 hours for 2 to 4 days, starting 10 to 20 minutes before or with the first antibiotic, when pneumococcal meningitis is suspected or proven (A-I). Continue it only if the Gram stain shows gram-positive diplococci or a culture grows Streptococcus pneumoniae. Do not start it after antibiotics are already in (A-I).',
        'Image before the puncture when Table 2 applies (B-II): an immunocompromised state, prior central-nervous-system disease, a seizure in the past week, papilledema, a depressed level of consciousness, or a focal deficit. A normal scan does not exclude meningitis.',
        'Use droplet precautions for suspected meningococcal disease until 24 hours of effective antibiotics. Call for airway failure or shock in the same hour.',
      ],
      table: {
        caption: 'What happens before the needle',
        headers: ['Patient', 'Antibiotics', 'Dexamethasone', 'Puncture'],
        rows: [
          [
            'Crashing, no herniation signs',
            'Now, before the scan',
            '0.15 mg/kg with the first dose if pneumococcus is likely',
            'As soon as it is safe',
          ],
          [
            'Table 2 features',
            'Now, before the scan',
            'Same, if pneumococcus is likely',
            'After the scan, if the exam allows',
          ],
          [
            'Older than 50',
            'Vancomycin, a third-generation cephalosporin, and ampicillin',
            'Same pneumococcal rule',
            'Does not wait on the extra drug',
          ],
          [
            'Antibiotics already given',
            'Do not delay further doses',
            'Do not start dexamethasone now (A-I)',
            'The formula can still help',
          ],
        ],
      },
      sections: [
        {
          heading: 'Presentation',
          body: `Fever, headache, neck stiffness, and a confused or toxic patient. Shock or an airway that is failing is the same illness, moving faster. A rash raises meningococcus. Encephalitis shares the first hour and then needs the antiviral and the specialist once the bacterial regimen is in.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The subarachnoid space is closed. Inflammation raises pressure, drops cerebral blood flow, and injures hearing and cortex. Dexamethasone is aimed at that inflammation, which is why the first dose has to meet the first antibiotic and why the adult benefit was clearest for pneumococcus.`,
        },
        {
          heading: 'First actions',
          body: `Blood cultures. Then vancomycin plus ceftriaxone, 4 g a day divided every 12 to 24 hours, before a delayed puncture. Add ampicillin above age 50. Dexamethasone 0.15 mg/kg every 6 hours for 2 to 4 days with that first antibiotic when pneumococcus is suspected (A-I). Droplet precautions if meningococcus is possible. Image first only for the Table 2 exam (B-II).`,
        },
        {
          heading: 'The error',
          body: `Waiting on the scan and the needle to start antibiotics in a crashing patient. Starting dexamethasone after the antibiotics are already in. Puncturing a herniation exam. Stopping treatment because the scan is normal.`,
        },
        {
          heading: 'Who to call',
          body: `Call the intensivist for shock or a failing airway. Call infectious diseases when the regimen has to change for a shunt, recent neurosurgery, or a resistant organism. A new pupil and a falling exam is neurosurgery, and the needle waits.`,
        },
      ],
      caseStem:
        'A young adult is febrile, confused, and hypotensive, with a stiff neck. Pupils are equal. The team is arranging a scan and a lumbar puncture. No antibiotic has been given. The room is not isolated.',
      caseMove:
        'Draw blood cultures and start ceftriaxone, 2 g now as the first half of the 4 g daily dose, plus vancomycin from the pharmacy. Give dexamethasone 0.15 mg/kg with that first antibiotic. Put the room on droplet precautions. The puncture follows. The exam does not meet Table 2, so the scan must not hold the drug. Shock still gets norepinephrine to a mean arterial pressure of 65 mm Hg.',
      questions: [
        {
          prompt: 'The patient is in shock and looks like bacterial meningitis. The puncture is not done. What is the antibiotic move?',
          choices: [
            'Blood cultures, then vancomycin plus ceftriaxone now. Adult ceftriaxone is 4 g a day, every 12 to 24 hours (Table 4 and Table 6, A-III). Ages 2 to 50 do not need ampicillin yet.',
            'Wait for the scan, the puncture, and the culture before any drug.',
            'Vancomycin alone.',
            'Ampicillin alone in a 30-year-old.',
          ],
          answer: 'A',
          why: 'The opening algorithm gives the antimicrobial before a delayed puncture. Ages 2 to 50 get vancomycin plus a third-generation cephalosporin. Ampicillin is added above age 50.',
        },
        {
          prompt: 'Suspected pneumococcal meningitis, and the first antibiotic is about to go in. Dexamethasone is:',
          choices: [
            '0.15 mg/kg every 6 hours for 2 to 4 days, the first dose 10 to 20 minutes before or with that antibiotic (A-I).',
            'Started the next morning, after several antibiotic doses.',
            '10 mg once, as in differentiation syndrome.',
            'Held until the culture confirms a virus.',
          ],
          answer: 'A',
          why: 'IDSA recommends that schedule for adults with suspected or proven pneumococcal meningitis. Do not start it after antibiotics are already in. Continue it only if diplococci or pneumococcus are shown.',
        },
        {
          prompt: 'Who needs a head CT before the lumbar puncture?',
          choices: [
            'The Table 2 patient (B-II): immunocompromised, prior central-nervous-system disease, a seizure in the past week, papilledema, a depressed exam, or a focal deficit. Antibiotics still start first.',
            'Every patient, even when the wait delays antibiotics in shock.',
            'Nobody, including a patient with a new dilated pupil.',
            'Only after the patient has recovered.',
          ],
          answer: 'A',
          why: 'Table 2 is the imaging list. A herniation exam is not a puncture. A normal scan does not clear the infection.',
        },
      ],
      pearls: [
        'Droplet precautions for suspected meningococcus stay until 24 hours of effective antibiotics.',
        'A normal scan does not exclude meningitis.',
        'Above age 50, ampicillin covers Listeria. The order set sets those milligrams.',
      ],
      pitfalls: [
        'A scan that delays the first antibiotic in shock.',
        'Dexamethasone started after the antibiotics are already in.',
        'A lumbar puncture during a herniation exam.',
      ],
      related: [
        { href: '/topics/neuro-basics', label: 'Neuro Basics' },
        { href: '/topics/sepsis-and-source-control', label: 'Sepsis' },
        { href: '/topics/neuro-basics/raised-intracranial-pressure', label: 'Raised intracranial pressure' },
      ],
    },
  ),
]
