import { combine } from "./math.ts";

console.log(combine(10, 20));

// Types queries
// keyof
type User = {
  id: number;
  name: string;
  isMarried: boolean
}

type UserKeys = keyof User;
let key: UserKeys;
key = "id"
key = "name"
key = "isMarried"

// typeof
// En javascrip puro
const myVar = 10;
console.log(typeof myVar);

// En TypeScript
const usuario = {
  id: 1,
  name: "Christhian",
  email: "christhian@gmail.com",
  isFachero: true
}

type UserType = typeof usuario;

// Combinacion del keyof y el typeof
const usuario1 = {
  id: 1,
  name: "Christhian",
  email: "christhian@gmail.com",
  isFachero: true
}
type UserType1 = typeof usuario1;
// type UserKeys = keyof UserType1;
type UserKeys = keyof typeof usuario1;

// Acceso por indice
type User2 = {
  id: number;
  name: string;
  role: "user" | "admin";
  address: { city: string; country: string; number: number},
  isMarried: boolean
}

type UserId = User2["id"];
type UserName = User2["name"];
type UserRol= User2["role"];
type UserCity= User2["address"]["city"];
type UserAddressNumber= User2["address"]["number"];

type UserContact = User2["id" | "name"];