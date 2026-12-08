import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SiteProvider } from './context/SiteContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Reserve from './pages/Reserve'
import Manage from './pages/Manage'
import Story from './pages/Story'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import ScrollToTop from './ScrollToTop'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SiteProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/reserve" element={<Reserve />} />
          <Route path="/booking" element={<Manage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </SiteProvider>
    </BrowserRouter>
  )
}
