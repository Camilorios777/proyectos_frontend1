// Aqui guardo los elementos de la pagina que voy a usar
let formulario = document.getElementById("userImput")
let campoTexto = document.querySelector("input[type='text']")
let listaDetareas = document.getElementById("list-container")
let contadorEstado = document.getElementById("stats")

// Cuando se da clic en el boton "+"
formulario.addEventListener("submit", function(evento) {

    // Evitar que la pagina se recargue
    evento.preventDefault()

    // Si el campo esta vacio, aviso y no se hace nada mas
    if (campoTexto.value == "") {
        alert("Escribe una tarea")
        return
    }

    // Se crea la nueva tarea con el texto que escribio el usuario
    let nuevaTarea = campoTexto.value

    listaDetareas.innerHTML += `
    <div class="task-container">
        <input type="checkbox" class="check">
        <label>${nuevaTarea}</label>
        <img src="./Imagenes/papelera.png" class="closeBtn">
    </div>
    `

    // Se limpia el campo de texto para la proxima tarea
    campoTexto.value = ""

    // Actualizar el contador de tareas
    actualizarContador()
})

// Cuando el usuario hace clic en la papelera de alguna tarea
listaDetareas.addEventListener("click", function(evento) {

    // Reviso si lo que se hizo clic fue la papelera
    let loDioClic = evento.target

    if (loDioClic.classList.contains("closeBtn")) {
        // Elimino la tarea completa "el div padre"
        loDioClic.parentElement.remove()
    }

    // Actualizo el contador despues de eliminar
    actualizarContador()
})

// Cuando el usuario marca o desmarca un checkbox
listaDetareas.addEventListener("change", function() {
    actualizarContador()
})

// Funcion que cuenta las tareas y muestra el resultado
function actualizarContador() {

    // Cuento cuantas tareas hay en total
    let totalTareas = document.querySelectorAll(".task-container").length

    // Cuento cuantas estan marcadas como completadas
    let tareasCompletadas = document.querySelectorAll(".check:checked").length

    // Calculo las que faltan por hacer
    let tareasPendientes = totalTareas - tareasCompletadas

    // Muestro el resultado en pantalla
    contadorEstado.textContent = `Tareas pendientes : ${tareasPendientes}   Tareas completadas : ${tareasCompletadas}`
}