const formLogin = document.getElementById("formLogin");
const mensajeLogin = document.getElementById("mensajeLogin");
const togglePassword = document.getElementById("togglePassword");
const inputPassword = document.getElementById("password");

togglePassword.addEventListener("click", () => {
    const esPassword = inputPassword.type === "password";
    inputPassword.type = esPassword ? "text" : "password";
    togglePassword.textContent = esPassword ? "Ocultar" : "Ver";
});

function emailEsValido(email) {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
}

formLogin.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = inputPassword.value.trim();

    if (!emailEsValido(email)) {
        mensajeLogin.textContent = "Introduce un correo electrónico válido.";
        return;
    }

    if (password.length < 4) {
        mensajeLogin.textContent = "La contraseña debe tener al menos 4 caracteres.";
        return;
    }

    const datos = {
        email: email,
        password: password
    };

    fetch("../../SERVIDOR/PUBLIC/API/login.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    })
    .then((res) => res.json())
    .then((respuesta) => {
        mensajeLogin.textContent = respuesta.mensaje;
        if (respuesta.ok) {
            sessionStorage.setItem("usuario", JSON.stringify(respuesta.usuario));
            // Login correcto: vamos al panel de usuario
            window.location.href = "dashboard.html";
        }
    })
    .catch((error) => {
        mensajeLogin.textContent = "Error de conexión con el servidor.";
        console.error(error);
    });
});