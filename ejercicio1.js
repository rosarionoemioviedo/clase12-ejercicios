// Ejercicio 1: While
// Crea un programa que solicite al usuario ingresar números continuamente
// hasta que el usuario ingrese un número negativo. Luego, imprime la suma
// de todos los números ingresados.

let suma = 0; // Acumulador para la suma
let numero = 0; // Inicializamos la variable con un valor no negativo para entrar al ciclo,


while (numero >= 0) {// El ciclo se repite mientras el número sea positivo o cero
  numero = parseFloat(prompt("Ingresa un número (negativo para terminar):"));

  if (numero >= 0) {// Verificamos que el número sea positivo o cero
    suma += numero; // Sumamos solo si el número es positivo
  }
}

console.log(`La suma total de los números ingresados es: ${suma}`);