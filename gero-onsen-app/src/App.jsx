import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Spots from './pages/Spots.jsx'
import Yumeguri from './pages/Yumeguri.jsx'
import Gourmet from './pages/Gourmet.jsx'
import Access from './pages/Access.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/spots" element={<Spots />} />
          <Route path="/yumeguri" element={<Yumeguri />} />
          <Route path="/gourmet" element={<Gourmet />} />
          <Route path="/access" element={<Access />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
