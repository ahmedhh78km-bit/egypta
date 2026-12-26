import { Outlet } from 'react-router-dom'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import ScrollToTop from '../components/common/ScrollToTop.jsx'
import WhatsAppFloat from '../components/common/WhatsAppFloat.jsx'
import { useScrollToTop } from '../hooks/useScrollToTop.js'

export default function MainLayout() {
  useScrollToTop()

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="grow">
        <Outlet />
      </main>
      <Footer />
      {/* Global floating actions — shared across every route */}
      <div className="fixed bottom-5 end-5 z-40 flex flex-col items-center gap-3">
        <ScrollToTop />
        <WhatsAppFloat />
      </div>
    </div>
  )
}
