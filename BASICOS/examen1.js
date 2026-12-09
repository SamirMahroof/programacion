/* 
EJERCICIO 1:

Reliza un script de reciba dos numeros y realice las sigueintes operaciones atraves de un menu:
    1)Ordenar de menor a mayor 
    2) Modulo de dividir uno entre otro
    3) Ver si es par o impar 
Que sean numeros
Limitacione propias de las operaciones 


"use strict"
const prompt = require("prompt-sync")({sigint: true});
let num1 = parseFloat(prompt("Escribe el primer numero: "));
let num2 = parseFloat(prompt("Escribe el seugndo numero: "));
let operacion = 0;
console.log("1) Ordenar de menor a mayor");
console.log("2) Modulo de dividir uno entre otro");
console.log("3) Ver si es par o impar");
let menu = prompt("Elige una opcion poniendo el numero correspondiente: ");

switch (true) {
    case menu == 1: 
        if (num1 >= num2){
            console.log(num1 + " > " + num2);
        } else if (num2 >= num1){
            console.log(num2 + " >" + num1);
        } else {
            console.log("Uno de los numeros es erroneo!");
        }
        break;
    case menu == 2:
        if (num2 === 0 || num1 <= 0 || num2 < 0){
            console.log("Numero invalido!");
        } else{
            operacion = num1 % num2;
            console.log("El modulo es: " +  operacion);
        }
        break;
    case menu == 3: 
        if (num1 < 0){
            console.log("El primer numero es invalido");
        } else {
            operacion = num1 % 2;
                if (operacion === 0){
                    console.log(num1 + " Es par");
                } else {
                    console.log (num1 + " Es impart");
                }
            }
        if (num2 < 0){
            console.log("El segundo numero es invalido");
        } else {
            operacion = num2 % 2;
                if (operacion === 0){
                    console.log(num2 + " Es par");
                } else {
                    console.log(num2 + " Es impar");
                }
            }
        break;
    default: 
            console.log("Opcion incorrecta");
}
*/



/*
EJERCICIO 2:

Recibo una cadena de mas de 2 caracteres: 
    1) Contar vocales
    2) Contar "L"
    3) Contar espacios 
*/

"use strict"
const prompt = require("prompt-sync")({sigint: true});
let cadena = prompt("Escribe una palabra de 2 caracteres o mas: ");
let contador = 0;
let longitud = cadena.length;
let vocales = 0;
let espacios = 0;
let Lmayus = 0;

if (cadena.length < 2){
    console.log("La palabra es demasiado corta!")
} else {
    switch (true){
        case (cadena[contador].toUpperCase() === "A" || "E" || "I" || "O" || "U"):
            vocales++ 
            contador++
        case (cadena[contador] === " "):
            espacios++
            contador++
        case (cadena[contador] === "L"):
            Lmayus++
            contador++
    }
}



/* 
EJERCICIO 3:

Apartir de un array de 3 animales
    1) Darle la vuelta al nombre de cada animal
    2) Letras totales de cada animal 
    3) cambiar el elemento 1 por el 3
*/
/*
"use strict"
const prompt = require("prompt-sync")({sigint: true});
let animales = ["pez","oso","foca"];
*/