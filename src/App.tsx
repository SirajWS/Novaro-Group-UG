import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Services } from './pages/Services'
import { About } from './pages/About'
import { RequestQuote } from './pages/RequestQuote'
import { Careers } from './pages/Careers'
import { Contact } from './pages/Contact'
import { Impressum } from './pages/Impressum'
import { Datenschutz } from './pages/Datenschutz'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="leistungen" element={<Services />} />
          <Route path="ueber-uns" element={<About />} />
          <Route path="angebot" element={<RequestQuote />} />
          <Route path="karriere" element={<Careers />} />
          <Route path="kontakt" element={<Contact />} />
          <Route path="impressum" element={<Impressum />} />
          <Route path="datenschutz" element={<Datenschutz />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
