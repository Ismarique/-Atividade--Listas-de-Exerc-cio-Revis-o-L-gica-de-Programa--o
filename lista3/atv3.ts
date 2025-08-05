/* Um Posto de combustíveis deseja determinar qual de seus produtos tem a preferência de seus clientes. Escreva
um algoritmo para ler o tipo de combustível abastecido (codificado da seguinte forma: 1.Álcool 2.Gasolina 3.Diesel
4.Fim). Caso o usuário informe um código inválido (fora da faixa de 1 a 4) deve ser solicitado um novo código (até
que seja válido). O programa será encerrado quando o código informado for o número 4. Deve ser escrito a
mensagem: "MUITO OBRIGADO" e a quantidade de clientes que abasteceram cada tipo de combustível, conforme
exemplo. */
const teclado = require(`prompt-sync`)();

let escolha : number = 0
let quantia1 : number = 0
let quantia2 : number = 0
let quantia3 : number = 0
let sair : boolean = false

while(sair == false){
console.log(`
    1.Álcool
    2.Gasolina
    3.Diesel
    4.Fim).`)
escolha = parseInt(teclado(`digite sua preferencia:`));
if(escolha > 4){
console.clear()
console.log(`codigo invalido`)

}
if(escolha == 1){
    quantia1 ++
}
if(escolha == 2){
    quantia2 ++
}
if(escolha == 3){
    quantia3 ++
}
if(escolha == 4){
    sair = true
}
}
console.clear()
console.log(`
    MUITO OBRIGADO
    1.Álcool: ${quantia1}
    2.Gasolina: ${quantia2}
    3.Diesel: ${quantia3}`)
