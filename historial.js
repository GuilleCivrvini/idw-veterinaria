if (!estaLogueado()) {
  window.location.href = "login.html";
}
document.addEventListener("DOMContentLoaded", () => {
  let historias = JSON.parse(localStorage.getItem("historiasClinicas")) || [];

  const tablaHistoriasBody = document.getElementById("tablaHistoriasBody");
  const formHistoria = document.getElementById("formHistoria");
  const modalHistoriaElement = document.getElementById("modalHistoria");
  const modalHistoria = new bootstrap.Modal(modalHistoriaElement);
  const btnNuevaHistoria = document.getElementById("btnNuevaHistoria");
  const buscarHistoriaInput = document.getElementById("buscarHistoria");
  const totalHistoriasBadge = document.getElementById("totalHistorias");

  const mascotaSelect = document.getElementById("mascotaHistoria");
  const veterinarioSelect = document.getElementById("veterinarioHistoria");
  const filtroMascotaSelect = document.getElementById("filtroMascotaHistorial");
  const btnLimpiarFiltro = document.getElementById("btnLimpiarFiltro");

  function cargarSelects() {
    const mascotas = JSON.parse(localStorage.getItem("mascotas")) || [];
    const veterinarios = JSON.parse(localStorage.getItem("veterinarios")) || [];

    mascotaSelect.innerHTML =
      '<option value="" selected disabled>Seleccione una mascota...</option>';

    filtroMascotaSelect.innerHTML =
      '<option value="" selected>Filtrar historial por mascota...</option>';

    mascotas.forEach((m) => {
      const nombreMascota = m.nombreMascota || m.nombre;
      const optionText = `${nombreMascota} (Dueño: ${m.nombreDuenio || "N/A"})`;
      const idMascota = m.id || nombreMascota;

      const optModal = document.createElement("option");
      optModal.value = idMascota;
      optModal.textContent = optionText;
      mascotaSelect.appendChild(optModal);

      const optFiltro = document.createElement("option");
      optFiltro.value = idMascota;
      optFiltro.textContent = optionText;
      filtroMascotaSelect.appendChild(optFiltro);
    });

    veterinarioSelect.innerHTML =
      '<option value="" selected disabled>Seleccione un veterinario...</option>';
    veterinarios.forEach((v) => {
      const option = document.createElement("option");
      const nombreVet = v.nombreVet || v.nombre;
      option.value = v.id || nombreVet;
      option.textContent = `Dr/a. ${nombreVet} - ${v.especializacion}`;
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

  function renderizarHistorias(lista = historias) {
    tablaHistoriasBody.innerHTML = "";

    if (lista.length === 0) {
      tablaHistoriasBody.innerHTML = `<tr><td colspan="6" class="text-center text-muted py-4">No hay atenciones clínicas registradas</td></tr>`;
      totalHistoriasBadge.textContent = "Total: 0";
      return;
    }

    lista.forEach((historia) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><small class="text-muted">${historia.idHistoriaClinica.substring(0, 8)}...</small></td>
        <td>${new Date(historia.fechaHora).toLocaleString()}</td>
        <td><strong>${historia.mascota}</strong></td>
        <td>${historia.veterinario}</td>
        <td><span class="d-inline-block text-truncate" style="max-width: 250px;" title="${historia.observaciones}">${historia.observaciones}</span></td>
        <td class="text-center">
          <button class="btn btn-sm btn-danger" onclick="eliminarHistoria('${historia.idHistoriaClinica}')">🗑️ Eliminar</button>
        </td>
      `;
      tablaHistoriasBody.appendChild(tr);
    });

    totalHistoriasBadge.textContent = `Total: ${lista.length}`;
  }

  btnNuevaHistoria.addEventListener("click", () => {
    formHistoria.reset();
    document.getElementById("idHistoriaClinica").value = "";
    cargarSelects();
    modalHistoria.show();
  });

  formHistoria.addEventListener("submit", (e) => {
    e.preventDefault();

    const idHistoriaInput = document.getElementById("idHistoriaClinica").value;
    const fechaHora = document.getElementById("fechaHoraAtencion").value;
    const mascota = mascotaSelect.options[mascotaSelect.selectedIndex].text;
    const veterinario =
      veterinarioSelect.options[veterinarioSelect.selectedIndex].text;
    const observaciones = document.getElementById("observaciones").value;

    const nuevaAtencion = {
      idHistoriaClinica: idHistoriaInput || crypto.randomUUID(),
      fechaHora,
      mascota,
      veterinario,
      observaciones,
    };

    historias.push(nuevaAtencion);
    localStorage.setItem("historiasClinicas", JSON.stringify(historias));

    renderizarHistorias();
    modalHistoria.hide();
    mostrarToast("¡Atención clínica registrada con éxito!");
  });

  window.eliminarHistoria = function (id) {
    if (
      confirm(
        "¿Estás seguro de que deseas eliminar este registro de la historia clínica?",
      )
    ) {
      historias = historias.filter((h) => h.idHistoriaClinica !== id);
      localStorage.setItem("historiasClinicas", JSON.stringify(historias));
      renderizarHistorias();
      mostrarToast("Registro eliminado correctamente", "danger");
    }
  };

  filtroMascotaSelect.addEventListener("change", (e) => {
    const mascotaSeleccionada =
      mascotaSelect.options[mascotaSelect.selectedIndex]?.text ||
      e.target.value;
    const idMascotaVal = e.target.value;

    if (!idMascotaVal) {
      renderizarHistorias(historias);
      return;
    }

    const filtradas = historias.filter(
      (h) =>
        h.mascota.includes(mascotaSeleccionada) || h.mascota === idMascotaVal,
    );
    renderizarHistorias(filtradas);
  });

  btnLimpiarFiltro.addEventListener("click", () => {
    filtroMascotaSelect.value = "";
    renderizarHistorias(historias);
  });

  buscarHistoriaInput.addEventListener("input", (e) => {
    const texto = e.target.value.toLowerCase();
    const filtrados = historias.filter(
      (h) =>
        h.observaciones.toLowerCase().includes(texto) ||
        h.mascota.toLowerCase().includes(texto) ||
        h.veterinario.toLowerCase().includes(texto) ||
        h.fechaHora.includes(texto),
    );
    renderizarHistorias(filtrados);
  });

  cargarSelects();
  renderizarHistorias();
});
