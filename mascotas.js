if (!estaLogueado()) {
  window.location.href = "login.html";
}
document.addEventListener("DOMContentLoaded", () => {
  const formMascota = document.getElementById("formMascota");
  const tablaMascotasBody = document.getElementById("tablaMascotasBody");
  const totalMascotas = document.getElementById("totalMascotas");
  const inputId = document.getElementById("idMascota");
  const btnGuardar = document.getElementById("btnGuardar");
  const inputBuscar = document.getElementById("buscarMascota");
  const btnNuevaMascota = document.getElementById("btnNuevaMascota");
  const modalElement = document.getElementById("modalMascota");
  const modalTitle = document.getElementById("modalMascotaLabel");

  const mascotaModal = new bootstrap.Modal(modalElement);

  let mascotas = JSON.parse(localStorage.getItem("mascotas")) || [];

  function guardarEnLocalStorage() {
    localStorage.setItem("mascotas", JSON.stringify(mascotas));
  }

  // Funcion para mostrar notificacion
  function mostrarNotificacion(mensaje, esError = false) {
    const toastEl = document.getElementById("liveToastMascota");
    const toastMensaje = document.getElementById("toastMensajeMascota");

    toastMensaje.textContent = mensaje;

    if (esError) {
      toastEl.classList.remove("bg-success");
      toastEl.classList.add("bg-danger");
    } else {
      toastEl.classList.remove("bg-danger");
      toastEl.classList.add("bg-success");
    }

    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  }

  function renderizarTabla(listaAMostrar = mascotas) {
    tablaMascotasBody.innerHTML = "";

    if (listaAMostrar.length === 0) {
      tablaMascotasBody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">No se encontraron registros.</td></tr>`;
      if (totalMascotas) totalMascotas.textContent = `Total: 0`;
      return;
    }

    listaAMostrar.forEach((m) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${m.idMascota}</td>
        <td>${m.nombreMascota}</td>
        <td>${m.nombreDuenio}</td>
        <td>${m.color}</td>
        <td>${m.edad}</td>
        <td>${m.peso}</td>
        <td class="text-center">
          <button class="btn btn-sm btn-warning me-2" onclick="cargarEdicion('${m.idMascota}')">Editar</button>
          <button class="btn btn-sm btn-danger" onclick="eliminarMascota('${m.idMascota}')">Eliminar</button>
        </td>
      `;
      tablaMascotasBody.appendChild(fila);
    });

    if (totalMascotas) {
      totalMascotas.textContent = `Total: ${listaAMostrar.length}`;
    }
  }

  btnNuevaMascota.addEventListener("click", () => {
    resetearFormulario();
    modalTitle.textContent = "Nueva Mascota";
    btnGuardar.textContent = "Guardar Mascota";
    mascotaModal.show();
  });

  if (inputBuscar) {
    inputBuscar.addEventListener("input", (e) => {
      const textoBusqueda = e.target.value.toLowerCase().trim();
      const mascotasFiltradas = mascotas.filter(
        (m) =>
          m.nombreMascota.toLowerCase().includes(textoBusqueda) ||
          m.nombreDuenio.toLowerCase().includes(textoBusqueda),
      );
      renderizarTabla(mascotasFiltradas);
    });
  }

  formMascota.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = inputId.value;
    const nombreMascota = document.getElementById("nombreMascota").value.trim();
    const nombreDuenio = document.getElementById("nombreDuenio").value.trim();
    const color = document.getElementById("color").value.trim();
    const edad = parseInt(document.getElementById("edad").value);
    const peso = parseFloat(document.getElementById("peso").value);

    if (id) {
      mascotas = mascotas.map((m) => {
        if (m.idMascota === id) {
          return {
            idMascota: id,
            nombreMascota,
            nombreDuenio,
            color,
            edad,
            peso,
          };
        }
        return m;
      });
      mostrarNotificacion("¡Mascota actualizada con éxito!");
    } else {
      const nuevaMascota = {
        idMascota: Date.now().toString(),
        nombreMascota,
        nombreDuenio,
        color,
        edad,
        peso,
      };
      mascotas.push(nuevaMascota);
      mostrarNotificacion("¡Mascota registrada con éxito!");
    }

    guardarEnLocalStorage();
    if (inputBuscar) inputBuscar.value = "";
    renderizarTabla();
    resetearFormulario();
    mascotaModal.hide();
  });

  window.cargarEdicion = function (id) {
    const mascota = mascotas.find((m) => m.idMascota === id);
    if (mascota) {
      inputId.value = mascota.idMascota;
      document.getElementById("nombreMascota").value = mascota.nombreMascota;
      document.getElementById("nombreDuenio").value = mascota.nombreDuenio;
      document.getElementById("color").value = mascota.color;
      document.getElementById("edad").value = mascota.edad;
      document.getElementById("peso").value = mascota.peso;

      modalTitle.textContent = "Editar Mascota";
      btnGuardar.textContent = "Actualizar Mascota";
      mascotaModal.show();
    }
  };

  window.eliminarMascota = function (id) {
    if (confirm("¿Estás segura de que deseas eliminar esta mascota?")) {
      mascotas = mascotas.filter((m) => m.idMascota !== id);
      guardarEnLocalStorage();
      renderizarTabla();
      mostrarNotificacion("¡Mascota eliminada correctamente!", true);
    }
  };

  function resetearFormulario() {
    formMascota.reset();
    inputId.value = "";
  }

  renderizarTabla();
});

// function eliminarMascota(id) {
//   const indice = mascota.findIndex((mascota) => mascota.idMascota === id);
//   mascota.splice(indice, 1);
//   guardarEnLocalStorage();
//   renderizarTabla();
// }
