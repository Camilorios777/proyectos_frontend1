const boton = document.getElementById("btn");
const textoColor = document.getElementById("color");


function generarColor() {
    const letras = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }

    return color;
}

// Evento del botón
boton.addEventListener("click", () => {
    const nuevoColor = generarColor();
    
    document.body.style.backgroundColor = nuevoColor;
    textoColor.textContent = nuevoColor;
});