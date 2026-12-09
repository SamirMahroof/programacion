"use strict"

const prompt = require ("prompt-sync")({siginit: true});

/* 
    A) calcularPromdedio(a,b,c,d,e)
        Recibir 5 numeros como parametro
        Retornar el promedio de los cinco numeros
*/

function promedio(){
    let n1 = parseInt(prompt("Escribe el primer numero: "));
    let n2 = parseInt(prompt("Escribe el segundo numero: "));
    let n3 = parseInt(prompt("Escribe el tercer numero: "));
    let n4 = parseInt(prompt("Escribe el cuarto numero: "));
    let n5 = parseInt(prompt("Escribe el quinto numero: "));
    
    let operacion = (n1+n2+n3+n4+n5)/5;
    console.log(operacion);
}


function texto(){
    let cadena1 = prompt("Introduce el primer texto: ");
    let cadena2 = prompt("Introduce el segundo texto: ");
    let vacio1 = "";
    let vacio2 = "";

    for(let x = 0; x < cadena1.length; x++){
        if (cadena1 != ""){
            vacio1 = vacio1 +  " " + cadena1[x];
        }
    }

    if(cadena1 != ""){
        console.log(vacio1);
    } else {
        console.log("Error en la primera cadena!");
    }

    for (let y = 0; y < cadena1.length; y++){
        if (cadena2 != ""){
            vacio2 = vacio2 + " " + cadena2[y];
        } else {
            console.log("Error en el segundo texto");
        }
    }

    if (cadena2 != ""){
        console.log(vacio2);
    } else {
        console.log("Error en la segunda cadena!");
    }
}


function mayor(){
    
}