import React, { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import type { Task } from '../types/task';
import AddTaskScreen from './TaskFormScreen';
import TaskDetailScreen from './TaskDetailScreen';
import EmptyState from '../components/EmptyState';

const HomeScreen = () => {
  // Arranca vacío para ver el estado vacío
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const handleAddTask = (task: Task) => {
    setTasks(prev => [task, ...prev]);
  };

  // Marca la tarea como completada o pendiente, tanto en la lista como en el detalle abierto
  const handleToggleComplete = (id: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
    setSelectedTask(prev =>
      prev && prev.id === id ? { ...prev, completed: !prev.completed } : prev,
    );
  };

  // Elimina la tarea y vuelve a la lista
  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    setSelectedTask(null);
  };

  // Si hay una tarea seleccionada, se oculta la lista y el formulario y se muestra el detalle
  if (selectedTask) {
    return (
      <TaskDetailScreen
        task={selectedTask}
        onBack={() => setSelectedTask(null)}
        onToggleComplete={() => handleToggleComplete(selectedTask.id)}
        onDelete={() => handleDeleteTask(selectedTask.id)}
      />
    );
  }

  const pending = tasks.filter(t => !t.completed).length;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <FlatList
        style={styles.container}
        contentContainerStyle={styles.content}
        data={tasks}
        keyExtractor={item => item.id}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Text style={styles.greeting}>Hola, Andre</Text>
            <Text style={styles.subtitle}>
              Tenés {pending} {pending === 1 ? 'tarea pendiente' : 'tareas pendientes'}
            </Text>
            <AddTaskScreen onAddTask={handleAddTask} />
            <Text style={styles.sectionTitle}>Mis tareas</Text>
          </View>
        }
        // Estado vacío: se muestra cuando tasks.length === 0
        ListEmptyComponent={<EmptyState />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.taskCard}
            onPress={() => setSelectedTask(item)}
          >
            <View style={styles.taskInfo}>
              <Text style={[styles.taskTitle, item.completed && styles.taskTitleDone]}>
                {item.title}
              </Text>
              <Text style={styles.taskCategory}>{item.category}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        )}
      />
    </KeyboardAvoidingView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingTop: 60 },
  greeting: { fontSize: 26, fontWeight: 'bold', color: COLORS.text },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: 16, fontWeight: '600', color: COLORS.text },
  taskTitleDone: { textDecorationLine: 'line-through', color: COLORS.textLight },
  taskCategory: { fontSize: 13, color: COLORS.textLight, marginTop: 2 },
  chevron: { fontSize: 24, color: COLORS.textLight },
});