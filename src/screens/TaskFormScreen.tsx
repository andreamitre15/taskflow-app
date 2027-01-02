import React, { useRef, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addTask, selectTaskById, updateTask } from '../store/taskSlice';
import type { TasksStackParamList } from '../navigation/types';

const CATEGORIES = ['Trabajo', 'Personal', 'Estudio'];
const TITLE_MIN = 5;
const DESCRIPTION_MIN = 10;

type FieldName = 'title' | 'description';

type Props = NativeStackScreenProps<TasksStackParamList, 'TaskForm'>;

const TaskFormScreen = ({ navigation, route }: Props) => {
  const dispatch = useAppDispatch();
  const id = route.params?.id;
  const task = useAppSelector(selectTaskById(id)); // solo existe al editar

  // useState solo para lo que se está escribiendo; las tareas viven en Redux
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [category, setCategory] = useState(task?.category ?? CATEGORIES[0]);

  // "touched": el error solo se muestra después de interactuar con el campo o de intentar enviar
  const [touched, setTouched] = useState({ title: false, description: false });
  const [focused, setFocused] = useState<FieldName | null>(null);

  const descriptionRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const validateForm = () => {
    const t = title.trim();
    const d = description.trim();

    return {
      title: !t
        ? 'El título es obligatorio'
        : t.length < TITLE_MIN
        ? `El título debe tener al menos ${TITLE_MIN} caracteres`
        : '',
      description: !d
        ? 'La descripción es obligatoria'
        : d.length < DESCRIPTION_MIN
        ? `La descripción debe tener al menos ${DESCRIPTION_MIN} caracteres`
        : '',
    };
  };

  const errors = validateForm();
  const isValid = !errors.title && !errors.description;
  const titleError = touched.title ? errors.title : '';
  const descriptionError = touched.description ? errors.description : '';
  const saveDisabled = Boolean(titleError || descriptionError);

  const handleBlur = (field: FieldName) => {
    setFocused(null);
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleAddTask = () => {
    setTouched({ title: true, description: true });

    if (!isValid) return;

    const data = {
      title: title.trim(),
      description: description.trim(),
      category,
    };

    if (id) {
      dispatch(updateTask({ id, ...data }));
      Alert.alert('Éxito', 'Cambios guardados');
      navigation.goBack(); // vuelve al detalle, ya actualizado
      return;
    }

    dispatch(addTask(data));
    Alert.alert('Éxito', 'Tarea creada');
    // vuelve a la lista (pop: true evita apilar otra TaskList)
    navigation.navigate('TaskList', undefined, { pop: true });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Título</Text>
      <TextInput
        style={[
          styles.input,
          focused === 'title' && styles.inputFocused,
          !!titleError && styles.inputError,
        ]}
        value={title}
        onChangeText={setTitle}
        placeholder="Ej: Preparar la entrega"
        placeholderTextColor={COLORS.textLight}
        selectionColor={COLORS.primary}
        autoCapitalize="sentences"
        returnKeyType="next"
        onFocus={() => setFocused('title')}
        onBlur={() => handleBlur('title')}
        onSubmitEditing={() => descriptionRef.current?.focus()}
      />
      {!!titleError && <Text style={styles.errorText}>{titleError}</Text>}

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        ref={descriptionRef}
        style={[
          styles.input,
          styles.textArea,
          focused === 'description' && styles.inputFocused,
          !!descriptionError && styles.inputError,
        ]}
        value={description}
        onChangeText={setDescription}
        placeholder="Contá de qué se trata la tarea"
        placeholderTextColor={COLORS.textLight}
        selectionColor={COLORS.primary}
        autoCapitalize="sentences"
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        onFocus={() => setFocused('description')}
        onBlur={() => handleBlur('description')}
      />
      {!!descriptionError && (
        <Text style={styles.errorText}>{descriptionError}</Text>
      )}

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categories}>
        {CATEGORIES.map(item => {
          const selected = item === category;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.chip, selected && styles.chipSelected]}
              onPress={() => setCategory(item)}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={[styles.saveButton, saveDisabled && styles.saveButtonDisabled]}
        onPress={handleAddTask}
        disabled={saveDisabled}
      >
        <Text style={styles.saveText}>Guardar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default TaskFormScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20 },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.text,
  },
  inputFocused: { borderColor: COLORS.primary },
  inputError: { borderColor: COLORS.dangerText },
  textArea: { minHeight: 100 },
  errorText: { color: COLORS.dangerText, fontSize: 12, marginTop: SPACING.xs },
  categories: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap' },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.pill,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  chipSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 14, color: COLORS.text },
  chipTextSelected: { color: '#FFFFFF', fontWeight: '600' },
  saveButton: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
  },
  saveButtonDisabled: { opacity: 0.5 },
  saveText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
});