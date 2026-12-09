/*
Calcular el rango de un jugador después de completar una partida a un videojuego 
los datos de entradaseran el nombre del jugador, la puntuacion (0 a 1000) el numero de enemigos 
derrotados y un boleano que hace referencia a si ha derrotado al jefe final

La partida se consedirarra invalida si la puntuacion es inferior a 0, superior a 1000 o 
el numero de enemigos derrotados es negativo error y no se asignara ningun rango.


Rangos:
    1)leyenda completar la mision final conseguir al menos 900 puntos y derrotar al menos 20 enemigos.

    2)experto, al menos 700 puntos y derrotar 10 enemigos o mas

    3)veterano: conseguir al menos 400 puntos 

    4)novato: ninguna de las condiciones anteriores.

    5)mensaje final debe ser el nombre del jugador la puntuacion obtenida y el rango que consigue.


Modificaciones:
    1)si se completa la mision final se bonificará con 100 puntos salvo que nos pasemos de 1000

    2)mostrar que le falta para obtener el siguiente rango.
*/

"use strict"

/* Variables */
const prompt = require("prompt-sync")({sigint: true});
let nombre = prompt("Introduzca su nombre: ");
let puntuacion = parseInt(prompt("Introduzca su puntuacion (0 a 1000): "));
let enemigos = parseInt(prompt("Introduzca el numero de enemigos derrotados: "));
let jefeFinal = prompt("Ha derrotado al jefe final? (si/no): ");
let rango = "";
let control = 0;
let siguienteRango = 0;


/* Inicio del programa */
if (puntuacion < 0 || puntuacion > 1000 || enemigos < 0) {
   control = 0;
} else {   
   /* bonificaion si o no */
   if (jefeFinal.toLowerCase() == "si" && puntuacion <= 900) {
       puntuacion += 100;
       console.log("Tienes 100 puntos de bonificacion");
   } else {
       console.log("No se te aplicara niguna bonificacion");
   }
   /* Para saber el rango del jugador */
   switch (true) {
       case (jefeFinal.toLowerCase() == "si" &&  puntuacion >= 900 && enemigos >= 20):
           rango = "Leyenda!";
           control = 1;
           break;
       case (puntuacion >= 700 && enemigos >= 10):
           rango = "Experto!";
           control = 2;
           break;
       case (puntuacion >= 400):
           rango = "Veterano!";
           control = 3;
           break;
       default:
           rango ="Novato!";
           control = 4;
   }
}


/* console.log del final que muestra la informacion */
if (control == 1 || control == 2 || control == 3 || control == 4) {
console.log("Nombre del jugador: " + nombre);
console.log("Puntuacion: " + puntuacion);
console.log("Rango: " + rango);
} else {
   console.log("Partida invalida!");
}


/* console.log para mostrar cuanto falta para el siguiente rango*/
if (control == 1) {
   console.log("Tienes el rango maximo");
} else if (control == 2) {
    console.log("Para el siguiente rango te falta: ")
   switch (true){
       case (jefeFinal.toLowerCase() == "si" && puntuacion < 900 && enemigos < 20):
           console.log("   " + (900 - puntuacion) + " puntos");
           console.log("   " + (20 - enemigos) + " enemigos");
           break;
       case (jefeFinal.toLowerCase() == "no" && puntuacion < 900 && enemigos < 20):
           console.log("   Derrotar al jefe final");
           console.log("   " + (900 - puntuacion) + " puntos");
           console.log("   " + (20 - enemigos) + " enemigos");
           break;
       case (jefeFinal.toLowerCase() == "si" && puntuacion >= 900 && enemigos < 20):
           console.log("    " + (20 - enemigos) + " enemigos");
           break;
        case (jefeFinal.toLowerCase() == "no" && puntuacion >= 900 && enemigos < 20):
            console.log("   Derrotar al jefe");
            console.log("   " + (20 - enemigos) + " enemigos");
            break;
       case (jefeFinal.toLowerCase() == "no" && puntuacion < 900 && enemigos >= 20):
           console.log("   Derrotar al jefe final");
           console.log("   " + (900 - puntuacion) + " puntos");
           break;
       case (jefeFinal.toLowerCase() == "si" && puntuacion < 900 && enemigos >= 20): 
           console.log("   " + (900 - puntuacion) + " puntos");
           break;
       default: 
           console.log("   Derrotar al jefe final");
   }
} else if (control == 3) {
   switch (true){
       case (puntuacion < 700 && enemigos < 10):
           console.log("    " + (700 - puntuacion) + " puntos");
           console.log("    " + (10 - enemigos) + " enemigos");
           break;
        case (puntuacion >= 700 && enemigos < 10):
            console.log("   " + (10 - enemigos) + " enemigos");
            break;
        default: 
            console.log("   " + (700 - puntuacion) + " puntos");
   }
} else if ( control == 4) {
    console.log ("  " + (400 - puntuacion) + " puntos");
}