/*
Invertir cualqueir string, manteniendo el orginal
*/

"use strict"

const prompt = require("prompt-sync")({siginit: true});

let str = "cucaracha";
let str2 = "";

function string(cadena) {

    // Recorremos la palabra normal, de principio a fin
    for (let x = 0; x < cadena.length; x++) {
        // EL TRUCO ESTÁ AQUÍ: ponemos cadena[x] DELANTE de str2, no detrás
        str2 = cadena[x] + str2;
    }
    console.log("Original: " + cadena);
    console.log("Invertida: " + str2);
}


string(str);