import { Route, Routes, Link } from 'react-router'
import PSOE from './pages/PSOE'
import VOX from './pages/VOX'
import { PP } from './pages/PP'
import FrenteAmplio from './pages/FrenteAmplio'
import { Contactos } from './pages/Contactos'
import { Productos } from './pages/Productos'
import Eje01 from './pages/Eje01'
import Eje02 from './pages/Eje02'
import Eje03 from './pages/Eje03'
import Eje04 from './pages/Eje04'
import Eje05 from './pages/Eje05'
import Eje06 from './pages/Eje06'
import Eje07 from './pages/Eje07'
import Eje08 from './pages/Eje08'
import Eje09 from './pages/Eje09'
import Eje10 from './pages/Eje10'
import Eje11 from './pages/Eje11'
import Eje12 from './pages/Eje12'
import { Eje13 } from './pages/Eje13'
import { Eje14 } from './pages/Eje14'
import { Eje15 } from './pages/Eje15'
import { Eje16 } from './pages/Eje16'
import { Eje17 } from './pages/Eje17'
import { Eje18 } from './pages/Eje18'
import Eje09_ejercicio from './pages/Eje09_ejercicio'

function App() {
  return (
    <>
      <nav className="flex flex-nowrap items-center gap-3 overflow-x-auto whitespace-nowrap border-b-2 border-white px-4 py-4 text-sm">
        <Link to="/psoe">PSOE</Link>
        <Link to="/vox">VOX</Link>
        <Link to="/pp">PP</Link>
        <Link to="/frenteamplio">FrenteAmplio</Link>
        <Link to="/contactos">Contactos</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/eje01">Eje01</Link>
        <Link to="/eje02">Eje02</Link>
        <Link to="/eje03">Eje03</Link>
        <Link to="/eje04">Eje04</Link>
        <Link to="/eje05">Eje05</Link>
        <Link to="/eje06">Eje06</Link>
        <Link to="/eje07">Eje07</Link>
        <Link to="/eje08">Eje08</Link>
        <Link to="/eje09">Eje09</Link>
        <Link to="/eje09_ejercicio">Eje09_ejercicio</Link>
        <Link to="/eje10">Eje10</Link>
        <Link to="/eje11">Eje11</Link>
        <Link to="/eje12">Eje12</Link>
        <Link to="/eje13">Eje13</Link>
        <Link to="/eje14">Eje14</Link>
        <Link to="/eje15">Eje15</Link>
        <Link to="/eje16">Eje16</Link>
        <Link to="/eje17">Eje17</Link>
        <Link to="/eje18">Eje18</Link>

      </nav>

      <main className="text-center">
        <h1 className="text-blue-700 text-5xl font-bold my-8">React</h1>

        <Routes>
          <Route path="/psoe" element={<PSOE />} />
          <Route path="/vox" element={<VOX />} />
          <Route path="/pp" element={<PP />} />
          <Route path="/frenteamplio" element={<FrenteAmplio />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/eje01" element={<Eje01 />} />
          <Route path="/eje02" element={<Eje02 />} />
          <Route path="/eje03" element={<Eje03 />} />
          <Route path="/eje04" element={<Eje04 />} />
          <Route path="/eje05" element={<Eje05 />} />
          <Route path="/eje06" element={<Eje06 />} />
          <Route path="/eje07" element={<Eje07 />} />
          <Route path="/eje08" element={<Eje08 />} />
          <Route path="/eje09" element={<Eje09 />} />
          <Route path="/eje09_ejercicio" element={<Eje09_ejercicio />} />
          <Route path="/eje10" element={<Eje10 />} />
          <Route path="/eje11" element={<Eje11 />} />
          <Route path="/eje12" element={<Eje12 />} />
          <Route path="/eje13" element={<Eje13 />} />
          <Route path="/eje14" element={<Eje14 />} />
          <Route path="/eje15" element={<Eje15 />} />
          <Route path="/eje16" element={<Eje16 />} />
          <Route path="/eje17" element={<Eje17 />} />
          <Route path="/eje18" element={<Eje18 />} />
        </Routes>
      </main>
    </>
  )
}

export default App