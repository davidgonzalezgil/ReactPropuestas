interface PartidoCardProps {
  nombrePartido: string;
  lider: string;
  imagenUrl?: string;
  colorAcento?: string;
  propuestas: string[];
}

export default function PartidoCard({
  nombrePartido,
  lider,
  imagenUrl,
  colorAcento = "border-stone-500",
  propuestas,
}: PartidoCardProps) {
  return (
    <div
      className={`max-w-4xl mx-auto my-8 bg-white/95 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl shadow-2xl shadow-black/40 overflow-hidden border border-stone-200 dark:border-slate-700/60 border-l-8 ${colorAcento} flex flex-col md:flex-row text-left transition-all`}
    >
      {/* Hueco grande a la izquierda para la imagen del político */}
      <div className="md:w-2/5 min-h-[300px] md:min-h-[420px] bg-stone-100 dark:bg-slate-800/70 flex flex-col items-center justify-center p-4 shrink-0 border-b md:border-b-0 md:border-r border-stone-200 dark:border-slate-700/50">
        {imagenUrl ? (
          <img
            src={imagenUrl}
            alt={lider}
            className="w-full h-full object-cover rounded-xl shadow-md"
          />
        ) : (
          <div className="text-center text-stone-500 dark:text-stone-400">
            <p className="text-lg font-semibold">Imagen de {lider}</p>
            <p className="text-sm mt-1">Espacio reservado</p>
          </div>
        )}
      </div>

      {/* Información del partido a la derecha */}
      <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-1">
          Programa Electoral
        </span>
        <h2 className="text-3xl font-bold text-stone-900 dark:text-stone-100 mb-1">
          {nombrePartido}
        </h2>
        <p className="text-base text-stone-600 dark:text-stone-400 mb-6">
          Candidato: <span className="font-semibold text-stone-900 dark:text-stone-200">{lider}</span>
        </p>

        <h3 className="text-lg font-semibold text-stone-800 dark:text-stone-200 mb-3">
          Resumen de propuestas:
        </h3>

        <ul className="list-disc pl-5 space-y-2.5 text-stone-700 dark:text-stone-300 marker:text-stone-400">
          {propuestas.map((punto, index) => (
            <li key={index} className="leading-relaxed">
              {punto}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}