/* Com base na tabela abaixo, escreva um programa que leia o código de um item e a quantidade deste item. A
seguir, calcule e mostre o valor da conta a pagar. */

const teclado = require (`prompt-sync`)();

let opção : number = 0 
let valor : number = 0
let sair : boolean = false
let escolha : string = (``)

while(sair == false ){
console.log(`
    1  Cachorro Quente : R$ 4,00
    2  X-Salada: R$ 4,50
    3  X-Bacon : R$ 5,00
    4  Torrada simples : R$ 2,00
    5  Refrigerante : R$ 1,50`)

opção = parseInt(teclado(`digite a opção: `))
if (opção == 1){
    valor = valor + 4.00
}else if (opção == 2){
    valor = valor + 4.50
}else if (opção == 3){
    valor = valor + 5.00
}else if (opção == 4){
    valor = valor + 2.00
}else if (opção == 5){
    valor = valor + 1.50
}

escolha = (teclado(`deseja escolher outra coisa? (Y / N): `))
if(escolha == `N`){
    sair = true
}
console.clear()
}
console.log(`total: R$${valor.toFixed(2)}`)