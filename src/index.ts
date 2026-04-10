import { combine } from "./math.ts";

console.log(combine(10, 20));

// Ejemplo anterior
function getUser() {
  const success = [
    "success", 
    {name: "Christhian", email: "christhian2524@gmail.com"}
  ] as const;

  const error = ["error", new Error("Ocurrio algun error")] as const;

  if (Math.random() > 0.5) {
    return success;
  } else {
    return error;
  }
}

const result = getUser();
console.log(result)

// Type
type User = { name: string; email: string};

  // Typla
  type UserSuccess = readonly ["success", User];
  type UserError = readonly ["error", Error];

type UserResponse = UserSuccess | UserError

function getUser1(): UserResponse {
  if (Math.random() > 0.5) {
    return [
      "success", 
      {name: "Christhian", email: "christhian2524@gmail.com"}
    ]
  } else {
    return ["error", new Error("Ocurrio algun error")]
  }
}

const [string, data] = getUser1();
if (string === "success") {
  console.log(data)
} else {
  console.log(data)
}

// Interfaces
interface UserInterface { name: string, email: string }
const user1: UserInterface = {name: "Christhian", email: "christhian@gmail.com"}

function printUser(user: UserInterface) {
  console.log(user.name + user.email)
}

printUser(user1);

// Herencia en interfaces
// Extends
class Animal {
  name = "Light"
  slepp() {}
  eat() {}
}

class Dog extends Animal {
  bark() {}
}

const firulais = new Dog();
firulais.slepp();
firulais.eat();
firulais.bark();

// Extends en interfaces
interface Machine {
  serialNumber: string;
  productionDate: Date;
}

interface PC extends Machine {
  size: number;
  os: string;
}

const pc1: PC = {size: 23, os: "Windows", serialNumber: "123456", productionDate: new Date("2026-04-09")}
console.log(pc1)

// Implements
interface Runner {
  numOfLegs: number;
  walk(): void;
  run(): void;
}

interface Eater {
  eat(): void;
}

class Human implements Runner, Eater {
  numOfLegs = 2;
  walk(): void {
      
  }
  run(): void {
      
  }
  eat(): void {
      
  }
  sleep(): void {

  }
}

const christhian = new Human();
console.log(christhian)

// Interfaces abiertas
interface Runner1 {
  numOfLegs: number
}
interface Runner1 {
  walk(): void;
}
interface Runner1 {
  run(): void;
}

const usuario: Runner1 = {numOfLegs: 4, walk(){}, run() {}}
console.log(usuario);

class Animal1 implements Runner1 {
  numOfLegs = 4;
  walk(): void {
      
  }
  run(): void {
      
  }
  sleep(): void {

  }
}

const lion = new Animal1();
console.log(lion)


