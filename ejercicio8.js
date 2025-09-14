// Ejercicio 8: Rojo y Verde
// Para este ejercicio vamos a generar dos funciones:
// a) Una va a sumar los valores en la diagonal marcada en rojo.
// b) La otra va a marcar los valores de la diagonal marcada en verde.
// Ambas funciones deben devolver un resultado único. Rojo: 505
// Verde 505
// IMPORTANTE: Para hacer este ejercicio, tendrán que investigar sobre el
// método “push” en los Arrays. ¡Este método lo veremos en las próximas
// clases, pero si desean pueden investigarlo para resolver este desafío!


// Paso 1: crear matriz 10x10 con números del 1 al 100
let matriz = [];
let contador = 1;// Contador para llenar la matriz

for (let i = 0; i < 10; i++) {// Recorre las filas
  let fila = [];// Nueva fila
  for (let j = 0; j < 10; j++) {// Recorre las columnas
    fila.push(contador);// Agrega el número a la fila
    contador++;// Incrementa el contador
  }
  matriz.push(fila);// Agrega la fila a la matriz
}

// Paso 2: sumar diagonal principal
let sumaPrincipal = 0;// Acumulador para la suma
for (let i = 0; i < 10; i++) {// Recorre las filas
  sumaPrincipal += matriz[i][i];// Accede a la diagonal roja
}

// Paso 3: sumar diagonal verde
let sumaSecundaria = 0;// Acumulador para la suma
for (let i = 0; i < 10; i++) {// Recorre las filas
  sumaSecundaria += matriz[i][9 - i];// Accede a la diagonal verde
}

// Paso 4: mostrar resultados
console.log(`Suma de la diagonal roja: ${sumaPrincipal}`);
console.log(`Suma de la diagonal verde: ${sumaSecundaria}`);
// 🔴 Suma de la diagonal principal: 505
// 🟢 Suma de la diagonal secundaria: 505