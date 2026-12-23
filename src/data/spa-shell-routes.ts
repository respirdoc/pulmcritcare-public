/**
 * Concrete URLs the SPA can render, expanded from the same registries the
 * router uses. The postbuild step copies index.html to dist/<route>/index.html
 * so GitHub Pages can answer these paths with HTTP 200. Unknown URLs stay on
 * dist/404.html.
 */
import { topics } from './content'
import { getAirwayLessons } from './airway-management'
import { curriculumOutlines } from './curriculum-outlines'
import { getCurriculumLessons } from './curriculum-lessons'
import { getFluidResuscitationSubtopics } from './fluid-resuscitation'
import { getHistoryArticlesByDate } from './history-of-medicine'
import { getIcuFundamentalsSubtopics } from './icu-fundamentals'
import { pocusModules, getPocusSubtopicsByModule } from './pocus'
import { getAllReadingArticles } from './reading-list'
import { getRespiratoryFailureSubtopics } from './respiratory-failure'
import { getShockSubtopics } from './shock-hemodynamics'
import { getStaticPublishedPosts } from './site-blog-posts'
import { SIMULATION_LABS, SIMULATION_PATIENT_EDUCATION_PATHS } from '../lib/simulation'
import { topicSelfAssessmentHubSlugs } from './topic-question-groups'
import { getVentilatorSubtopics } from './ventilators'

function addLesson(
  paths: Set<string>,
  hub: string,
  slug: string,
  questions = false,
) {
  paths.add(`/topics/${hub}/${slug}`)
  if (questions) paths.add(`/topics/${hub}/${slug}/questions`)
}

/**
 * Literal paths declared in App.tsx that are not produced by a content slug:
 * redirects and the few standalone pages.
 */
const literalRoutes = [
  '/resources',
  '/reading-list',
  '/blog',
  '/contact',
  '/site-map',
  '/sitemap',
  '/admin',
  '/admin/login',
  '/admin/posts/new',
  '/topics/acid-base-disorders/practice',
  '/topics/simulators',
  '/topics/ventilators',
  '/topics/ventilator-management',
  '/topics/ventilator-waveforms',
  '/topics/acute-rv-failure',
  '/topics/advanced-critical-care-echo',
  '/topics/oncologic-emergencies/malignant-airway-and-svc',
  '/topics/sepsis-and-source-control/neutropenic-fever',
  '/blog/hypovolemia-plus-edema',
] as const

export function spaShellPaths(): string[] {
  const paths = new Set<string>()

  paths.add('/topics')

  for (const topic of topics) {
    paths.add(`/topics/${topic.slug}`)
  }

  for (const outline of curriculumOutlines) {
    paths.add(`/topics/${outline.slug}`)
    for (const lesson of getCurriculumLessons(outline.slug)) {
      addLesson(paths, outline.slug, lesson.slug)
    }
  }

  for (const topic of topics) {
    for (const lesson of getCurriculumLessons(topic.slug)) {
      addLesson(paths, topic.slug, lesson.slug)
    }
  }

  for (const hub of topicSelfAssessmentHubSlugs()) {
    paths.add(`/topics/${hub}/questions`)
  }

  for (const lesson of getAirwayLessons()) {
    addLesson(paths, 'airway-management', lesson.slug, true)
  }
  for (const subtopic of getRespiratoryFailureSubtopics()) {
    addLesson(paths, 'respiratory-failure', subtopic.slug, true)
  }
  for (const subtopic of getShockSubtopics()) {
    addLesson(paths, 'shock-hemodynamics', subtopic.slug, true)
  }
  for (const subtopic of getFluidResuscitationSubtopics()) {
    addLesson(paths, 'fluid-resuscitation', subtopic.slug, true)
  }
  for (const subtopic of getIcuFundamentalsSubtopics()) {
    addLesson(paths, 'icu-fundamentals', subtopic.slug, true)
  }
  for (const module of pocusModules) {
    paths.add(`/topics/pocus/modules/${module.id}`)
    for (const subtopic of getPocusSubtopicsByModule(module.id)) {
      addLesson(paths, 'pocus', subtopic.slug, true)
    }
  }

  for (const article of getHistoryArticlesByDate()) {
    paths.add(`/topics/history-and-medicine/${article.slug}`)
  }

  for (const article of getAllReadingArticles()) {
    paths.add(`/reading-list/${article.slug}`)
    paths.add(`/reading-list/${article.slug}/questions`)
  }

  for (const post of getStaticPublishedPosts()) {
    paths.add(`/blog/${post.slug}`)
  }

  for (const lab of SIMULATION_LABS) {
    paths.add(`/topics/simulators/${lab}`)
    paths.add(`/topics/simulators/${lab}/intro`)
    paths.add(`/topics/simulators/${lab}/principles`)
  }

  for (const path of SIMULATION_PATIENT_EDUCATION_PATHS) {
    paths.add(`/topics/simulators/${path}`)
  }

  for (const subtopic of getVentilatorSubtopics()) {
    paths.add(`/topics/ventilators/${subtopic.slug}`)
    paths.add(`/topics/ventilators/${subtopic.slug}/questions`)
  }

  for (const subtopic of getPocusSubtopicsByModule(5)) {
    paths.add(`/topics/advanced-critical-care-echo/${subtopic.slug}`)
  }

  for (const route of literalRoutes) {
    paths.add(route)
  }

  return [...paths]
    .map((route) => (route.startsWith('/') ? route : `/${route}`))
    .filter((route) => route !== '/' && !route.includes(':') && !route.includes('*'))
    .sort()
}
