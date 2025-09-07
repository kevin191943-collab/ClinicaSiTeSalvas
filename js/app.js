//App Pacientes
const API_PACIENTES = "http://localhost:3001/pacientes"; // Ajusta el puerto según tu backend

const tablaPacientes = document.getElementById("tablaPacientes");
const modalPacientes = document.getElementById("modalPacientes");
const btnNuevoPaciente = document.getElementById("btnNuevoPaciente");
const cerrarModalPacientes = document.getElementById("cerrarModalPacientes");
const formPacientes = document.getElementById("formPaciente");
const tituloModalPacientes = document.getElementById("tituloModalPacientes");
const idPacienteInput = document.getElementById("idPaciente");

// Abrir y cerrar modal
btnNuevoPaciente.onclick = () => {
  tituloModalPacientes.textContent = "Nuevo Paciente";
  formPacientes.reset();
  idPacienteInput.value = "";
  modalPacientes.style.display = "block";
};

cerrarModalPacientes.onclick = () => modalPacientes.style.display = "none";
window.onclick = (e) => { if (e.target == modalPacientes) modalPacientes.style.display = "none"; };

// 🚀 1. Cargar pacientes
async function cargarPacientes() {
  try {
    const res = await fetch(API_PACIENTES);
    const pacientes = await res.json();
    tablaPacientes.innerHTML = "";

    pacientes.forEach(p => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${p.idpaciente}</td>
        <td>${p.documento}</td>
        <td>${p.nombres}</td>
        <td>${p.telefono}</td>
        <td>${p.correo}</td>
        <td>${p.direccion}</td>
        <td>
          <button onclick="editarPaciente(${p.idpaciente})">✏️</button>
          <button onclick="eliminarPaciente(${p.idpaciente})">🗑️</button>
        </td>
      `;
      tablaPacientes.appendChild(tr);
    });
  } catch (err) {
    console.error("Error al cargar pacientes:", err);
  }
}

//Crear o actualizar paciente
formPacientes.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = idPacienteInput.value;
  const paciente = {
    t1: document.getElementById("docPac").value,
    t2: document.getElementById("nomPac").value,
    t3: document.getElementById("telPac").value,
    t4: document.getElementById("corPac").value,
    t5: document.getElementById("dirPac").value,
  };

  try {
    if (id) {
      // PUT
      await fetch(`${API_PACIENTES}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente),
      });
      alert("Paciente actualizado");
    } else {
      // POST
      await fetch(API_PACIENTES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paciente),
      });
      alert("Paciente creado");
    }
    modalPacientes.style.display = "none";
    cargarPacientes();
  } catch (err) {
    console.error("Error al guardar paciente:", err);
  }
});

// 🚀 3. Editar paciente
async function editarPaciente(id) {
  try {
    const res = await fetch(`${API_PACIENTES}/${id}`);
    const p = await res.json();

    tituloModalPacientes.textContent = "Editar Paciente";
    idPacienteInput.value = id;
    document.getElementById("docPac").value = p.documento;
    document.getElementById("nomPac").value = p.nombres;
    document.getElementById("telPac").value = p.telefono;
    document.getElementById("corPac").value = p.correo;
    document.getElementById("dirPac").value = p.direccion;

    modalPacientes.style.display = "block";
  } catch (err) {
    console.error("Error al cargar paciente:", err);
  }
}

// 🚀 4. Eliminar paciente
async function eliminarPaciente(id) {
  if (!confirm("¿Seguro de eliminar este paciente?")) return;

  try {
    await fetch(`${API_PACIENTES}/${id}`, { method: "DELETE" });
    alert("Paciente eliminado");
    cargarPacientes();
  } catch (err) {
    console.error("Error al eliminar paciente:", err);
  }
}

// Inicializar
cargarPacientes();
