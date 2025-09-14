// Ejercicio 7: Matriz 5x5
// Declara una variable que contenga una matriz de 5x5 llena de puros
// números enteros y positivos. Luego, escribe un algoritmo para sumar todos
// los números en la matriz.
// Paso 1: matriz 5x5 con valores positivos y enteros
let matriz = [
  [1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15],
  [16, 17, 18, 19, 20],
  [21, 22, 23, 24, 25]
];

let suma = 0; // Acumulador

// Paso 2: recorrer la matriz
for (let fila = 0; fila < matriz.length; fila++) {// Recorre las filas
  for (let columna = 0; columna < matriz[fila].length; columna++) {// Recorre las columnas
    suma += matriz[fila][columna]; //accede a cada número- Paso 3: sumar cada valor
  }
}

// Paso 4: mostrar resultado
console.log(` La suma total de los valores en la matriz es: ${suma}`);
// La suma total de los valores en la matriz es: 325