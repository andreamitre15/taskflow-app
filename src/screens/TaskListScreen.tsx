import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectFilter,
  selectFilteredTasks,
  selectPendingCount,
  setFilter,
} from '../store/taskSlice';
import FilterBar from '../components/FilterBar';
import type { TasksStackParamList } from '../navigation/types';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';

type Navigation = NativeStackNavigationProp<TasksStackParamList, 'TaskList'>;

const TaskListScreen = () => {
  const navigation = useNavigation<Navigation>();
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectFilteredTasks);
  const filter = useAppSelector(selectFilter);
  const pending = useAppSelector(selectPendingCount);

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={tasks}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <View>
          <Text style={styles.greeting}>Hola, Andre</Text>
          <Text style={styles.subtitle}>
            Tenés {pending} {pending === 1 ? 'tarea pendiente' : 'tareas pendientes'}
          </Text>
          <View style={styles.newButton}>
            <PrimaryButton title="Nueva tarea" onPress={() => navigation.navigate('TaskForm')} />
          </View>
          <FilterBar selected={filter} onSelect={value => dispatch(setFilter(value))} />
        </View>
      }
      ListEmptyComponent={
        <EmptyState
          message={filter === 'all' ? undefined : 'No hay tareas para este filtro.'}
        />
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.taskCard}
          onPress={() => navigation.navigate('TaskDetail', { id: item.id })}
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
  );
};

export default TaskListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20 },
  newButton: { marginBottom: SPACING.lg },
  greeting: { fontSize: 26, fontWeight: 'bold', color: COLORS.text },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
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