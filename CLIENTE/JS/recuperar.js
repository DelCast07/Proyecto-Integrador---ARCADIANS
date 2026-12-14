const formRecuperar = document.getElementById("formRecuperar");
const mensajeRecuperar = document.getElementById("mensajeRecuperar");

function emailEsValido(email) {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
}

formRecuperar.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("emailRecuperar").value.trim();
    const nuevaPassword = document.getElementById("nuevaPassword").value.trim();
    const confirmarPassword = document.getElementById("confirmarPassword").value.trim();

    if (!emailEsValido(email)) {
        mensajeRecuperar.textContent = "Introduce un correo electrónico válido.";
        return;
    }

    if (nuevaPassword.length < 4) {
        mensajeRecuperar.textContent = "La nueva contraseña debe tener al menos 4 caracteres.";
        return;
    }

    if (nuevaPassword !== confirmarPassword) {
        mensajeRecuperar.textContent = "Las contraseñas no coinciden.";
        return;
    }

    const datos = {
        email: email,
        nuevaPassword: nuevaPassword
    };

    fetch("../../SERVIDOR/PUBLIC/API/recuperar.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then((res) => res.json())
    .then((respuesta) => {
        mensajeRecuperar.textContent = respuesta.mensaje;
    })
    .catch((error) => {
        mensajeRecuperar.textContent = "Error de conexión con el servidor.";
        console.error(error);
    });
});