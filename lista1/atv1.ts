/* Faça um programa para ler dois valores inteiros, e depois mostrar na tela a soma desses números com uma
mensagem explicativa, */

const teclado = require (`prompt-sync`)();
let n1 : number = 0
let n2 : number = 0
let SOMA: number=0
n1 = parseInt (teclado (`digite o primeiro numero: `))
n2 = parseInt (teclado (`digite o segundo numero: `))

SOMA = n1+n2

console.log(`${n1}+${n2}=${SOMA}`);