"use strict"

const prompt = require ("prompt-sync")({siginit: true});

let texto = prompt("Introduce un caracter: ");
let caracteres = [];

/*while (texto !== "0") {
    caracteres[caracteres.length] = texto;
    texto = prompt("Introduce un caracter: ");
}

console.log("Antes de introducir 0 pusiste: " + caracteres);
*/

while(texto != 0){
    caracteres.push(texto);
    texto = prompt("Introduce un caracter: ");
}

console.log("Antes de introducir 0 pusiste: " + caracteres);