const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Base de datos en memoria
let estudiantes = [
  { id: 1, nombre: 'Juan Pérez', edad: 20, carrera: 'Ingeniería' },
  { id: 2, nombre: 'María García', edad: 22, carrera: 'Medicina' },
  { id: 3, nombre: 'Carlos López', edad: 21, carrera: 'Derecho' }
];

let nextId = 4;

// GET - Obtener todos los estudiantes
app.get('/api/estudiantes', (req, res) => {
  res.json(estudiantes);
});

// GET - Obtener un estudiante por ID
app.get('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const estudiante = estudiantes.find(e => e.id === id);
  
  if (estudiante) {
    res.json(estudiante);
  } else {
    res.status(404).json({ error: 'Estudiante no encontrado' });
  }
});

// POST - Crear un nuevo estudiante
app.post('/api/estudiantes', (req, res) => {
  const { nombre, edad, carrera } = req.body;
  
  if (!nombre || !edad || !carrera) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }
  
  const nuevoEstudiante = {
    id: nextId++,
    nombre,
    edad: parseInt(edad),
    carrera
  };
  
  estudiantes.push(nuevoEstudiante);
  res.status(201).json(nuevoEstudiante);
});

// PUT - Actualizar un estudiante
app.put('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, edad, carrera } = req.body;
  
  const index = estudiantes.findIndex(e => e.id === id);
  
  if (index !== -1) {
    estudiantes[index] = {
      id,
      nombre: nombre || estudiantes[index].nombre,
      edad: edad ? parseInt(edad) : estudiantes[index].edad,
      carrera: carrera || estudiantes[index].carrera
    };
    res.json(estudiantes[index]);
  } else {
    res.status(404).json({ error: 'Estudiante no encontrado' });
  }
});

// DELETE - Eliminar un estudiante
app.delete('/api/estudiantes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = estudiantes.findIndex(e => e.id === id);
  
  if (index !== -1) {
    const eliminado = estudiantes.splice(index, 1);
    res.json({ message: 'Estudiante eliminado', estudiante: eliminado[0] });
  } else {
    res.status(404).json({ error: 'Estudiante no encontrado' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
