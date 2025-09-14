// Ejercicio 4: Ciclo For - Array
// Crear un programa que permita registrar las notas de varios estudiantes
// usando arrays y mostrarlas por pantalla:
// 1. Crear un array para almacenar las notas.
// 2. Define un array vacío llamado notas donde almacenaremos las notas
// de los estudiantes.
// 3. Pide al usuario que ingrese las notas de varios estudiantes una por una
// utilizando el método prompt.
// 4. Usa un bucle for para solicitar las notas y asignarlas directamente a
// posiciones específicas del array notas.
// 5. Imprime en consola las notas ingresadas usando el array notas.

let cantidad = parseInt(prompt("📋 ¿Cuántas notas querés ingresar?"));
let notas = []; // Array vacío para almacenar las notas

for (let i = 0; i < cantidad; i++) { //repite el proceso según la cantidad que el usuario indique
  let nota = parseFloat(prompt(`✏️ Ingresá la nota del estudiante ${i + 1}:`));

  // Validación opcional
  if (isNaN(nota) || nota < 0 || nota > 10) {// Nota inválida
    console.log("❌ Nota inválida. Ingresá un número entre 0 y 10.");
    i--; // No cuenta este intento
    continue;
  }

  notas.push(nota); // Agrega la nota al array
}

// Mostrar todas las notas
console.log("📊 Notas ingresadas:");
for (let i = 0; i < notas.length; i++) {
  console.log(`Estudiante ${i + 1}: ${notas[i]}`);
}