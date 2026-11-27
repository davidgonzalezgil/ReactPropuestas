import { Route, Routes, Link } from 'react-router'
import './App.css'
import PSOE from './pages/PSOE'
import VOX from './pages/VOX'
import { PP } from './pages/PP'
import FrenteAmplio from './pages/FrenteAmplio'

function App() {
  return (
    <>
      <nav className="flex justify-center items-center gap-6 p-4 border-b border-gray-200 dark:border-zinc-800">
  <Link to="/psoe" className="font-semibold hover:text-red-500 transition-colors">
    PSOE
  </Link>
  <Link to="/vox" className="font-semibold hover:text-green-500 transition-colors">
    VOX
  </Link>
  <Link to="/pp" className="font-semibold hover:text-blue-500 transition-colors">
    PP
  </Link>
  <Link to="/frenteamplio" className="font-semibold hover:text-orange-500 transition-colors">
    Frente Amplio
  </Link>
</nav>

      <main className="px-4">
        <h1 className="text-blue-700 text-5xl font-bold my-8">Propuestas Electorales</h1>

        <Routes>
          <Route
            path="/"
            element={<p className="text-gray-500">Pulsa en un partido político para ver sus propuestas.</p>}
          />
          <Route path="/psoe" element={<PSOE />} />
          <Route path="/vox" element={<VOX />} />
          <Route path="/pp" element={<PP />} />
          <Route path="/frenteamplio" element={<FrenteAmplio />} />
        </Routes>
      </main>
    </>
  )
}

export default App