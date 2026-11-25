import './App.css'
import Alumno from './components/Alumno'

function App() {
  return (
    <main>
      <h1 className = "text-blue-500">Bienvenido</h1>
      <Alumno nombre="David" edad={19} />
    
    </main>
  )
}

export default App