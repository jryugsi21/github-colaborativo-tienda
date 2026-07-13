import { Cliente } from "../models/Cliente";

const cliente = new Cliente(
  1,
  "Jorge",
  "Yugsi",
  "jry.yugsi@yavirac.edu.ec",
);

console.log("Cliente inicial:");
console.log(cliente.obtenerResumen());

cliente.actualizarCorreo(
  "jorge.yugsi@yavirac.edu.ec",
);

console.log("Cliente actualizado:");
console.log(cliente.obtenerResumen());