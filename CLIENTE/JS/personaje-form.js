// ===== 1. Solo se entra con sesión iniciada =====
if (sessionStorage.getItem("usuario") === null) {
    window.location.href = "login.html";
}

const formPersonaje = document.getElementById("formPersonaje");
const mensajeForm = document.getElementById("mensajeForm");
const inputImagen = document.getElementById("imagen");
const vistaAvatar = document.getElementById("vistaAvatar");
const nombreImagen = document.getElementById("nombreImagen");

const NOMBRES_CARACTERISTICAS = ["fuerza", "destreza", "constitucion", "inteligencia", "sabiduria", "carisma"];

// ===== 2. ¿Crear o editar? =====
// Si la URL trae ?id=2 estamos editando el personaje 2
const parametros = new URLSearchParams(window.location.search);
const idEditar = parametros.get("id");
let personajeEditado = null;

if (idEditar !== null) {
    personajeEditado = PERSONAJES_PRUEBA.find((p) => p.id === Number(idEditar));
}

if (personajeEditado) {
    document.getElementById("tituloForm").textContent = "Editar personaje";
    document.getElementById("etiquetaForm").textContent = "PERSONAJES / EDITAR";
    document.getElementById("btnGuardar").textContent = "Guardar cambios";
    rellenarFormulario(personajeEditado);
}

// Rellena los campos con los datos de un personaje
function rellenarFormulario(personaje) {
    document.getElementById("nombre").value = personaje.nombre;
    document.getElementById("raza").value = personaje.raza;
    document.getElementById("clase").value = personaje.clase;
    document.getElementById("nivel").value = personaje.nivel;
    document.getElementById("vida").value = personaje.vida;
    document.getElementById("resistencia").value = personaje.resistencia;

    NOMBRES_CARACTERISTICAS.forEach((nombre) => {
        document.getElementById(nombre).value = personaje.caracteristicas[nombre];
    });

    document.getElementById("habilidades").value = personaje.habilidades.join(", ");
    document.getElementById("inventario").value = personaje.inventario.join(", ");
    document.getElementById("historia").value = personaje.historia;
    document.getElementById("notasCampana").value = personaje.notasCampana;
    vistaAvatar.textContent = personaje.nombre.charAt(0);
}

// ===== 3. Vista previa del avatar =====
inputImagen.addEventListener("change", () => {
    const archivo = inputImagen.files[0];
    if (!archivo) {
        return;
    }

    const error = validarImagen(archivo);
    if (error !== "") {
        mensajeForm.textContent = error;
        inputImagen.value = "";
        return;
    }

    mensajeForm.textContent = "";
    nombreImagen.textContent = archivo.name;
    vistaAvatar.textContent = "";
    vistaAvatar.style.backgroundImage = "url(" + URL.createObjectURL(archivo) + ")";
});

function validarImagen(archivo) {
    const tiposValidos = ["image/png", "image/jpeg", "image/webp"];
    if (!tiposValidos.includes(archivo.type)) {
        return "El avatar tiene que ser PNG, JPG o WEBP.";
    }
    if (archivo.size > 2 * 1024 * 1024) {
        return "El avatar no puede pasar de 2 MB.";
    }
    return "";
}

// ===== 4. Funciones de ayuda para validar =====
// Marca el campo en rojo, enseña el mensaje y pone el cursor en él
function mostrarError(idCampo, texto) {
    const campo = document.getElementById(idCampo);
    campo.classList.add("campo-error");
    campo.focus();
    mensajeForm.textContent = texto;
}

function limpiarErrores() {
    document.querySelectorAll(".campo-error").forEach((c) => c.classList.remove("campo-error"));
    mensajeForm.textContent = "";
}

// Comprueba que un número entero está entre min y max
function numeroEnRango(valor, min, max) {
    const numero = Number(valor);
    return valor !== "" && Number.isInteger(numero) && numero >= min && numero <= max;
}

// Convierte "a, b, , c" en ["a", "b", "c"]
function textoALista(texto) {
    return texto.split(",").map((t) => t.trim()).filter((t) => t !== "");
}

// Al escribir en un campo con error, quitamos el rojo
formPersonaje.addEventListener("input", (event) => {
    event.target.classList.remove("campo-error");
});

// ===== 5. Enviar el formulario =====
formPersonaje.addEventListener("submit", (event) => {
    event.preventDefault();
    limpiarErrores();

    const nombre = document.getElementById("nombre").value.trim();
    const raza = document.getElementById("raza").value;
    const clase = document.getElementById("clase").value;
    const nivel = document.getElementById("nivel").value;
    const vida = document.getElementById("vida").value;
    const resistencia = document.getElementById("resistencia").value;
    const historia = document.getElementById("historia").value.trim();
    const notasCampana = document.getElementById("notasCampana").value.trim();

    // --- Validaciones, de arriba a abajo ---
    if (nombre.length < 3 || nombre.length > 30) {
        mostrarError("nombre", "El nombre tiene que tener entre 3 y 30 caracteres.");
        return;
    }
    if (raza === "") {
        mostrarError("raza", "Elige una raza.");
        return;
    }
    if (clase === "") {
        mostrarError("clase", "Elige una clase.");
        return;
    }
    if (!numeroEnRango(nivel, 1, 20)) {
        mostrarError("nivel", "El nivel tiene que ser un número entero entre 1 y 20.");
        return;
    }
    if (!numeroEnRango(vida, 1, 999)) {
        mostrarError("vida", "La vida tiene que ser un número entero entre 1 y 999.");
        return;
    }
    if (!numeroEnRango(resistencia, 0, 999)) {
        mostrarError("resistencia", "La resistencia tiene que ser un número entero entre 0 y 999.");
        return;
    }

    const caracteristicas = {};
    for (const nombreCar of NOMBRES_CARACTERISTICAS) {
        const valor = document.getElementById(nombreCar).value;
        if (!numeroEnRango(valor, 1, 20)) {
            mostrarError(nombreCar, "Cada característica tiene que estar entre 1 y 20.");
            return;
        }
        caracteristicas[nombreCar] = Number(valor);
    }

    if (historia.length > 500) {
        mostrarError("historia", "La historia no puede pasar de 500 caracteres.");
        return;
    }
    if (notasCampana !== "" && !/^https?:\/\/\S+\.\S+/.test(notasCampana)) {
        mostrarError("notasCampana", "El enlace de notas tiene que empezar por http:// o https://");
        return;
    }

    // --- Todo correcto: montamos el JSON ---
    const archivo = inputImagen.files[0];
    let imagen = "";
    if (archivo) {
        imagen = archivo.name;
    } else if (personajeEditado) {
        imagen = personajeEditado.imagen;
    }

    const datosEnvio = {
        accion: personajeEditado ? "editar" : "crear",
        personaje: {
            id: personajeEditado ? personajeEditado.id : null,
            nombre: nombre,
            raza: raza,
            clase: clase,
            nivel: Number(nivel),
            vida: Number(vida),
            resistencia: Number(resistencia),
            caracteristicas: caracteristicas,
            habilidades: textoALista(document.getElementById("habilidades").value),
            inventario: textoALista(document.getElementById("inventario").value),
            imagen: imagen,
            notasCampana: notasCampana,
            historia: historia
        }
    };

    // Alert con el JSON entero que se enviará al servidor
    alert(JSON.stringify(datosEnvio, null, 2));

    window.location.href = "personajes.html";
});
