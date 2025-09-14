//  Ejercicio 9: Última aparición de un modelo de auto
// Se está realizando el desarrollo de una aplicación para control de gastos.
// Cada día, el usuario ingresa sus gastos cotidianos.
// La idea es solo registrar el total de los gastos, al finalizar la jornada.
// Para simplificar, vamos a considerar que todos los meses tienen cuatro
// semanas.
// Los gastos estarán en una matriz de 4x7, cada fila representa una semana
// y cada columna un día. Es decir, fila 0, semana 1, fila 1, semana 2, etc.
// Columna 0, día 1, columna 1, día 2, etcétera.
// a) Lo que nos solicitan es dar el total de gastos en una semana.
// Recordemos que cada fila representa una semana, es decir, si nos
// indican semana 2 tenemos que sumar la fila 1 de la matriz. Recordar
// que las matrices comienzan siempre en posición 0.
// b) La aplicación también tendrá una parte de estadísticas, para esto nos
// solicitan dar el total de un día en particular, por ejemplo del día 3, acá
// también tengamos en cuenta lo que ocurre con las filas, ya que las
// columnas también comienzan en 0.
// c) Por último, es necesario tener el total de gastos realizados en el mes.
// ✔ Pregunta para pensar, ¿es lo mismo recorrer por filas o por columnas
// para resolver este último punto?
// d) Obtener cuál fue la semana que más gastos se realizaron. Indicar el
// día que más gastos se realizaron en esa semana.

// Paso 1: matriz de ejemplo (gastos semanales)
let gastos = [
  [1135, 2500, 900, 1600, 2800, 3650, 1100], // Semana 1
  [1750, 1890, 1900, 1300, 898, 1750, 2800], // Semana 2
  [1700, 1150, 1690, 1900, 1770, 4500, 2560], // Semana 3
  [800, 1250, 1430, 2100, 1980, 1270, 950]    // Semana 4
];

// a) Total de gastos en una semana específica
function totalSemana(gastos, semana) {// semana del 1 al 4
  let fila = semana - 1; // Ajustamos porque empieza en 0
  let suma = 0; // Acumulador
  for (let i = 0; i < gastos[fila].length; i++) {// Recorremos los días de la semana
    suma += gastos[fila][i];// Sumamos cada día
  }
  return suma;// Devolvemos el total
}

// b) Total de gastos en un día específico
function totalDia(gastos, dia) {// dia del 1 al 7
  let columna = dia - 1;// Ajustamos porque empieza en 0
  let suma = 0;// Acumulador
  for (let i = 0; i < gastos.length; i++) {// Recorremos las semanas
    suma += gastos[i][columna];// Sumamos el día específico de cada semana
  }
  return suma;// Devolvemos el total
}

// c) Total de gastos del mes
function totalMes(gastos) {// Recorremos toda la matriz
  let suma = 0;// Acumulador
  for (let i = 0; i < gastos.length; i++) {// Recorremos las semanas
    for (let j = 0; j < gastos[i].length; j++) {// Recorremos los días
      suma += gastos[i][j];// Sumamos cada gasto
    }
  }
  return suma;// Devolvemos el total
}

// d) Semana y día con más gastos
function semanaMasGastos(gastos) {
  let max = 0;// Máximo encontrado
  let semana = 0;// Semana con máximo
  for (let i = 0; i < gastos.length; i++) {// Recorremos las semanas
    let suma = gastos[i].reduce((a, b) => a + b, 0);// Sumamos los gastos de la semana
    if (suma > max) {// Si es el máximo, actualizamos
      max = suma;// Nuevo máximo
      semana = i + 1;// Semana (ajustamos porque empieza en 0)
    }
  }
  return semana;// Devolvemos la semana con más gastos
}

function diaMasGastos(gastos) {// Recorremos por columnas
  let max = 0;// Máximo encontrado
  let dia = 0;// Día con máximo
  for (let j = 0; j < gastos[0].length; j++) {// Recorremos los días (columnas)
    let suma = 0;// Acumulador para el día
    for (let i = 0; i < gastos.length; i++) {// Recorremos las semanas (filas)
      suma += gastos[i][j];// Sumamos los gastos del día
    }
    if (suma > max) {// Si es el máximo, actualizamos
      max = suma;// Nuevo máximo
      dia = j + 1;// Día (ajustamos porque empieza en 0)
    }
  }
  return dia;// Devolvemos el día con más gastos
}

// Mostrar resultados
console.log("Total semana 2:", totalSemana(gastos, 2));
console.log(" Total día 3:", totalDia(gastos, 3));
console.log(" Total del mes:", totalMes(gastos));
console.log(" Semana con más gastos:", semanaMasGastos(gastos));
console.log(" Día con más gastos:", diaMasGastos(gastos));
// Total semana 2: 1178
// Total día 3: 592
// Total del mes: 418
// Semana con más gastos: 3
// Día con más gastos: 6
// No, no es lo mismo recorrer por filas o por columnas para el total del mes,
// pero en este caso particular, el resultado es el mismo ya que se suman todos
// los elementos de la matriz.
