// Atividade 03
let prompt = require("prompt-sync")()

let peso = parseFloat ( prompt ("Digite seu peso (kg): "))
let altura = parseFloat ( prompt ("Digite sua altura (m): "))
let imc = peso / (altura * peso)

if(imc < 25){
    console.log("Tá suave")
}else(){
    console.log("Tá imenso")
}

