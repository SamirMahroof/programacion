"use strict"

const prompt = require ("prompt-sync")({siginit: true});

let palabra = prompt("Introduce una palabra: ");
let formas = parseInt(1);
let formas_resta = "";
let formas_totales = parseInt(0);
let contenedor = [];

for (let x = palabra.length; x > 0; x-- ){
    formas *= x;
    console.log(formas);
}

for (let x = 0; x < palabra.length; x++){
    for(let y = 0; y < palabra.length; y++){
        if (palabra[x].toUpperCase() == palabra[y].toUpperCase()){
            
            console.log("a");
        }
    }
}