export default function PSOE ({nombre}: PredoSanchez) {
    return (
        <div>
            <h2>Candidato a la presidencia</h2>
                <p>{nombre}</p>
        </div>
    )
}

interface PredoSanchez {
  nombre:string
}
