"use strict"

    /*
        Dada una frase, contar cuantas 
        vocales de cada tipo aparecen
    */

const prompt = require("prompt-sync")({sigint: true});
function contarVocales(cadena){
let vocales = 0;
let letraA = 0;
let letraE = 0;
let letraI = 0;
let letraO = 0;
let letraU = 0;
for (let x=0; x<cadena.length; x++){
    let letra = cadena[x].toUpperCase();
        switch (letra){
            case "A":
            case "Á":
                letraA++;
                vocales++;
                break;
            case "E":
            case "É":
                letraE++;
                vocales++;
                break;
            case "I":
            case "Í":
                letraI++;
                vocales++
                break;
            case "O":
            case "Ó":
                letraO++;
                vocales++;
                break;
            case "U":
            case "Ú":
                letraU++;
                vocales++;
        }
    }
    console.log("Total de vocales: " + vocales);
    console.log("A: " + letraA + " | E: " + letraE + " | I: " + letraI + " | O: " + letraO + " | U: " + letraU);
}
contarVocales(prompt("Introduce una frase: "));
