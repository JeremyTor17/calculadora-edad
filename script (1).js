var nombre = prompt("Escribe tu nombre:");
var año = prompt("Escribe tu año de nacimiento:");

var edad = 2025 - año;

document.getElementById("mensaje").innerHTML =
"Hola, " + nombre + ". Tu edad es de " + edad + " años ";