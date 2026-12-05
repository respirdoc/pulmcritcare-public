import type { PocusSubtopic } from './pocus'
import { teachingLesson } from './teaching-page'

function lecture(
  slug: string,
  title: string,
  description: string,
  weight: number,
  input: Parameters<typeof teachingLesson>[4],
): PocusSubtopic {
  const lesson = teachingLesson(slug, title, description, weight, input)
  return {
    slug,
    title,
    shortTitle: title,
    description,
    content: lesson.content,
    weight,
    module: 4,
    moduleName: 'Integration, Pitfalls & Professional Growth',
  }
}

/** Short lessons for the titles the curriculum was missing. Existing lectures are untouched. */
export const pocusAddedLessons: PocusSubtopic[] = [
  lecture(
    'diaphragm-ultrasound',
    'Diaphragm ultrasound',
    'A look at the pump when weaning or neuromuscular weakness is the question.',
    44,
    {
      bedside:
        'Use diaphragm ultrasound when the question is whether the pump is failing, not whether the lung is oxygenating. Pair it with the weaning trajectory and with neuromuscular weakness. Do not invent an excursion cutoff.',
      rounds:
        '“Diaphragm looks at the pump during the weaning question. I am not inventing an excursion cutoff. Intubation follows the falling trajectory on the respiratory and neuro pages.”',
      mechanism:
        'The diaphragm is the muscle that creates the breath. When it is weak, ventilation fails before saturation does. Ultrasound can show whether the muscle moves and thickens. Do not invent an excursion or a thickening cutoff. Intubate for a falling trajectory. Hypoxia is late.',
      algorithm: [
        'Ask a pump question: weaning, or neuromuscular weakness. Do not scan the diaphragm to answer a saturation question.',
        'Look for movement and thickening. Do not invent an excursion or a thickening cutoff.',
        'The trajectory decision is on [special populations](/topics/respiratory-failure/special-situations-respiratory-failure) and [weakness and the diaphragm](/topics/neuro-basics/weakness-and-the-diaphragm).',
        'A lung that is wet or collapsed is a different exam. Do not let a diaphragm view replace it.',
      ],
      caseStem:
        'A patient with ascending weakness has a normal saturation and shorter sentences. Someone wants a diaphragm number they made up to decide on intubation.',
      caseMove:
        'Look at the muscle if you can, and do not invent the cutoff. Intubate for the trajectory the neuro and respiratory pages already describe. Hypoxia is late.',
      questions: [
        {
          prompt: 'What question is diaphragm ultrasound for?',
          choices: [
            'Whether the pump is failing, in weaning or neuromuscular weakness.',
            'Whether the hemoglobin is low.',
            'A saturation cutoff you invent.',
            'Replacing the lung exam.',
          ],
          answer: 'A',
          why: 'The muscle is the question. A saturation number does not answer it.',
        },
        {
          prompt: 'Ascending weakness, shorter sentences, and a normal saturation. Someone wants to intubate from an excursion number they just made up. What do you do?',
          choices: [
            'Do not use that number. Act on the falling trajectory. Hypoxia is late.',
            'Wait for the saturation to fall before you treat the pump.',
            'Treat the made-up number as the indication.',
            'Skip the weakness exam because the saturation is normal.',
          ],
          answer: 'A',
          why: 'The diaphragm view asks whether the pump is failing. It does not supply an excursion cutoff. Shorter sentences in ascending weakness are the trajectory.',
        },
        {
          prompt: 'A normal saturation in a weakening patient means what?',
          choices: [
            'It does not clear the pump. Hypoxia is late.',
            'Intubation is never needed.',
            'The diaphragm view is the only decision.',
            'Weaning is guaranteed.',
          ],
          answer: 'A',
          why: 'The pump fails first. Do not wait for the saturation to fall.',
        },
      ],
      pearls: [
        'Say the question before you put the probe down.',
        'Link the weaning page when the question is extubation.',
        'Do not invent an excursion cutoff.',
      ],
      pitfalls: [
        'An invented excursion number.',
        'Using the view to ignore a falling trajectory.',
        'Skipping the lung exam because you looked at the diaphragm.',
      ],
      related: [
        { href: '/topics/respiratory-failure/weaning-and-extubation', label: 'Weaning' },
        { href: '/topics/neuro-basics/weakness-and-the-diaphragm', label: 'Weakness and the diaphragm' },
      ],
    },
  ),
  lecture(
    'airway-ultrasound',
    'Airway ultrasound',
    'Find the membrane before a surgical airway, not during the apnea.',
    45,
    {
      bedside:
        'Mark the cricothyroid membrane with ultrasound before you need a surgical airway. The crisis steps stay on the front-of-neck page. This is the look that makes those landmarks real.',
      rounds:
        '“Membrane marked with ultrasound before induction. If we cannot intubate and cannot oxygenate, we are not searching for it then. The sequence is the front-of-neck lesson.”',
      mechanism:
        'The membrane is a surface landmark that is easy to lose in a short neck, obesity, or a hematoma. Ultrasound finds it while the patient is still breathing. In the crisis you will not learn the anatomy. Front-of-neck access is identify, incise, bougie, tube. Ultrasound’s job is the identification, done before the drug.',
      algorithm: [
        'Find the membrane before drugs, as part of [airway assessment](/topics/airway-management/airway-assessment).',
        'Mark it. Do not rely on remembering a screen.',
        'If you cannot intubate and cannot oxygenate, follow [front-of-neck access](/topics/airway-management/front-of-neck-access). Do not start a new ultrasound lesson then.',
        'The kit you trained with sets the tube size. Do not invent one.',
      ],
      caseStem:
        'A patient with a difficult neck is about to be induced. The membrane was not marked. The ultrasound is in the hallway.',
      caseMove:
        'Mark it now, before the drug. If the airway is already lost, stop scanning and open the neck with the landmarks you have, using the front-of-neck sequence.',
      questions: [
        {
          prompt: 'When do you ultrasound the membrane?',
          choices: [
            'Before the crisis, while the patient is breathing.',
            'Only after apnea, as the first crisis step.',
            'Instead of opening the neck when you cannot oxygenate.',
            'After the tube is already in.',
          ],
          answer: 'A',
          why: 'The look is preparation. Once you cannot oxygenate, the move is the incision.',
        },
        {
          prompt: 'You cannot intubate and cannot oxygenate. What do you do?',
          choices: [
            'Open the neck: identify, incise, bougie, tube.',
            'Start a longer ultrasound exam.',
            'Try another video laryngoscopy.',
            'Mark the membrane and wait.',
          ],
          answer: 'A',
          why: 'The membrane should already be marked. The declared emergency is the neck.',
        },
        {
          prompt: 'Induction is minutes away and the cricothyroid membrane is not marked. What do you do?',
          choices: [
            'Mark it now, before any drug.',
            'Wait until apnea, then scan for it.',
            'Invent a tube size and skip the landmark.',
            'Open the neck before any attempt to oxygenate.',
          ],
          answer: 'A',
          why: 'Ultrasound finds the membrane while the patient is still breathing. The kit you trained with sets the tube size.',
        },
      ],
      pearls: [
        'Mark the skin. A mental note disappears.',
        'A short neck is why you wanted the ultrasound.',
        'The difficult-airway page is the strategy. This is one landmark.',
      ],
      pitfalls: [
        'Learning the membrane during apnea.',
        'Scanning instead of opening the neck once the declaration is made.',
        'An invented tube size.',
      ],
      related: [
        { href: '/topics/airway-management/front-of-neck-access', label: 'Front-of-neck access' },
        { href: '/topics/airway-management/airway-assessment', label: 'Airway assessment' },
      ],
    },
  ),
  lecture(
    'gastric-ultrasound',
    'Gastric ultrasound',
    'A full stomach before an intubation that can wait.',
    46,
    {
      bedside:
        'If the intubation can wait, look at the stomach. A full stomach changes the plan toward the soiled-airway lesson. If the patient is already failing, do not delay the airway for a scan.',
      rounds:
        '“Intubation can wait, so we looked. The stomach is full. If we have to proceed, two suctions and the soiled-airway plan come before any drug. If the indication allows, we wait. Do not invent a volume cutoff.”',
      mechanism:
        'A full stomach is what becomes aspiration when you take the airway reflexes away. Ultrasound can show content when the clinical history is unclear and you have time. It does not replace a history of a recent meal, bowel obstruction, or bleeding. Do not invent an area or a volume that means full. A recent meal, obstruction, or bleeding already means full. When you cannot wait, set up two suctions and the soiled-airway plan.',
      algorithm: [
        'Only scan when the intubation can wait. A failing airway is not a scanning pause.',
        'A full stomach, or a history that already says full, uses [the soiled airway](/topics/airway-management/the-soiled-airway).',
        'If the indication allows delay, delay. Do not induce because the scan was interesting.',
        'Do not invent a volume cutoff. A recent meal, obstruction, or bleeding already means full.',
      ],
      caseStem:
        'A patient needs an intubation for a procedure later today and just ate. Someone is about to induce without looking and without suction set up. The patient is comfortable.',
      caseMove:
        'This can wait. Look, or accept the history that the stomach is full, and set up the soiled-airway plan before any drug. Do not invent a milliliter cutoff.',
      questions: [
        {
          prompt: 'When do you not delay for a gastric view?',
          choices: [
            'When the airway is already failing.',
            'When the intubation is elective and the patient just ate.',
            'When suction is not set up.',
            'When you are curious and the patient is comfortable.',
          ],
          answer: 'A',
          why: 'The scan is for an intubation that can wait. Failure of the airway cannot.',
        },
        {
          prompt: 'The stomach is full and the airway cannot wait. What do you set up before any drug?',
          choices: [
            'Two suctions and the soiled-airway plan.',
            'One suction and an invented volume cutoff.',
            'Nutrition counseling as the airway plan.',
            'A surgical airway as the first step.',
          ],
          answer: 'A',
          why: 'A full stomach becomes aspiration when airway reflexes are gone. Two suctions come before the drug.',
        },
        {
          prompt: 'Elective intubation later today. The patient ate an hour ago and is comfortable. What does that history decide?',
          choices: [
            'The stomach is full. Delay if you can, and set up for a soiled airway before any drug.',
            'You need a milliliter measurement before you can call the stomach full.',
            'Induce now because the patient is comfortable.',
            'Saturation decides whether the stomach is full.',
          ],
          answer: 'A',
          why: 'A recent meal already means full. Comfort means you can wait. Do not invent a volume cutoff.',
        },
      ],
      pearls: [
        'History of a meal, obstruction, or bleeding already answers “full.”',
        'Two suctions before you induce a full stomach.',
        'A comfortable patient can wait. A tiring patient cannot.',
      ],
      pitfalls: [
        'Scanning while the patient stops breathing.',
        'An invented volume.',
        'Inducing a full stomach with one suction.',
      ],
      related: [
        { href: '/topics/airway-management/the-soiled-airway', label: 'The soiled airway' },
        { href: '/topics/airway-management/the-physiologically-difficult-airway', label: 'The physiologically difficult airway' },
      ],
    },
  ),
  lecture(
    'repeat-scan-after-the-intervention',
    'A repeat scan',
    'Look again after fluid, a diuretic, or a drain. The first image is not the course.',
    47,
    {
      bedside:
        'After you give fluid, a diuretic, or a drain, look again. The first scan answered the question you had. The second scan answers whether the intervention did what you thought.',
      rounds:
        '“We looked again after the liter. The lungs are wetter and the ventricle did not improve, so the next liter stops. The decision pages are fluids and shock. This is the habit of repeating the image.”',
      mechanism:
        'An intervention is a hypothesis. Fluid should change stroke volume without flooding the lung. A diuretic should reduce congestion without dropping perfusion. A drain should remove the thing you saw and change the physiology. None of that is known from the pre-procedure image. The integration lectures already talk about decisions. This one is the smaller habit: scan again, soon, and attach the new picture to the decision you are about to make. VExUS and the volume pages own the interpretation. Do not paste them here.',
      algorithm: [
        'Name the intervention and what you expect the next image to show.',
        'Look again after fluid, a diuretic, or a drain, before you repeat the intervention.',
        'If the lungs are wetter or the right heart is worse, stop. That decision is [the next liter](/topics/fluid-resuscitation/the-next-liter) and [VExUS](/topics/shock-hemodynamics/volume-status-vexus).',
        'If a drain did not change the picture, you may not have drained the space you thought. Confirm before you leave, as on [bedside confirmation](/topics/icu-procedures/bedside-confirmation).',
      ],
      caseStem:
        'A liter was given for a collapsible vena cava. Nobody looked at the lungs afterward. A second liter is about to be hung because the first image is still on the machine.',
      caseMove:
        'Scan again. If the lungs are wet or the ventricle did not improve, stop. The first image is not permission for the next liter. Interpretation stays on the VExUS page.',
      questions: [
        {
          prompt: 'When do you repeat the scan?',
          choices: [
            'After fluid, a diuretic, or a drain, before you do it again.',
            'Only the next week.',
            'Never. The first image stands.',
            'Instead of examining the patient.',
          ],
          answer: 'A',
          why: 'The second image is how you know the intervention worked.',
        },
        {
          prompt: 'The lungs are wetter after a liter. What follows?',
          choices: [
            'Stop. Do not hang the next liter because of the old image.',
            'Give another liter.',
            'Ignore the lungs.',
            'Invent a new VExUS grade.',
          ],
          answer: 'A',
          why: 'The repeat scan changed the decision. Wetter lungs are a reason to stop.',
        },
        {
          prompt: 'A drain comes out empty of the effect you wanted. What is true?',
          choices: [
            'You may be in the wrong space. Confirm before you leave.',
            'The first image is enough.',
            'Write a new procedure and leave without looking again.',
            'No note is required.',
          ],
          answer: 'A',
          why: 'A repeat look is part of confirmation. An empty effect means you may be in the wrong space.',
        },
      ],
      pearls: [
        'Say what you expect the second image to show before you look.',
        'VExUS is linked, not rewritten.',
        'An old still on the screen is not a current exam.',
      ],
      pitfalls: [
        'A second liter based on the pre-fluid image.',
        'Leaving after a drain without looking again.',
        'A new congestion grade invented in the note.',
      ],
      related: [
        { href: '/topics/shock-hemodynamics/volume-status-vexus', label: 'Volume status and VExUS' },
        { href: '/topics/fluid-resuscitation/the-next-liter', label: 'The next liter' },
        { href: '/topics/icu-procedures/bedside-confirmation', label: 'Bedside confirmation' },
      ],
    },
  ),
]
