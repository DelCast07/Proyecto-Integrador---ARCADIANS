// Lee la sección de la URL (por ejemplo ?seccion=Personajes) y la pone en el título
const parametros = new URLSearchParams(window.location.search);
const seccion = parametros.get("seccion");

if (seccion !== null) {
    document.getElementById("tituloSeccion").textContent = seccion + ": en construcción";
}
