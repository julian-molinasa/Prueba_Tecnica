# Workspace — Gestor de Tareas y Productividad

Una aplicación web (SPA) desarrollada en **React + Vite** para gestionar las tareas diarias de un equipo de trabajo. Permite a los usuarios organizar sus pendientes, hacer seguimiento del progreso y colaborar de forma visual mediante un tablero de tareas.

---

## Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Framework | React 18 + Vite 5 |
| Enrutamiento | React Router DOM v6 |
| Estilos | Tailwind CSS v3 |
| Peticiones HTTP | Axios |
| Alertas / Confirmaciones | SweetAlert2 |
| Persistencia de sesión | LocalStorage |
| API Mock | MockAPI (mockapi.io) |
| Control de versiones | Git + GitHub (GitFlow) |

---

## Funcionalidades

- **Ingreso simulado** con nombre de usuario y departamento, persistido en LocalStorage
- **Rutas protegidas**: sin sesión activa se redirige al login automáticamente
- **CRUD completo** de tareas con llamadas reales a una API RESTful (MockAPI)
- **Filtrado en cliente** por estado: Todos / Pendiente / En Progreso / Completada
- **Cambio de estado rápido** directamente desde la tarjeta de la tarea
- **Confirmación con SweetAlert2** antes de eliminar cualquier tarea
- **Estados de carga** con skeletons animados durante las peticiones asíncronas
- **Diseño responsivo** optimizado para móvil y escritorio

---

## Enlace a la API

> API construida con [MockAPI](https://mockapi.io)  
> Endpoint base: `https://6a1b3212bc2f9447549310d8.mockapi.io/tareas`

**Estructura del recurso `tareas`:**
```json
{
  "id": "1",
  "titulo": "Revisar pull request",
  "descripcion": "Revisar los cambios del PR #42",
  "fechaVencimiento": "2026-06-15",
  "estado": "Pendiente"
}
```

---

## Instalación y uso local

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/workspace-task-manager.git
cd workspace-task-manager
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
cp .env.example .env.local
```

Edita `.env.local` y reemplaza con tu URL de MockAPI:

```env
VITE_API_URL=https://6a1b3212bc2f9447549310d8.mockapi.io/tareas
```

### 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### 5. Compilar para producción

```bash
npm run build
```

---

## Estructura del proyecto

```
src/
├── components/
│   ├── FilterBar.jsx       # Filtros de estado con contadores
│   ├── ProtectedRoute.jsx  # Guardián de rutas autenticadas
│   ├── SkeletonGrid.jsx    # Skeletons de carga animados
│   ├── Spinner.jsx         # Indicador de carga
│   ├── StatusBadge.jsx     # Insignia de estado con colores
│   ├── TaskCard.jsx        # Tarjeta de tarea con acciones
│   └── TaskForm.jsx        # Formulario modal para crear/editar
├── hooks/
│   └── useTasks.js         # Hook personalizado con CRUD completo
├── pages/
│   ├── BoardPage.jsx       # Tablero principal de tareas
│   └── LoginPage.jsx       # Pantalla de ingreso
├── services/
│   └── taskService.js      # Capa de abstracción de la API
├── utils/
│   └── auth.js             # Utilidades de sesión (LocalStorage)
├── App.jsx                 # Enrutador principal
├── main.jsx                # Punto de entrada
└── index.css               # Estilos globales + Tailwind
```

---

## Despliegue

La aplicación está desplegada en **Vercel**:  
🔗 [https://workspace-task-manager.vercel.app](https://workspace-task-manager.vercel.app)

---

## Flujo Git (GitFlow)

```
main          ← código listo para producción
└── develop   ← integración de funcionalidades
    ├── feature/pagina-login
    ├── feature/integracion-api-tareas
    ├── feature/componente-tarjeta-tarea
    ├── feature/filtros-y-ui
    └── feature/ajustes-estilos
```

### Convención de commits

```
feat: configuración inicial del proyecto con Vite y React
feat: agregar página de login con persistencia en LocalStorage
feat: agregar protección de rutas y redirección al login
feat: integrar servicio de API con MockAPI para gestión de tareas
feat: agregar tablero principal con listado de tareas
feat: agregar formulario para crear nuevas tareas
feat: agregar funcionalidad para editar tareas existentes
feat: agregar confirmación con SweetAlert2 para eliminar tareas
feat: agregar filtros por estado de tarea
feat: agregar skeletons de carga durante peticiones asíncronas
feat: ajustes de estilos y diseño responsivo
docs: agregar README con instrucciones de instalación y despliegue
```

---

Desarrollado con ❤️ para la prueba técnica Frontend Junior.
