// import './App.css'لقلثقل
import './styles/global.css'
import './styles/scroll-reveal.css'

import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import Aids from './pages/Aids'
import AidDetails from './pages/AidDetails'
import Orphans from './pages/Orphans'
import OrphanDetails from './pages/OrphanDetails'
import './styles/logos.css'

function App() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <BrowserRouter>
      <ScrollToTop />

      <Header
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
      />

      <WhatsAppButton />

      <Routes>
        <Route
          path="/"
          element={<Home setSearchOpen={setSearchOpen} />}
        />

        <Route
          path="/aids"
          element={<Aids />}
        />

        <Route
          path="/aids/:slug"
          element={<AidDetails />}
        />

        <Route
          path="/orphans"
          element={<Orphans />}
        />

        <Route
          path="/orphans/:slug"
          element={<OrphanDetails />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App