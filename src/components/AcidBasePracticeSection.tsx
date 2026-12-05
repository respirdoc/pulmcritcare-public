import {
  acidBaseClinicalCases,
  acidBaseEquationCases,
  type AcidBasePracticeCase,
} from '../data/acid-base-practice'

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
          <details
            key={practiceCase.id}
            className="group rounded-2xl border border-gray-100 bg-surface open:bg-white open:shadow-sm"
          >
            <summary className="cursor-pointer list-none rounded-2xl px-5 py-4 marker:content-none">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                    {practiceCase.title}
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-700">
                    {practiceCase.labs}
                  </pre>
                </div>
                <span className="shrink-0 rounded-full bg-primary-25 px-3 py-1 text-xs font-semibold text-primary-700 transition group-open:bg-primary-600 group-open:text-white">
                  Reveal answer
                </span>
              </div>
            </summary>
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
          </details>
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