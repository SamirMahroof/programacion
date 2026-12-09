/*
    Recorrer una cadena
    y eliminar los espacios
    
    Salida: 
        Original: hola clase
        Modifica: holaclase
*/
"use strict"
const prompt = require ("prompt-sync")({siginit: true});

function espacio() {
    let original = prompt("Introduce una frase: ");
    let modificada = ""; // Nuestro vaso vacío


    // Recorremos la frase desde la posición 0 hasta el final
    for (let i = 0; i < original.length; i++) {
       
        // Miramos la letra que toca en esta vuelta: original[i]
        // ¿Es distinta de un espacio?
        if (original[i] !== " ") {
            modificada = modificada + original[i]; // Si NO es espacio, la guardamos
        }
        // Si SÍ es un espacio, no hay 'else', así que no hace nada y pasa a la siguiente letra
    }
    console.log("Original: " + original);
    console.log("Modifica: " + modificada);
}


espacio();