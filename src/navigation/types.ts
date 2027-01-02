import type { NavigatorScreenParams } from '@react-navigation/native';

export type TasksStackParamList = {
  TaskList: undefined;
  TaskDetail: { id: string };
  TaskForm: { id?: string } | undefined; // con id = editar
};

export type TabParamList = {
  Home: NavigatorScreenParams<TasksStackParamList>;
  Profile: undefined;
};