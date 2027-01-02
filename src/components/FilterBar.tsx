import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import type { TaskFilter } from '../types/task';

const OPTIONS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'completed', label: 'Completadas' },
];

type Props = {
  selected: TaskFilter;
  onSelect: (filter: TaskFilter) => void;
};

const FilterBar = ({ selected, onSelect }: Props) => (
  <View style={styles.container}>
    {OPTIONS.map(({ value, label }) => {
      const active = value === selected;
      return (
        <TouchableOpacity
          key={value}
          style={[styles.chip, active && styles.chipActive]}
          onPress={() => onSelect(value)}
        >
          <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
        </TouchableOpacity>
      );
    })}
  </View>
);

export default FilterBar;

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.md },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  text: { fontSize: 14, color: COLORS.text },
  textActive: { color: '#FFFFFF', fontWeight: '600' },
});