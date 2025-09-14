// Ejercicio 2: Do While
// Escribe un programa que solicite al usuario ingresar una contraseña. Si la
// contraseña es incorrecta, debe volver a pedirla hasta que el usuario ingrese
// la correcta. La contraseña correcta es "1234".

let contraseñaCorrecta = "1234"; // Contraseña que queremos validar
let intento; // Variable para guardar lo que escribe el usuario

do {// El ciclo se repite al menos una vez y continúa hasta que la condición sea falsa
  intento = prompt("🔐 Ingresá tu contraseña:");
  
  if (intento !== contraseñaCorrecta) {// Verificamos si la contraseña es incorrecta
    console.log("❌ Contraseña incorrecta. Intentá de nuevo.");
  }

} while (intento !== contraseñaCorrecta);// La condición para repetir el ciclo: mientras la contraseña sea incorrecta

console.log("✅ ¡Bienvenida! Contraseña correcta.");