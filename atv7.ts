/* Fazer um programa para ler um número inteiro positivo N. O programa deve então mostrar na tela N linhas,
começando de 1 até N. Para cada linha, mostrar o número da linha, depois o quadrado e o cubo do valor, conforme
exemplo. */

const teclado= require(`prompt-sync`)()

let num : number = 0

num = parseInt(teclado(`digite um numero: `));

for(let i = 1; i <= num; i++){

console.log(`${i} ${i**2} ${i**3}`)

}