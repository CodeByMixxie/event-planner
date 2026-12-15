import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Planner from './pages/Planner'
import Packages from './pages/Packages'

const link = ({ isActive }) =>
  isActive ? 'border-b border-almond pb-1' : 'opacity-60 hover:opacity-100'

export default function App() {
  return (
    <BrowserRouter>
      <nav className="flex justify-between items-center px-6 py-5 border-b border-almond/20">
        <h1 className="font-display text-2xl">Soirée <span className="italic">Studio</span></h1>
        <div className="flex gap-6">
          <NavLink to="/" className={link}>Planner</NavLink>
          <NavLink to="/packages" className={link}>Packages</NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Planner />} />
        <Route path="/packages" element={<Packages />} />
      </Routes>
    </BrowserRouter>
  )
}