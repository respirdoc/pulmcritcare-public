export interface TeachingQuestion {
  prompt: string
  choices: readonly [string, string, string, string]
  /** Letter of the correct choice. */
  answer: 'A' | 'B' | 'C' | 'D'
  why: string
}

export interface TeachingTable {
  caption: string
  headers: readonly string[]
  rows: readonly (readonly string[])[]
}

export interface TeachingSection {
  heading: string
  body: string
}

export interface TeachingPageInput {
  bedside: string
  rounds: string
  mechanism: string
  algorithm: readonly string[]
  table?: TeachingTable
  /** Named problems that belong on this page, after the shared algorithm. */
  sections?: readonly TeachingSection[]
  caseStem: string
  caseMove: string
  questions: readonly TeachingQuestion[]
  pearls: readonly string[]
  pitfalls: readonly string[]
  related?: readonly { href: string; label: string }[]
}

function bullets(items: readonly string[]): string {
  return items.map((item) => `- ${item}`).join('\n')
}

function tableMarkdown(table: TeachingTable): string {
  const header = `| ${table.headers.join(' | ')} |`
  const rule = `| ${table.headers.map(() => '---').join(' | ')} |`
  const rows = table.rows.map((row) => `| ${row.join(' | ')} |`).join('\n')
  return `${table.caption}\n\n${header}\n${rule}\n${rows}`
}

function questionsMarkdown(questions: readonly TeachingQuestion[]): string {
  return questions
    .map((question, index) => {
      const choices = question.choices
        .map((choice, choiceIndex) => `- ${String.fromCharCode(65 + choiceIndex)}. ${choice}`)
        .join('\n')
      return `### ${index + 1}. ${question.prompt}\n\n${choices}\n\n**Answer.** ${question.answer}. ${question.why}`
    })
    .join('\n\n')
}

export interface TeachingLesson {
  slug: string
  title: string
  description: string
  weight: number
  content: string
}

/** A new hub lesson in the standard teaching-page shape. */
export function teachingLesson(
  slug: string,
  title: string,
  description: string,
  weight: number,
  input: TeachingPageInput,
): TeachingLesson {
  return { slug, title, description, weight, content: renderTeachingPage(input) }
}

/** Assemble the standard resident teaching page. Bodies may contain markdown. */
export function renderTeachingPage(input: TeachingPageInput): string {
  const algorithm = input.algorithm.map((step, index) => `${index + 1}. ${step}`).join('\n')
  const extra = (input.sections ?? [])
    .map((section) => `## ${section.heading}\n\n${section.body}`)
    .join('\n\n')
  const table = input.table ? `## ${input.table.caption}\n\n${tableMarkdown({ ...input.table, caption: '' }).trim()}\n` : ''
  const related = input.related?.length
    ? `## Related guides\n\n${input.related.map((link) => `- [${link.label}](${link.href})`).join('\n')}\n`
    : ''

  return `## Bedside decision

${input.bedside}

## On rounds

${input.rounds}

## Mechanism

${input.mechanism}

## Algorithm

${algorithm}

${table}${extra ? `${extra}\n\n` : ''}## Worked case

${input.caseStem}

${input.caseMove}

## Self-assessment

${questionsMarkdown(input.questions)}

## Pearls and pitfalls

**Pearls**

${bullets(input.pearls)}

**Pitfalls**

${bullets(input.pitfalls)}

${related}`
}
