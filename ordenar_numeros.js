//definir o array de números
let numeros = [1, 7, 2, 9, 11, 10, 21, 27];

//ordena números de forma crescente
let crescente = numeros.sort((a, b) => a - b);

//ordena números de forma decrescente
let decrescente = numeros.sort((a, b) => b - a);

//printa o array ordenado no console
console.log(crescente);
console.log(decrescente);
