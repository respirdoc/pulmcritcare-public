import { SIMULATOR_SECTION_HEADING_CLASS } from '../lib/clickable-card'
import { SIMULATOR_HUB_GRID, SimulatorHubCard } from './SimulatorHubCard'

const VISUALS = [
  {
    to: '/topics/simulators/patient-education/pulmonary-hypertension',
    title: 'Pulmonary Hypertension',
    summary: 'Pre-capillary and post-capillary.',
  },
  {
    to: '/topics/simulators/patient-education/dyspnea-hyperinflation',
    title: 'Dyspnea and Hyperinflation',
    summary: 'Air trapping with faster breathing.',
  },
] as const

/** Clinic Conversations cards, sized like one ICU simulator lab card. */
export function PatientEducationLinks() {
  return (
    <section aria-label="Clinic Conversations">
      <h2 className={SIMULATOR_SECTION_HEADING_CLASS}>Clinic Conversations</h2>
      <ul className={`mt-6 ${SIMULATOR_HUB_GRID}`}>
        {VISUALS.map((visual) => (
          <li key={visual.to} className="h-full">
            <SimulatorHubCard
              to={visual.to}
              title={visual.title}
              summary={visual.summary}
              heading="h3"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
