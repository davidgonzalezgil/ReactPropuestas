import { Route, Routes, Link } from 'react-router'
import './App.css'
import PSOE from './pages/PSOE'
import VOX from './pages/VOX'
import { PP } from './pages/PP'
import FrenteAmplio from './pages/FrenteAmplio'

function App() {
  return (
    <>
      <nav className="flex justify-center items-center p-4 border-b border-stone-200 dark:border-slate-800">
        <Link
          to="/"
          className="font-medium text-stone-700 dark:text-stone-200 hover:text-amber-300 transition-colors"
        >
          Inicio
        </Link>
      </nav>

      <main className="px-4 flex-1">
        <h1 className="text-stone-900 dark:text-stone-100 text-4xl sm:text-5xl font-bold tracking-tight my-8">
          Propuestas Electorales
        </h1>

        <Routes>
          <Route
            path="/"
            element={
              <div className="max-w-3xl mx-auto mt-10">
                <p className="text-stone-600 dark:text-stone-400 mb-8 text-base">
                  Selecciona una formación política para consultar el resumen de su programa:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Link
                    to="/psoe"
                    className="group h-44 bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border-2 border-red-600 hover:border-red-500 shadow-xl shadow-black/30 flex flex-col items-center justify-center p-6 transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <span className="text-3xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-red-400 transition-colors">
                      PSOE
                    </span>
                    <span className="text-xs uppercase tracking-widest text-stone-400 mt-3">
                      Ver propuestas →
                    </span>
                  </Link>

                  <Link
                    to="/vox"
                    className="group h-44 bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border-2 border-green-600 hover:border-green-500 shadow-xl shadow-black/30 flex flex-col items-center justify-center p-6 transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <span className="text-3xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-green-400 transition-colors">
                      VOX
                    </span>
                    <span className="text-xs uppercase tracking-widest text-stone-400 mt-3">
                      Ver propuestas →
                    </span>
                  </Link>

                  <Link
                    to="/pp"
                    className="group h-44 bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border-2 border-blue-600 hover:border-blue-500 shadow-xl shadow-black/30 flex flex-col items-center justify-center p-6 transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <span className="text-3xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-blue-400 transition-colors">
                      PP
                    </span>
                    <span className="text-xs uppercase tracking-widest text-stone-400 mt-3">
                      Ver propuestas →
                    </span>
                  </Link>

                  <Link
                    to="/frenteamplio"
                    className="group h-44 bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border-2 border-orange-500 hover:border-orange-400 shadow-xl shadow-black/30 flex flex-col items-center justify-center p-6 transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <span className="text-3xl font-bold text-stone-900 dark:text-stone-100 group-hover:text-orange-400 transition-colors">
                      Frente Amplio
                    </span>
                    <span className="text-xs uppercase tracking-widest text-stone-400 mt-3">
                      Ver propuestas →
                    </span>
                  </Link>
                </div>
              </div>
            }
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