// Ejercicio 6: Iguales a 10 pero menores de 1000
// Dada una matriz, recorrer sus valores y sumar solo los números que estén
// por encima o sean iguales a 10, pero menores que 1000.
let matriz = [
  [10, 3, 2, 1, 4, 7],
  [5, 5, 10, 100, 4],
  [5, 125, 10, 1020, 4],
  [5, 5, 5097, 100, 4]
];
let suma = 0; // Acumulador para la suma


for (let i = 0; i < matriz.length; i++) { // Recorre las filas
  for (let j = 0; j < matriz[i].length; j++) { // Recorre las columnas
    let valor = matriz[i][j]; // Valor actual
    if (valor >= 10 && valor < 1000) { // Verificar - Verificar si cada número cumple la condición:
// mayor o igual a 10 y menor que 1000.

      suma += valor; // Sumar solo si cumplen la condición
    }   
    }
}
// Mostrar el resultado
console.log(`La suma de los números entre 10 y 1000 es: ${suma}`);
//🔢 La suma de los valores entre 10 y 1000 es: 355