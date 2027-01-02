import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, RADIUS, SPACING } from '../constants/theme';

type Props = { message?: string };

const EmptyState = ({
  message = '¡No tienes tareas pendientes! Empieza por crear una con el botón "Nueva tarea".',
}: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>📋</Text>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: SPACING.xl,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.border,
  },
  icon: { fontSize: 40, marginBottom: SPACING.sm },
  text: { fontSize: 15, color: COLORS.textLight, textAlign: 'center' },
});