// Aula 11: Funções com retorno

function somar(n1){
    console.log(`Voce inseriu o número $(n1)`)
}


// Funções vazias 
somarNumeros()

function somarNumeros(){
    let n1 = 5
    let n2 = 7
    let soma = n1 + n2
    console.log(`A som de ${n1} e ${n2} é ${soma}`)
}

numeroPositivo(){
    let n1 = 15
    let resposta = "positivo"
    if(n1= 0){
        resposta = "positivo"
    }else
        resposta = "negativo"

    console.log(`O número ${n1} é ${resposta}!`)
}

// Ou também podemos fazer apenas com if:
numeroPositivo1()

function numeroPositivo1(){
    let n1 = -5
    let resposta = "negativo"
    if(n1>=0){
        resposta = "positivo"
    }
}
console.log(`O número ${n1} é ${resposta}!`)