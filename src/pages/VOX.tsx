import PartidoCard from "../components/PartidoCard";

export default function VOX() {
  return (
    <div>
      <h1>Esto es lo que ofrece VOX</h1>
      <PartidoCard
        nombrePartido="VOX"
        lider="Santiago Abascal"
        imagenUrl="/politicos/abascal.jpg"
        colorAcento="border-green-600"
        propuestas={[
          "Reducción drástica del gasto político y eliminación de duplicidades.",
          "Rebaja generalizada de impuestos (IRPF, Sociedades e IVA).",
          "Control estricto de fronteras y endurecimiento de políticas migratorias.",
          "Protección del sector primario y soberanía energética.",
          "Ayudas directas y deducciones fiscales para fomentar la natalidad.",
        ]}
      />
    </div>
  );
}