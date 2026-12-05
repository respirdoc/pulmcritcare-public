import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { HomePage } from './pages/HomePage'
import { TopicsPage } from './pages/TopicsPage'
import { TopicDetailPage } from './pages/TopicDetailPage'
import { ResourcesPage } from './pages/ResourcesPage'
import { BlogPage } from './pages/BlogPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { AdminLoginPage } from './pages/admin/AdminLoginPage'
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage'
import { AdminPostEditorPage } from './pages/admin/AdminPostEditorPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ReadingListPage } from './pages/ReadingListPage'
import { ReadingArticlePage } from './pages/ReadingArticlePage'
import { ReadingArticleQuestionsPage } from './pages/ReadingArticleQuestionsPage'
import { AirwayLessonPage } from './pages/AirwayLessonPage'
import { AirwayLessonQuestionsPage } from './pages/AirwayLessonQuestionsPage'
import { HistoryArticlePage } from './pages/HistoryArticlePage'

import { ShockSubtopicPage } from './pages/ShockSubtopicPage'
import { ShockSubtopicQuestionsPage } from './pages/ShockSubtopicQuestionsPage'
import { FluidResuscitationSubtopicPage } from './pages/FluidResuscitationSubtopicPage'
import { FluidResuscitationSubtopicQuestionsPage } from './pages/FluidResuscitationSubtopicQuestionsPage'
import { IcuFundamentalsSubtopicPage } from './pages/IcuFundamentalsSubtopicPage'
import { IcuFundamentalsSubtopicQuestionsPage } from './pages/IcuFundamentalsSubtopicQuestionsPage'
import { PocusModulePage } from './pages/PocusModulePage'
import { PocusSubtopicPage } from './pages/PocusSubtopicPage'
import { PocusSubtopicQuestionsPage } from './pages/PocusSubtopicQuestionsPage'

import { AcidBasePracticePage } from './pages/AcidBasePracticePage'
import { RespiratoryFailureSubtopicPage } from './pages/RespiratoryFailureSubtopicPage'
import { RespiratoryFailureSubtopicQuestionsPage } from './pages/RespiratoryFailureSubtopicQuestionsPage'
import { CurriculumOutlinePage } from './pages/CurriculumOutlinePage'
import { CurriculumLessonPage } from './pages/CurriculumLessonPage'
import { TopicHubQuestionsPage } from './pages/TopicHubQuestionsPage'
import { topicSelfAssessmentHubSlugs } from './data/topic-question-groups'
import { curriculumOutlines } from './data/curriculum-outlines'
import { ContactPage } from './pages/ContactPage'
import { SiteMapPage } from './pages/SiteMapPage'
import { GoogleAnalytics } from './components/GoogleAnalytics'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const SimulationEmbedPage = lazy(() =>
  import('./pages/simulators/SimulationEmbedPage').then((m) => ({
    default: m.SimulationEmbedPage,
  })),
)

function SimulatorsSuspense({ children }: { children: import('react').ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-gray-500">
          Loading simulation…
        </div>
      }
    >
      {children}
    </Suspense>
  )
}


/** Old standalone Advanced Critical Care Echo URLs → POCUS Module 5 lectures */
function AdvancedCriticalCareEchoRedirect() {
  const { subtopicSlug } = useParams<{ subtopicSlug?: string }>()
  if (subtopicSlug) {
    return <Navigate to={`/topics/pocus/${subtopicSlug}`} replace />
  }
  return <Navigate to="/topics/pocus/modules/5" replace />
}

