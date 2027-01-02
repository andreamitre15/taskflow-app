import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../constants/theme';
import TaskListScreen from '../screens/TaskListScreen';
import TaskDetailScreen from '../screens/TaskDetailScreen';
import TaskFormScreen from '../screens/TaskFormScreen';
import type { TasksStackParamList } from './types';

const Stack = createNativeStackNavigator<TasksStackParamList>();

const TasksStack = () => (
  <Stack.Navigator
    initialRouteName="TaskList"
    screenOptions={{ headerTintColor: COLORS.primary }}
  >
    <Stack.Screen name="TaskList" component={TaskListScreen} options={{ title: 'Mis tareas' }} />
    <Stack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: 'Detalle de tarea' }} />
        <Stack.Screen
      name="TaskForm"
      component={TaskFormScreen}
      options={({ route }) => ({
        title: route.params?.id ? 'Editar tarea' : 'Nueva tarea',
      })}
    />
  </Stack.Navigator>
);

export default TasksStack;