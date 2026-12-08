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
import type { Task } from '../types/task';
import PrimaryButton from '../components/PrimaryButton';

type Props = {
  task: Task;
  onBack: () => void;
  onToggleComplete: () => void;
  onDelete: () => void;
};

const TaskDetailScreen = ({ task, onBack, onToggleComplete, onDelete }: Props) => {
  const date = task.createdAt.toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  // Pide confirmación antes de borrar
  const confirmDelete = () => {
    Alert.alert('Eliminar tarea', '¿Seguro que querés eliminar esta tarea?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: onDelete },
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
          onPress={onToggleComplete}
        />
        <PrimaryButton title="Volver" variant="secondary" onPress={onBack} />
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
  content: { padding: 20, paddingTop: 60 },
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