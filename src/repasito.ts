// APARTADO 1
const curso: string = "TypeScript"
const horas: number = 40
const estaAprobado: boolean = true

console.log(curso)
console.log(horas)
console.log(estaAprobado)

//APARTADO 2
const colores: string[] = ["azul", "rojo", "amarillo"]
const coordenada: [string, number, number] = ["punto", 3.34, 199 ]
console.log(colores)
console.log(coordenada)

//APARTADO 3
function calcularPrecioFinal(precio:number, descuento:number = 0): number {
    if (descuento > 0 ){
        return precio - descuento
    } else {
       return precio
    }
}
console.log(calcularPrecioFinal(23, 5))

//APARTADO 4
const codigoPostal: string | number = "Ab123"
console.log(codigoPostal)
const semaforo: "rojo" | "amarillo" | "verde" = "rojo"
console.log(semaforo)

// APARTADO 5


// APARTADO 6
interface Coche {
    marca: string,
    modelo: string,
    año: number,
    electrico?: boolean 
    arrancar: () => void
}

const miCoche: Coche = {
    marca: "Honda",
    modelo: "hibrido",
    año: 2015,
    electrico: true,
    arrancar: () => console.log("nada de nada") 
}
console.log(miCoche)

//APARTADO 7
class CuentaBancaria {
    public titular: string;
    private saldo: number;

    constructor (titular: string, saldo: number) {
        this.titular = titular
        this.saldo = saldo
    }

     public verSaldo (): void {
        if(this.saldo > 0) {
            console.log(this.saldo)
        } else {
            console.log("NO HAY SALDO")
        }
    }
}
console.log(CuentaBancaria)
const miCuenta = new CuentaBancaria("David", 2000); miCuenta.verSaldo();

//APARTADO 8
interface Persona {
    nombre:string
}

interface Deportista {
    deporte: string,
    medallas: number
}

type AtletaOlimpico = Persona & Deportista

const usain : AtletaOlimpico = {
    nombre: "David",
    deporte: "F1",
    medallas: 23
}
console.log(usain)

//APARTADO 9
interface Videojuego {
    id: number;
    titulo: string;
    precio: number;
    plataforma: string;
}
const borradorJuego: Partial <Videojuego> = {
    titulo: "fortnite",
    precio: 0,
    plataforma: "pc"
}

const juegoResumen: Pick <Videojuego, "titulo" | "precio"> = {
    titulo: "fortnite",
    precio: 2000
}

const juegoSinId: Omit <Videojuego, "id"> = {
    titulo: "fortnite",
    precio: 0,
    plataforma: "pc"
}
console.log(borradorJuego)
console.log(juegoResumen)
console.log(juegoSinId)

//APARTADO 10
const configuracion = {
    usuario: "Laura",
    perfil: undefined as { tema?: string } | undefined
};

const temaActual = configuracion.perfil?.tema?? "modo claro"
console.log(temaActual)
