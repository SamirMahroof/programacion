/*
let nombre = "Samir";
console.log(nombre);


nombre = 8;
console.log(nombre);

nombre = true;
console.log(nombre);

nombre = "[1,2,8]";
console.log(nombre);

nombre = "";
console.log(nombre);

nombre = "null";
console.log(nombre);

nombre = "undefined";
console.log(nombre);
*/



/*
let n = "6";
let trans = parseInt(n);
console.log(trans);

trans = trans + 4;
console.log(trans);

trans += 4;
console.log(trans);

n = "3,8";
trans = parseFloat(n);
console.log(trans);
*/



/*
function suma(a,b) {
    let nombre = "Samir";
    console.log(a+b);
    console.log(nombre);
}
let a = 5;
let b = 6;
suma (a,b);
*/



/*
let a = 7;
let b = 8;

if (a == b) {
    console.log("Son iguales");
} else
if (a >= b) {
    console.log("A es mayor o igual que B");
} else {
    console.log("B es mayor o igual que A");
}

if (a != b) {
    console.log("Son diferentes");
} else {
    console.log("Son iguales");
}
*/



/*
let n1 = 5;
let n2 = 7;

if (n1 > n2) {
    console.log(n1 + " es mayor que " + n2);
} else if (n1 < n2) {
    console.log(n2 + " es mayor que " + n1);
} else if (n1 == n2) {
    console.log(n1 + " es igual a " + n2);
} else {
    console.log("No se puede comparar");
}
*/



/*
let numero = 2;
if (numero > 0) {
    console.log("El número es positivo");
} else if (numero < 0) {
    console.log("El número es negativo");
} else {
    console.log("El número es cero");
}
*/


/*
let numero = 2;
if (numero % 2 == 0) {
    console.log("El número es par");
} else {
    console.log("El número es impar");
}
*/


/*
let n1 = 12;
let n2 = 10;
let resultado = n1/n2;
if (n2 !== 0) {
    console.log(resultado);
} else {
    console.log("No se puede dividir por cero");
}
*/



/*
let n1 = 10;
let n2 = 20;
let resultado;
let menor;
let mayor;
if (n1 > n2) {
    mayor = n1;
    menor = n2;
} else {
    mayor = n2;
    menor = n1;
}
if (menor === 0) {
    console.log("No se puede dividir por cero");
} else {
    resultado = mayor / menor;
    console.log(resultado);
}
*/



/*
let anio = 2020;
if (anio % 4 == 0 && anio % 100 != 0 || anio % 400 == 0) {
    console.log("El año " + anio + " es bisiesto");
} else {
    console.log("El año " + anio + " no es bisiesto");
}
*/


/*
let n1 = 5;
let n2 = 10
let n3 = -4;
if (n1 >= n2) {
    if (n1 >= n3 && n2 >= n3) {
        console.log(n1 + " > " + n2 + " > " + n3);

    } else if (n1 >= n3 && n2 <= n3) {
        console.log(n1 + " > " + n3 + " > " + n2);

    } else if (n2 >= n3 && n1 >= n3) {
        console.log(n2 + " > " + n1 + " > " + n3);

    } else if (n2 >= n3 && n1 <= n3) {
        console.log(n2 + " > " + n3 + " > " + n1);

    } else if (n3 >= n1 && n2 >= n1) {
        console.log(n3 + " > " + n2 + " > " + n1);

    } else if (n3 >= n1 && n2 <= n1) {
        console.log(n3 + " > " + n1 + " > " + n2);

    }
}
*/


let n1 = 5;
let n2 = 10
let n3 = -4;

if (n1 >= n2 && n1 >= n3) {
    if (n2 >= n3) {
        console.log(n1 + " > " + n2 + " > " + n3);
    } 
    else {
        console.log(n1 + " > " + n3 + " > " + n2);
    }
}
    else if (n2 >= n1 && n2 >= n3) {
        if (n1 >= n3) {
            console.log(n2 + " > " + n1 + " > " + n3);
        } else {
            console.log(n2 + " > " + n3 + " > " + n1);
        }
}
    else if (n3 >= n1 && n3 >= n2) {
        if (n1 >= n2) {
            console.log(n3 + " > " + n1 + " > " + n2);
        } else {
            console.log(n3 + " > " + n2 + " > " + n1);
        }
}



/*
let letra = "A";
if (letra == "A" || letra == "E" || letra == "I" || letra == "O" || letra == "U" || letra == "a" || letra == "e" || letra == "i" || letra == "o" || letra == "u") {
    console.log("La letra " + letra + " es una vocal");
} else {
    console.log("La letra " + letra + " es una consonante");
}
*/


/*
const prompt = require("prompt-sync")({sigint: true});
let letra = prompt("Ingrese una letra: ");
if (letra == "A" || letra == "E" || letra == "I" || letra == "O" || letra == "U" || letra == "a" || letra == "e" || letra == "i" || letra == "o" || letra == "u") {
    console.log("La letra " + letra + " es una vocal");
} else {
    console.log("La letra " + letra + " es una consonante");
} 
*/



/*
const prompt = require("prompt-sync")({sigint: true});
let numero = prompt("Introduce un número: ");
let trans = parseInt(numero);
switch (trans) {
    case 1:
        console.log("Lunes");
        break;
    case 2:
        console.log("Martes");
        break;
    case 3:
        console.log("Miércoles");
        break;
    case 4:
        console.log("Jueves");
        break;
    case 5:
        console.log("Viernes");
        break;
    case 6:
        console.log("Sábado");
        break;
    case 7:
        console.log("Domingo");
        break;
    default:
        console.log("Número inválido");
}
if (trans >= 1 && trans <= 5) {
    console.log("Es laborable")
} else { 
    console.log("No es laborable")
}
*/



/*
const prompt = require("prompt-sync")({sigint: true});
let n1 = prompt("Introduce un número: ");
let transn1 = parseInt(n1);
let n2 = prompt("Introduce otro número: ");
let transn2 = parseInt(n2);
console.log("Operacion disponibles: a-Sumar, b-Restar, c-Multiplicar, d-Dividir, e-Modulo, f-Salir ")
let operacion = prompt("Elegide una letra ");

switch (operacion) {
    case "a":
        console.log(transn1 + " + " + transn2 + " = " + (transn1 + transn2));
        break;
    case "b":
        console.log(transn1 + " - " + transn2 + " = " + (transn1 - transn2));
        break;
    case "c":
        console.log(transn1 + " * " + transn2 + " = " + (transn1 * transn2));
        break;
    case "d":
        if (transn2 !== 0) {
            console.log(transn1 + " / " + transn2 + " = " + (transn1 / transn2));
        } else {
            console.log("No se puede dividir por cero");
        }
        break;
    case "e":
        if (transn2 !== 0) {
            console.log(transn1 + " % " + transn2 + " = " + (transn1 % transn2));
        } else {
            console.log("No se puede calcular el módulo con divisor cero");
        }
        break;
    case "f":
        console.log("Saliendo del programa...");
        break;
    default:
        console.log("Operación inválida");
}
*/



/*
const prompt = require("prompt-sync")({sigint: true});
let mayusculas = 0;
let minusculas = 0;
let consonantes = 0;
let vocales = 0;
let cadena = prompt("Introduce una palabra: ");
let longitud = cadena.length;

switch (true) {
    case cadena[0] === cadena [0]:
        if (cadena[0] === cadena[0].toUpperCase){
            mayusculas++
        } else {
            minisculas++
        }
}
*/