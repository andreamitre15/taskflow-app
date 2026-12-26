# TaskFlow

App en React Native con Expo para gestionar tareas.

## Estructura
- `src/components`: ProfileCard, PrimaryButton y EmptyState
- `src/context`: TasksContext (estado compartido de las tareas)
- `src/navigation`: AppNavigator (Tabs), TasksStack (Stack) y tipos de rutas
- `src/screens`: TaskListScreen, TaskDetailScreen, TaskFormScreen y ProfileScreen
- `src/types`: tipo `Task`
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
    │   └── TaskForm    "Nueva tarea"
    └── Profile (ícono de persona) → ProfileScreen  "Mi perfil"
```

- **TaskList → TaskDetail:** se envía solo el `id`; el detalle lo lee de `route.params` y busca la tarea en el contexto.
- **TaskList → TaskForm:** botón "Nueva tarea".
- **Hooks:** la lista navega con `useNavigation` y el detalle lee los parámetros con `useRoute`.
- **TaskForm → TaskList:** al guardar con datos válidos, `navigation.navigate('TaskList', undefined, { pop: true })`.
- Las tareas viven en memoria: se pierden al cerrar la app.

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

**Detalle de la tarea**

![Detalle de la tarea](docs/detalle.jpg)

**Perfil**

![Perfil](docs/perfil.jpg)