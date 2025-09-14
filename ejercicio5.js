// ● Ejercicio 5: Uso de Arrays y Condicionales
// Crea un programa que solicite al usuario ingresar 5 nombres y los
// almacene en un array. Luego, solicita al usuario ingresar un nombre y
// verifica si ese nombre se encuentra en el array. (Pueden desglosar en
// pasos el código si eso les facilita su desarrollo)

let nombres = []; // Array vacío para guardar los nombres

// Paso 1: pedir 5 nombres y guardarlos
for (let i = 0; i < 5; i++) {
  let nombre = prompt(` Ingresá el nombre ${i + 1}:`);
  nombres.push(nombre.toLowerCase()); // Guardamos en minúsculas para comparar mejor
}

// Paso 2: pedir el nombre a buscar
let nombreBuscado = prompt("🔍 Ingresá un nombre para buscar:").toLowerCase();

// Paso 3: verificar si el nombre está en el array
if (nombres.includes(nombreBuscado)) {
  console.log(` El nombre "${nombreBuscado}" está en la lista.`);
} else {
  console.log(` El nombre "${nombreBuscado}" no se encuentra en la lista.`);
}