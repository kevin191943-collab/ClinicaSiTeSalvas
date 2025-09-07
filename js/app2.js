// App Médicos
const API_MEDICOS = "http://localhost:3001/medicos"; // Ajusta el puerto según tu backend

const tablaMedicos = document.getElementById("tablaMedicos");
const modalMedico = document.getElementById("modalMedico");
const btnNuevoMedico = document.getElementById("btnNuevoMedico");
const cerrarModalMedico = document.getElementById("cerrarModalMedico");
const formMedico = document.getElementById("formMedico");
const tituloModalMedico = document.getElementById("tituloModalMedico");
const idMedicoInput = document.getElementById("idMedico");

// Abrir y cerrar modal
btnNuevoMedico.onclick = () => {
  tituloModalMedico.textContent = "Nuevo Médico";
  formMedico.reset();
  idMedicoInput.value = "";
  modalMedico.style.display = "block";
};

cerrarModalMedico.onclick = () => modalMedico.style.display = "none";
window.onclick = (e) => { if (e.target == modalMedico) modalMedico.style.display = "none"; };

//Cargar médicos
async function cargarMedicos() {
  try {
    const res = await fetch(API_MEDICOS);
    const medicos = await res.json();
    tablaMedicos.innerHTML = "";

    medicos.forEach(m => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${m.idmedico}</td>
        <td>${m.nombres}</td>
        <td>${m.especialidad}</td>
        <td>${m.telefono}</td>
        <td>${m.correo}</td>
        <td>${m.direccion}</td>
        <td>
          <button onclick="editarMedico(${m.idmedico})">✏️</button>
          <button onclick="eliminarMedico(${m.idmedico})">🗑️</button>
        </td>
      `;
      tablaMedicos.appendChild(tr);
    });
  } catch (err) {
    console.error("Error al cargar médicos:", err);
  }
}

//Crear o actualizar médico
formMedico.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = idMedicoInput.value;
  const medico = {
    nombres: document.getElementById("nomMed").value,
    especialidad: document.getElementById("espMed").value,
    telefono: document.getElementById("telMed").value,
    correo: document.getElementById("corMed").value,
    direccion: document.getElementById("dirMed").value,
  };

  try {
    if (id) {
      // PUT
      await fetch(`${API_MEDICOS}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(medico),
      });
      alert("Médico actualizado");
    } else {
      // POST
      await fetch(API_MEDICOS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(medico),
      });
      alert("Médico creado");
    }
    modalMedico.style.display = "none";
    cargarMedicos();
  } catch (err) {
    console.error("Error al guardar médico:", err);
  }
});

//Editar médico
async function editarMedico(id) {
  try {
    const res = await fetch(`${API_MEDICOS}/${id}`);
    const m = await res.json();

    tituloModalMedico.textContent = "Editar Médico";
    idMedicoInput.value = id;
    document.getElementById("nomMed").value = m.nombres;
    document.getElementById("espMed").value = m.especialidad;
    document.getElementById("telMed").value = m.telefono;
    document.getElementById("corMed").value = m.correo;
    document.getElementById("dirMed").value = m.direccion;

    modalMedico.style.display = "block";
  } catch (err) {
    console.error("Error al cargar médico:", err);
  }
}

//Eliminar médico
async function eliminarMedico(id) {
  if (!confirm("¿Seguro de eliminar este médico?")) return;

  try {
    await fetch(`${API_MEDICOS}/${id}`, { method: "DELETE" });
    alert("Médico eliminado");
    cargarMedicos();
  } catch (err) {
    console.error("Error al eliminar médico:", err);
  }
}

// Inicializar
cargarMedicos();
