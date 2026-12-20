// ===== 1. Comprobar que hay un usuario con sesión iniciada =====
// login.js guarda el usuario en sessionStorage cuando el login es correcto.
const usuarioGuardado = sessionStorage.getItem("usuario");

if (usuarioGuardado === null) {
    // Si no hay sesión, no se puede ver el panel: volvemos al login
    window.location.href = "login.html";
}

// Mientras redirige, usamos un usuario vacío para que el resto del código no falle
const usuario = JSON.parse(usuarioGuardado) || { nombre_usuario: "Invitado", rol: "jugador" };

// ===== 2. Datos de prueba =====
// Todavía no hay servidor para partidas y notificaciones,
// así que usamos un JSON parecido al que devolverá la API más adelante.
const datosDashboard = {
    proximasPartidas: [
        { fecha: "2026-12-22T18:00", campana: "La Torre del Rey Pixel", personaje: "Kael el Guerrero" },
        { fecha: "2026-12-19T17:30", campana: "Mazmorras de Neón", personaje: "Lyra la Arquera" },
        { fecha: "2027-01-08T19:00", campana: "La Torre del Rey Pixel", personaje: "Kael el Guerrero" }
    ],
    notificaciones: [
        { tipo: "invitacion", texto: "El GM te invita a la campaña «Castillo 8-Bit»" },
        { tipo: "broadcasting", texto: "La partida del viernes empieza 30 minutos antes" }
    ]
};

// ===== 3. Mostrar los datos del usuario =====
document.getElementById("saludoUsuario").textContent = "Hola, " + usuario.nombre_usuario;
document.getElementById("avatarUsuario").textContent = usuario.nombre_usuario.charAt(0).toUpperCase();

const rolUsuario = document.getElementById("rolUsuario");
if (usuario.rol === "gm") {
    rolUsuario.textContent = "Game Master";
} else {
    rolUsuario.textContent = "Jugador";
}

// ===== 4. Botones de las tarjetas: llevan a cada sección =====
// Las secciones que ya existen tienen su página aquí.
// Las que aún no existen van a la página "En construcción".
const paginasHechas = {
    Personajes: "personajes.html"
};

const tarjetas = document.querySelectorAll(".tarjeta-acceso");

tarjetas.forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
        const seccion = tarjeta.dataset.seccion;
        if (paginasHechas[seccion]) {
            window.location.href = paginasHechas[seccion];
        } else {
            window.location.href = "en-construccion.html?seccion=" + encodeURIComponent(seccion);
        }
    });
});

// ===== 5. Próximas partidas (ordenadas por fecha) =====
function formatearFecha(fechaTexto) {
    const fecha = new Date(fechaTexto);
    const dia = fecha.toLocaleDateString("es-ES", { weekday: "short", day: "numeric", month: "short" });
    const hora = fecha.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    return { dia: dia, hora: hora };
}

const listaPartidas = document.getElementById("listaPartidas");
const ahora = new Date();

const partidasFuturas = datosDashboard.proximasPartidas
    .filter((partida) => new Date(partida.fecha) >= ahora)
    .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

if (partidasFuturas.length === 0) {
    listaPartidas.innerHTML = "<li class='vacio'>No tienes partidas programadas.</li>";
} else {
    partidasFuturas.forEach((partida) => {
        const fecha = formatearFecha(partida.fecha);
        const li = document.createElement("li");
        li.innerHTML =
            "<div class='partida-fecha'><strong>" + fecha.dia + "</strong><span>" + fecha.hora + "</span></div>" +
            "<div class='partida-info'><strong>" + partida.campana + "</strong>" +
            "<span>Personaje: " + partida.personaje + "</span></div>";
        listaPartidas.appendChild(li);
    });
}

// ===== 6. Notificaciones pendientes =====
const nombresTipo = {
    invitacion: "Invitación a campaña",
    expulsion: "Aviso de expulsión",
    broadcasting: "Broadcasting"
};

const listaNotificaciones = document.getElementById("listaNotificaciones");

if (datosDashboard.notificaciones.length === 0) {
    listaNotificaciones.innerHTML = "<li class='vacio'>No tienes avisos pendientes.</li>";
} else {
    datosDashboard.notificaciones.forEach((aviso) => {
        const li = document.createElement("li");
        li.className = "aviso aviso-" + aviso.tipo;
        li.innerHTML =
            "<span class='etiqueta-aviso'>" + nombresTipo[aviso.tipo] + "</span>" +
            "<p>" + aviso.texto + "</p>";
        listaNotificaciones.appendChild(li);
    });
}

// ===== 7. Cerrar sesión =====
document.getElementById("btnCerrarSesion").addEventListener("click", () => {
    fetch("../../SERVIDOR/PUBLIC/API/logout.php", {
        method: "POST"
    })
    .finally(() => {
        sessionStorage.removeItem("usuario");
        window.location.href = "login.html";
    });
});