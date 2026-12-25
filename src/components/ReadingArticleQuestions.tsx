import type { MksapQuestion } from '../data/reading-list-questions'
import { AnswerReveal } from './AnswerReveal'

export function ReadingArticleQuestions({
  questions,
  showIntro = true,
}: {
  questions: MksapQuestion[]
  showIntro?: boolean
}) {
  if (questions.length === 0) return null

  return (
    <section className={showIntro ? 'mt-10' : 'mt-6'}>
      {showIntro && (
        <p className="text-base leading-relaxed text-gray-600">
          Work through each clinical vignette before revealing the correct answer and critique.
          These questions reinforce the major teaching points of the article and are not taken from
          official MKSAP materials.
        </p>
      )}

      <div className={showIntro ? 'mt-8 space-y-4' : 'space-y-4'}>
        {questions.map((question, index) => (
          <AnswerReveal
            key={question.id}
            summary={
              <>
                <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                  Question {index + 1}
                </p>
                <p className="mt-2 leading-relaxed text-gray-800">{question.stem}</p>
                <ol className="mt-4 space-y-2">
                  {question.choices.map((choice) => (
                    <li key={choice.letter} className="flex gap-3 text-sm leading-relaxed text-gray-700">
                      <span className="font-semibold text-primary-700">{choice.letter}.</span>
                      <span>{choice.text}</span>
                    </li>
                  ))}
                </ol>
              </>
            }
          >
            <div className="space-y-3 border-t border-gray-100 px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-gray-900">Correct answer</p>
                <p className="mt-1 font-semibold text-primary-700">
                  {question.correct}.{' '}
                  {question.choices.find((c) => c.letter === question.correct)?.text}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Critique</p>
                <p className="mt-2 leading-relaxed text-gray-700">{question.critique}</p>
              </div>
            </div>
          </AnswerReveal>
        ))}
      </div>
    </section>
  )
}
