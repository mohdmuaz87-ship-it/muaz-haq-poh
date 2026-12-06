import { Navigate, Route, Routes } from 'react-router-dom'
import { Nav } from './components/Nav'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { InsightPage } from './pages/InsightPage'
import { InsightsPage } from './pages/InsightsPage'
import { NumbersPage } from './pages/NumbersPage'
import { ServicesPage } from './pages/ServicesPage'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/insights/:slug" element={<InsightPage />} />
        <Route path="/numbers" element={<NumbersPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Nav />
    </>
  )
}
