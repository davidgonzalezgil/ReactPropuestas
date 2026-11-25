const edad: number = 20;
console.log(edad);

const nombre: string = 'David';

const edad2 = 50;
console.log(edad2);
console.log(nombre);

//array
const numeros: number[] = [1, 2, 3, 4, 5];
console.log(numeros);

//tupla
const nombres: [string, boolean, number] = ['Manolo', true, 46];
console.log(nombres);

const valor: any = "esto es una frase";
console.log(valor);

const valorDesconocido: unknown = 20;
console.log(valorDesconocido);

function suma(a: number, b: number): number {
    return a + b;
}
suma(10, 20);

function saludar(): void {
    console.log("Hola");
}
saludar();

function error(mensaje: string): never {
    throw new Error(mensaje);
}

const valorNulo: null = null;
const valorIndefinido: undefined = undefined;

console.log(valorNulo);
console.log(valorIndefinido);

const altura = 100;
console.log(altura);

function restar(a: number, b: number): number {
    return a - b;
}
restar(3, 5);

//union (varios tipos)
const clavePrimaria: string | number = "Abc123";
console.log(clavePrimaria);

// literal (valores excatos)
const estadoCivil: "casado" | "soltero" | "viudo" = "soltero";
console.log(estadoCivil);

function saludar2(nombre: string, apodo?: string): string {
    if (apodo) {
        return `Hola ${nombre}, tu apodo es: ${apodo}`;
    }
    return `Hola ${nombre}`;
}

console.log(saludar2("David", "Davicin"));
console.log(saludar2("David"));

function IsEven(number: number): boolean {
    return number % 2 === 0;
}
IsEven(6);

function combinar(a: number, b: number): number;
function combinar(a: string, b: string): string;
function combinar(a: any, b: any) {
    if (typeof a === "number" && typeof b === "number") {
        return a + b;
    }

    if (typeof a === "string" && typeof b === "string") {
        return a + b;
    }
}
combinar(3, 4);
combinar("a", "b");

const persona: { nombre: string; edad: number; genero: string } = {
    nombre: "India",
    edad: 19,
    genero: "Femenino"
};

console.log(persona);

interface Mascota {
    nombre: string;
    edad: number;
    especie: "Perro" | "Gato" | "Pajaro";
    raza: string;
    saltar: (cm: number) => void;
}

const mascota: Mascota = {
    nombre: "Ipo",
    edad: 7,
    especie: "Perro",
    raza: "Mastin",
    saltar: (cm) => console.log(`Saltó muy alto: ${cm} cm`)
};

console.log(mascota.nombre);
mascota.saltar(100);

class Vehiculos {

}

class Moto extends Vehiculos {
    public cilindrada: number;
    private marca: string;
    protected cantidadGasolina: number;

    constructor(marca: string) {
        super();
        this.cilindrada = 125;
        this.marca = marca;
        this.cantidadGasolina = 10;
    }

    public acelerar(): void {
        if (this.cantidadGasolina > 0) {
            this.cantidadGasolina--;
            console.log(`La ${this.marca} está acelerando...`);
        }
    }
}

const miMoto = new Moto('Honda');
console.log(miMoto);
miMoto.acelerar();

interface Volador {
    volar(): void;
}

interface Fumador {
    fumar(): void;
}

interface Morible {
    morir(): void;
}

abstract class Animal implements Morible {
    abstract morir(): void;
}

class Gaviota extends Animal implements Volador {
    volar(): void {
        console.log("Vuela vuela");
    }

    morir(): void {
        console.log("La gaviota ha muerto contra el suelo");
    }
}

function matar(cosa: Animal): void {
    cosa.morir();
    console.log("Mato a la gaviota");
}

const gaviota = new Gaviota();
console.log(gaviota);
gaviota.volar();
matar(gaviota);

interface Usuario {
    nombre: string,
    edad: number

}

interface Empleado {
    salario: number,
    puesto: string
}

type UsuarioEmpleado = Usuario & Empleado

const jose: UsuarioEmpleado = {
    nombre: "jose",
    edad: 20,
    salario: 2000,
    puesto: "Admin"

}

console.log(jose)

interface Personal {
    id: number
    nombre: string,
    edad: number
}

const personadelhospital: Partial <Personal> = {
    nombre: "Maria",
    edad: 30
}
console.log(personadelhospital)

const personadehospital2: Readonly <Personal> = {
    id: 3435,
    nombre:"david",
    edad:30
}
//personadehospital2.nombre = "Davo"
console.log(personadehospital2)

const perosonadehospital3: Pick <Personal, "nombre"> = {
    nombre: "Antonio"
}
console.log(perosonadehospital3)

const personadehospital4: Omit <Personal, "edad"> = {
    id: 5,
    nombre: "Rosa"
}
console.log(personadehospital4)

interface Producto {
    nombre: string,
    precio: number,
    direccion: (
        ciudad: string
    )

}


const producto = {
    nombre: "Raton",
    precio: 30,
    //direccion: (
        //ciudad: "vigo"
    //)
}

console.log(producto.direccion?.ciudad)


let apeliidos = null
//si es null o undefined
console.log("tu apelliod es:"+ (apeliidos ?? "anonimo"))

//este comprueba si es nullish
console.log("tu apelliod es:"+ (apeliidos || "anonimo"))

//tipa correctamente el alumno, tiene nombre, apellidos, notas medias de las tres evaluacions
//tiene datos de donde vive: ciudad, calle y estado (es opcional)
//tiene roll que puede se admin o user
//muestra por pantalla la ciudad en la que vive ese alumno
//en caso de no tener ciudad establecida, muestra desconido
//no tiene que haber errores de lintter
type Roll = 'admin' | 'user';

type NotasMedias = [number, number, number];

interface Direccion {
  ciudad?: string;
  calle: string;
  estado?: string;
}

interface Alumno {
  nombre: string;
  apellidos: string;
  notasMedias: NotasMedias;
  direccion?: Direccion;
  roll: Roll;
}

const alumnoManuel: Alumno = {
  nombre: 'Manuel',
  apellidos: 'Cespedes',
  notasMedias: [6.5, 5.8, 6.1],
  direccion: {
    ciudad: 'vigo',
    calle: 'hispanidad',
    estado: 'españa',
  },
  roll: 'admin',
};

const ciudadAlumno: string = alumnoManuel.direccion?.ciudad ?? 'desconocido';
console.log(ciudadAlumno);

