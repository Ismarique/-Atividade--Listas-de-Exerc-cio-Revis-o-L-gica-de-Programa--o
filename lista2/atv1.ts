/* Fazer um programa para ler um número inteiro, e depois dizer se este número é negativo ou não. */

const teclado = require (`prompt-sync`)();

let num : number = 0

num = parseInt (teclado(`digite um numero: `));

if (num < 0){
    console.log(`o numero é negativo `)
}else{
    console.log(`o numero não é negativo`)
}