// ===== 1. Solo se entra con sesión iniciada =====
if (sessionStorage.getItem("usuario") === null) {
    window.location.href = "login.html";
}

const gridPersonajes = document.getElementById("gridPersonajes");
const tarjetaNuevo = document.getElementById("tarjetaNuevo");
const mensajePersonajes = document.getElementById("mensajePersonajes");

// Copia de los datos de prueba (personajes-datos.js)
let personajes = PERSONAJES_PRUEBA.slice();

// ===== 2. Crear la tarjeta de un personaje =====
function crearTarjeta(personaje) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-personaje";

    // Si no tiene imagen, ponemos la inicial del nombre
    let imagenHTML;
    if (personaje.imagen !== "") {
        imagenHTML = "<img src='" + personaje.imagen + "' alt='" + personaje.nombre + "' class='personaje-imagen'>";
    } else {
        imagenHTML = "<div class='personaje-imagen personaje-sin-imagen'>" + personaje.nombre.charAt(0) + "</div>";
    }

    tarjeta.innerHTML =
        imagenHTML +
        "<h2>" + personaje.nombre + "</h2>" +
        "<p class='personaje-subtitulo'>" + personaje.raza + " · " + personaje.clase + " · Nivel " + personaje.nivel + "</p>" +
        "<p class='personaje-stats'>PV " + personaje.vida + " · RES " + personaje.resistencia + "</p>" +
        "<div class='personaje-acciones'>" +
            "<a href='personaje-form.html?id=" + personaje.id + "' class='btn-editar'>Editar</a>" +
            "<button type='button' class='btn-borrar' data-id='" + personaje.id + "' title='Borrar personaje'>X</button>" +
        "</div>";

    return tarjeta;
}

// ===== 3. Pintar el listado =====
function pintarListado() {
    // Quitamos las tarjetas anteriores (menos la de "+ Nuevo PJ")
    document.querySelectorAll(".tarjeta-personaje").forEach((t) => t.remove());

    personajes.forEach((personaje) => {
        gridPersonajes.insertBefore(crearTarjeta(personaje), tarjetaNuevo);
    });

    if (personajes.length === 0) {
        mensajePersonajes.textContent = "Todavía no tienes personajes. ¡Crea el primero!";
    }
}

pintarListado();

// ===== 4. Borrar personaje =====
// Usamos un solo listener en el grid para todos los botones X
gridPersonajes.addEventListener("click", (event) => {
    if (!event.target.classList.contains("btn-borrar")) {
        return;
    }

    const id = Number(event.target.dataset.id);
    const personaje = personajes.find((p) => p.id === id);

    const confirmado = confirm("¿Seguro que quieres borrar a " + personaje.nombre + "? No se puede deshacer.");
    if (!confirmado) {
        return;
    }

    // JSON que se enviará al servidor más adelante
    const datosEnvio = {
        accion: "borrar",
        personaje: { id: personaje.id, nombre: personaje.nombre }
    };
    alert(JSON.stringify(datosEnvio, null, 2));

    // Simulamos el borrado quitándolo de la lista
    personajes = personajes.filter((p) => p.id !== id);
    pintarListado();
    mensajePersonajes.textContent = personaje.nombre + " ha sido borrado.";
});
