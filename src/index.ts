import { combine } from "./math.ts";

console.log(combine(10, 20));

// Directamente
const product: {id: string, price: number} = {
  id: "p1", price: 4500
}
console.log(product)

// Creando types
type Product2 = {id: string, price: number};
const product2: Product2 = { id: "p2", price: 4500}
console.log(product2)

// Functions
// Function declaration
function suma1(a: number, b: number): number {
  return a + b;
}
suma1(10, 20);

// Anonymous function Expression
const suma2 = function(a: number, b: number): number {
  return a + b;
}

suma2(10, 30);

// Arrow Function Expression
const suma3 = (a: number, b: number): number => a + b;

suma3(50, 20);

// Creando un type para las funciones
type SumaFunction = (a: number, b: number) => number;

// Anonymous function Expression
const suma5: SumaFunction = function(a, b) {
  return a + b;
}
suma5(10, 20);

// Arrow Function Expression
const suma6: SumaFunction = (a, b) => a + b;
suma6(10, 20);

// Metodos de un objeto
// Metodo con una funcion anonima
const math = {
  name: "Matematica",
  suma: function(a: number, b: number): number {
    return a + b;
  }
}

// Metodo con una funcion de flecha
const math1 = {
  name: "Matematica 1",
  suma: (a: number, b: number): number  => a + b,
}

// forma actual de crear metodos con ES6
const math2 = {
  name: "Matematica 2",
  suma(a: number, b: number): number {
    return a + b;
  }
}

console.log(math1, math2, math);

// Tipando los metodos, usando la sintaxis larga en types e interfaces
// Usando types
type MathFunction = {
  suma: (a: number, b: number) => number;
}

// Usando interfaces
interface MathFunction2 {
  suma: (a: number, b: number) => number;
}

// Usando la sintaxis corta, para types
type MathFunction3 = {
  suma(a: number, b: number): number;
}

// Usando la sintaxis corta, para interfaces
interface MathFunction4 {
  suma(a: number, b: number): number;
}

type MathOperation = (a: number, b: number) => number;

type MathFuntionTypes = {
  name: string,
  sum: MathOperation,
  subtract: MathOperation,
  multiply: MathOperation,
  divide: MathOperation
}

const MathObject: MathFuntionTypes = {
  name: "Operaciones Matematicas",
  sum: function(a, b) {
    return a + b;
  },
  subtract: (a, b) => a + b,
  multiply(a, b) {
    return a * b
  },
  divide: (a, b) => a/b,
}

console.log(MathObject);

// Return :void
function addOne(list: string[], item: string): void {
  list.push(item);
}

function addOne2(list: string[], item: string): number {
  return list.push(item);
}

addOne(["hola", "chao"], "Como");
const longitud = addOne2(["hola", "chao"], "Como");
console.log(longitud)


// Types Guards
type User = { name: string; email: string };
type UserSuccess = readonly ["success", User];
type UserError = readonly ["error", Error];
type UserResponse = UserSuccess | UserError;

function getUser(): UserResponse {
  if (Math.random() > 0.5) {
    return ["success", { name: "Testino", email: "testino@mail.com" }];
  } else {
    return ["error", new Error("Something went wrong!")];
  }
}

const [result, data] = getUser();
if (result === "success") {
  console.log(data.email, data.name);
} else {
  console.log(data)
}

let value: | Date | null | undefined |  "string" | [number] | { dataRange: [Date, Date] };

if (value instanceof Date) {
  console.log(value.getTime)
} else if (typeof value === "string") {
  console.log(value.replace)
} else if (value === null) {
  console.log(value)
} else if (!value) {
  console.log(value);
} else if (Array.isArray(value)) {
  console.log(value.push)
} else if ("dataRange" in value) {
  console.log(value.dataRange)
}

// Creando nuestros propios types guards
interface Student {
  name: string;
  age: number;
}

let testino: any;

testino = {
  name: "christhian",
  age: 31,
}

function isStudent(value): value is Student {
  return (
    value && typeof value === "object" && "name" in value && typeof value.name === "string" &&
    "age" in value && typeof value["age"] === "number"
  )
}

if (isStudent(testino)) {
  console.log(testino)
}

