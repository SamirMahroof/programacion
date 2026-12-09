"use strict"

/*Repetir 5 veces hola*/
/*
for (let x=0; x<5; x++){
    console.log("hola");    
}
*/



/*Cuenta de 0 a 10*/
/*
for (let x=0; x<=10; x++){
    console.log(x);
}
*/



/*Cuenta de 10 a 0*/
/*
for (let y=10; y>=0; y--){
    console.log(y);
}
*/



/* 
    1)Pedir dos numeros y que diga de ese rango cuales son pares e impares
    2) Que añada al terminar dos fases: 
        "Se han introducido "X" nº pares"
        "Se han introducido "Y" nº impares"
*/
/*
const prompt = require("prompt-sync")({sigint: true});
let n1 = parseFloat(prompt("Escribe el primer numero: "));
let n2 = parseFloat(prompt("Escribe el seugndo numero: "));
let pares = 0;
let impares = 0;

for(let x=n1; x<=n2; x++){
    let operacion = x % 2;
        if (operacion === 0){
            console.log(x + " Es par");
            pares++;
        } else {
            console.log(x + " Es impar");
            impares++;
        }
}
console.log("Se han introducido " + pares + " numeros pares");
console.log("Se han introducido " + impares + " numeros impares");
*/