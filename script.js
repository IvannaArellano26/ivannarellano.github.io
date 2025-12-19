var nombres = prompt("INGRESE SUS NOMBRES:");
var apellidos = prompt("INGRESE SUS APELLIDOS:");
var fechaNac = prompt("INGRESE SU FECHA DE NACIMIENTO (AÑO-MES-DÍA):");
var sangre = prompt("INGRESE SU TIPO DE SANGRE:");
var altPulgadas = prompt("INGRESE SU ALTURA EN PULGADAS:");
var pesoKg = prompt("INGRESE SU PESO EN KILOGRAMOS:");
var sexoInput = prompt("INGRESE SU SEXO:");

var altCm = parseFloat(altPulgadas) * 2.54;
var pesoLb = parseFloat(pesoKg) * 2.20462;

var hoy = new Date();
var cumple = new Date(fechaNac);
var edadTotal = hoy.getFullYear() - cumple.getFullYear();

document.getElementById("nombres").innerHTML = nombres;
document.getElementById("apellidos").innerHTML = apellidos;
document.getElementById("sangre").innerHTML = sangre;
document.getElementById("altura").innerHTML = altCm.toFixed(2);
document.getElementById("peso").innerHTML = pesoLb.toFixed(2);
document.getElementById("SEXO").innerHTML = sexoInput.toUpperCase();
document.getElementById("edad").innerHTML = edadTotal;

var iconoDiv = document.getElementById("icono");
if (sexoInput.toUpperCase() === "M") {
    iconoDiv.innerHTML = "🤵🏽‍♂️";
} else if (sexoInput.toUpperCase() === "F") {
    iconoDiv.innerHTML = "👩🏽‍💼";
}




