import { SIMULATOR_HUB_GRID, SimulatorHubCard } from './SimulatorHubCard'

const LABS = [
  {
    to: '/topics/simulators/ecmo',
    name: 'ECMO',
    summary: 'VV, VA, and hybrid circuits.',
    count: 30,
  },
  {
    to: '/topics/simulators/impella',
    name: 'Impella',
    summary: 'Placement, suction, and purge.',
    count: 16,
  },
  {
    to: '/topics/simulators/rhc',
    name: 'RHC',
    summary: 'Waveforms and cardiac power.',
    count: 20,
  },
  {
    to: '/topics/simulators/vent',
    name: 'Ventilator',
    summary: 'Modes, scalars, and crises.',
    count: 20,
  },
] as const

/** The four lab entry cards from the simulation hub, linked into this site’s embed routes. */
export function SimulatorLabLinks() {
  return (
    <ul className={SIMULATOR_HUB_GRID}>
      {LABS.map((lab) => (
        <li key={lab.to} className="h-full">
          <SimulatorHubCard
            to={lab.to}
            title={lab.name}
            summary={lab.summary}
            meta={`${lab.count} cases`}
            heading="h2"
          />
        </li>
      ))}
    </ul>
  )
}
