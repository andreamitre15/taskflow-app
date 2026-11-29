# TaskFlow

App en React Native con Expo, hecha como pre-entrega.

## Estructura
- `src/components`: ProfileCard y PrimaryButton
- `src/screens`: AddTaskScreen, HomeScreen y ProfileScreen
- `src/constants`: colores, espaciados y radios del tema
- `src/assets`: recursos

## Pantallas visualizadas
- **AddTaskScreen**: formulario de creación de tareas con título, descripción y categoría, validaciones y mensajes de error. Es la pantalla que muestra `App.js`.
  - Al guardar con datos válidos, el objeto de la tarea se imprime en la consola de React Native DevTools (se abre con `j` en la terminal de Expo).
- **ProfileScreen**: muestra tres ProfileCard con nombre, rol, foto y estado (activo/inactivo).
- **HomeScreen**: saludo, resumen de tareas y botones.

## Cómo correrlo

```bash
npm install
npx expo start
```
