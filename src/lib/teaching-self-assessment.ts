import type { MksapLetter, MksapQuestion } from '../data/reading-list-questions'

const heading = '## Self-assessment'

/**
 * Pull the teaching-page self-assessment block out of rendered markdown.
 * Returns null unless every question matches the generator in teaching-page.ts,
 * so other articles keep their original markdown.
 */
export function splitTeachingSelfAssessment(content: string): {
  before: string
  after: string
  questions: MksapQuestion[]
} | null {
  const marker = `\n${heading}\n`
  const start = content.indexOf(marker)
  if (start === -1) return null

  const rest = content.slice(start + marker.length)
  const nextHeading = rest.search(/\n## /)
  const block = (nextHeading === -1 ? rest : rest.slice(0, nextHeading)).trim()
  const after = nextHeading === -1 ? '' : rest.slice(nextHeading + 1)
  const questions = parseTeachingQuestions(block)
  if (!questions) return null

  return {
    before: content.slice(0, start).trimEnd(),
    after,
    questions,
  }
}

function parseTeachingQuestions(block: string): MksapQuestion[] | null {
  if (!block.startsWith('### ')) return null

  const chunks = block.split(/\n(?=### )/)
  const questions: MksapQuestion[] = []

  for (const chunk of chunks) {
    const match = chunk.match(
      /^### (\d+)\. ([^\n]+)\n\n((?:- [A-D]\. [^\n]+\n)+)\n\*\*Answer\.\*\* ([A-D])\. ([\s\S]+)$/,
    )
    if (!match) return null

    const number = match[1]
    const stem = match[2]
    const choiceBlock = match[3]
    const correct = match[4] as MksapLetter
    const critique = match[5].trim()
    if (!critique) return null

    const choices = choiceBlock
      .trim()
      .split('\n')
      .map((line) => {
        const choice = line.match(/^- ([A-D])\. (.+)$/)
        if (!choice) return null
        return { letter: choice[1] as MksapLetter, text: choice[2] }
      })

    if (choices.some((choice) => choice === null)) return null
    const parsed = choices.filter((choice) => choice !== null)
    if (!parsed.some((choice) => choice.letter === correct)) return null

    questions.push({
      id: `teaching-${number}`,
      stem,
      choices: parsed,
      correct,
      critique,
    })
  }

  return questions.length > 0 ? questions : null
}