/** Old Ventilators topic URLs → Respiratory Failure guides */
function VentilatorsToRespiratoryFailureRedirect({
  questions = false,
}: {
  questions?: boolean
}) {
  const { subtopicSlug } = useParams<{ subtopicSlug?: string }>()
  if (!subtopicSlug) {
    return <Navigate to="/topics/respiratory-failure" replace />
  }
  const suffix = questions ? '/questions' : ''
  return <Navigate to={`/topics/respiratory-failure/${subtopicSlug}${suffix}`} replace />
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename={basename}>
        <GoogleAnalytics />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="topics" element={<TopicsPage />} />
            {topicSelfAssessmentHubSlugs().map((hubSlug) => (
              <Route
                key={`${hubSlug}-questions`}
                path={`topics/${hubSlug}/questions`}
                element={<TopicHubQuestionsPage hubSlug={hubSlug} />}
              />
            ))}
            <Route path="topics/history-and-medicine/:articleSlug" element={<HistoryArticlePage />} />
            <Route
              path="topics/airway-management/:lessonSlug/questions"
              element={<AirwayLessonQuestionsPage />}
            />
            <Route path="topics/airway-management/:lessonSlug" element={<AirwayLessonPage />} />
            <Route
              path="topics/respiratory-failure/:subtopicSlug/questions"
              element={<RespiratoryFailureSubtopicQuestionsPage />}
            />
            <Route
              path="topics/respiratory-failure/:subtopicSlug"
              element={<RespiratoryFailureSubtopicPage />}
            />
            {/* Preserve old Ventilators topic URLs under Respiratory Failure */}
            <Route
              path="topics/ventilators"
              element={<Navigate to="/topics/respiratory-failure" replace />}
            />
            <Route
              path="topics/ventilators/:subtopicSlug/questions"
              element={<VentilatorsToRespiratoryFailureRedirect questions />}
            />
            <Route
              path="topics/ventilators/:subtopicSlug"
              element={<VentilatorsToRespiratoryFailureRedirect />}
            />
            <Route
              path="topics/shock-hemodynamics/:subtopicSlug/questions"
              element={<ShockSubtopicQuestionsPage />}
            />
            <Route
              path="topics/shock-hemodynamics/:subtopicSlug"
              element={<ShockSubtopicPage />}
            />
            <Route
              path="topics/fluid-resuscitation/:subtopicSlug/questions"
              element={<FluidResuscitationSubtopicQuestionsPage />}
            />
            <Route
              path="topics/fluid-resuscitation/:subtopicSlug"
              element={<FluidResuscitationSubtopicPage />}
            />
            {/* Former blog URL for the hypovolemia + edema article */}
            <Route
              path="blog/hypovolemia-plus-edema"
              element={
                <Navigate
                  to="/topics/fluid-resuscitation/hypovolemia-plus-edema"
                  replace
                />
              }
            />
            <Route
              path="topics/icu-fundamentals/:subtopicSlug/questions"
              element={<IcuFundamentalsSubtopicQuestionsPage />}
            />
            <Route
              path="topics/icu-fundamentals/:subtopicSlug"
              element={<IcuFundamentalsSubtopicPage />}
            />
            <Route
              path="topics/pocus/:subtopicSlug/questions"
              element={<PocusSubtopicQuestionsPage />}
            />
            <Route path="topics/pocus/modules/:moduleId" element={<PocusModulePage />} />
            <Route path="topics/pocus/:subtopicSlug" element={<PocusSubtopicPage />} />
            {/* Preserve prior Advanced Critical Care Echo URLs under POCUS Module 5 */}
            <Route
              path="topics/advanced-critical-care-echo"
              element={<AdvancedCriticalCareEchoRedirect />}
            />
            <Route
              path="topics/advanced-critical-care-echo/:subtopicSlug"
              element={<AdvancedCriticalCareEchoRedirect />}
            />
            {/* Preserve old top-level and nested ventilator URLs */}
            <Route
              path="topics/ventilator-management"
              element={<Navigate to="/topics/respiratory-failure/ventilator-management" replace />}
            />
            <Route
              path="topics/ventilator-waveforms"
              element={<Navigate to="/topics/respiratory-failure/ventilator-waveforms" replace />}
            />
            {/* Preserve prior standalone acute RV failure URL */}
            <Route
              path="topics/acute-rv-failure"
              element={<Navigate to="/topics/shock-hemodynamics/acute-rv-failure" replace />}
            />
            <Route
              path="topics/acid-base-disorders/practice"
              element={<AcidBasePracticePage />}
            />
            <Route
              path="topics/acid-base-disorders/:lessonSlug"
              element={<CurriculumLessonPage hubSlug="acid-base-disorders" />}
            />
            <Route
              path="topics/oncologic-emergencies/malignant-airway-and-svc"
              element={
                <Navigate to="/topics/oncologic-emergencies/superior-vena-cava-syndrome" replace />
              }
            />
            <Route
              path="topics/sepsis-and-source-control/neutropenic-fever"
              element={
                <Navigate to="/topics/oncologic-emergencies/neutropenic-fever" replace />
              }
            />

            {/* Live bedside simulation (pulmcritcare-simulation on Vercel) */}
            <Route
              path="topics/simulators"
              element={
                <SimulatorsSuspense>
                  <SimulationEmbedPage />
                </SimulatorsSuspense>
              }
            />
            <Route
              path="topics/simulators/*"
              element={
                <SimulatorsSuspense>
                  <SimulationEmbedPage />
                </SimulatorsSuspense>
              }
            />
            {curriculumOutlines.map((outline) => (
              <Route
                key={outline.slug}
                path={`topics/${outline.slug}`}
                element={<CurriculumOutlinePage slug={outline.slug} />}
              />
            ))}
            {curriculumOutlines.map((outline) => (
              <Route
                key={`${outline.slug}-lesson`}
                path={`topics/${outline.slug}/:lessonSlug`}
                element={<CurriculumLessonPage hubSlug={outline.slug} />}
              />
            ))}
            <Route path="topics/:slug" element={<TopicDetailPage />} />
            <Route path="resources" element={<ResourcesPage />} />
            <Route path="reading-list" element={<ReadingListPage />} />
            <Route
              path="reading-list/:slug/questions"
              element={<ReadingArticleQuestionsPage />}
            />
            <Route path="reading-list/:slug" element={<ReadingArticlePage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<BlogPostPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="site-map" element={<SiteMapPage />} />
            <Route path="sitemap" element={<Navigate to="/site-map" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="admin/login" element={<AdminLoginPage />} />
          <Route
            path="admin"
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/posts/new"
            element={
              <ProtectedRoute>
                <AdminPostEditorPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/posts/:id/edit"
            element={
              <ProtectedRoute>
                <AdminPostEditorPage />
              </ProtectedRoute>
            }
          />
          <Route path="admin/*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
