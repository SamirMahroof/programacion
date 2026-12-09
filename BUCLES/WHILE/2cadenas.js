/*
-Funcion que reciba 2 cadenas como parametros (str1,str2)
-Devuelva 2 cadenas (out1,out2)
    1)out1 --> todos los caracteres presentes en str1 pero no en str2
    2)out2 --> todos los caracteres presentes en str2 pero no en str1
*/

"use strict"

const prompt = require ("prompt-sync")({siginit: true});

let str1 = promp("Primer texto: ");
let str2 = prompt("Segundo texto: ");
let out1 = "";
let out2 = "";
let x = 0;

while(x<=str1.length){
    for(let y = 0; 0 < str2.length; y++){
        if(str1[x] != str2[y]){
            out1 = out1 + str1[x];
        }
    }
}