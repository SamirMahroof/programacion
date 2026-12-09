"use strict"

const prompt = require ("prompt-sync")({siginit: true});

function texto(cadena){
    let vocales = 0;
    for(let x = 0; x < cadena.length; x++){
        if (cadena[x].toUpperCase() == "A" || cadena[x].toUpperCase() == "E" || cadena[x].toUpperCase() == "I" || cadena[x].toUpperCase() == "O" || cadena[x].toUpperCase() == "U"){
            vocales++;
        }
    }
    
    console.log("Hay " + vocales + " vocales");
    console.log(cadena.toUpperCase());
    console.log("La longitud del texto es: " + cadena.length + " caracteres");
}

texto(prompt("Introzca un texto: "));