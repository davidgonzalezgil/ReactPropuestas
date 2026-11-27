import { Route, Routes, Link } from 'react-router'
import './App.css'
import { Contactos } from './pages/Contactos'
import { Productos } from './pages/Productos'
import Alumno from './components/Alumno'

function App() {
  return (
    <>
      <nav className='flex gap-4'>
        <Link to='/producto'>Productos</Link>
        <Link to='/contacto'>Contacto</Link>
      </nav>
      <main>
        <h1 className='text-blue-700 text-5xl font-bold my-8'>Bienvenido</h1>
        <Alumno nombre="Juan" edad={20} />
      </main>
      <Routes>
        <Route path='/producto' element={<Productos />} />
        <Route path='/contacto' element={<Contactos />} />
      </Routes>
    </>
  )
}


export default App

// pagina para cada paratido, con rutas 