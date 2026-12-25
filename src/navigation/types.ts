import type { NavigatorScreenParams } from '@react-navigation/native';

// Rutas del stack de tareas (solo viaja el id, no el objeto con la fecha)
export type TasksStackParamList = {
  TaskList: undefined;
  TaskDetail: { taskId: string };
  TaskForm: undefined;
};

// Rutas de las tabs
export type RootTabParamList = {
  Home: NavigatorScreenParams<TasksStackParamList>;
  Profile: undefined;
};