   /*
        Login de usuario. Pedir hasta 3 veces una contraseña
            Si aciertas --> Bienvenida
            Si fallas --> Intentos restantes. En el tercer error sale de programa
    */

"use strict"
const prompt = require ("prompt-sync")({siginit: true});
function login(pin) {
for (let x = 0; x < 2; x++) {
    if (pin == "1234") {
        console.log("PIN correcto");
        x = 3
    }else {
            console.log("error, intentalo de nuevo")
            let pin = prompt("Introduce tu código PIN: ");
        }
    }
}
let nombre = prompt ("Introduce tu nombre de usuario: ");
login(prompt("Introduce la contraseña: "));