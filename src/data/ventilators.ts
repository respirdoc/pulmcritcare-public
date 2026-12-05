import { ventilatorManagementContent } from './ventilator-management'
import { ventilatorWaveformsContent } from './ventilator-waveforms'

export interface VentilatorSubtopic {
  slug: string
  title: string
  description: string
  content: string
  weight: number
}

export const ventilatorsTopicSlug = 'ventilators'

export const ventilatorSubtopics: VentilatorSubtopic[] = [
  {
    slug: 'ventilator-management',
    title: 'Ventilator Management',
    description:
      'ARDSNet tidal volume is 6 ml per kilogram of predicted body weight. Plateau is no more than 30 cm of water.',
    content: ventilatorManagementContent,
    weight: 1,
  },
  {
    slug: 'ventilator-waveforms',
    title: 'Ventilator Waveforms',
    description:
      'Peak versus plateau, and expiratory flow that never returns to zero.',
    content: ventilatorWaveformsContent,
    weight: 2,
  },
]

export function getVentilatorSubtopics(): VentilatorSubtopic[] {
  return [...ventilatorSubtopics].sort((a, b) => a.weight - b.weight)
}

export function getVentilatorSubtopicBySlug(slug: string): VentilatorSubtopic | undefined {
  return ventilatorSubtopics.find((subtopic) => subtopic.slug === slug)
}

export const ventilatorsTopicContent = ''
