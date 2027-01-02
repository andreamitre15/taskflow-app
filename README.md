# TaskFlow

App en React Native con Expo para gestionar tareas.

## Estructura
- `src/components`: ProfileCard, PrimaryButton, EmptyState y FilterBar
- `src/store`: configuración de Redux (store, taskSlice y hooks)
- `src/navigation`: AppNavigator (Tabs), TasksStack (Stack) y tipos de rutas
- `src/screens`: TaskListScreen, TaskDetailScreen, TaskFormScreen y ProfileScreen
- `src/types`: tipos `Task` y `TaskFilter`
- `src/constants`: colores, espaciados y radios del tema
- `src/assets`: recursos

## Navegación

Usa React Navigation: un Bottom Tab Navigator con un Stack anidado en Home.

```
NavigationContainer
└── Tabs
    ├── Home (ícono de casa) → Stack
    │   ├── TaskList    "Mis tareas"
    │   ├── TaskDetail  "Detalle de tarea"
    │   └── TaskForm    "Nueva tarea" / "Editar tarea"
    └── Profile (ícono de persona) → ProfileScreen  "Mi perfil"
```

- **TaskList → TaskDetail:** se envía solo el `id`; el detalle lo lee de `route.params` y busca la tarea en el store.
- **TaskList → TaskForm:** botón "Nueva tarea". Al guardar vuelve a la lista.
- **TaskDetail → TaskForm:** botón "Editar tarea". Al guardar vuelve al detalle.

## Estado global (Redux Toolkit)

Librerías instaladas: `@reduxjs/toolkit` y `react-redux`.

- `configureStore` en `src/store/store.ts` y `<Provider>` en `App.js`.
- `createSlice` en `src/store/taskSlice.ts`, con `items` (incluye tareas de ejemplo) y `filter` (`all`, `pending`, `completed`).
- Acciones: `addTask`, `updateTask`, `toggleTaskStatus`, `deleteTask` y `setFilter`.
- Las pantallas leen con `useSelector` y modifican con `useDispatch` (versiones tipadas en `hooks.ts`).
- El filtro se mantiene al navegar entre pantallas y pestañas.
- El estado vive en memoria: se reinicia al cerrar la app.

## Cómo correrlo

```bash
npm install
npx expo start
```

## Capturas

**Estado vacío**

![Estado vacío](docs/estado-vacio.jpg)

**Formulario**

![Formulario](docs/formulario.jpg)

**Lista de tareas**

![Lista de tareas](docs/lista.jpg)

**Filtro de tareas pendientes**

![Filtro](docs/filtro.jpg)

**Detalle de la tarea**

![Detalle de la tarea](docs/detalle.jpg)

**Editar tarea**

![Editar tarea](docs/editar.jpg)

**Perfil**

![Perfil](docs/perfil.jpg)