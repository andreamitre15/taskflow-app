import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { deleteTask, selectTaskById, toggleTaskStatus } from '../store/taskSlice';
import type { TasksStackParamList } from '../navigation/types';
import PrimaryButton from '../components/PrimaryButton';

type Route = RouteProp<TasksStackParamList, 'TaskDetail'>;

const TaskDetailScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<TasksStackParamList, 'TaskDetail'>>();
  const route = useRoute<Route>();
  const { id } = route.params;
  const dispatch = useAppDispatch();
  const task = useAppSelector(selectTaskById(id));

  if (!task) return null; // pasa un instante al eliminarla

  const date = new Date(task.createdAt).toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  // Pide confirmación antes de borrar
  const confirmDelete = () => {
    Alert.alert('Eliminar tarea', '¿Seguro que querés eliminar esta tarea?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          navigation.goBack();
          dispatch(deleteTask(id));
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{task.title}</Text>

      <View style={styles.badges}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{task.category}</Text>
        </View>
        <View style={[styles.statusBadge, task.completed && styles.statusDone]}>
          <Text style={[styles.statusText, task.completed && styles.statusDoneText]}>
            {task.completed ? 'Completada' : 'Pendiente'}
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.value}>{task.description}</Text>

        <Text style={[styles.label, styles.labelSpaced]}>Fecha de creación</Text>
        <Text style={styles.value}>{date}</Text>

        <Text style={[styles.label, styles.labelSpaced]}>Categoría</Text>
        <Text style={styles.value}>{task.category}</Text>
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          title={task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
          onPress={() => dispatch(toggleTaskStatus(id))}
        />
        <PrimaryButton
          title="Editar tarea"
          variant="secondary"
          onPress={() => navigation.navigate('TaskForm', { id })}
        />
        <PrimaryButton title="Volver" variant="secondary" onPress={() => navigation.goBack()} />
        <TouchableOpacity style={styles.deleteButton} onPress={confirmDelete}>
          <Text style={styles.deleteText}>Eliminar tarea</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default TaskDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.text },
  badges: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.primary,
  },
  categoryText: { fontSize: 12, fontWeight: '600', color: '#FFFFFF' },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.border,
  },
  statusText: { fontSize: 12, fontWeight: '600', color: COLORS.textLight },
  statusDone: { backgroundColor: COLORS.success },
  statusDoneText: { color: COLORS.successText },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginVertical: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.textLight },
  labelSpaced: { marginTop: SPACING.md },
  value: { fontSize: 16, color: COLORS.text, marginTop: SPACING.xs },
  actions: { gap: 12, marginBottom: SPACING.lg },
  deleteButton: {
    paddingVertical: 12,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    backgroundColor: COLORS.danger,
  },
  deleteText: { color: COLORS.dangerText, fontWeight: '700', fontSize: 15 },
});