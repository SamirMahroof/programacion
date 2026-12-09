/*
    Introducir un numero y hacer un cuadrado
    de asteriscos con el numero introducido

    Lado: 4
    ****
    ****
    ****
    ****
*/
"use strict"
const prompt = require ("prompt-sync")({siginit: true});

function cuadrado() {
    let lado = prompt("Introduce el numero de * por lado: ");


    for (let i = 0; i < lado; i++) {
        let fila = ""; // Vaciamos la fila en cada vuelta
       
        for (let j = 0; j < lado; j++) {
            fila = fila + "*"; // Pegamos un asterisco al texto que ya teníamos
        }
       
        console.log(fila); // Imprimimos la fila entera de golpe
    }
}


cuadrado();