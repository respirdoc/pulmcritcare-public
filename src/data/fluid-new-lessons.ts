import { teachingLesson } from './teaching-page'

export const fluidNewLessons = [
  teachingLesson(
    'maintenance-fluid',
    'Maintenance fluid',
    'A standing infusion replaces a loss you can name. Eating and a steady circulation mean it has no job.',
    11,
    {
      bedside:
        'Maintenance fluid replaces a named loss. If the patient is eating or being fed and the circulation is steady, stop the standing infusion. Free water treats a water deficit. It does not treat hypotension.',
      rounds:
        '“Eating, intravascularly steady, no ongoing loss. The standing crystalloid is stopped. If we restart an infusion, we will name the loss it replaces. Free water is not the treatment for a low blood pressure.”',
      mechanism:
        'An isotonic crystalloid distributes through the extracellular fluid. Most of a liter is interstitial, which is why a drip labeled maintenance becomes edema by the afternoon. The patient who is drinking or being fed is already receiving water and salt. An infusion on top of that replaces nothing. Free water changes the sodium and total body water. It is not a vasopressor and it is not a bolus for blood pressure. Early sepsis-induced hypoperfusion may still need volume. After shock has turned, the same infusion undoes de-resuscitation.',
      algorithm: [
        'Ask whether the patient is eating or being fed, and whether the circulation is steady. If both are true, stop the standing infusion.',
        'If you continue an infusion, name the loss it replaces: gastric losses, a water deficit, or a reason you can say in one sentence. The order set sets the replacement rate.',
        'Stop it again on the [daily checklist](/topics/icu-fundamentals/daily-icu-checklist). A reason that ended yesterday is not a reason today.',
        'Do not use free water as a bolus for blood pressure. A low pressure is a perfusion problem.',
        'Keep the direction consistent with [resuscitation and de-resuscitation](/topics/fluid-resuscitation/resuscitation-and-deresuscitation).',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `The patient is eating breakfast. A crystalloid is still running. The legs are swelling. The blood pressure is adequate. The order says “maintenance.”`,
        },
        {
          heading: 'Pathophysiology',
          body: `Feeds and oral intake already supply water and salt. A continuous isotonic infusion adds extracellular fluid on top of that intake. Interstitial fluid is where most of that liter goes. A water deficit is a sodium problem, not a blood-pressure problem.`,
        },
        {
          heading: 'First actions',
          body: `Stop the infusion when there is no named loss and the circulation is steady. If a loss is real, say what it is and use the rate on the order set.`,
        },
        {
          heading: 'The error',
          body: `“Maintenance” as a reason. Free water for hypotension. Leaving the drip running after shock has turned and the lungs are wet.`,
        },
        {
          heading: 'Who to call',
          body: `If the legs are swelling and the oxygen is worse, stop the salt water and examine the lungs. A diuretic, if perfusion allows it, uses the dose on the order set. A high sodium is an electrolytes question, not a reason to keep saline for blood pressure.`,
        },
      ],
      caseStem:
        'A patient who has been eating breakfast for two days is still receiving a continuous crystalloid. The legs are swelling. The blood pressure is adequate. The order is labeled “maintenance.”',
      caseMove:
        'Stop it. There is no loss being replaced. If the sodium is high, that is a free-water question, not a reason to keep a salt infusion for blood pressure. Edema with an empty circulation is the subject of hypovolemia plus edema.',
      questions: [
        {
          prompt: 'When does a standing infusion have no job?',
          choices: [
            'The patient is eating or being fed, and the circulation is steady.',
            'The patient is in uncontrolled shock and will tolerate volume.',
            'The patient is losing gastric fluid you intend to replace.',
            'The patient has a named water deficit and cannot drink.',
          ],
          answer: 'A',
          why: 'Maintenance replaces a loss. Eating and a steady circulation mean there is nothing to replace.',
        },
        {
          prompt: 'Free water is an appropriate order for what?',
          choices: [
            'A water deficit, by the route that is safe.',
            'Hypotension.',
            'A sepsis label in the first hour.',
            'A low urine output after shock has resolved.',
          ],
          answer: 'A',
          why: 'Free water changes sodium and total body water. It is not a vasopressor and it is not a bolus for blood pressure.',
        },
        {
          prompt: 'When do you stop or restart the infusion?',
          choices: [
            'On the daily checklist, and whenever the phase of illness changes.',
            'Never, once it is ordered.',
            'Only at discharge.',
            'When the bag is empty, by hanging another automatically.',
          ],
          answer: 'A',
          why: 'An infusion without a daily indication runs until it causes edema. The order set sets the rate if a named loss remains.',
        },
      ],
      pearls: [
        'Say the sentence: “This infusion is replacing ___.” If the blank is empty, stop it.',
        'Feeds already contain water. Count them before you add an intravenous liter.',
        'Edema that appeared after the infusion started is the infusion until you prove otherwise.',
      ],
      pitfalls: [
        '“Maintenance” as a reason.',
        'Free water for a low blood pressure.',
        'Continuing the drip through de-resuscitation.',
      ],
      related: [
        { href: '/topics/fluid-resuscitation/resuscitation-and-deresuscitation', label: 'Resuscitation and de-resuscitation' },
        { href: '/topics/icu-fundamentals/daily-icu-checklist', label: 'Daily checklist' },
        { href: '/topics/fluid-resuscitation/body-water', label: 'Body water' },
      ],
    },
  ),
  teachingLesson(
    'blood-is-the-resuscitation-fluid',
    'Blood is the resuscitation fluid',
    'Hemorrhagic shock is replaced with blood. A stable anemia is a different decision.',
    12,
    {
      bedside:
        'Hemorrhagic shock is replaced with blood. Crystalloid does not carry oxygen and does not clot. A patient who is stable and anemic is not in hemorrhagic shock. That transfusion decision is on the bleeding page.',
      rounds:
        '“Hemorrhagic shock from a gastrointestinal bleed. Blood is going in. We are not doing a crystalloid challenge. The order set sets the product ratio, the calcium replacement, and the temperature target. Source control is endoscopy.”',
      mechanism:
        'Hemorrhage loses red cells, clotting factors, and platelets together. Crystalloid dilutes what remains and does not restore oxygen-carrying capacity. A patient who is stable and anemic is transfused, or not, on the bleeding page. In massive bleeding, the citrate preservative in blood products binds calcium, and a cold patient does not clot. The product ratio, the calcium replacement, and the temperature target are the order set.',
      algorithm: [
        'Decide if this is hemorrhagic shock or a stable anemia. Shock gets blood. The stable patient uses [Bleeding and Clots](/topics/bleeding-clots-and-reversal).',
        'Do not run a crystalloid challenge as the resuscitation.',
        'In massive bleeding, follow calcium and temperature on the order set. Do not invent a replacement schedule.',
        'Name the source control: gastrointestinal, surgical, or a line. [GI and Liver](/topics/gi-and-liver) and [ICU Procedures](/topics/icu-procedures) are where those happen.',
        'The product ratio is the order set. Do not invent one.',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Cold, hypotensive, and tachycardic, with blood in the bed, the emesis basin, or the drain. The blood bank has not been called.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The patient lost whole blood. Salt water expands the extracellular fluid and dilutes the red cells and the clotting factors that are left. Calcium falls as products are given. Clotting fails as the patient cools.`,
        },
        {
          heading: 'First actions',
          body: `Call for blood and stop treating the hypotension as a fluid-responsiveness experiment. Open the massive-transfusion order set for the product ratio, calcium, and temperature.`,
        },
        {
          heading: 'The error',
          body: `A liter of crystalloid “while we see if they respond.” An invented product ratio. Using a stable-anemia threshold while the patient is still bleeding.`,
        },
        {
          heading: 'Who to call',
          body: `Call surgery or endoscopy and the blood bank now. Source control is part of the resuscitation. A line that is the source comes out only after access that is not bleeding is in place.`,
        },
      ],
      caseStem:
        'A patient with hematemesis is cold, hypotensive, and tachycardic. The first order is a liter of crystalloid “while we see if they respond,” and the blood bank has not been called.',
      caseMove:
        'Call for blood and stop the crystalloid challenge. Endoscopy is the source control. The order set sets the product ratio, the calcium replacement, and the temperature target. A stable patient with a low hemoglobin tomorrow is a different decision on the bleeding page.',
      questions: [
        {
          prompt: 'What is the resuscitation fluid in hemorrhagic shock?',
          choices: [
            'Blood. Not a crystalloid challenge.',
            'A standing maintenance infusion.',
            'Free water.',
            'Albumin, because it stays in the plasma.',
          ],
          answer: 'A',
          why: 'The patient lost blood. Crystalloid dilutes what remains and does not carry oxygen.',
        },
        {
          prompt: 'The bleeding has stopped. Tomorrow the patient is warm, normotensive, and anemic. What changes?',
          choices: [
            'This is no longer hemorrhagic shock. Do not repeat the blood-now order only because the hemoglobin is low.',
            'Give a liter of crystalloid to see if they respond.',
            'Activate massive transfusion because the hemoglobin is low.',
            'A low hemoglobin restarts the hemorrhagic-shock resuscitation.',
          ],
          answer: 'A',
          why: 'Stability changes the indication. Hemorrhagic shock gets blood now. A stable anemia is a different decision.',
        },
        {
          prompt: 'Who sets the product ratio, the calcium replacement, and the temperature target?',
          choices: [
            'The order set.',
            'A ratio invented at the bedside.',
            'A standing maintenance infusion.',
            'They do not matter once the first unit is in.',
          ],
          answer: 'A',
          why: 'Citrate binds calcium, and a cold patient does not clot. The order set sets the product ratio, the calcium replacement, and the temperature target.',
        },
      ],
      pearls: [
        'Say “hemorrhagic shock” if that is what it is. The words stop the crystalloid reflex.',
        'Source control is part of the resuscitation. Blood without a plan to stop the bleeding is a delay.',
        'A line that is the source comes out only after you have access that is not bleeding.',
      ],
      pitfalls: [
        'A liter of crystalloid as the test of hemorrhagic shock.',
        'Using a stable-anemia threshold while the patient is still bleeding.',
        'An invented product ratio.',
      ],
      related: [
        { href: '/topics/bleeding-clots-and-reversal', label: 'Bleeding and Clots' },
        { href: '/topics/gi-and-liver', label: 'GI and Liver' },
        { href: '/topics/fluid-resuscitation/crystalloid-and-albumin', label: 'Crystalloid and albumin' },
      ],
    },
  ),
  teachingLesson(
    'taking-fluid-off',
    'Taking fluid off',
    'Remove fluid after shock has turned, and stop if perfusion falls.',
    13,
    {
      bedside:
        'Take fluid off when shock has resolved, the patient is congested, and the blood pressure can tolerate removal. A low urine output from congestion is the reason you are removing fluid, not a reason to give some back.',
      rounds:
        '“Shock is over, lungs are wet, pressure is adequate. We are diuresing. The order set sets the diuretic dose. If the kidney does not respond, ultrafiltration is the AKI conversation. We stop if the skin, the pressure, or the mentation falls.”',
      mechanism:
        'Fluid given during resuscitation leaves the plasma and stays in the tissues after shock has ended. That congestion impairs the lungs and the right heart. Removal is safe only when the circulation can spare the volume. A kidney that answers a diuretic is the first tool. A kidney that does not answer is a reason to talk about ultrafiltration. The indications for dialysis stay on the AKI page. The order set sets the diuretic dose and any ultrafiltration start rule. Oxygen, blood pressure, and urine tell you whether the removal is tolerated. Oliguria from a congested kidney is not hypovolemia.',
      algorithm: [
        'Confirm the patient is ready: shock resolved, congested, and a pressure that can tolerate removal.',
        'Give a diuretic if the kidney can respond. The order set sets the dose. If the kidney does not respond, talk about ultrafiltration. Dialysis indications are on [AKI and Electrolytes](/topics/aki-and-electrolytes).',
        'Follow oxygen, blood pressure, and urine. Stop if perfusion falls.',
        'Do not give a bolus because the urine output is low, once congestion is real.',
        '“Congested” has to be an exam. Use [volume status and VExUS](/topics/shock-hemodynamics/volume-status-vexus).',
      ],
      sections: [
        {
          heading: 'Presentation',
          body: `Yesterday’s septic shock is off vasopressors. The patient is hypoxemic, the legs are edematous, and urine output is poor.`,
        },
        {
          heading: 'Pathophysiology',
          body: `The liters given while the patient was in shock are now interstitial. A congested kidney makes little urine. Adding another liter recreates the edema. Removing volume is tolerated only while perfusion holds.`,
        },
        {
          heading: 'First actions',
          body: `Examine for congestion, then remove fluid if the blood pressure can tolerate it. The order set sets the diuretic dose.`,
        },
        {
          heading: 'The error',
          body: `A fluid bolus for the oliguria that congestion caused. Diuresing a patient who is still mottled and hypotensive. Continuing removal after the skin and the pressure have turned.`,
        },
        {
          heading: 'Who to call',
          body: `Stop the diuretic and call if the pressure falls, the lactate rises again, or the kidneys stop. If the kidney will not respond, the indications for dialysis are on the AKI page. The order set sets any ultrafiltration start rule.`,
        },
      ],
      caseStem:
        'Yesterday’s septic shock is off vasopressors. The patient is hypoxemic, the legs are edematous, and urine output is poor. The proposed order is a fluid bolus for the urine output.',
      caseMove:
        'Do not give the bolus. Examine for congestion, then remove fluid and watch perfusion. The order set sets the diuretic dose. If the kidney will not respond, the AKI page owns renal replacement. Direction of fluid is also on resuscitation and de-resuscitation.',
      questions: [
        {
          prompt: 'Who is ready to have fluid removed?',
          choices: [
            'Shock has resolved, the patient is congested, and the blood pressure can tolerate removal.',
            'Anyone with a low urine output, including a patient still in shock.',
            'A patient who is intravascularly empty and edematous, before congestion is examined.',
            'A patient whose lactate is still rising and whose skin is mottled.',
          ],
          answer: 'A',
          why: 'Removal is for congestion after the circulation has recovered. Ongoing shock is the wrong phase.',
        },
        {
          prompt: 'The kidney does not answer a diuretic. What conversation comes next?',
          choices: [
            'Ultrafiltration. The order set sets the start rule.',
            'A crystalloid bolus.',
            'Calling the urine “prerenal” without examining for congestion.',
            'A higher maintenance infusion.',
          ],
          answer: 'A',
          why: 'A kidney that will not diurese cannot be the tool. More salt water recreates the edema. The order set sets the diuretic dose and any ultrafiltration start rule.',
        },
        {
          prompt: 'Urine output falls while you are removing fluid and the patient becomes cool and hypotensive. What do you do?',
          choices: [
            'Stop the removal. Perfusion fell.',
            'Double the diuretic.',
            'Ignore the pressure because the lungs are the only goal.',
            'Start free water.',
          ],
          answer: 'A',
          why: 'The stop rule is perfusion. A dry number is not worth a new shock.',
        },
      ],
      pearls: [
        'Congestion is an exam. VExUS and the lung exam are how you earn the word.',
        'Say the phase: resuscitation is over, de-resuscitation has started.',
        'A bolus for oliguria in a wet patient recreates the problem you are treating.',
      ],
      pitfalls: [
        'Diuresing a patient who is still in shock.',
        'A fluid bolus for the low urine output that congestion caused.',
        'Continuing removal after the skin and the pressure have turned.',
      ],
      related: [
        { href: '/topics/fluid-resuscitation/resuscitation-and-deresuscitation', label: 'Resuscitation and de-resuscitation' },
        { href: '/topics/shock-hemodynamics/volume-status-vexus', label: 'Volume status and VExUS' },
        { href: '/topics/aki-and-electrolytes', label: 'AKI and Electrolytes' },
      ],
    },
  ),
]
