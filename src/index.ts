import { combine } from "./math.ts";

console.log(combine(10, 20));

// Objetos
const product = { name: "Polo", price: 4500};
let order:  { productId: string, quantity: number};

product.name = "Pantalon";
product.price = 10000;

order = {productId: "p1", quantity: 5}

console.log(product, order);

const book = {title: "La vuelta al mundo en 80 dias", author: "Christhian"};

function printBook(book: {title: string, author: string}) {
  console.log(book.title);
}

printBook(book)

// Propiedades opcionales
let product1 :  {
  name: string,
  price: number,
  image?: string,  // string | undefined
  category?: string
}

product1 = {name: "Camisa", price: 2000}
product1.image = "https://imagen.jpeg";
// product1.noExite = "No existe";
// product1 = {name: "Pantalon", priceee: 3000}

// Propiedad readonly
let product2: {
  readonly id: string,
  name: string,
  price: number,
}

product2 = {id: "p2", name: "Camisa", price: 20000};
product2.name = "Pantalon";
product2.price = 50000;
// product2.id = "p3"
console.log("Hollaaaa")
console.log(product2.id, product2.name, product2.price);

// Index Signatures 
// let phoneNumbers: {
//   home?: {code: string, number: string},
//   mobile?: {code: string, number: string},
//   work?: {code: string, number: string},
//   company?: {code: string, number: string},
//   phoneClaro?: {code: string, number: string},
//   phoneEntel?: {code: string, number: string},
//   phoneMovistar?: {code: string, number: string},
//   phoneBitel?: {code: string, number: string},
// }

let phoneNumbers: {
  [property: string]: {code: string, number: string, direction?: string};
}

phoneNumbers = {
  home: {code: "+51", number: "123456789", direction: "Jiron H"},
  work: {code: "+51", number: "134567982"},
  mobile: {code: "+51", number: "134567982"},
  company: {code: "+51", number: "134567982"},
  phoneClaro: {code: "+51", number: "134567982"},
  phoneEntel: {code: "+51", number: "134567982"},
  phoneMovistar: {code: "+51", number: "134567982"},
  phoneBitel: {code: "+51", number: "134567982"},
}

phoneNumbers = {
  home: {code: "+51", number: "123456789"},
  work: {code: "+51", number: "134567982"},
  work2: {code: "+51", number: "134567982123123"},
}

const property = "work2";

console.log(phoneNumbers[property]);
// console.log(phoneNumbers.home);

console.log("===========================================")

// Arreglos
const prices: number[] = [1500, 2000, 3000];
const categories: Array<string> = ["Electronicos", "perifericos"];
const cartItems: { productId: string, quantity: string }[] = [
  {productId: "1", quantity: "2"},
  {productId: "2", quantity: "3"},
  {productId: "3", quantity: "1"},
]

const array: { id: string, name: string }[] = [];
array.push({id: "1", name: "elemento 1"})

console.log(prices, categories, cartItems);

// ReadOnly en arreglos
const tags : readonly string[] = ["nuevo", "oferta"];
// tags.push("comprado");

console.log(tags);


// Tuplas
const product3 = {name: "Camiseta", price: 4500};
const arrayProduct = Object.entries(product3);
console.log(arrayProduct);

const stockEntry = ["p1", 25, true];
stockEntry[0] = true;
stockEntry[1] = "p2";
stockEntry[2] = 42;
stockEntry.push(false);

const stockEntryTupla: [string, number, boolean] = ["p1", 25, true]
stockEntryTupla[0] = "hola";
stockEntryTupla[1] = true;
stockEntryTupla[2] = false;

stockEntryTupla.push("Hola")
console.log(stockEntryTupla)

const stockEntryTuplaReadOnly: readonly [string, number, boolean] = ["p1", 25, true]
stockEntryTuplaReadOnly[0] = "hola";
stockEntryTuplaReadOnly[1] = 3;
stockEntryTuplaReadOnly[2] = false;

stockEntryTuplaReadOnly.push("Solo lectura")

console.log(stockEntryTuplaReadOnly)








