---

# 📌 README para el **Frontend**


# 🎯 Sistema de Evaluaciones - Frontend

Este proyecto implementa el **frontend** de la aplicación de evaluaciones, construido con **React, TypeScript, Vite** y **Material UI**.

---

## 🚀 Tecnologías
- React 18 + Vite
- TypeScript
- React Router DOM
- Material UI
- Axios (para llamadas a la API)

## 📦 Instalación y configuración

1. Clonar el repositorio:

   git clone <repo-url>
   cd sistema-evaluacion-frontend

2. Instalar dependencias:

npm install

3. Crear archivo .env en la raíz:

VITE_API_URL="http://localhost:4000/api"

▶️ Ejecutar el proyecto

1. Modo desarrollo:
npm run dev
2. Build de producción:
npm run build
npm run preview
📚 Páginas principales:

Home (/)
Lista todos los cursos disponibles (GET /api/cursos)
Curso (/curso/:cursoId)
Lista todas las lecciones de un curso (GET /api/cursos/:id/lecciones)
Evaluación (/evaluacion/:leccionId)
Presenta preguntas de una lección y valida respuestas (GET /api/lecciones/:id/preguntas, POST /api/evaluar)
Nuevo Curso (/nuevo-curso)
Formulario para agregar un nuevo curso (POST /api/cursos)

📂 Estructura de carpetas
sistema-evaluacion-frontend/
 ├─ src/
 │   ├─ pages/
 │   │   ├─ Home.tsx
 │   │   ├─ Curso.tsx
 │   │   ├─ Evaluacion.tsx
 │   │   └─ NuevoCurso.tsx
 │   ├─ api.ts
 │   ├─ App.tsx
 │   └─ main.tsx
 ├─ package.json
 └─ tsconfig.json

📸 Vista previa

Home: listado de cursos

Curso: listado de lecciones

Evaluación: preguntas con validación en tiempo real

Nuevo Curso: formulario para agregar cursos
