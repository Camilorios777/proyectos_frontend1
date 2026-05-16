
const r = document.getElementById("r");
const g = document.getElementById("g");
const b = document.getElementById("b");

// Mostrar valores
const valorR = document.getElementById("valorR");
const valorG = document.getElementById("valorG");
const valorB = document.getElementById("valorB");

// Título
const titulo = document.getElementById("titulo");

// Función principal
function actualizarColor() {
    const rojo = r.value;
    const verde = g.value;
    const azul = b.value;

    const color = `rgb(${rojo}, ${verde}, ${azul})`;

    document.body.style.background = color;

    titulo.textContent = color;

    valorR.textContent = rojo;
    valorG.textContent = verde;
    valorB.textContent = azul;
}

// Evento al mover la barra
r.addEventListener("input", actualizarColor);
g.addEventListener("input", actualizarColor);
b.addEventListener("input", actualizarColor);