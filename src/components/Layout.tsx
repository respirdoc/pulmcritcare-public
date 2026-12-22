import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'

export function Layout() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  // The hub is a normal page. Only a lab, case, or patient-education visual fills the screen.
  const isSimulationEmbed = path.startsWith('/topics/simulators/')

  if (isSimulationEmbed) {
    return <Outlet />
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}