"use strict"

const prompt = require ("prompt-sync")({siginit: true});
function menu(){
for (let x = 0; x < 1;){
    console.log("1 - Mostar un mensaje de bienvenida");
    console.log("2 - Sumar 2 numeros");
    console.log("3 - Pedir 2 numeros y mostar el menu");
    console.log("4 - Salir");
        let menu = parseInt(prompt("Elige una opcion: "));

        switch(true){
            case (menu===1):
                mensaje();
                x++;
                break;
            case(menu===2):
                sumar();
                x++;
                break;
            case(menu===3):
                mostrar();
                x++;
                break;
            case(menu===4):
                x++;
                break;
            default:
                console.log("Error!");
                x++;
                break;
        }
    }  
}
function mensaje(){
    console.log("BIENVENIDA!");
}

function sumar(){
    let n1 = parseFloat(prompt("Introduce el primer numero: "));
    let n2 = parseFloat(prompt("Introduce el segundo numero: "));
    let resultado = 0;

    if (n1 >= 0 || n1 <= 0){
        if (n2 >= 0 || n2 <= 0){
            resultado = (n1 + n2);
        } else {
            console.log("Error en el segundo numero");
        }
    } else {
        console.log("Error en el primer numero");
    }

    console.log("El resultado es " + resultado);
}

function mostrar(){
    let n1 = parseFloat(prompt("Introduce el primer numero: "));
    let n2 = parseFloat(prompt("Introduce el segundo numero: "));

    if (n1 >= 0 || n1 <= 0){
        if (n2 >= 0 || n2 <= 0){
        } else {
            console.log("Error en el segundo numero");
        }
    } else {
        console.log("Error en el primer numero");
    }
    
    menu();
}

menu();