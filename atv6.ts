/* Ler um número inteiro N e calcular todos os seus divisores. */
const teclado= require(`prompt-sync`)()

let numero : number = 0
let divisores : number = 0
numero = parseFloat(teclado(`digite um numero:`));
console.log(`os divisores do numero ${numero} são:`);
for(let i = 0; i < 10; i++){
    if (numero % i == 0){
        console.log(`${i}`);
    }
}