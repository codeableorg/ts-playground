import type { Product } from "./types.ts";

function addProductToCart(product: Product, quantity: number) {
  console.log(product.name)
  console.log(quantity.toFixed(2))
}
const newProduct: Product = {
  id: "p1",
  name: "Camisa",
  price: 4500,
}

addProductToCart(newProduct, 5);