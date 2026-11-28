import PartidoCard from "../components/PartidoCard";

export function PP() {
  return (
    <div>
      <h1>Esto es lo que ofrece el PP</h1>
      <PartidoCard
        nombrePartido="Partido Popular (PP)"
        lider="Alberto Núñez Feijóo"
        imagenUrl="/politicos/feijo.jpg"
        colorAcento="border-blue-600"
        propuestas={[
          "Deflactación del IRPF para rentas medias y bajas.",
          "Simplificación administrativa y menos trabas para empresas y autónomos.",
          "Refuerzo de la calidad educativa y pruebas de evaluación comunes.",
          "Agilización de construcción de vivienda y leyes contra la okupación.",
          "Pacto nacional por el agua y apoyo al sector agroalimentario.",
        ]}
      />
    </div>
  );
}