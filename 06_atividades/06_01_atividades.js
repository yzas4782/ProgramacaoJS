// Aula 01
let prompt = require("prompt-sync")();

let numero = prompt("Digite um número: ")

if(numero > 0){
    console.log("o número é"  +numero+ "positivo!")   
} else {
    console.log("o número é negativo!")
}