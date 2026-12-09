/*
Una taquilla de cine necesita un programa que calcule el precio de una entrada 
segun la edad del cliente. EL programa debe solicitar el nombre y la edad 
y determinar el precio de la entrada segun las siguientes reglas: 
    1) Los menores de 5 años entrada gratuita 
    2) De 5 a 17 años 5€ 
    3) De 18 a 64 años 8€ 
    4) Y apartarti de 65 años 6€
Finalmente el programara mostrada el nombre del clientes, su edad y el precio a pagar
*/

"use strict"

const prompt = require("prompt-sync")({sigint: true});
console.log("Si el niño tiene meses pon 1 en la edad")
let nombre = prompt("Introduzca su nombre: ");
let edad = parseInt(prompt("Introduzca su edad: "));
let entrada = 0;
let control = 0;

switch (true) {
    case edad <= 0: 
        console.log("Error! la edad no puede ser 0 o menor");
        break;

    case edad < 5: 
        entrada += 0;
        break;

    case edad >= 5 && edad <=17:
        entrada +=5;
        break;
    
    case edad >= 18 && edad <= 64:
        entrada +=8;
        break;
    
    case edad >= 65 && edad <= 120: 
        entrada += 6;
        break;
    
    default:
        console.log("Error! Por favor introduzca una edad valida");
        control = 1
}

if (control = 0){
console.log("El cliente: " + nombre + " Tiene " + edad + " años " + "El valor de la entrada es de " + entrada + "€");
}

