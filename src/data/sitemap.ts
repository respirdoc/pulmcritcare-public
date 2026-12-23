/**
 * Hierarchical site map for visualization and navigation.
 * Built from live content registries so it stays in sync as curricula grow.
 */
import { topics } from './content'
import { getAirwayLessons } from './airway-management'
import { getHistoryArticlesByDate, historyTopicSlug } from './history-of-medicine'
import {
  getIcuFundamentalsSubtopics,
  icuFundamentalsTopicSlug,
} from './icu-fundamentals'
import { getPocusSubtopicsByModule, pocusModules, pocusTopicSlug } from './pocus'
import {
  getRespiratoryFailureSubtopics,
  respiratoryFailureTopicSlug,
} from './respiratory-failure'
import {
  getShockSubtopics,
  shockHemodynamicsTopicSlug,
} from './shock-hemodynamics'
import {
  getFluidResuscitationSubtopics,
  fluidResuscitationTopicSlug,
} from './fluid-resuscitation'

export interface SiteMapNode {
  id: string
  title: string
  path: string
  description?: string
  badge?: string
  children?: SiteMapNode[]
}

function topicBySlug(slug: string) {
  return topics.find((t) => t.slug === slug)
}

function buildClinicalTopics(): SiteMapNode {
  const children: SiteMapNode[] = []

  // ICU Fundamentals
  {
    const t = topicBySlug(icuFundamentalsTopicSlug)
    children.push({
      id: icuFundamentalsTopicSlug,
      title: t?.title ?? 'ICU Fundamentals',
      path: `/topics/${icuFundamentalsTopicSlug}`,
      description: t?.description,
      children: getIcuFundamentalsSubtopics().map((s) => ({
        id: s.slug,
        title: s.title,
        path: `/topics/${icuFundamentalsTopicSlug}/${s.slug}`,
        description: s.description,
      })),
    })
  }

  // Acid-Base
  {
    const t = topicBySlug('acid-base-disorders')
    children.push({
      id: 'acid-base-disorders',
      title: t?.title ?? 'Acid-Base Disorders',
      path: '/topics/acid-base-disorders',
      description: t?.description,
      children: [
        {
          id: 'acid-base-practice',
          title: 'Practice cases',
          path: '/topics/acid-base-disorders/practice',
          badge: 'Interactive',
        },
      ],
    })
  }

  // Airway
  {
    const t = topicBySlug('airway-management')
    children.push({
      id: 'airway-management',
      title: t?.title ?? 'Airway Management',
      path: '/topics/airway-management',
      description: t?.description,
      children: getAirwayLessons().map((l) => ({
        id: l.slug,
        title: l.title,
        path: `/topics/airway-management/${l.slug}`,
        description: l.description,
      })),
    })
  }

  // POCUS
  {
    const t = topicBySlug(pocusTopicSlug)
    children.push({
      id: pocusTopicSlug,
      title: t?.title ?? 'POCUS',
      path: `/topics/${pocusTopicSlug}`,
      description: t?.description,
      badge: 'Under construction',
      children: pocusModules.map((m) => ({
        id: `pocus-mod-${m.id}`,
        title: `Module ${m.id}: ${m.name}`,
        path: `/topics/${pocusTopicSlug}/modules/${m.id}`,
        description: m.level,
        children: getPocusSubtopicsByModule(m.id).map((s) => ({
          id: s.slug,
          title: s.title,
          path: `/topics/${pocusTopicSlug}/${s.slug}`,
        })),
      })),
    })
  }

  // Respiratory Failure
  {
    const t = topicBySlug(respiratoryFailureTopicSlug)
    children.push({
      id: respiratoryFailureTopicSlug,
      title: t?.title ?? 'Respiratory Failure',
      path: `/topics/${respiratoryFailureTopicSlug}`,
      description: t?.description,
      children: getRespiratoryFailureSubtopics().map((s) => ({
        id: s.slug,
        title: s.title,
        path: `/topics/${respiratoryFailureTopicSlug}/${s.slug}`,
        description: s.description,
        badge: s.underConstruction ? 'Under construction' : undefined,
      })),
    })
  }

  // Shock
  {
    const t = topicBySlug(shockHemodynamicsTopicSlug)
    children.push({
      id: shockHemodynamicsTopicSlug,
      title: t?.title ?? 'Shock & Hemodynamics',
      path: `/topics/${shockHemodynamicsTopicSlug}`,
      description: t?.description,
      children: getShockSubtopics().map((s) => ({
        id: s.slug,
        title: s.title,
        path: `/topics/${shockHemodynamicsTopicSlug}/${s.slug}`,
        description: s.description,
      })),
    })
  }

  // Fluid Resuscitation / Volume Management
  {
    const t = topicBySlug(fluidResuscitationTopicSlug)
    children.push({
      id: fluidResuscitationTopicSlug,
      title: t?.title ?? 'Fluid Resuscitation / Volume Management',
      path: `/topics/${fluidResuscitationTopicSlug}`,
      description: t?.description,
      children: getFluidResuscitationSubtopics().map((s) => ({
        id: s.slug,
        title: s.title,
        path: `/topics/${fluidResuscitationTopicSlug}/${s.slug}`,
        description: s.description,
      })),
    })
  }

  // Simulators
  {
    const t = topicBySlug('simulators')
    children.push({
      id: 'simulators',
      title: t?.title ?? 'Simulators',
      path: '/topics/simulators',
      description: t?.description,
      badge: t?.underConstruction ? 'Under construction' : 'Interactive',
      children: [
        {
          id: 'simulators-ecmo',
          title: 'ECMO',
          path: '/topics/simulators/ecmo',
          description: 'VV, VA, Avalon, and hybrid circuit cases',
        },
        {
          id: 'simulators-impella',
          title: 'Impella',
          path: '/topics/simulators/impella',
          description: 'AIC, P-level, suction, and ECMELLA cases',
        },
        {
          id: 'simulators-rhc',
          title: 'RHC',
          path: '/topics/simulators/rhc',
          description: 'Waveforms, shock phenotyping, and PH cases',
        },
        {
          id: 'simulators-vent',
          title: 'Ventilator',
          path: '/topics/simulators/vent',
          description: 'Modes, waveforms, asynchrony, and crisis cases',
        },
        {
          id: 'simulators-patient-education',
          title: 'Patient Education',
          path: '/topics/simulators/patient-education',
          description: 'Plain-language visuals for clinic and bedside conversations',
          children: [
            {
              id: 'simulators-patient-education-ph',
              title: 'Pulmonary Hypertension',
              path: '/topics/simulators/patient-education/pulmonary-hypertension',
              description: 'Pre-capillary, post-capillary, and combined PH on the full circuit',
            },
            {
              id: 'simulators-patient-education-hyperinflation',
              title: 'Dyspnea & Pulmonary Hyperinflation',
              path: '/topics/simulators/patient-education/dyspnea-hyperinflation',
              description: 'Why shortness of breath worsens with exertion when lungs trap air',
            },
          ],
        },
      ],
    })
  }

  // History
  {
    const t = topicBySlug(historyTopicSlug)
    children.push({
      id: historyTopicSlug,
      title: t?.title ?? 'History and Medicine',
      path: `/topics/${historyTopicSlug}`,
      description: t?.description,
      children: getHistoryArticlesByDate().map((a) => ({
        id: a.slug,
        title: a.title,
        path: `/topics/${historyTopicSlug}/${a.slug}`,
        description: a.description,
      })),
    })
  }

  return {
    id: 'topics',
    title: 'Clinical Topics',
    path: '/topics',
    description: 'Curriculum hubs and nested guides across critical care.',
    children,
  }
}

