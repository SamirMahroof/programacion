/*
    Introducir un numero y hacer un cuadrado
    de lineas con el numero introducido

    Lado: 4
    ____
    |   |
    |   |
    |   |
    |   |
    ----
*/
"use strict"
const prompt = require ("prompt-sync")({siginit: true});

function cuadradoLineas() {
    let lado = prompt("Lado: ");


    // PARTE 1: El pan de arriba (____) -> Solo se hace UNA vez
    let arriba = "";
    for (let i = 0; i < lado; i++) {
        arriba = arriba + "_";
    }
    console.log(arriba);


    // PARTE 2: El relleno (|    |) -> Se repite 'lado' veces hacia abajo
    for (let i = 0; i < lado; i++) {
        let medio = "|"; // Ponemos la pared izquierda
       
        for (let j = 0; j < lado; j++) {
            medio = medio + " "; // Metemos los espacios huecos del centro
        }
       
        medio = medio + "|"; // Cerramos con la pared derecha
        console.log(medio); // Pintamos esa fila
    }


    // PARTE 3: El pan de abajo (----) -> Solo se hace UNA vez al final
    let abajo = "";
    for (let i = 0; i < lado; i++) {
        abajo = abajo + "-";
    }
    console.log(abajo);
}


cuadradoLineas();
