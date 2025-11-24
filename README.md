# CRUD de Estudiantes

Aplicación web simple con Node.js y Express para gestionar estudiantes.

## Características

- Crear estudiantes
- Ver lista de estudiantes
- Editar estudiantes
- Eliminar estudiantes
- Interfaz web básica y responsive

## Requisitos

- Node.js (versión 12 o superior)

## Instalación

1. Instalar dependencias:
```bash
npm install
```

## Uso

1. Iniciar el servidor:
```bash
npm start
```

2. Abrir el navegador en: `http://localhost:3000`

## Estructura del Proyecto

```
├── server.js           # Servidor Express con API REST
├── package.json        # Dependencias del proyecto
├── public/
│   ├── index.html     # Interfaz de usuario
│   ├── styles.css     # Estilos
│   └── app.js         # Lógica del cliente
└── README.md          # Este archivo
```

## API Endpoints

- `GET /api/estudiantes` - Obtener todos los estudiantes
- `GET /api/estudiantes/:id` - Obtener un estudiante por ID
- `POST /api/estudiantes` - Crear un nuevo estudiante
- `PUT /api/estudiantes/:id` - Actualizar un estudiante
- `DELETE /api/estudiantes/:id` - Eliminar un estudiante
