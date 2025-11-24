// Variables globales
const form = document.getElementById('estudiante-form');
const tbody = document.getElementById('estudiantes-tbody');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const estudianteIdInput = document.getElementById('estudiante-id');
const nombreInput = document.getElementById('nombre');
const edadInput = document.getElementById('edad');
const carreraInput = document.getElementById('carrera');

let isEditing = false;

// Cargar estudiantes al iniciar
cargarEstudiantes();

// Event Listeners
form.addEventListener('submit', handleSubmit);
cancelBtn.addEventListener('click', cancelarEdicion);

// Funciones
async function cargarEstudiantes() {
    try {
        const response = await fetch('/api/estudiantes');
        const estudiantes = await response.json();
        mostrarEstudiantes(estudiantes);
    } catch (error) {
        console.error('Error al cargar estudiantes:', error);
    }
}

function mostrarEstudiantes(estudiantes) {
    tbody.innerHTML = '';
    
    estudiantes.forEach(estudiante => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${estudiante.id}</td>
            <td>${estudiante.nombre}</td>
            <td>${estudiante.edad}</td>
            <td>${estudiante.carrera}</td>
            <td>
                <button class="btn-edit" onclick="editarEstudiante(${estudiante.id})">Editar</button>
                <button class="btn-delete" onclick="eliminarEstudiante(${estudiante.id})">Eliminar</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function handleSubmit(e) {
    e.preventDefault();
    
    const estudiante = {
        nombre: nombreInput.value,
        edad: edadInput.value,
        carrera: carreraInput.value
    };
    
    try {
        if (isEditing) {
            const id = estudianteIdInput.value;
            await fetch(`/api/estudiantes/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(estudiante)
            });
        } else {
            await fetch('/api/estudiantes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(estudiante)
            });
        }
        
        limpiarFormulario();
        cargarEstudiantes();
    } catch (error) {
        console.error('Error al guardar estudiante:', error);
    }
}

async function editarEstudiante(id) {
    try {
        const response = await fetch(`/api/estudiantes/${id}`);
        const estudiante = await response.json();
        
        estudianteIdInput.value = estudiante.id;
        nombreInput.value = estudiante.nombre;
        edadInput.value = estudiante.edad;
        carreraInput.value = estudiante.carrera;
        
        isEditing = true;
        formTitle.textContent = 'Editar Estudiante';
        submitBtn.textContent = 'Actualizar';
        cancelBtn.style.display = 'inline-block';
    } catch (error) {
        console.error('Error al cargar estudiante:', error);
    }
}

async function eliminarEstudiante(id) {
    if (!confirm('¿Estás seguro de eliminar este estudiante?')) {
        return;
    }
    
    try {
        await fetch(`/api/estudiantes/${id}`, {
            method: 'DELETE'
        });
        cargarEstudiantes();
    } catch (error) {
        console.error('Error al eliminar estudiante:', error);
    }
}

function cancelarEdicion() {
    limpiarFormulario();
}

function limpiarFormulario() {
    form.reset();
    estudianteIdInput.value = '';
    isEditing = false;
    formTitle.textContent = 'Agregar Nuevo Estudiante';
    submitBtn.textContent = 'Agregar';
    cancelBtn.style.display = 'none';
}