export function getSiteMapTree(): SiteMapNode[] {
  return [
    {
      id: 'home',
      title: 'Home',
      path: '/',
      description: 'Landing page and overview of PulmCritCare.',
    },
    buildClinicalTopics(),
    {
      id: 'reading-list',
      title: 'Resident Reading List',
      path: '/reading-list',
      description: 'Curated articles with optional self-assessment questions.',
    },
    {
      id: 'blog',
      title: 'Updates & Blog',
      path: '/blog',
      description: 'Site updates and short posts.',
    },
    {
      id: 'resources',
      title: 'External Resources',
      path: '/resources',
      description: 'Hand-picked external critical care resources.',
    },
    {
      id: 'contact',
      title: 'Contact',
      path: '/contact',
      description: 'Questions, issues, or content suggestions.',
    },
    {
      id: 'sitemap',
      title: 'Site Map',
      path: '/site-map',
      description: 'This page — hierarchical map of the whole site.',
    },
  ]
}

/** Flatten for quick search / stats */
export function countSiteMapNodes(nodes: SiteMapNode[] = getSiteMapTree()): number {
  let n = 0
  const walk = (list: SiteMapNode[]) => {
    for (const node of list) {
      n += 1
      if (node.children?.length) walk(node.children)
    }
  }
  walk(nodes)
  return n
}
