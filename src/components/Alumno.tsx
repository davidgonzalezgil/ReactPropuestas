export default function Alumno({ nombre, edad }: AlumnoProps) { 
  return (
    <div>
      <h2>Soy un alumno</h2>
      <p>Mi nombre es {nombre}</p>
      <p>Mi edad es {edad} años</p>
    </div>
  )
}

interface AlumnoProps {
  nombre:string,
  edad:number
}

