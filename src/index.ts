import { combine } from "./math.ts";

console.log(combine(10, 20));

// Union de tipos
let price: 4500;
price = 4500;
price = 9000;

let impares: 1 | 3 | 5 | 7 | 9;
impares = 1;
impares = 3;
impares = 5;
impares = 7;
impares = 11;
console.log(price);

// Creando types
type Impares = 1 | 3 | 5 | 7 | 9;
type HastaCinco = 1 | 2 | 3 | 4 | 5;

let numero: Impares | HastaCinco;
numero = 1;
numero = 2;
numero = 3;
numero = 4;
numero = 10;

// Ejemplo: Sistema de notificaciones
type NoticationContent = string | string[] | null;
type Destinatario = string | number | { email: string, nombre: string };

function sendNotifaction(
  message: NoticationContent,
  destinatario: Destinatario,
  priority: "alta" | "normal" | "media"
) {
  let messageFinal: string;
  if (message === null) {
    messageFinal = "Mensaje vacio";
  } else if (Array.isArray(message)) {
    messageFinal = message.join(" - ")
  } else {
    messageFinal = message;
  }

  let destinatarioFinal: string;
  if (typeof destinatario === "string") {
    destinatarioFinal = destinatario;
  } else if (typeof destinatario === "number") {
    destinatarioFinal = `Usuario #-${destinatario}`;
  } else {
    destinatarioFinal = `${destinatario.nombre} -  ${destinatario.email}`
  }

  console.log(`${priority} - Enviando a ${destinatarioFinal} el mensaje de : ${messageFinal}`)
}

sendNotifaction("Hola como estas", "Christhian", "alta");
sendNotifaction("Hola como estas".split(" "), "Christhian", "normal");
sendNotifaction(null, 5, "normal");


// Ejemplo con tuplas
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

const [string, data] = getUser();
// Type guards
if (data instanceof Error) {
  console.log(data)
} else {
  console.log(data.email)
}

if (string === "success") {
  console.log(data.name)
} else {
  console.log(data.message)
}

//  Interseccion de tipos
type Impares1 = 1 | 3 | 5 | 7 | 9;
type HastaCinco1 = 1 | 2 | 3 | 4 | 5;

let numero1: Impares1 & HastaCinco1;
numero1 = 1;
numero1 = 3;
// numero1 = 2;

function printImpart(n: Impares1) {
  console.log(n);
}

function printHastaElCinco(n: HastaCinco1) {
  console.log(n);
}

printImpart(numero1);
printHastaElCinco(numero1);

// Uniones discriminadas
type OrderState = 
  | {status: "pending"} 
  | {status: "shipped", trackingCode: string} 
  | {status: "delivered", deliveryAt: Date}

function describeOrder(order: OrderState) {
  if (order.status === "shipped") {
    console.log(order.trackingCode)
  }
  if (order.status === "delivered") {
    console.log(order.deliveryAt)
  }
  if (order.status === "pending") {
    console.log(order.status)
  }
}
