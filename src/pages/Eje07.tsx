interface Props {
    mensaje: string
    addFormatear: (texto: string) => string
}

function MiComponente ({ mensaje, addFormatear }: Props) {
    return (
        <div>
            {addFormatear(mensaje)}
        </div>
    )
}

export default function Eje07 () {

    const todoMayusculas = (texto: string) => texto.toUpperCase()
    const todoMinusculas = (texto: string) => texto.toLowerCase()
    const soloLaPrimeraEnMayuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase()
    const paresEnMayusculas = (texto: string) =>
        texto
            .split("")
            .map((letra, i) => (i % 2 === 0 ? letra.toUpperCase() : letra.toLowerCase()))
            .join("")

    return (
        <div className="flex flex-col gap-2">
            <MiComponente mensaje="Me gusta React" addFormatear={todoMayusculas} />
            <MiComponente mensaje="Me gusta React" addFormatear={todoMinusculas} />
            <MiComponente mensaje="Me gusta React" addFormatear={soloLaPrimeraEnMayuscula} />
            <MiComponente mensaje="Me gusta React" addFormatear={paresEnMayusculas} />
        </div>
    )
}