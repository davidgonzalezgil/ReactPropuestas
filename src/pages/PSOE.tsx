import PartidoCard from "../components/PartidoCard";

export default function PSOE() {
  return (
    <div>
      <h1>Esto es lo que ofrece el PSOE</h1>
      <PartidoCard
        nombrePartido="PSOE"
        lider="Pedro Sánchez"
        imagenUrl="/politicos/images.jpg"
        colorAcento="border-red-600"
        propuestas={[
          "Subida progresiva del Salario Mínimo Interprofesional (SMI).",
          "Refuerzo de la sanidad y educación públicas con mayor financiación.",
          "Impulso a la transición ecológica y energías renovables.",
          "Ampliación del parque público de vivienda en alquiler asequible.",
          "Revalorización de las pensiones públicas conforme al IPC.",
        ]}
      />
    </div>
  );
}