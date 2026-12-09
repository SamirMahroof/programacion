/*
Funcion que permita comprobar que un nº sea 
nº de Armstrong (nº narcisista)

153 --> 1(elevado a 3) + 5(elevado a 3) + 3 (elevado a 3) = 1 + 125 + 27 = 153
*/


"use strict"
const prompt = require ("prompt-sync")({sigint: true});

function Armstrong(numero){
    let resultado = "";
    if (numero <= 0 || numero >= 0){
        for(let x = 0; x < numero.length; x++){
            resultado = parseInt((numero[x]*numero[x]*numero[x] + resultado)); 
        }
        if (numero == resultado){
            console.log(numero + " Es un numero Armstrong");
        } else {
            console.log(numero + " No es un numero Armstrong");
        }
    } else {
        console.log("Error!");
    }
}

Armstrong(prompt("Introduce un numero: "));