interface Props {
    color: string,
    size: number,
    activo: boolean,
    dimensiones: number[],
    colorSecundario?: string,
    forma?: "cuadrado" | "rectangulo" | "triangulo"
}

function MiComponente({color, size, activo, dimensiones, colorSecundario, forma = "cuadrado" }: Props) {
   return (
   <div>
    Soy un componente
    de color {color},
    de tamaño {size},
    {activo? "esta activo": "no esta activo"},
    dimensiones {dimensiones[0]} {dimensiones[1]},
    {colorSecundario && <p>De color secundario {colorSecundario}</p>},
    de la forma {forma}
   </div>
   )
}

export default function Eje05 () {
     return <MiComponente color="Rojo" size={33} activo={false} dimensiones={[34, 67]} />
}