/* Fazer um programa para ler quatro valores inteiros A, B, C e D. A seguir, calcule e mostre a diferença do produto
de A e B pelo produto de C e D segundo a fórmula: DIFERENCA = (A * B - C * D).("o josé falou que era para digitar o numero") */

const teclado = require (`prompt-sync`)();

let A : number = 0 
let B : number = 0 
let C : number = 0 
let D : number = 0 
let resultado : number = 0


A = parseInt (teclado (`escreva um numero: `))
B = parseInt (teclado (`escreva um numero: `))
C = parseInt (teclado (`escreva um numero: `))
D = parseInt (teclado (`escreva um numero: `))

resultado = (A*B)-(C*D);

console.log (`a diferença é ${resultado}`);