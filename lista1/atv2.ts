/* Faça um programa para ler o valor do raio de um círculo, e depois mostrar o valor da área deste círculo com quatro
casas decimais conforme exemplos. */

const teclado = require (`prompt-sync`)();

const pi : number = 3.14159;
let raio: number = 0
let area:number = 0
raio = parseFloat (teclado(`digite o valor do raio: `));

area = pi * (raio*raio);

console.log(`a area do circulo é ${area.toFixed(4)}`)