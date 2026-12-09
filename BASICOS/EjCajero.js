/*
Al ejecutar el programa se solicuta el nombre de usuario y el saldo inicial es 250€
Luego nos tiene que aparecer un menu con: 
    1) Consultar saldo - Mostrar saldo
    2) Ingresar dinero - Solicitar cuanto se ingresa y mostrarlo
    3) Retirar dinero - Solicita una cantidad y se le resta al saldo disponible, no puedes retirar mas de lo que tienes 
    4) Salir 
Aplicar una comision de 2€ por cada 100€ retirados 
Solicitar un codigo pin para el usuario y si no es correcto que no deje ejecutar el programa
*/

"use strict"

const prompt = require("prompt-sync")({sigint: true});
let pin1 = "123";
let nombre = prompt("Introduzca su nombre: ");
let pin2 = prompt("Introduzca su pin: ");
let saldo = 250;
let ingreso = 0;
let retiro = 0;
let comision = 0;

if (pin1 === pin2){
    console.log("1)Consultar Saldo   -   2)Ingresar dinero   -   3)Retirar dinero   -   4)Salir");
    let menu = parseInt(prompt("Introduzca la operacion a realizar: "));
        switch (menu) {
            case 1:
                console.log("Tienes " + saldo + "€");
                break;

            case 2:
                ingreso = parseFloat(prompt("Cantidad a ingresas: "));
                    if (ingreso > 0) {
                        saldo = saldo + ingreso;
                        console.log("Ahora tienes " + saldo +"€");
                    } else {
                        console.log("Interse un numero valido a ingresar");
                    }
                break;

            case 3: 
                retiro = parseFloat(prompt("Cantidad a retirar: "));
                    if (retiro >= 100 && retiro <= 250) {
                        comision = retiro[0] * 2 + retiro;
                        console.log("Se te aplicara una comision");
                    } else if (retiro < 100) {
                        console.log("No se te aplicara comosion");
                    } else {
                        console.log("No tienes suficiente saldo")
                    }
                    if (retiro < 100) {
                        saldo = saldo - retiro;
                        console.log("Te quedan " + saldo + "€");
                    } else if (retiro <= saldo && retiro >= 100) {
                        saldo = saldo - comision;
                        console.log("Te quedan " + saldo + "€");
                    }
                break;


            case 4: 
                console.log("Saliendo del programa");
                break;
            
            default:
                console.log("Error! Introduzca una operacion valida")
        }   
} else { 
    console.log("Su pin es incorrecto");
}



/*
let nombres = ["Carlos","Ana","Julia"];
let clves = [1234, "abcd", 1111];
*/