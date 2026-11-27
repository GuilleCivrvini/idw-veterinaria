//SOLICITUD HTTP

//ENDPOINT
const AUTH_URL = "https://dummyjson.com/auth/login";

const formulario = document.getElementById("form-sesion");
const mensajeError = document.getElementById("mensajeError");
const botonForm = document.getElementById("botonIniciarSesion");

formulario.addEventListener("submit", async (e) => {
  e.preventDefault();

  mensajeError.textContent = "";
  botonForm.disabled = true;
  botonForm.textContent = "Cargando...";

  try {
    const datosForm = new FormData(formulario);
    const usuario = {
      username: datosForm.get("nombreUsuario").trim(),
      password: datosForm.get("contrasenia").trim(),
    };
    const respuesta = await fetch(AUTH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario),
    });

    if (!respuesta.ok) {
      mensajeError.textContent = "Usuario y/o contraseña incorrecto";
      return;
    }

    const datos = await respuesta.json();
    console.log(datos);

    sessionStorage.setItem("accessToken", datos.accessToken);
    sessionStorage.setItem("usuario", datos.firstName);
    window.location.href = "./panelAdmin.html";
  } catch (error) {
    mensajeError = "Ocurrió un error, intentelo mas tarde";
    console.error(error);
  } finally {
    botonForm.disabled = false;
    botonForm.textContent = "Iniciar Sesion";
  }
});
