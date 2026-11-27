document.addEventListener("DOMContentLoaded", () => {
  if (estaLogueado()) {
    const menuEscritorio = document.querySelector(".menu-principal");
    const menuMovil = document.querySelector("#menu-desplegable-mobile ul");

    if (menuEscritorio) {
      menuEscritorio.innerHTML += `
          <li>
            <a href="panelAdmin.html">Panel Administrador</a>
          </li>
          <li>
            <button class="btn btn-secondary" onclick="cerrarSesion()">Cerrar Sesión</button>
          </li>
        `;
    }

    if (menuMovil) {
      menuMovil.innerHTML += `
              <li class="py-2">
                <a href="panelAdmin.html" class="text-white text-decoration-none fs-5">Panel Administrador</a>
              </li>
              <li class="py-2">
                <button class="btn btn-secondary" onclick="cerrarSesion()">Cerrar Sesión</button>
              </li>
            `;
    }

    const loginDesktop = document.getElementById("link-login");
    if (loginDesktop) loginDesktop.remove();

    const loginMovil = document.getElementById("link-login-movil");
    if (loginMovil) loginMovil.remove();
  }
});
