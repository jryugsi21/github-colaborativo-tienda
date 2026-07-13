import { Producto } from "../models/Producto";

const producto = new Producto(
  1,
  "Teclado mecánico",
  80,
  10,
);

console.log("Producto inicial:");
console.log(producto.obtenerResumen());

producto.aplicarDescuento(10);
producto.actualizarStock(-2);

console.log("Producto actualizado:");
console.log(producto.obtenerResumen());