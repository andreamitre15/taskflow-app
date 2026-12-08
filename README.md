# TaskFlow

App en React Native con Expo para gestionar tareas.

## Estructura
- `src/components`: ProfileCard, PrimaryButton y EmptyState
- `src/screens`: HomeScreen, AddTaskScreen, TaskDetailScreen y ProfileScreen
- `src/types`: tipo `Task`
- `src/constants`: colores, espaciados y radios del tema
- `src/assets`: recursos

## Pantallas visualizadas
- **HomeScreen** (la que muestra `App.js`): saludo, formulario de nueva tarea y lista de tareas con `FlatList`. Si no hay tareas, muestra un estado vacío. Al tocar una tarea se abre su detalle.
- **TaskDetailScreen**: detalle de la tarea (título, descripción, fecha, categoría y estado) con botones para marcarla como completada, eliminarla y volver a la lista. Se alterna con un estado `selectedTask`, sin React Navigation.
- **AddTaskScreen**: formulario con validaciones y mensajes de error; se muestra dentro de HomeScreen. Al guardar, el objeto de la tarea se imprime en la consola de React Native DevTools (se abre con `j` en la terminal de Expo).
- **ProfileScreen**: tres ProfileCard con nombre, rol, foto y estado. Está creada, pero ya no la muestra `App.js`.

## Cómo correrlo

```bash
npm install
npx expo start
```

## Capturas

**Estado vacío**

![Estado vacío](docs/estado-vacio.jpg)

**Lista de tareas**

![Lista de tareas](docs/lista.jpg)

**Detalle de la tarea**

![Detalle de la tarea](docs/detalle.jpg)

**Marcar como completada**

![Marcar como completada](docs/completada.jpg)

**Consola**

![Consola](docs/consola.jpg)