import { useState } from "react"

//importante 
function MiBoton (){
    //let contador = 0
    const [contador, setContador] = useState<number>(2)
    
    function hacerAlgo () {
        //contador++
        setContador(prev => prev + 1)
        console.log("el contador es: ", contador)
    }

    return <button onClick={hacerAlgo} className="border p-2 bg-amber-200 rounded-2xl text-black">Hola, soy un botón {contador}</button>
}

export default function Eje08 () {
    return <MiBoton />
}