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

// Tipa correctamente un Pedido de una tienda online:
// - Tiene id (puede ser número o texto) y cliente (texto).
interface Pedido {
    id: number | string,
    cliente: string,
    datosEnvio: DatosEnvio,
    estado: estado,
    productosPrincipales: productosPrincipales
}

// - Tiene una tupla con los 2 productos principales: [nombreProducto, cantidad] (ej: ["Teclado", 2]).
type productosPrincipales = [string, number] 

// - Tiene datos de envío (opcional): direccion (texto), codigoPostal (número) y notas (opcional, texto).
interface DatosEnvio {
    direccion: string,
    codigoPostal: number,
    notas?: string
}
// - Tiene un estado que solo puede ser: "pendiente", "enviado" o "entregado".
type estado = "pendiente" | "enviado" | "entregado"


// - Crea un objeto llamado pedido1 con esos datos (inventados).
const pedido1: Pedido = {
    id: "PED-001",
    cliente: "Uxía mi amor",
    productosPrincipales: ["Teclado", 2],
    datosEnvio: {
        direccion: "Calle Hispanidad, 12",
        codigoPostal: 36206,
        notas: "Entregar cuando este mi novia en casa"
    },

    estado: "enviado"
}
// - Muestra por pantalla las notas del envío de pedido1.
console.log(pedido1.datosEnvio.notas)
// - En caso de no tener notas establecidas (o no tener datos de envío), muestra "Sin notas adicionales".
const notasPedido: string = pedido1.datosEnvio?.notas?? "Sin notas adicionales"
console.log(notasPedido)
// - No debe haber ningún error de tipos ni de linter.


