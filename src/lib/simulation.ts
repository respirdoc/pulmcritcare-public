/** Live PulmCritCare Simulation app (Vercel). */
export const SIMULATION_ORIGIN = 'https://pulmcritcare-simulation.vercel.app'

export const SIMULATION_LABS = ['ecmo', 'impella', 'rhc', 'vent'] as const

/** Patient-education routes hosted on the same simulation app. */
export const SIMULATION_PATIENT_EDUCATION_PATHS = [
  'patient-education',
  'patient-education/pulmonary-hypertension',
  'patient-education/dyspnea-hyperinflation',
] as const

const LABS = new Set<string>(SIMULATION_LABS)

/**
 * Map /topics/simulators/... paths on this site to routes on the
 * pulmcritcare-simulation app.
 *
 *   /topics/simulators              → /
 *   /topics/simulators/ecmo         → /ecmo
 *   /topics/simulators/ecmo/intro   → /ecmo/intro
 *   /topics/simulators/ecmo/:id     → /sim/:id
 *   /topics/simulators/impella/:id  → /impella/:id
 *   /topics/simulators/rhc/:id      → /rhc/:id
 *   /topics/simulators/vent/:id     → /vent/:id
 *   /topics/simulators/patient-education
 *     → /patient-education
 *   /topics/simulators/patient-education/pulmonary-hypertension
 *     → /patient-education/pulmonary-hypertension
 *   /topics/simulators/patient-education/dyspnea-hyperinflation
 *     → /patient-education/dyspnea-hyperinflation
 */
export function simulationPathFromSiteSplat(splat?: string): string {
  const parts = (splat ?? '').split('/').filter(Boolean)
  if (parts.length === 0) return '/'

  const [lab, caseId] = parts
  if (!LABS.has(lab)) {
    return `/${parts.join('/')}`
  }
  if (!caseId) return `/${lab}`
  if (caseId === 'intro' || caseId === 'principles') return `/${lab}/${caseId}`
  if (lab === 'ecmo') return `/sim/${caseId}`
  return `/${lab}/${caseId}`
}

export function simulationUrlFromSiteSplat(splat?: string): string {
  return `${SIMULATION_ORIGIN}${simulationPathFromSiteSplat(splat)}`
}
