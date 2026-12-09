/*
    Pedir un nª o letra sin parar 
    hasta introducir un 0
*/

"use strict"
const prompt = require ("prompt-sync")({siginit: true});

function nopara(){
let consonantes = 0;
let vocales = 0;
let numeros = 0;

for (let x = prompt("Introduce un caracter: "); x != 0; ){
    if (x.toUpperCase() == "A" ||x.toUpperCase() == "E" ||x.toUpperCase() == "I" ||x.toUpperCase() == "O" ||x.toUpperCase() == "U"){
        vocales++;}
    else if(parseInt(x) == 1 ||parseInt(x) == 2 ||parseInt(x) == 3 ||parseInt(x) == 4 ||parseInt(x) == 5 ||parseInt(x) == 6 ||parseInt(x) == 7 ||parseInt(x) == 8 ||parseInt(x) == 9){
        numeros++;} 
    else  if (x.toUpperCase() == 'B' || x.toUpperCase() == 'C' || x.toUpperCase() == 'D' || x.toUpperCase() == 'F' || x.toUpperCase() == 'G' || x.toUpperCase() == 'H' || x.toUpperCase() == 'J' || x.toUpperCase() == 'K' || x.toUpperCase() == 'L' || x.toUpperCase() == 'M' || x.toUpperCase() == 'N' || x.toUpperCase() == 'Ñ' || x.toUpperCase() == 'P' || x.toUpperCase() == 'Q' || x.toUpperCase() == 'R' || x.toUpperCase() == 'S' || x.toUpperCase() == 'T' || x.toUpperCase() == 'V' || x.toUpperCase() == 'W' || x.toUpperCase() == 'X' || x.toUpperCase() == 'Y' || x.toUpperCase() == 'Z'){
        consonantes++;}
    x = prompt("Introduce un caracter: ");
    } 
console.log(vocales + " vocales");
console.log(numeros + " numeros");
console.log(consonantes + " consonantes");
}

nopara();