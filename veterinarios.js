if (!estaLogueado()) {
  window.location.href = "login.html";
}
document.addEventListener("DOMContentLoaded", () => {
  const formVeterinario = document.getElementById("formVeterinario");
  const tablaVeterinariosBody = document.getElementById(
    "tablaVeterinariosBody",
  );
  const inputId = document.getElementById("idVeterinario");
  const btnGuardarVet = document.getElementById("btnGuardarVet");
  const inputBuscarVet = document.getElementById("buscarVet");
  const totalVeterinarios = document.getElementById("totalVeterinarios");
  const btnNuevoVet = document.getElementById("btnNuevoVet");
  const modalElement = document.getElementById("modalVeterinario");
  const modalTitle = document.getElementById("modalVeterinarioLabel");

  const vetModal = new bootstrap.Modal(modalElement);

  let veterinarios = JSON.parse(localStorage.getItem("veterinarios")) || [];

  function guardarEnLocalStorage() {
    localStorage.setItem("veterinarios", JSON.stringify(veterinarios));
  }

  // Función para mostrar el Toast flotante
  function mostrarNotificacion(mensaje, esError = false) {
    const toastEl = document.getElementById("liveToast");
    const toastMensaje = document.getElementById("toastMensaje");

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

  function renderizarTabla(listaAMostrar = veterinarios) {
    tablaVeterinariosBody.innerHTML = "";

    if (listaAMostrar.length === 0) {
      tablaVeterinariosBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No se encontraron registros.</td></tr>`;
      if (totalVeterinarios) totalVeterinarios.textContent = `Total: 0`;
      return;
    }

    listaAMostrar.forEach((v) => {
      const valorFormateado = Number(v.valorConsulta).toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
      });

      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${v.idVeterinario}</td>
        <td>${v.matricula}</td>
        <td>${v.nombre}</td>
        <td>${v.especializacion}</td>
        <td>${valorFormateado}</td>
        <td class="text-center">
          <button class="btn btn-sm btn-warning me-2" onclick="cargarEdicionVet('${v.idVeterinario}')">Editar</button>
          <button class="btn btn-sm btn-danger" onclick="eliminarVeterinario('${v.idVeterinario}')">Eliminar</button>
        </td>
      `;
      tablaVeterinariosBody.appendChild(fila);
    });

    if (totalVeterinarios) {
      totalVeterinarios.textContent = `Total: ${listaAMostrar.length}`;
    }
  }

  btnNuevoVet.addEventListener("click", () => {
    resetearFormulario();
    modalTitle.textContent = "Nuevo Veterinario";
    btnGuardarVet.textContent = "Guardar Veterinario";
    vetModal.show();
  });

  if (inputBuscarVet) {
    inputBuscarVet.addEventListener("input", (e) => {
      const texto = e.target.value.toLowerCase().trim();
      const filtrados = veterinarios.filter(
        (v) =>
          v.nombre.toLowerCase().includes(texto) ||
          v.especializacion.toLowerCase().includes(texto) ||
          v.matricula.toString().includes(texto),
      );
      renderizarTabla(filtrados);
    });
  }

  formVeterinario.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = inputId.value;
    const matricula = parseInt(document.getElementById("matricula").value);
    const nombre = document.getElementById("nombreVet").value.trim();
    const especializacion = document.getElementById("especializacion").value;
    const valorConsulta = parseFloat(
      document.getElementById("valorConsulta").value,
    );

    if (id) {
      veterinarios = veterinarios.map((v) => {
        if (v.idVeterinario === id) {
          return {
            idVeterinario: id,
            matricula,
            nombre,
            especializacion,
            valorConsulta,
          };
        }
        return v;
      });
      mostrarNotificacion("¡Veterinario actualizado con éxito!");
    } else {
      const nuevoVet = {
        idVeterinario: Date.now().toString(),
        matricula,
        nombre,
        especializacion,
        valorConsulta,
      };
      veterinarios.push(nuevoVet);
      mostrarNotificacion("¡Veterinario registrado con éxito!");
    }

    guardarEnLocalStorage();
    if (inputBuscarVet) inputBuscarVet.value = "";
    renderizarTabla();
    resetearFormulario();
    vetModal.hide();
  });

  window.cargarEdicionVet = function (id) {
    const vet = veterinarios.find((v) => v.idVeterinario === id);
    if (vet) {
      inputId.value = vet.idVeterinario;
      document.getElementById("matricula").value = vet.matricula;
      document.getElementById("nombreVet").value = vet.nombre;
      document.getElementById("especializacion").value = vet.especializacion;
      document.getElementById("valorConsulta").value = vet.valorConsulta;

      modalTitle.textContent = "Editar Veterinario";
      btnGuardarVet.textContent = "Actualizar Veterinario";
      vetModal.show();
    }
  };

  window.eliminarVeterinario = function (id) {
    if (confirm("¿Estás segura de que deseas eliminar este veterinario?")) {
      veterinarios = veterinarios.filter((v) => v.idVeterinario !== id);
      guardarEnLocalStorage();
      renderizarTabla();
      mostrarNotificacion("¡Veterinario eliminado correctamente!", true);
    }
  };

  function resetearFormulario() {
    formVeterinario.reset();
    inputId.value = "";
  }

  renderizarTabla();
});
