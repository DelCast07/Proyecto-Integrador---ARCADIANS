const formRecuperar = document.getElementById("formRecuperar");
const mensajeRecuperar = document.getElementById("mensajeRecuperar");

function emailEsValido(email) {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
}

formRecuperar.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("emailRecuperar").value.trim();

    if (!emailEsValido(email)) {
        mensajeRecuperar.textContent = "Introduce un correo electrónico válido.";
        return;
    }

    const datos = {
        email: email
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