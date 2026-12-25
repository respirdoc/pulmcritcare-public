import {
  acidBaseClinicalCases,
  acidBaseEquationCases,
  type AcidBasePracticeCase,
} from '../data/acid-base-practice'
import { AnswerReveal } from './AnswerReveal'

function PracticeCaseList({
  cases,
  heading,
  description,
}: {
  cases: AcidBasePracticeCase[]
  heading: string
  description: string
}) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-gray-900">{heading}</h2>
      <p className="mt-2 text-gray-600">{description}</p>
      <div className="mt-6 space-y-4">
        {cases.map((practiceCase) => (
          <AnswerReveal
            key={practiceCase.id}
            summary={
              <>
                <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                  {practiceCase.title}
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-700">
                  {practiceCase.labs}
                </pre>
              </>
            }
          >
            <div className="space-y-4 border-t border-gray-100 px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-gray-900">Answer</p>
                <p className="mt-2 leading-relaxed text-gray-700">{practiceCase.answer}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">How this answer is derived</p>
                <div className="mt-2 space-y-2 leading-relaxed text-gray-700">
                  {practiceCase.explanation.split('\n').map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </AnswerReveal>
        ))}
      </div>
    </section>
  )
}

export function AcidBasePracticeSection() {
  return (
    <div>
      <PracticeCaseList
        heading="Practice Cases: Mixed Acid-Base Disorders"
        description="Use the labs to calculate compensation, anion gap, and delta/delta on your own. Click each case to reveal the answer and worked explanation."
        cases={acidBaseEquationCases}
      />
      <PracticeCaseList
        heading="Practice Cases: Clinical Acid-Base Vignettes"
        description="Labs are shown in standard ABG/BMP format. The original cases used shorthand notation (for example, 7.32/24 · 140/104 /12 = pH/PaCO₂, then Na/Cl, then HCO₃⁻). Interpret each case, then reveal the answer and calculation."
        cases={acidBaseClinicalCases}
      />
    </div>
  )
}
