const formRegistro = document.getElementById("formRegistro");
const mensajeRegistro = document.getElementById("mensajeRegistro");
const botonesOjo = document.querySelectorAll(".btn-ojo");

botonesOjo.forEach((boton) => {
    boton.addEventListener("click", () => {
        const input = document.getElementById(boton.dataset.target);
        const esPassword = input.type === "password";
        input.type = esPassword ? "text" : "password";
        boton.textContent = esPassword ? "Ocultar" : "Ver";
    });
});

function emailEsValido(email) {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
}

formRegistro.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const email = document.getElementById("emailRegistro").value.trim();
    const password = document.getElementById("passwordRegistro").value.trim();
    const confirmarPassword = document.getElementById("confirmarRegistro").value.trim();

    if (nombre === "" || apellidos === "") {
        mensajeRegistro.textContent = "Nombre y apellidos son obligatorios.";
        return;
    }

    if (!emailEsValido(email)) {
        mensajeRegistro.textContent = "Introduce un correo electrónico válido.";
        return;
    }

    if (password.length < 4) {
        mensajeRegistro.textContent = "La contraseña debe tener al menos 4 caracteres.";
        return;
    }

    if (password !== confirmarPassword) {
        mensajeRegistro.textContent = "Las contraseñas no coinciden.";
        return;
    }

    const datos = {
        nombre: nombre,
        apellidos: apellidos,
        email: email,
        password: password
    };

    fetch("../../SERVIDOR/PUBLIC/API/registro.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then((res) => res.json())
    .then((respuesta) => {
        mensajeRegistro.textContent = respuesta.mensaje;
    })
    .catch((error) => {
        mensajeRegistro.textContent = "Error de conexión con el servidor.";
        console.error(error);
    });
});