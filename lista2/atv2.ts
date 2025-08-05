/* Fazer um programa para ler um número inteiro e dizer se este número é par ou ímpar. */

const teclado = require (`prompt-sync`)();

let num : number = 0
num = parseInt (teclado (`digite um numero: `));

if(num % 2 == 0){
    console.log(`o numero ${num} é par`)
}else{
    console.log(`o numero ${num} é impar`)
}