/* Escreva um programa para ler as coordenadas (X,Y) de uma quantidade indeterminada de pontos no sistema
cartesiano. Para cada ponto escrever o quadrante a que ele pertence. O algoritmo será encerrado quando pelo
menos uma de duas coordenadas for NULA (nesta situação sem escrever mensagem alguma). */

const teclado = require(`prompt-sync`)()

let X: number = 0 
let y: number = 1 

while(X!=0 || y!=0 ){

X = parseInt(teclado(`digite uma coordenada X: `));
y = parseInt(teclado(`digite uma coordenada y: `));

if(X > 0 && y > 0){
    console.log(`primeiro`)
}

if(X < 0 && y > 0){
    console.log(`segundo`)
}

if(X < 0 && y < 0){
    console.log(`terceiro`)
}

if(X > 0 && y < 0){
    console.log(`quarto`)
}

}