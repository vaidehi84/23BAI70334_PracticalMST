import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'
import './index.css'

function Navbar() {
  const loc = useLocation()
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-logo">V</span>
        <span className="brand-name">Vaidehi<span className="brand-dot">.ai</span></span>
      </div>
      <div className="nav-links">
        <Link to="/"      className={`nav-link ${loc.pathname === '/'      ? 'active' : ''}`}>Home</Link>
        <Link to="/about" className={`nav-link ${loc.pathname === '/about' ? 'active' : ''}`}>About</Link>
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"      element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*"      element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
