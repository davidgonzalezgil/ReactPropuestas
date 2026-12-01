const nombres = ['Daniel', 'Antonio', 'Pepe', 'Marta', 'Angel'];

const asignaturas = [
  { id: 1, nombre: "gestion empresarial", dificultad: 6 },
  { id: 2, nombre: "programacion multimedia", dificultad: 8 },
  { id: 3, nombre: "ingles", dificultad: 0 },
  { id: 4, nombre: "digitalizacion", dificultad: 0 },
  { id: 5, nombre: "servicios", dificultad: 6 },
  { id: 6, nombre: "multimedia", dificultad: 7 },
  { id: 7, nombre: "IPE", dificultad: 0 },
  { id: 8, nombre: "acceso a datos", dificultad: 9 }
];

function Profesores() {
  return (
    <>
      <h2>Lista de profesores</h2>
      <ul>
        {nombres.map((nombre) => (
          <li key={nombre}>{nombre}</li>
        ))}
      </ul>

      <h2>Lista de asignaturas</h2>
      <ul>
        {asignaturas.map((asignatura) => (
          <li
            key={asignatura.id}
            style={{ color: asignatura.dificultad < 5 ? "green" : "blue" }}
          >
            {asignatura.nombre} - dificultad: {asignatura.dificultad}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Eje10() {
  return <Profesores />;
}