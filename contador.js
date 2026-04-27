let cuenta = 0;

function aumentar() {
    cuenta++;
    document.getElementById("numero").innerHTML = cuenta;
    actualizarColor();
}

function disminuir() {
    cuenta--;
    document.getElementById("numero").innerHTML = cuenta;
    actualizarColor();
}

function resetear() {
    cuenta = 0;
    document.getElementById("numero").innerHTML = cuenta;
    actualizarColor();
}

function actualizarColor() {
    const colorNumero = document.getElementById("numero");
    if (cuenta >= 10) {
        colorNumero.style.color = "#ff6b6b"; 
    } else {
        colorNumero.style.color = "#a0b4d6";  
    }
}
 