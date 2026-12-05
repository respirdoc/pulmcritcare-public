import { teachingLesson } from './teaching-page'

export const drivingPressureTranspulmonaryLesson = teachingLesson(
  'driving-pressure-vs-transpulmonary-pressure',
  'Driving pressure and transpulmonary pressure',
  'Driving pressure is the stretch of the respiratory system. Transpulmonary pressure is the stretch of the lung. They come apart when the chest wall takes the pressure, or when the patient is pulling.',
  6.7,
  {
    bedside:
      'On a passive patient, driving pressure is plateau pressure minus total PEEP. That number is lung plus chest wall. Transpulmonary pressure is airway pressure minus esophageal pressure, and that is the lung. Do not raise the tidal volume to push driving pressure under 15. In ARDS the volume and the plateau limit stay the rules on Ventilator management. Outside a trial protocol, the order set sets the PEEP.',
    rounds:
      '“Passive. Plateau 28, total PEEP 12, driving pressure 16. The chest wall is stiff, so I am not calling 16 the lung. I am not raising the tidal volume to get under 15. If we need the split, we place an esophageal balloon. The order set still sets the PEEP.”',
    mechanism:
      'Carteaux, Haudebourg, and Pirracchio (Intensive Care Medicine, 26 January 2026; volume 52, pages 363–366) put driving pressure and transpulmonary pressure side by side. The formulas and the trial results on this page are from the studies named with them. Gattinoni and Pesenti, Intensive Care Medicine 2005, described the aerated ARDS lung as a “baby lung”: normally aerated tissue of about 300 to 500 g, the size of the lung of a 5- to 6-year-old, with compliance that tracks that small volume. The lung is small more than it is stiff. What is dangerous is tidal volume relative to that baby lung, not only tidal volume per kilogram. Amato and colleagues, NEJM 2015, used that idea. Driving pressure, tidal volume divided by respiratory-system compliance, normalizes the breath to the aerated lung that is left.',
    algorithm: [
      'Make the patient passive. A breath the patient is triggering or pulling is not the driving pressure in the Amato analysis.',
      'Hold at end-expiration for total PEEP. Hold at end-inspiration, with flow at zero, for plateau. Driving pressure is plateau minus total PEEP, not minus the PEEP set on the screen.',
      'In ARDS, keep the volume and the plateau limit on Ventilator management. Do not raise tidal volume because driving pressure looks low, and do not treat 15 cm of water as a trial target.',
      'If the chest wall or the abdomen is stiff, part of the airway pressure is not lung pressure. Separating them takes an esophageal balloon. The order set decides whether that balloon is placed.',
      'Do not copy a transpulmonary PEEP table from EPVent or EPVent-2 onto a patient who is not in that protocol. EPVent-2 did not beat an empirical high PEEP–FiO2 table.',
      'Call the intensivist and the respiratory therapist before a balloon or a PEEP change that leaves the order set.',
    ],
    table: {
      caption: 'The two pressures',
      headers: ['Quantity', 'What it is'],
      rows: [
        [
          'Driving pressure',
          'Plateau minus total PEEP. The same number as tidal volume divided by respiratory-system compliance. Lung plus chest wall.',
        ],
        [
          'End-expiratory transpulmonary pressure',
          'Total PEEP minus expiratory esophageal pressure. The pressure holding the lung open at the end of expiration.',
        ],
        [
          'End-inspiratory transpulmonary pressure, measured',
          'Plateau minus inspiratory esophageal pressure.',
        ],
        [
          'End-inspiratory transpulmonary pressure, from elastance',
          'Plateau times lung elastance divided by respiratory-system elastance. Yoshida, 2018: this estimate tracked the nondependent lung.',
        ],
        [
          'Chest-wall share of the breath',
          'The rise in esophageal pressure from end-expiration to end-inspiration. Airway driving pressure is the lung share plus this share.',
        ],
      ],
    },
    sections: [
      {
        heading: 'Driving pressure',
        body: `In a patient who is not actively breathing, driving pressure is plateau pressure minus total PEEP. Amato and colleagues wrote it as tidal volume divided by respiratory-system compliance. Chen and colleagues, Intensive Care Medicine 2022, calculated it the same way and were explicit that the PEEP is total PEEP, from an occlusion, not the set PEEP. If expiratory flow has not returned to zero, total PEEP is higher than the number on the screen, and a driving pressure that subtracts only the set PEEP is too high.

Amato’s analysis used individual data from 3562 patients with ARDS in nine randomized trials, restricted to patients who were not actively breathing. Among the ventilation variables, driving pressure was the one most strongly associated with survival. A 1-standard-deviation higher driving pressure, about 7 cm of water, was associated with higher mortality (relative risk 1.41; 95% CI 1.31 to 1.51). The association remained in patients already on “protective” plateau pressures and tidal volumes (relative risk 1.36; 95% CI 1.17 to 1.58). A change in tidal volume or in PEEP was associated with survival only when that change reduced driving pressure. That is an association from a mediation analysis. It is not a protocol that tells you to aim under 15 cm of water.

Chen and colleagues measured mechanics early after intubation in an observational registry of 385 patients with ARDS, with esophageal pressure in 302, at 6 ml per kilogram of predicted body weight. As continuous variables, airway driving pressure and transpulmonary driving pressure were associated with 60-day mortality after adjustment for age and SOFA, and they performed similarly. When the investigators split the cohort at thresholds they said had been proposed in previous studies, airway driving pressure at or above 15 cm of water, transpulmonary driving pressure at or above 12, and elastance-derived plateau transpulmonary pressure at or above 24 were each associated with a lower 60-day survival probability. Directly measured end-expiratory transpulmonary pressure at or above 0 was associated with better survival in the obese patients, not in the whole cohort. Those splits are observational. They are not an order to raise the tidal volume until the driving pressure falls under 15.

Costa and colleagues, American Journal of Respiratory and Critical Care Medicine 2021, pooled 4549 patients with ARDS from six randomized trials and one observational cohort, during controlled ventilation. Mechanical power was associated with mortality. So were driving pressure and respiratory rate. The impact of driving pressure was four times that of respiratory rate, and a model with only driving pressure and respiratory rate matched the mechanical-power model. In that cohort the mean driving pressure was 15.0 ± 5.8 cm of water. That is a description of the patients, not a target.

Haudebourg and colleagues, Critical Care 2022, did the experiment people are tempted to order. In 51 patients with moderate to severe ARDS, PEEP was left where the attending had set it. Tidal volume was then moved, within 4 to 10 ml per kilogram of predicted body weight, to a driving pressure of 12 to 14 cm of water, and the rate was reset so end-tidal CO2 returned to baseline. It was feasible in all but one patient. Driving pressure was already in that range in 5 of 51 (10%), above it in 9 (18%), and below it in 36 (72%). Median tidal volume rose from 6.1 ml/kg predicted body weight (5.9 to 6.2) to 7.7 (6.2 to 8.7). Rate fell from 29 breaths per minute (26 to 32) to 21 (16 to 28). Mechanical power fell from 31.5 J/min (28 to 35.7) to 28.8 (24.6 to 32.6), a relative decrease of 7% (0 to 16). The authors’ conclusion is that this is a physiologic observation and that clinical benefit has to be tested in a trial. It is not a reason to leave the ARDS volume on Ventilator management.`,
      },
      {
        heading: 'Transpulmonary pressure',
        body: `Transpulmonary pressure is airway pressure minus pleural pressure. At the bedside the pleural stand-in is esophageal pressure. End-expiratory transpulmonary pressure is total PEEP minus expiratory esophageal pressure. End-inspiratory transpulmonary pressure can be measured the same way, plateau minus inspiratory esophageal pressure, or estimated as plateau times the ratio of lung elastance to respiratory-system elastance.

Yoshida and colleagues, American Journal of Respiratory and Critical Care Medicine 2018, compared esophageal pressure with pleural pressure measured directly in lung-injured pigs and in human cadavers. Expiratory and inspiratory transpulmonary pressure from the esophageal balloon tracked the dependent-to-middle lung, next to the esophagus. Inspiratory transpulmonary pressure estimated from the elastance ratio tracked the directly measured nondependent lung, the baby lung that overdistends. One balloon does not give you every region.

The two ends of the breath are different jobs. End-expiratory transpulmonary pressure is about whether dependent lung is still open. End-inspiratory transpulmonary pressure is about how hard the open lung is being stretched. A high chest-wall elastance, as in obesity, abdominal hypertension, or a stiff chest wall, takes a larger share of the airway pressure, so the airway plateau and the airway driving pressure overstate the stress on the lung. A strong inspiratory effort does the opposite. Pleural pressure becomes more negative, so transpulmonary pressure rises even when the airway pressure looks modest. The esophageal-pressure studies on this page were done in patients who were not making an effort: Talmor used heavy sedation or paralysis, and Chen required no triggering and no effort on an end-expiratory occlusion. An airway driving pressure read while the patient is fighting the ventilator is not those numbers.

Chean and colleagues, Critical Care 2025, compared the two PEEP strategies in a randomized crossover of 20 patients with moderate to severe ARDS (PaO2/FiO2 less than 150 mm Hg), 45 minutes each. One arm set PEEP so directly measured end-expiratory transpulmonary pressure was 0 to 10 cm of water on a transpulmonary-pressure/FiO2 table. The other held elastance-derived end-inspiratory transpulmonary pressure between 20 and 22 cm of water. Median PEEP for the group was not different, but the two PEEP values were uncorrelated, and they differed by at least 3 cm of water in 14 of 20 patients (70%). In the 11 patients with body mass index under 30, the inspiratory strategy set a higher PEEP (16 cm of water, 14 to 18.5, versus 10, 7.5 to 15). In the patients with body mass index of 30 or more, the two PEEP values were not different. Gas exchange, hemodynamics, recruited volume, transpulmonary driving pressure, and strain did not differ. Two rational transpulmonary targets do not land on the same PEEP.`,
      },
      {
        heading: 'How the trials used the balloon',
        body: `Talmor and colleagues, NEJM 2008 (EPVent), was a single-center pilot, stopped at 61 patients, with oxygenation as the primary endpoint. Tidal volume was 6 ml per kilogram of predicted body weight. PEEP in the esophageal-pressure arm was set for an end-expiratory transpulmonary pressure of 0 to 10 cm of water on a scale of PaO2 and FiO2, and end-inspiratory transpulmonary pressure was kept under 25 cm of water. The control arm used the ARDSNet PEEP–FiO2 table and a plateau limit under 30. At 72 hours, PaO2/FiO2 was 88 mm Hg higher with esophageal-pressure–guided PEEP (95% CI 78.1 to 98.3). Compliance was better. At 24 hours the PEEP difference was 7.7 cm of water (95% CI 5.5 to 9.9), and mean PEEP in the esophageal arm was 18.7 ± 5.1 cm of water. End-expiratory transpulmonary pressure stayed positive in that arm and negative in the control arm. Unadjusted 28-day mortality was not significantly different (relative risk 0.43; 95% CI 0.17 to 1.07). After adjustment for APACHE II the relative risk was 0.46 (95% CI 0.19 to 1.0). Mortality at 180 days was not significantly different. The authors called for a multicenter trial. This pilot does not set your PEEP.

Beitler and colleagues, JAMA 2019 (EPVent-2), was that trial: 14 hospitals, 200 patients, moderate to severe ARDS (PaO2/FiO2 of 200 mm Hg or less) with onset within 36 hours, all on low tidal volume. Esophageal-pressure–guided PEEP, aimed at a non-negative end-expiratory transpulmonary pressure, was compared with an empirical high PEEP–FiO2 table, not with the lower table used in 2008. The primary ranked composite of death and days free from mechanical ventilation through day 28 was not different. The probability of a more favorable outcome with esophageal-pressure–guided PEEP was 49.6% (95% CI 41.7 to 57.5). At 28 days, 33 of 102 (32.4%) and 30 of 98 (30.6%) had died (risk difference 1.7 percentage points; 95% CI −11.1 to 14.6). Ventilator-free days among survivors were not different. Rescue therapy was less common with the esophageal strategy (4 of 102, 3.9%, versus 12 of 98, 12.2%). The conclusion in the paper is that the findings do not support esophageal-pressure–guided PEEP in place of the empirical high PEEP–FiO2 table.

Sarge and colleagues, American Journal of Respiratory and Critical Care Medicine 2021, reanalyzed all 200 EPVent-2 patients. The analysis was not in the trial’s statistical analysis plan. The effect of esophageal-pressure–guided PEEP on 60-day mortality differed by APACHE II (P = 0.03 for interaction). Below the median APACHE II of 27.5, the hazard ratio was 0.43 (95% CI 0.20 to 0.92). Above the median, the hazard ratio was 1.69 (95% CI 0.93 to 3.05). Independent of group, mortality was lowest when end-expiratory transpulmonary pressure was near 0 cm of water. In that trial’s esophageal arm, end-inspiratory transpulmonary pressure was not to exceed 20 cm of water. The authors call the findings hypothesis-generating. They are not a new protocol.

Grasselli and colleagues, the 2023 ESICM ARDS guidelines, recommend low tidal volume, 4 to 8 ml per kilogram of predicted body weight, rather than larger volumes used to normalize blood gases, to reduce mortality in ARDS not due to COVID-19. The published grade is a strong recommendation based on expert opinion despite lack of statistical significance, with a high level of evidence. The same recommendation applies to ARDS from COVID-19, as a strong recommendation with a moderate level of evidence for indirectness. The guideline’s statement of current practice is a tidal volume of 4 to 8 ml per kilogram of predicted body weight and a plateau pressure under 30 cm of water. Limited driving pressure is listed with the unresolved questions, not as a graded target. On PEEP, the guideline’s account of the mechanics trials includes Pintado (n = 70), PEEP set to the highest compliance, which is the lowest driving pressure, and ART (n = 1010), PEEP set 2 cm of water above the PEEP that achieved the highest compliance. ART’s mechanics arm also used a prolonged high-pressure recruitment maneuver. In the guideline’s summary, mortality was higher in that ART arm (relative risk 1.12; 95% CI 1.00 to 1.26), and pooled mortality for a mechanics-based PEEP strategy versus a PEEP/FiO2 table was not significant (relative risk 0.85; 95% CI 0.57 to 1.29). The guideline says esophageal-pressure–guided PEEP still needs further study.`,
      },
      {
        heading: 'How to measure',
        body: `The patient has to be passive. Chen’s registry used volume control at 6 ml per kilogram of predicted body weight, a constant flow of 50 to 60 L/min, and a 0.3-second end-inspiratory pause, with PEEP left where the clinician had set it. No triggering, and no effort during an end-expiratory occlusion. The end-inspiratory hold, flow at zero, is the plateau. The end-expiratory hold is total PEEP. Driving pressure is the difference.

Talmor passed the esophageal balloon to 60 cm from the incisors to record gastric pressure, then withdrew it to 40 cm. A gastric position was confirmed by a transient pressure rise during gentle abdominal compression and by the change in the tracing. In about one third of patients the balloon could not be passed into the stomach, and esophageal position was then accepted from a cardiac artifact and from the change in transpulmonary pressure during the breath. The head of the bed was at 30 degrees, and the measurement was made under heavy sedation or paralysis. Chen validated the balloon with an occlusion test: the ratio of the change in airway pressure to the change in esophageal pressure had a median of 0.91 (interquartile range 0.84 to 1.00). Balloon volume and which catheter you use belong to the people who place it. The order set sets them.

A number from a fighting patient, a balloon sitting in the stomach, or a driving pressure that subtracts set PEEP while auto-PEEP is present, is the wrong number.`,
      },
      {
        heading: 'The error that injures the patient',
        body: `The error is treating the airway number as the lung, and then changing the ventilator to chase it.

If the chest wall or the abdomen is stiff, plateau and driving pressure include that wall. Dropping PEEP or tidal volume because the airway number looks high can collapse lung that was not the thing being overdistended. In EPVent the control arm, managed to the usual PEEP table, kept end-expiratory transpulmonary pressure negative.

If the patient is pulling, the airway pressure can look safe while pleural pressure is more negative and the transpulmonary pressure is high. Reading a “safe” driving pressure off a patient who is fighting the breath misses that.

The other version of the same error is raising tidal volume to drag driving pressure under 15. Amato did not test that target. Chen’s 15 cm of water is a split in an observational registry, associated with lower survival when the value was at or above 15, not an instruction to add volume. Haudebourg’s study, which did retarget the tidal volume, moved the median volume up, from 6.1 to 7.7 ml per kilogram of predicted body weight. ART’s strategy of chasing the lowest driving pressure, together with a prolonged recruitment maneuver, had higher mortality in the ESICM guideline’s summary. In ARDS the volume and the plateau limit stay the rules on Ventilator management. The order set sets the PEEP when you are not inside one of these protocols.`,
      },
      {
        heading: 'Who to call',
        body: 'Call the intensivist and the respiratory therapist before an esophageal balloon or a PEEP change that leaves the order set, because the balloon number and the PEEP are one decision.',
      },
    ],
    caseStem:
      'A patient with ARDS has a body mass index of 45 and a tense abdomen. The patient is passive. Plateau pressure is 28 cm of water, total PEEP is 10 cm of water, and driving pressure is 18. Someone at the bedside wants to raise the tidal volume, because “driving pressure should be under 15,” and someone else wants to drop the PEEP until the plateau looks lower.',
    caseMove:
      'Neither move follows a trial on this page. Driving pressure of 18 is lung plus a stiff chest wall, so the airway number can overstate the stress on the lung, and it can also hide collapse if end-expiratory transpulmonary pressure is negative. Do not raise the tidal volume to chase 15. Keep the ARDS volume and the plateau limit on Ventilator management. If the split between chest wall and lung will change the PEEP, call for an esophageal balloon rather than copying the EPVent table. Until that measurement is in hand, the order set sets the PEEP.',
    questions: [
      {
        prompt:
          'A passive patient has a plateau pressure of 28 cm of water and a total PEEP of 16 cm of water. Expiratory flow had not returned to zero. What is the driving pressure?',
        choices: [
          '12 cm of water, plateau minus total PEEP.',
          '28 cm of water, the plateau alone.',
          '44 cm of water, plateau plus total PEEP.',
          'Plateau minus the set PEEP, even though auto-PEEP is present.',
        ],
        answer: 'A',
        why: 'Driving pressure is plateau minus total PEEP, which is the same as tidal volume divided by respiratory-system compliance. Subtracting only the set PEEP while auto-PEEP is present makes the driving pressure too high.',
      },
      {
        prompt:
          'The airway plateau is the same in two patients. One has a stiff chest wall from obesity and abdominal hypertension. The other is making a strong inspiratory effort. Which statement matches the physiology on this page?',
        choices: [
          'A stiff chest wall takes more of the airway pressure, so lung stress can be lower than the airway number. A strong effort makes pleural pressure more negative, so transpulmonary pressure can be high while the airway number looks modest.',
          'A stiff chest wall means the lung receives the entire plateau.',
          'Inspiratory effort lowers transpulmonary pressure.',
          'Driving pressure and transpulmonary pressure are the same measurement.',
        ],
        answer: 'A',
        why: 'Driving pressure is lung plus chest wall. Transpulmonary pressure is airway pressure minus pleural pressure. Chest-wall stiffness and inspiratory effort move those two numbers in different directions. The esophageal studies on this page were done without patient effort.',
      },
      {
        prompt:
          'What did EPVent-2 show for esophageal-pressure–guided PEEP compared with an empirical high PEEP–FiO2 table?',
        choices: [
          'No significant difference in the ranked composite of death and days free from mechanical ventilation through day 28. The probability of a more favorable outcome was 49.6%.',
          'A mortality benefit large enough to replace the high PEEP–FiO2 table.',
          'The same control strategy as the 2008 single-center pilot, which used a lower PEEP table.',
          'A protocol whose target was airway driving pressure under 15 cm of water.',
        ],
        answer: 'A',
        why: 'Beitler, JAMA 2019: 200 patients, probability of a more favorable outcome 49.6% (95% CI 41.7 to 57.5). The control arm was an empirical high PEEP–FiO2 table. The trial did not test a driving-pressure target of 15.',
      },
    ],
    pearls: [
      'Driving pressure is plateau minus total PEEP. Transpulmonary pressure is airway pressure minus esophageal pressure.',
      'Amato’s signal was about 7 cm of water, not a target of 15. Chen’s split at 15 cm of water is an observational association.',
      'EPVent improved oxygenation in a 61-patient pilot. EPVent-2 did not beat a high PEEP–FiO2 table.',
    ],
    pitfalls: [
      'Raising tidal volume to push driving pressure under 15.',
      'Reading driving pressure while the patient is fighting the breath.',
      'Subtracting set PEEP when auto-PEEP is present.',
      'Copying a transpulmonary PEEP table onto a patient whose order set already sets the PEEP.',
    ],
    related: [
      {
        href: '/topics/respiratory-failure/ventilation-physiology-and-modes',
        label: 'Physiology and modes',
      },
      {
        href: '/topics/respiratory-failure/ventilator-management',
        label: 'Ventilator management',
      },
      {
        href: '/topics/respiratory-failure/ventilator-waveforms',
        label: 'Ventilator waveforms',
      },
      { href: '/topics/respiratory-failure/ards-management-icu', label: 'ARDS' },
    ],
  },
)
