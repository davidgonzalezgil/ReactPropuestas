import PartidoCard from "../components/PartidoCard";

export default function FrenteAmplio() {
  const propuestas = [
    "Reducción de la jornada laboral sin pérdida salarial.",
    "Reforma fiscal progresiva con mayor aportación de grandes fortunas.",
    "Inversión prioritaria en servicios públicos, cuidados y salud mental.",
    "Regulación de los precios del alquiler en zonas tensionadas.",
    "Fomento de la economía social y protección de derechos laborales.",
  ];

  return (
    <div>
      <h1>Esto es lo que ofrece Frente Amplio</h1>
      <PartidoCard
        nombrePartido="Frente Amplio"
        imagenUrl="/politicos/colauujpg.jpg"
        lider="Candidatura Frente Amplio"
        colorAcento="border-purple-600"
        propuestas={propuestas}
      />
    </div>
  );
}