import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Packages from './pages/Packages'
import Generator from './pages/Generator'
import Invoice from './pages/Invoice'

function App() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <div className="gradient-mesh">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/generator" element={<Generator />} />
        <Route path="/invoice" element={<Invoice />} />
      </Routes>
    </div>
  )
}

export default App
