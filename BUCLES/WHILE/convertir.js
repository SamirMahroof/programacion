/*Pasar un numero de decimal a binario */

"use strict"

const prompt = require ("prompt-sync")({siginit: true});

let numero = parseInt(prompt("Introduce un numero: "));
let numero2 = numero; 
let resto = 0;
let resultado = "";

while(numero2>=1){
    resto = parseInt((numero2%2));
    numero2 = parseInt((numero2/2));
    resultado = resto + "" + resultado;
}

console.log("El numero " + numero + " en binario es: " + resultado);