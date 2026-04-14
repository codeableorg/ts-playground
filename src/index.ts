import { combine } from "./math.ts";

console.log(combine(10, 20));

// Genericos
type Product = {
  id: number;
  title: string;
  price: number;
}

type Category = {
  id: number;
  title: string;
  description: string;
}

const products: Product[] = [
  { id: 1, title: "Camisa", price: 4500},
  { id: 2, title: "Pantalon", price: 14500},
  { id: 3, title: "Chompa", price: 8000},
]

const categories: Category[] = [
  { id: 1, title: "Polos", description: "Polos de alta calidad"},
  { id: 2, title: "Tazas", description: "Tazas de porcelana"},
  { id: 3, title: "Stickers", description: "Stickers muy buenos"},
]

function findById<T>(array: T[], id: number): T | undefined {
  return array.find(item =>  item.id === id);
}

const product = findById(products, 2);
console.log(product?.price);
const category = findById(categories, 3);
console.log(category?.description);

// Ejemplo practico
function print<T>(value: T): T {
  return value;
}

const value1 = print("hola mundo");
console.log(value1.toLowerCase());
const value2 = print(3);
console.log(value2.toExponential);
const value3 = print(true);
console.log(value3.valueOf);
const value4 = print([1,2,3,4]);
console.log(value4.pop);

// getFirstElement
// Imagina que quieres escribir una función que tome un array de cualquier tipo y devuelva el primer elemento de ese array. El valor de retorno debe ser del tipo adecuado:

function getFirstElement<V>(array: V[]) {
  return array[0];
}

const num = getFirstElement([1,2,3]);
console.log(num?.toExponential)
const string = getFirstElement(["Hola","MUNDO"]);
console.log(string?.length)

// mergeObjects
// Supongamos que quieres escribir una función que tome dos objetos y los combine en uno solo preservando los tipos de los objetos originales:

function mergeObjects<T, U>(object1: T, object2: U): T & U{
  return {...object1, ...object2}
}

const mergeObject = mergeObjects({name: "Christhian"}, { age: 31}); // {name: string, age: number}
const mergeObject1 = mergeObjects({lastname: "Christhian"}, { peso: 75}); // {name: string, age: number}
const mergeObject2 = mergeObjects({nombre: "Christhian", apellido: "Silupu"}, {edad: 31, peso: 75, talla: 1.64}); 
console.log(mergeObject.age, mergeObject.name)
console.log(mergeObject1.lastname, mergeObject1.peso)
console.log(mergeObject2.apellido)

// Genericos en clases
class DataHolder<T> {
  private data: T;

  constructor(value: T){
    this.data = value;
  }

  getValue(): T {
    return this.data;
  }

  setValue(value: T): void {
    this.data = value;
  }
}

const stringHolder = new DataHolder("Hola mundo");
const valor1 = stringHolder.getValue();
stringHolder.setValue("Adios");
stringHolder.setValue(10);

const numberHolder = new DataHolder(20);
numberHolder.setValue(105);
numberHolder.setValue("105");

// Genericos con constraints
function findById1<T extends {id: number}>(array: T[], id: number): T | undefined {
  return array.find(item =>  item.id === id);
}

// T = {
//   ...
//   id: number
// }
const product1 = findById(products, 2);
