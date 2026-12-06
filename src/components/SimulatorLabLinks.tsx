import { Link } from 'react-router-dom'

const LABS = [
  {
    to: '/topics/simulators/ecmo',
    name: 'ECMO',
    tagline: 'Run the circuit. Treat the patient.',
    blurb:
      'VV, VA, Avalon, and hybrid V-AV / V-VA. Drainage, recirculation, Hoffman-clamp splits, and membrane failure on a live console.',
    count: 30,
    detail: 'VV · VA · hybrid',
  },
  {
    to: '/topics/simulators/impella',
    name: 'Impella',
    tagline: 'Unload the ventricle. Watch the inlet.',
    blurb:
      'A live AIC: P-levels, placement signal, suction, purge, hemolysis, RV unmask, HIT, and ECMELLA. Waveforms change with the case.',
    count: 16,
    detail: 'CP · 5.5 · RP · ECMELLA',
  },
  {
    to: '/topics/simulators/rhc',
    name: 'RHC',
    tagline: 'Read the tracing. Name the shock.',
    blurb:
      'Swan-Ganz waveforms, CPO and PAPi, pre- versus post-capillary PH, catheter pitfalls, and crises such as venous air embolism.',
    count: 20,
    detail: 'shock · waveforms',
  },
  {
    to: '/topics/simulators/vent',
    name: 'Ventilator',
    tagline: 'Read the scalars. Then turn a knob.',
    blurb:
      'VC, PC, and PS/CPAP. Auto-PEEP, leaks, asynchrony, tension physiology, abdominal compartment syndrome, and crises such as malignant hyperthermia.',
    count: 20,
    detail: 'modes · waveforms',
  },
] as const

/** The four lab entry cards from the simulation hub, linked into this site’s embed routes. */
export function SimulatorLabLinks() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {LABS.map((lab) => (
        <li key={lab.to}>
          <Link
            to={lab.to}
            className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">
              {lab.count} cases · {lab.detail}
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-gray-900 group-hover:text-primary-700 sm:text-2xl">
              {lab.name}
            </h2>
            <p className="mt-2 text-sm font-medium text-gray-900">{lab.tagline}</p>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600 sm:line-clamp-none">
              {lab.blurb}
            </p>
            <span className="mt-4 text-sm font-semibold text-primary-600 sm:mt-6">Open lab</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
