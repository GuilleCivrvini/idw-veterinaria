if (!estaLogueado()) {
  window.location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", () => {
  let turnos = JSON.parse(localStorage.getItem("turnos")) || [];

  const tablaTurnosBody = document.getElementById("tablaTurnosBody");
  const formTurno = document.getElementById("formTurno");
  const modalTurnoElement = document.getElementById("modalTurno");
  const modalTurno = new bootstrap.Modal(modalTurnoElement);
  const btnNuevoTurno = document.getElementById("btnNuevoTurno");
  const buscarTurnoInput = document.getElementById("buscarTurno");
  const totalTurnosBadge = document.getElementById("totalTurnos");

  const mascotaSelect = document.getElementById("mascotaTurno");
  const veterinarioSelect = document.getElementById("veterinarioTurno");

  // Cargar selects con datos de localStorage (asumiendo que se guardan como 'mascotas' y 'veterinarios')
  function cargarSelects() {
    const mascotas = JSON.parse(localStorage.getItem("mascotas")) || [];
    const veterinarios = JSON.parse(localStorage.getItem("veterinarios")) || [];

    mascotaSelect.innerHTML =
      '<option value="" selected disabled>Seleccione una mascota...</option>';
    mascotas.forEach((m) => {
      const option = document.createElement("option");
      // Ajusta 'm.id' y 'm.nombre' según cómo lo guardes en mascotas.js
      option.value = m.id || m.nombreMascota;
      option.textContent = `${m.nombreMascota || m.nombre} (Dueño: ${m.nombreDuenio || "N/A"})`;
      mascotaSelect.appendChild(option);
    });

    veterinarioSelect.innerHTML =
      '<option value="" selected disabled>Seleccione un veterinario...</option>';
    veterinarios.forEach((v) => {
      const option = document.createElement("option");
      // Ajusta 'v.id' y 'v.nombre' según cómo lo guardes en veterinarios.js
      option.value = v.id || v.nombreVet;
      option.textContent = `Dr/a. ${v.nombreVet || v.nombre} - ${v.especializacion}`;
      veterinarioSelect.appendChild(option);
    });
  }

  function mostrarToast(mensaje, tipo = "success") {
    const toastElement = document.getElementById("liveToast");
    const toastMensaje = document.getElementById("toastMensaje");
    toastMensaje.textContent = mensaje;

    toastElement.className = `toast align-items-center text-white bg-${tipo} border-0 shadow`;
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
  }

  function renderizarTurnos(lista = turnos) {
    tablaTurnosBody.innerHTML = "";

    if (lista.length === 0) {
      tablaTurnosBody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-4">No hay turnos registrados</td></tr>`;
      totalTurnosBadge.textContent = "Total: 0";
      return;
    }

    lista.forEach((turno) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><small class="text-muted">${turno.idTurno.substring(0, 8)}...</small></td>
        <td>${new Date(turno.fechaHora).toLocaleString()}</td>
        <td>${turno.mascota}</td>
        <td>${turno.veterinario}</td>
        <td class="text-center">
          <button class="btn btn-sm btn-danger" onclick="eliminarTurno('${turno.idTurno}')">🗑️ Eliminar</button>
        </td>
      `;
      tablaTurnosBody.appendChild(tr);
    });

    totalTurnosBadge.textContent = `Total: ${lista.length}`;
  }

  btnNuevoTurno.addEventListener("click", () => {
    formTurno.reset();
    document.getElementById("idTurno").value = "";
    cargarSelects();
    modalTurno.show();
  });

  formTurno.addEventListener("submit", (e) => {
    e.preventDefault();

    const idTurnoInput = document.getElementById("idTurno").value;
    const fechaHora = document.getElementById("fechaHora").value;
    const mascota = mascotaSelect.options[mascotaSelect.selectedIndex].text;
    const veterinario =
      veterinarioSelect.options[veterinarioSelect.selectedIndex].text;

    if (idTurnoInput) {
      // Editar (si quisieras añadir la opción de editar)
    } else {
      // Crear nuevo
      const nuevoTurno = {
        idTurno: crypto.randomUUID(),
        fechaHora,
        mascota,
        veterinario,
      };
      turnos.push(nuevoTurno);
      mostrarToast("¡Turno registrado con éxito!");
    }

    localStorage.setItem("turnos", JSON.stringify(turnos));
    renderizarTurnos();
    modalTurno.hide();
  });

  window.eliminarTurno = function (id) {
    if (confirm("¿Estás seguro de que deseas eliminar este turno?")) {
      turnos = turnos.filter((t) => t.idTurno !== id);
      localStorage.setItem("turnos", JSON.stringify(turnos));
      renderizarTurnos();
      mostrarToast("Turno eliminado correctamente", "danger");
    }
  };

  buscarTurnoInput.addEventListener("input", (e) => {
    const texto = e.target.value.toLowerCase();
    const filtrados = turnos.filter(
      (t) =>
        t.mascota.toLowerCase().includes(texto) ||
        t.veterinario.toLowerCase().includes(texto) ||
        t.fechaHora.includes(texto),
    );
    renderizarTurnos(filtrados);
  });

  // Inicialización
  cargarSelects();
  renderizarTurnos();
});
