import type { CSSProperties } from "react"

export default function Eje06 () {

    const MisEstilos: CSSProperties = {
        backgroundColor: "green",
        padding: "12px 24px",
        width: "350px",
        color: "black"
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <button className="naranja">Usando clases CSS</button>
            <button className="bg-blue-500 px-6 py-3 w-[350px] text-black">Usando clases TAILWIND</button>
            <button style={MisEstilos}>Usando clases objetos de ESTILOS</button>
            <button style={{ backgroundColor: "purple", padding: "12px 24px", width: "350px", color: "black" }}>Usando clases objetos DIRECTOS</button>
        </div>
    )
}