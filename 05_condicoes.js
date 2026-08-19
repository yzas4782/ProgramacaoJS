// Aula 05 - Condições
let prompt = require("prompt-sync")();

console.log("Bem-vindo ao DETRAN!")
let idade = prompt("Digite a sua idade: ")

// Comparadores
// > maior
// < menor
// == igual
// >= maior OU igual
// <= menor igual

if(idade >= 18){
    console.log("Voce ja tem idade para tirar a CNH")
} else {
    console.log("Voce ainda não pode tirar a cnh, volte depois...")
}
