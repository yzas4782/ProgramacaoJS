let prompt = require("prompt-sync")()

let time1 = prompt("Qual foi a quantidade de gols do time1? ")
let time2 = prompt("Qual foi a quantidade de gol do time2? ")

if (time1 > time2){
    console.log("Time1 é o vencedor")
}
if (time2 < time1){
    console.log("Time2 é o vencedor ")
}

if (time1 == time2){
    console.log("Os times empataram")
}