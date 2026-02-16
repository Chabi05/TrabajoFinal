// Variables de precios y recargos
var precio_base = 2000;

// Valores de los recargos 
var edad_18 = 0.1; // 10%
var edad_25 = 0.2; // 20%
var edad_50 = 0.3; // 30%

var casado_18 = 0.1; // 10%
var casado_25 = 0.2; // 20%
var casado_50 = 0.3; // 30%

var hijos_recargo = 0.2; // 20%


// 1. Solicitud de datos
var nombre = prompt("Ingrese su nombre completo:");
var edad = parseInt(prompt("¿Cuál es su edad?"));

// Validación de mayoría de edad
if (edad < 18) {
  alert("Lo sentimos, el asegurado debe ser mayor de edad.");
} else {
  var casado = prompt("¿Está casado actualmente? (si/no)").toLowerCase();
  var edad_conyuge = 0;
  if (casado === "si") {
    edad_conyuge = parseInt(prompt("¿Cuál es la edad de su esposo/a?"));
  }

  var hijos = prompt("¿Tiene hijos o hijas? (si/no)").toLowerCase();
  var cantidad_hijos = 0;
  if (hijos === "si") {
    cantidad_hijos = parseInt(prompt("¿Cuántos hijos tiene?"));
  }

  // Inicializamos el recargo total
  var recargo_total = 0;

  // 2. Cálculo de recargo por edad del asegurado
  if (edad >= 18 && edad <= 24) {
    recargo_total += precio_base * edad_18;
  } else if (edad >= 25 && edad <= 49) {
    recargo_total += precio_base * edad_25;
  } else if (edad >= 50) {
    recargo_total += precio_base * edad_50;
  }

  // 3. Cálculo de recargo por cónyuge
  if (casado === "si") {
    if (edad_conyuge >= 18 && edad_conyuge <= 24) {
      recargo_total += precio_base * casado_18;
    } else if (edad_conyuge >= 25 && edad_conyuge <= 49) {
      recargo_total += precio_base * casado_25;
    } else if (edad_conyuge >= 50) {
      recargo_total += precio_base * casado_50;
    }
  }

  // 4. Cálculo de recargo por hijos
  if (cantidad_hijos > 0) {
    recargo_total += (precio_base * hijos_recargo) * cantidad_hijos;
  }

  // Cálculo final
  var precio_final = precio_base + recargo_total;

  // Resultado
  alert("Cotización para: " + nombre);
  alert("Recargo total aplicado: Q." + recargo_total);
  alert("El precio final de su seguro es: Q." + precio_final);
  
  console.log("Cliente: " + nombre);
  console.log("Precio Final: Q." + precio_final);
}