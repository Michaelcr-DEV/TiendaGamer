let nombre= prompt("¿Cómo te llamas");
let cantidadProductos = parseFloat(prompt ("¿Cuántos productos vas a comprar"));
let montoTotal = parseFloat(prompt("Ingresa el total de tu compra"));

import { calcularDescuento } from "./descuentos.js";
import { calcularEnvio } from "./envio.js";
import { userVIP } from"./vipUser.js";

let vip= userVIP(cantidadProductos,montoTotal);
let envio =  calcularEnvio(cantidadProductos);
let descuento =calcularDescuento(montoTotal);
let valorFinal=montoTotal- (montoTotal *(descuento*0.01))+envio;


console.log(`Hola ${nombre}`);
console.log(`Costo de envío: $${envio} USD`);
if(montoTotal<200){
  console.log(`Faltan ${200-montoTotal} para el descuento`)
}
console.log(`Descuento: ${descuento} %`);
console.log(`Nuevo Total: ${valorFinal} USD`)
console.log(`Tipo de usuario: ${vip}`)

 


  



  

  

