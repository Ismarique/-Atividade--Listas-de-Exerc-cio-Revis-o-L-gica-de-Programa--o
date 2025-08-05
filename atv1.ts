/* Leia um valor inteiro X (1 <= X <= 1000). Em seguida mostre os ímpares de 1 até X, um valor por linha, inclusive o
X, se for o caso. */

const teclado= require(`prompt-sync`)()

let num : number = 0

num = parseInt(teclado(`digite um numero:`));

for(let i = 0; i < num; i++){
    if(i%2!=0){
      console.log(i)
    }

}